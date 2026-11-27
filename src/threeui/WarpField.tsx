/**
 * Adapted from ThreeUI Community — WarpField (MIT License, github.com/MengTo/threeui).
 * 400 emerald/cyan additive streaks + 40 luminous tiles streaming through deep-space fog.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getSafeDpr, isCompactViewport } from './useRuntimeGuards';

export interface WarpFieldProps {
  paused?: boolean;
  pulseTick?: number;
  className?: string;
}

const RECYCLE_Z = 200;
const RESET_Z = -1800;

export function WarpField({ paused = false, pulseTick = 0, className = '' }: WarpFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const pulseRef = useRef(0);

  pausedRef.current = paused;

  useEffect(() => {
    if (pulseTick > 0) pulseRef.current = 1;
  }, [pulseTick]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isCompactViewport(),
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(getSafeDpr(2, 1.35));

    const compact = isCompactViewport();
    const bgHex = 0x03060c;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.00105);

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 2000);
    camera.position.z = 0;

    const group = new THREE.Group();
    scene.add(group);

    // Streak layer
    const streakCount = compact ? 280 : 620;
    const streakGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(streakCount * 6);
    const colors = new Float32Array(streakCount * 6);
    const palette = [0x10b981, 0x2dd4bf, 0x38bdf8, 0xfbbf24, 0xffffff].map((hex) => new THREE.Color(hex));

    for (let i = 0; i < streakCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 640 + 28;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 2000;
      const len = Math.random() * 210 + 80;
      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z;
      positions[i * 6 + 3] = x;
      positions[i * 6 + 4] = y;
      positions[i * 6 + 5] = z + len;
      const c = palette[i % palette.length];
      colors[i * 6] = c.r;
      colors[i * 6 + 1] = c.g;
      colors[i * 6 + 2] = c.b;
      colors[i * 6 + 3] = c.r;
      colors[i * 6 + 4] = c.g;
      colors[i * 6 + 5] = c.b;
    }

    streakGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    streakGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const streakMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
    });
    group.add(new THREE.LineSegments(streakGeo, streakMat));
    const posAttr = streakGeo.attributes.position as THREE.BufferAttribute;

    // Luminous tile layer
    const tileCount = compact ? 22 : 40;
    const tileGeo = new THREE.PlaneGeometry(8, 22);
    const tileMats: THREE.MeshBasicMaterial[] = [];
    const tiles: THREE.Mesh[] = [];
    for (let i = 0; i < tileCount; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0x5eead4 : i % 3 === 1 ? 0x99f6e4 : 0xfde68a,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(tileGeo, mat);
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 380 + 110;
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - 0.5) * 2000);
      mesh.lookAt(0, 0, mesh.position.z + 100);
      const scale = Math.random() * 1.4 + 0.5;
      mesh.scale.set(scale, scale, scale);
      group.add(mesh);
      tiles.push(mesh);
      tileMats.push(mat);
    }

    let frame = 0;
    let visible = true;
    let targetX = 0;
    let targetY = 0;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      camera.aspect = bounds.width / Math.max(1, bounds.height);
      camera.updateProjectionMatrix();
      renderer.setSize(bounds.width, bounds.height, false);
      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 42;
      targetY = -(event.clientY / Math.max(1, window.innerHeight) - 0.5) * 28;
    };

    const tick = () => {
      frame = 0;
      if (pulseRef.current > 0.002) pulseRef.current *= 0.94;
      else pulseRef.current = 0;

      const step = 12 + pulseRef.current * 34;

      if (!pausedRef.current) {
        for (let i = 0; i < streakCount; i += 1) {
          positions[i * 6 + 2] += step;
          positions[i * 6 + 5] += step;
          if (positions[i * 6 + 2] > RECYCLE_Z) {
            const len = positions[i * 6 + 5] - positions[i * 6 + 2];
            positions[i * 6 + 2] = RESET_Z;
            positions[i * 6 + 5] = RESET_Z + len;
          }
        }
        posAttr.needsUpdate = true;

        for (const tile of tiles) {
          tile.position.z += step;
          if (tile.position.z > RECYCLE_Z) tile.position.z = RESET_Z;
        }
      }

      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -400);

      renderer.render(scene, camera);
      if (visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    };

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
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      streakGeo.dispose();
      streakMat.dispose();
      tileGeo.dispose();
      tileMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (!paused) window.dispatchEvent(new Event('resize'));
  }, [paused]);

  return (
    <div ref={hostRef} className={`threeui-stage ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="threeui-canvas" />
    </div>
  );
}
