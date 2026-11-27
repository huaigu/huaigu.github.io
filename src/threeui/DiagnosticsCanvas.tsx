/**
 * Adapted from ThreeUI Community — DiagnosticsPanel (MIT License, github.com/MengTo/threeui).
 * Isometric Canvas 2D visualizations (layers / nodes / flow) synchronized with Applied AI stages.
 */
import { useEffect, useRef } from 'react';
import { getSafeDpr } from './useRuntimeGuards';

export type DiagnosticVariant = 'layers' | 'nodes' | 'flow';

export interface DiagnosticsCanvasProps {
  variant: DiagnosticVariant;
  paused?: boolean;
  className?: string;
}

const projectIso = (x: number, y: number, z: number) => {
  const angle = Math.PI / 6;
  return {
    x: (x - z) * Math.cos(angle),
    y: y + (x + z) * Math.sin(angle),
  };
};

const drawCube = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  z: number,
  s: number,
  colorStr: string,
) => {
  const pts = [
    projectIso(x - s, y - s, z - s),
    projectIso(x + s, y - s, z - s),
    projectIso(x + s, y - s, z + s),
    projectIso(x - s, y - s, z + s),
    projectIso(x - s, y + s, z - s),
    projectIso(x + s, y + s, z - s),
    projectIso(x + s, y + s, z + s),
    projectIso(x - s, y + s, z + s),
  ];
  ctx.strokeStyle = colorStr;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[2].x, pts[2].y);
  ctx.lineTo(pts[3].x, pts[3].y);
  ctx.closePath();
  ctx.moveTo(pts[4].x, pts[4].y);
  ctx.lineTo(pts[5].x, pts[5].y);
  ctx.lineTo(pts[6].x, pts[6].y);
  ctx.lineTo(pts[7].x, pts[7].y);
  ctx.closePath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.lineTo(pts[4].x, pts[4].y);
  ctx.moveTo(pts[1].x, pts[1].y);
  ctx.lineTo(pts[5].x, pts[5].y);
  ctx.moveTo(pts[2].x, pts[2].y);
  ctx.lineTo(pts[6].x, pts[6].y);
  ctx.moveTo(pts[3].x, pts[3].y);
  ctx.lineTo(pts[7].x, pts[7].y);
  ctx.stroke();
};

export function DiagnosticsCanvas({ variant, paused = false, className = '' }: DiagnosticsCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const variantRef = useRef(variant);
  pausedRef.current = paused;
  variantRef.current = variant;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let w = 240;
    let h = 220;
    let frame = 0;
    let visible = true;
    let t = 0.8;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      w = Math.max(1, bounds.width);
      h = Math.max(1, bounds.height);
      const dpr = getSafeDpr(2, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2 + 4);
      const scale = Math.min(w, h) / 210;
      ctx.scale(scale, scale);

      const mode = variantRef.current;
      if (mode === 'layers') {
        const size = 44;
        const layers = 5;
        const gap = 20;
        ctx.lineWidth = 1;
        for (let i = layers - 1; i >= 0; i -= 1) {
          const yOff = i * gap - (layers * gap) / 2 + Math.sin(t + i * 0.45) * 4.5;
          const p1 = projectIso(-size, yOff, -size);
          const p2 = projectIso(size, yOff, -size);
          const p3 = projectIso(size, yOff, size);
          const p4 = projectIso(-size, yOff, size);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.lineTo(p4.x, p4.y);
          ctx.closePath();

          ctx.fillStyle = 'rgba(5, 12, 11, 0.88)';
          ctx.fill();
          ctx.strokeStyle = i === 0 ? 'rgba(94, 234, 212, 0.92)' : 'rgba(52, 211, 153, 0.22)';
          ctx.stroke();

          if (i === 0) {
            ctx.save();
            const center = projectIso(0, yOff, 0);
            ctx.translate(center.x, center.y);
            ctx.scale(1, 0.5);
            const sq = size * 0.55;
            ctx.beginPath();
            ctx.rect(-sq, -sq, sq * 2, sq * 2);
            ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
            ctx.stroke();
            ctx.clip();
            for (let j = -sq; j < sq; j += 4.5) {
              ctx.beginPath();
              ctx.moveTo(-sq, j);
              ctx.lineTo(sq, j);
              ctx.strokeStyle = 'rgba(94, 234, 212, 0.25)';
              ctx.stroke();
            }
            ctx.restore();
          }

          if (i < layers - 1) {
            const nextY = (i + 1) * gap - (layers * gap) / 2 + Math.sin(t + (i + 1) * 0.45) * 4.5;
            const p1Next = projectIso(-size, nextY, -size);
            const p3Next = projectIso(size, nextY, size);
            ctx.beginPath();
            ctx.setLineDash([2, 2]);
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p1Next.x, p1Next.y);
            ctx.moveTo(p3.x, p3.y);
            ctx.lineTo(p3Next.x, p3Next.y);
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.16)';
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      } else if (mode === 'nodes') {
        const s = 23;
        const f = Math.sin(t) * 4.5;
        drawCube(ctx, -38, -f, -38, s, 'rgba(52, 211, 153, 0.24)');
        drawCube(ctx, 38, f, -38, s, 'rgba(52, 211, 153, 0.24)');
        drawCube(ctx, -38, f, 38, s, 'rgba(52, 211, 153, 0.24)');
        drawCube(ctx, 38, -f, 38, s, 'rgba(52, 211, 153, 0.24)');
        drawCube(ctx, 0, Math.cos(t) * 6 - 14, 0, s * 0.94, 'rgba(94, 234, 212, 0.88)');
      } else {
        const size = 66;
        const segments = 18;
        const step = (size * 2) / segments;
        ctx.lineWidth = 0.95;
        const getH = (x: number, z: number) => {
          const dist = Math.sqrt(x * x + z * z);
          const peak = Math.max(0, 44 - dist * 1.08);
          const wave = Math.sin(x * 0.2 + t * 1.4) * Math.cos(z * 0.2 + t * 1.4) * 5;
          return -peak - wave + 16;
        };
        for (let z = -size; z < size; z += step) {
          for (let x = -size; x < size; x += step) {
            const y1 = getH(x, z);
            const y2 = getH(x + step, z);
            const y3 = getH(x + step, z + step);
            const y4 = getH(x, z + step);
            const p1 = projectIso(x, y1, z);
            const p2 = projectIso(x + step, y2, z);
            const p3 = projectIso(x + step, y3, z + step);
            const p4 = projectIso(x, y4, z + step);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.lineTo(p4.x, p4.y);
            ctx.closePath();
            ctx.fillStyle = 'rgba(5, 11, 10, 0.92)';
            ctx.fill();
            const ratio = Math.max(0, -y1 / 30);
            const alpha = 0.08 + ratio * 0.45;
            ctx.strokeStyle =
              ratio > 0.58 ? `rgba(94, 234, 212, ${alpha + 0.3})` : `rgba(52, 211, 153, ${alpha + 0.08})`;
            ctx.stroke();
          }
        }
      }

      ctx.restore();
    };

    const tick = () => {
      frame = 0;
      if (!pausedRef.current) t += 0.016;
      render();
      if (visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(tick);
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
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [variant, paused]);

  return (
    <div ref={hostRef} className={`threeui-diag ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="threeui-canvas" />
    </div>
  );
}
