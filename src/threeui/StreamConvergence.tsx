/**
 * Adapted from ThreeUI Community — StreamConvergence (MIT License, github.com/MengTo/threeui).
 * Three chromatically separated violet wavefronts crossing a rotated fluid field.
 */
import { useEffect, useRef } from 'react';
import { getSafeDpr } from './useRuntimeGuards';

const VERTEX = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_interactive_fidelity;
varying vec2 vUv;

mat2 rotate2d(float _angle){
  return mat2(cos(_angle), -sin(_angle), sin(_angle), cos(_angle));
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  p.x *= u_resolution.x / max(u_resolution.y, 1.0);
  p = rotate2d(0.55) * p;

  vec3 color = vec3(0.03, 0.02, 0.06);
  float spread = 0.06 * (0.3 + u_interactive_fidelity * 0.7);

  for(int i = 0; i < 3; i++) {
    float offset = float(1 - i) * spread;
    float y = p.y + offset + (sin(p.x * 2.5 - u_time * 1.5) * 0.12);
    float wave = smoothstep(0.84, 0.99, sin(y * 6.0 + u_time * 2.0) * 0.5 + 0.5);
    if(i == 0) color.r += wave * 1.05;
    if(i == 1) color.g += wave * 0.45;
    if(i == 2) color.b += wave * 1.75;
  }

  float vignette = exp(-length(vUv * 2.0 - 1.0) * 0.78);
  color *= vignette;
  gl_FragColor = vec4(color, 1.0);
}
`;

export interface StreamConvergenceProps {
  paused?: boolean;
  className?: string;
}

export function StreamConvergence({ paused = false, className = '' }: StreamConvergenceProps) {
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
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uFidelity = gl.getUniformLocation(program, 'u_interactive_fidelity');

    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;
      if (!pausedRef.current) elapsed += dt * 0.35;
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uFidelity, 0.65);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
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
