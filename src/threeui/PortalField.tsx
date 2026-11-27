/**
 * Adapted from ThreeUI Community — PortalField (MIT License, github.com/MengTo/threeui).
 * Luminous warped portal arc shader for cryptographic zkTLS proof verification.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getSafeDpr } from './useRuntimeGuards';

const VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const FRAGMENT = `
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform vec3 u_colorCore;
uniform vec3 u_colorFringe;
varying vec2 vUv;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(in vec2 p) {
  const float K1 = 0.366025404;
  const float K2 = 0.211324865;
  vec2 i = floor(p + (p.x + p.y) * K1);
  vec2 a = p - i + (i.x + i.y) * K2;
  vec2 o = (a.x > a.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec2 b = a - o + K2;
  vec2 c = a - 1.0 + 2.0 * K2;
  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 n = h * h * h * h * vec3(dot(a, hash(i + 0.0)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));
  return dot(n, vec3(70.0));
}

float sdArc(vec2 p, vec2 center, float radius, float width, float warp) {
  p.y += sin(p.x * 2.0 + u_time * 0.35) * warp;
  p.x += noise(p * 1.5 + u_time * 0.14) * (warp * 0.8);
  float d = length(p - center) - radius;
  return abs(d) - width;
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  vec2 st = uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  st.x *= aspect;
  st += (u_mouse - 0.5) * 0.06;

  vec2 center = vec2(0.5 * aspect, 0.5);
  float d1 = sdArc(st, center, 0.44, 0.018, 0.12);
  float d2 = sdArc(st, center, 0.49, 0.055, 0.18);

  float coreGlow = exp(-d1 * 28.0);
  float fringeGlow = exp(-d2 * 9.5);
  float wash = smoothstep(1.3, -0.4, length(st - center)) * 0.22;

  vec3 finalColor = vec3(0.02, 0.022, 0.035);
  finalColor += u_colorCore * coreGlow;
  finalColor += u_colorFringe * fringeGlow;
  finalColor += u_colorFringe * wash * (sin(u_time * 0.6) * 0.2 + 0.8);
  finalColor = vec3(1.0) - exp(-finalColor * 1.45);
  gl_FragColor = vec4(finalColor, 1.0);
}
`;

export interface PortalFieldProps {
  paused?: boolean;
  className?: string;
}

export function PortalField({ paused = false, className = '' }: PortalFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
    } catch {
      return undefined;
    }

    const dpr = getSafeDpr(1.5, 1.0);
    renderer.setPixelRatio(dpr);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
      u_colorCore: { value: new THREE.Color('#fef08a') },
      u_colorFringe: { value: new THREE.Color('#d97706') },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms });
    scene.add(new THREE.Mesh(geometry, material));

    const target = new THREE.Vector2(0.5, 0.5);
    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const onPointer = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      target.x = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      target.y = 1 - (event.clientY - bounds.top) / Math.max(1, bounds.height);
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      renderer.setSize(bounds.width, bounds.height, false);
      uniforms.u_resolution.value.set(bounds.width * dpr, bounds.height * dpr);
      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;
      if (!pausedRef.current) elapsed += dt;
      uniforms.u_time.value = elapsed;
      uniforms.u_mouse.value.lerp(target, 0.05);
      renderer.render(scene, camera);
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
    host.addEventListener('pointermove', onPointer, { passive: true });
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      host.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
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
