/**
 * Adapted from ThreeUI Community — CRT Shader (MIT License, github.com/MengTo/threeui).
 * Curved glass phosphor CRT tube driving a live dual-snake Neon Snake Glitch Arena feed.
 */
import { useEffect, useRef } from 'react';
import { getSafeDpr } from './useRuntimeGuards';

const VERTEX = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAGMENT = `precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uTime;
uniform float uMotion;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }

vec2 curve(vec2 uv){
  uv = uv * 2.0 - 1.0;
  vec2 o = uv.yx * uv.yx;
  uv += uv * o * vec2(0.11, 0.14);
  return uv * 0.5 + 0.5;
}

void main(){
  vec2 fuv = gl_FragCoord.xy / max(uRes, vec2(1.0));
  vec2 uv = curve(fuv);
  float t = uTime;

  // Subtle occasional glitch jitter
  float row = floor(uv.y * 120.0);
  float gate = step(0.965, hash(vec2(row, floor(t * 9.0)))) * uMotion;
  uv.x += (hash(vec2(row * 1.7, floor(t * 9.0) + 7.0)) - 0.5) * 0.018 * gate;

  vec2 inb = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  float inside = inb.x * inb.y;
  vec2 ed = min(uv, 1.0 - uv);
  inside *= smoothstep(0.0, 0.025, min(ed.x, ed.y));

  vec2 dir = uv - 0.5;
  float d2 = dot(dir, dir);
  vec2 ao = dir * (0.0014 + 0.008 * d2);
  vec3 col;
  col.r = texture2D(uTex, vec2(uv.x + ao.x, 1.0 - (uv.y + ao.y))).r;
  col.g = texture2D(uTex, vec2(uv.x, 1.0 - uv.y)).g;
  col.b = texture2D(uTex, vec2(uv.x - ao.x, 1.0 - (uv.y - ao.y))).b;

  // Phosphor halation
  float s = 0.004;
  vec2 tuv = vec2(uv.x, 1.0 - uv.y);
  vec3 wide = texture2D(uTex, tuv + vec2(s, 0.0)).rgb
            + texture2D(uTex, tuv + vec2(-s, 0.0)).rgb
            + texture2D(uTex, tuv + vec2(0.0, s)).rgb
            + texture2D(uTex, tuv + vec2(0.0, -s)).rgb;
  col += wide * 0.14;

  float sl = sin(uv.y * 3.14159265 * 140.0 + t * 3.5 * uMotion);
  col *= mix(0.84, 1.0, sl * sl);

  float bar = fract(uv.y * 0.5 - t * 0.09 * uMotion);
  bar = smoothstep(0.0, 0.05, bar) * smoothstep(0.18, 0.05, bar);
  col += bar * 0.055 * uMotion;

  float sheen = smoothstep(0.55, 0.0, distance(uv, vec2(0.50, 0.18)));
  col += sheen * vec3(0.03, 0.07, 0.06);

  float vig = smoothstep(0.98, 0.30, length((uv - 0.5) * vec2(1.05, 1.0)));
  col *= mix(0.58, 1.0, vig);

  vec3 room = vec3(0.015, 0.024, 0.025);
  col = mix(room, col, inside);
  gl_FragColor = vec4(col, 1.0);
}`;

export interface CrtArcadeProps {
  paused?: boolean;
  className?: string;
}

export function CrtArcade({ paused = false, className = '' }: CrtArcadeProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return undefined;

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uTex = gl.getUniformLocation(program, 'uTex');
    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMotion = gl.getUniformLocation(program, 'uMotion');

    // Offscreen 2D Neon Snake Arena feed
    const feed = document.createElement('canvas');
    feed.width = 512;
    feed.height = 320;
    const ctx = feed.getContext('2d');
    if (!ctx) return undefined;

    const pathA: Array<[number, number]> = [
      [3, 12], [4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12],
      [9, 11], [9, 10], [9, 9], [9, 8], [9, 7], [9, 6], [9, 5],
      [10, 5], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5],
      [15, 6], [15, 7], [15, 8], [16, 8], [17, 8], [18, 8], [19, 8],
      [19, 9], [19, 10], [19, 11], [19, 12], [18, 12], [17, 12], [16, 12],
      [15, 12], [14, 12], [13, 12], [12, 12], [11, 12], [10, 12], [9, 12],
      [8, 12], [7, 12], [6, 12], [5, 12], [4, 12],
    ];
    const pathB: Array<[number, number]> = [
      [27, 4], [26, 4], [25, 4], [24, 4], [23, 4], [22, 4],
      [22, 5], [22, 6], [22, 7], [22, 8], [22, 9], [22, 10], [22, 11], [22, 12],
      [21, 12], [20, 12], [19, 12], [18, 12], [17, 12], [16, 12],
      [16, 11], [16, 10], [16, 9], [16, 8], [16, 7], [16, 6], [16, 5], [16, 4],
      [17, 4], [18, 4], [19, 4], [20, 4], [21, 4], [22, 4], [23, 4], [24, 4], [25, 4], [26, 4],
    ];

    const drawSnakeFeed = (t: number) => {
      const w = feed.width;
      const h = feed.height;
      const cell = 16;

      ctx.fillStyle = '#040a0a';
      ctx.fillRect(0, 0, w, h);

      // Cyber grid
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.11)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += cell) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }

      // Subtle inset HUD telemetry (cleared well below card kicker & above footer)
      ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = 'rgba(94, 234, 212, 0.78)';
      ctx.fillText('ROOM #04 // MULTISYNQ 18ms', 26, 68);
      ctx.fillStyle = 'rgba(251, 146, 60, 0.88)';
      ctx.fillText('LIVE 2P', w - 82, 68);

      const step = Math.floor(t * 7);

      // Food orb
      const foodPulse = 0.75 + Math.sin(t * 5) * 0.25;
      ctx.save();
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#facc15';
      ctx.fillStyle = `rgba(250, 204, 21, ${foodPulse})`;
      ctx.fillRect(13 * cell + 3, 10 * cell + 3, cell - 6, cell - 6);
      ctx.restore();

      const drawSnake = (path: Array<[number, number]>, len: number, color: string, headColor: string, offset: number) => {
        ctx.save();
        ctx.shadowBlur = 14;
        ctx.shadowColor = color;
        for (let i = 0; i < len; i += 1) {
          const idx = (step + offset - i + path.length * 10) % path.length;
          const [gx, gy] = path[idx];
          const alpha = 1 - (i / len) * 0.65;
          ctx.fillStyle = i === 0 ? headColor : color;
          ctx.globalAlpha = alpha;
          ctx.fillRect(gx * cell + 2, (gy + 1) * cell + 2, cell - 4, cell - 4);
        }
        ctx.restore();
      };

      drawSnake(pathA, 11, '#10b981', '#a7f3d0', 0);
      drawSnake(pathB, 9, '#fb7185', '#fecdd3', 7);

      // Footer line (cleared well above card stage-foot)
      ctx.fillStyle = 'rgba(148, 163, 184, 0.62)';
      ctx.fillText('GUEST OR WALLET // SPECTATORS: 12', 26, h - 54);
    };

    let frame = 0;
    let visible = true;
    let elapsed = 1.4;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;
      if (!pausedRef.current) elapsed += dt;

      drawSnakeFeed(elapsed);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, feed);
      gl.uniform1i(uTex, 0);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uMotion, pausedRef.current ? 0 : 1);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      const dpr = getSafeDpr(1.5, 1.0);
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      draw(performance.now());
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
        last = performance.now();
        frame = requestAnimationFrame(loop);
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
      gl.deleteTexture(tex);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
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
