/**
 * Native React Canvas port of ThreeUI Community — SemanticBloom (MIT License, github.com/MengTo/threeui).
 * A viscous glowing particle organism drawn toward the pointer and words, illuminating them in real time.
 */
import { useEffect, useId, useRef } from 'react';
import { getSafeDpr, isCompactViewport } from './useRuntimeGuards';

export interface SemanticBloomProps {
  lines: [string, string];
  paused?: boolean;
  className?: string;
}

interface BioParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
}

export function SemanticBloom({ lines, paused = false, className = '' }: SemanticBloomProps) {
  const filterId = useId().replace(/:/g, '');
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const words = [...lines[0].split(/(\s+)/), '\n', ...lines[1].split(/(\s+)/)];

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const compact = isCompactViewport();
    const count = compact ? 24 : 42;
    let width = 600;
    let height = 320;
    let frame = 0;
    let visible = true;
    const mouse = { x: -1000, y: -1000, inside: false };

    let particles: BioParticle[] = [];
    let wordCenters: Array<{ x: number; y: number; el: HTMLSpanElement; active: boolean }> = [];

    const scanWords = () => {
      const hostRect = host.getBoundingClientRect();
      wordCenters = [];
      for (const el of wordRefs.current) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        wordCenters.push({
          x: r.left - hostRect.left + r.width * 0.5,
          y: r.top - hostRect.top + r.height * 0.5,
          el,
          active: false,
        });
      }
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      width = Math.max(1, r.width);
      height = Math.max(1, r.height);
      const dpr = getSafeDpr(1.5, 1.0);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!particles.length) {
        particles = Array.from({ length: count }, () => ({
          x: width * 0.5 + (Math.random() - 0.5) * width * 0.45,
          y: height * 0.5 + (Math.random() - 0.5) * height * 0.4,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          r: (compact ? 11 : 15) * (0.75 + Math.random() * 0.55),
          angle: Math.random() * Math.PI * 2,
        }));
      }
      scanWords();
      drawFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.inside = true;
    };
    const onPointerLeave = () => {
      mouse.inside = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!pausedRef.current) {
        for (const p of particles) {
          p.angle += (Math.random() - 0.5) * 0.18;
          p.vx += Math.cos(p.angle) * 0.32;
          p.vy += Math.sin(p.angle) * 0.32;
          p.vx *= 0.945;
          p.vy *= 0.945;

          if (mouse.inside) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < 360) {
              p.vx += dx * 0.0026;
              p.vy += dy * 0.0026;
            }
          }

          let closest: (typeof wordCenters)[number] | null = null;
          let closestDist = Infinity;
          for (const w of wordCenters) {
            const d = Math.hypot(w.x - p.x, w.y - p.y);
            if (d < closestDist) {
              closestDist = d;
              closest = w;
            }
          }
          if (closest && closestDist < 190) {
            p.vx += (closest.x - p.x) * 0.007;
            p.vy += (closest.y - p.y) * 0.007;
          }

          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;
        }
      }

      // Highlight words touched by the particle organism
      for (const w of wordCenters) {
        let lit = false;
        for (const p of particles) {
          if (Math.hypot(w.x - p.x, w.y - p.y) < 76) {
            lit = true;
            break;
          }
        }
        if (lit !== w.active) {
          w.active = lit;
          w.el.classList.toggle('is-lit', lit);
        }
      }

      // Connections
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.17)';
      ctx.lineWidth = 3.2;
      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Blobs
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(94, 234, 212, 0.34)' : 'rgba(167, 139, 250, 0.28)';
        ctx.fill();
      }
    };

    const loop = () => {
      frame = 0;
      drawFrame();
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
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [lines[0], lines[1]]);

  useEffect(() => {
    if (!paused) window.dispatchEvent(new Event('resize'));
  }, [paused]);

  let wordIdx = 0;
  return (
    <div ref={hostRef} className={`semantic-bloom ${className}`.trim()}>
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id={`bloom-goo-${filterId}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <canvas
        ref={canvasRef}
        className="semantic-bloom__canvas"
        style={{ filter: `url(#bloom-goo-${filterId})` }}
        aria-hidden="true"
      />
      <div className="semantic-bloom__text">
        {words.map((token, idx) => {
          if (token === '\n') return <br key={`br-${idx}`} />;
          if (!token.trim()) return <span key={`sp-${idx}`}>{token}</span>;
          const current = wordIdx;
          wordIdx += 1;
          const isSecondLine = idx > lines[0].split(/(\s+)/).length;
          return (
            <span
              key={`w-${idx}`}
              ref={(el) => {
                wordRefs.current[current] = el;
              }}
              className={`semantic-bloom__word${isSecondLine ? ' is-accent' : ''}`}
            >
              {token}
            </span>
          );
        })}
      </div>
    </div>
  );
}
