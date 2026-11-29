/**
 * Unified Single-Context Multi-World WebGL Stage for the Hero Exploration Engine.
 * Eliminates switching lag by sharing one persistent WebGLRenderer across all three worlds,
 * pre-compiling GLSL shaders during idle frames, and cross-fading worlds in GPU memory.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { PillarId } from '../data/types';
import type { HeroWorldInstance } from './heroWorldTypes';
import { createLiquidFormWorld } from './LiquidForm';
import { createOrbitalSphereWorld } from './OrbitalSphere';
import { getSafeDpr, isCompactViewport } from './useRuntimeGuards';
import { createWarpFieldWorld } from './WarpField';

export interface HeroWorldStageProps {
  pillar: PillarId;
  paused: boolean;
  pulseTick: number;
}

const ALL_PILLARS: readonly PillarId[] = ['ai', 'privacy', 'play'];

export function HeroWorldStage({ pillar, paused, pulseTick }: HeroWorldStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activePillarRef = useRef<PillarId>(pillar);
  const pausedRef = useRef<boolean>(paused);
  const pulseRef = useRef<number>(0);
  const wakeRef = useRef<((withArrivalPulse?: boolean) => void) | null>(null);

  activePillarRef.current = pillar;
  pausedRef.current = paused;

  // Trigger shockwave when user clicks "Send a pulse"
  useEffect(() => {
    if (pulseTick > 0) {
      pulseRef.current = 1.0;
      wakeRef.current?.(false);
    }
  }, [pulseTick]);

  // Wake stage & trigger arrival surge immediately on pillar switch (zero unmount/remount!)
  const prevPillarRef = useRef<PillarId>(pillar);
  useEffect(() => {
    if (prevPillarRef.current !== pillar) {
      prevPillarRef.current = pillar;
      wakeRef.current?.(true);
    }
  }, [pillar]);

  // Wake or settle render loop when global pause toggles
  useEffect(() => {
    wakeRef.current?.(false);
  }, [paused]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    const compact = isCompactViewport();
    const dpr = getSafeDpr(1.65, 1.25);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: !compact,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(dpr);
    renderer.autoClear = false;
    renderer.setClearColor(0x05070b, 1);

    const worlds: Partial<Record<PillarId, HeroWorldInstance>> = {};
    const compiled = new Set<PillarId>();
    const weights: Record<PillarId, number> = {
      ai: 0,
      privacy: 0,
      play: 0,
    };
    weights[activePillarRef.current] = 1;

    let stageW = Math.max(1, host.clientWidth || window.innerWidth);
    let stageH = Math.max(1, host.clientHeight || window.innerHeight);

    const getOrCreateWorld = (id: PillarId): HeroWorldInstance => {
      let existing = worlds[id];
      if (!existing) {
        if (id === 'ai') existing = createOrbitalSphereWorld(compact, dpr);
        else if (id === 'privacy') existing = createLiquidFormWorld(compact, dpr);
        else existing = createWarpFieldWorld(compact);
        existing.resize(stageW, stageH);
        worlds[id] = existing;
      }
      if (!compiled.has(id)) {
        compiled.add(id);
        renderer.compile(existing.scene, existing.camera);
      }
      return existing;
    };

    let targetPtrX = 0;
    let targetPtrY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let elapsed = 0;
    let lastNow = performance.now();
    let frame = 0;
    let visible = true;
    let disposed = false;

    const renderNow = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      const isPaused = pausedRef.current;
      const targetId = activePillarRef.current;
      getOrCreateWorld(targetId);

      if (!isPaused) {
        elapsed += dt;
      }

      if (pulseRef.current > 0.003) {
        pulseRef.current *= Math.pow(0.16, dt);
      } else {
        pulseRef.current = 0;
      }

      const ptrLerp = 1 - Math.exp(-dt * 7.5);
      ptrX += (targetPtrX - ptrX) * ptrLerp;
      ptrY += (targetPtrY - ptrY) * ptrLerp;

      let transitioning = false;
      if (isPaused) {
        for (const id of ALL_PILLARS) {
          weights[id] = id === targetId ? 1 : 0;
        }
      } else {
        const blend = 1 - Math.exp(-dt * 9.5);
        for (const id of ALL_PILLARS) {
          const goal = id === targetId ? 1 : 0;
          const next = weights[id] + (goal - weights[id]) * blend;
          if (Math.abs(goal - next) < 0.004) {
            weights[id] = goal;
          } else {
            weights[id] = next;
            transitioning = true;
          }
        }
      }

      renderer.clear(true, true, false);

      // Render outgoing world(s) first, then active world on top for crisp focal priority
      for (const id of ALL_PILLARS) {
        if (id === targetId || weights[id] <= 0.003) continue;
        const w = getOrCreateWorld(id);
        w.update({
          time: elapsed,
          dt,
          weight: weights[id],
          pulse: pulseRef.current,
          ptrX,
          ptrY,
          paused: isPaused,
        });
        renderer.clearDepth();
        renderer.render(w.scene, w.camera);
      }

      if (weights[targetId] > 0.001) {
        const activeWorld = getOrCreateWorld(targetId);
        activeWorld.update({
          time: elapsed,
          dt,
          weight: weights[targetId],
          pulse: pulseRef.current,
          ptrX,
          ptrY,
          paused: isPaused,
        });
        renderer.clearDepth();
        renderer.render(activeWorld.scene, activeWorld.camera);
      }

      return transitioning;
    };

    const tick = (now: number) => {
      frame = 0;
      if (disposed) return;
      const transitioning = renderNow(now);
      if (visible && !document.hidden && (!pausedRef.current || transitioning || pulseRef.current > 0.003)) {
        frame = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!frame && !disposed && visible && !document.hidden) {
        lastNow = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    wakeRef.current = (withArrivalPulse = false) => {
      if (disposed) return;
      getOrCreateWorld(activePillarRef.current);
      if (withArrivalPulse && !pausedRef.current) {
        pulseRef.current = Math.max(pulseRef.current, 0.56);
      }
      if (pausedRef.current) {
        renderNow(performance.now());
      } else {
        schedule();
      }
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      stageW = Math.max(1, bounds.width);
      stageH = Math.max(1, bounds.height);
      renderer.setSize(stageW, stageH, false);
      for (const id of ALL_PILLARS) {
        worlds[id]?.resize(stageW, stageH);
      }
      renderNow(performance.now());
    };

    const onPointerMove = (event: PointerEvent) => {
      targetPtrX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetPtrY = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };

    const onVisibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    };

    // Build initial active world immediately for instant first paint
    getOrCreateWorld(activePillarRef.current);
    resize();
    schedule();

    // Staggered background pre-compilation of the other two worlds so first tab click is 0ms!
    const idleTimers: number[] = [];
    const remaining = ALL_PILLARS.filter((id) => id !== activePillarRef.current);
    remaining.forEach((id, idx) => {
      const timer = window.setTimeout(() => {
        if (!disposed) getOrCreateWorld(id);
      }, 90 + idx * 110);
      idleTimers.push(timer);
    });

    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) schedule();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    resizeObserver.observe(host);
    intersection.observe(host);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      wakeRef.current = null;
      if (frame) cancelAnimationFrame(frame);
      for (const timer of idleTimers) window.clearTimeout(timer);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      for (const id of ALL_PILLARS) {
        worlds[id]?.dispose();
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className="threeui-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="threeui-canvas" />
    </div>
  );
}
