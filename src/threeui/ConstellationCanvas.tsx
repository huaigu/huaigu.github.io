/**
 * Adapted from ThreeUI Community — ConstellationField (MIT License, github.com/MengTo/threeui).
 * Crisp drifting nodes & luminous links with subtle pointer gravity.
 */
import { useEffect, useRef } from 'react';
import { getSafeDpr, isCompactViewport } from './useRuntimeGuards';

export interface ConstellationCanvasProps {
  paused?: boolean;
  className?: string;
}

export function ConstellationCanvas({ paused = false, className = '' }: ConstellationCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const compact = isCompactViewport();
    const maxNodes = compact ? 28 : 58;
    const linkDist = compact ? 125 : 165;
    let width = 1;
    let height = 1;
    let frame = 0;
    let visible = true;
    const pointer = { x: -1000, y: -1000 };
    let nodes: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = [];

    const initNodes = () => {
      nodes = Array.from({ length: maxNodes }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.8 + 1.2,
      }));
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 0.85;

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < linkDist) {
            ctx.globalAlpha = (1 - d / linkDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        if (!pausedRef.current) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          const pd = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          if (pd < 200) {
            node.x -= (node.x - pointer.x) * 0.004;
            node.y -= (node.y - pointer.y) * 0.004;
          }
        }

        const pulse = 0.72 + Math.sin(now * 0.001 + node.x) * 0.28;
        ctx.fillStyle = '#5eead4';
        ctx.globalAlpha = pulse * 0.2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r * 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = pulse * 0.72;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const dpr = getSafeDpr(1.5, 1.0);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) initNodes();
      draw(performance.now());
    };

    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const loop = (now: number) => {
      frame = 0;
      draw(now);
      if (visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(loop);
      }
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) schedule();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    ro.observe(host);
    io.observe(host);
    host.addEventListener('pointermove', onPointer, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onPointer);
      host.removeEventListener('pointerleave', onLeave);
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
