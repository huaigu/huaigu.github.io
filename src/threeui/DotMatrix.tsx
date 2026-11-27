/**
 * Adapted from ThreeUI Community — DotMatrix (MIT License, github.com/MengTo/threeui).
 * Breathing cyan dot matrix with radial depth fade and pointer drift.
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
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uGridScale;
uniform float uMouseAmount;
uniform float uPulseSpeed;
uniform float uRadius;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 uv = gl_FragCoord.xy / max(uResolution.xy, vec2(1.0));
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  uv.x *= aspect;
  uv += uMouse * uMouseAmount;
  vec2 grid = fract(uv * uGridScale);
  vec2 id = floor(uv * uGridScale);
  float dist = length(grid - vec2(0.5));
  float pulse = sin(uTime * uPulseSpeed + id.x * 0.12 + id.y * 0.12) * 0.5 + 0.5;
  float radius = 0.08 + pulse * uRadius;
  float alpha = smoothstep(radius, radius - 0.05, dist);
  vec2 center = vec2(0.5 * aspect, 0.5);
  float depthFade = smoothstep(1.2, 0.08, length(uv - center));
  vec3 color = mix(vec3(0.08, 0.72, 0.98), vec3(0.38, 0.94, 0.85), pulse);
  gl_FragColor = vec4(color, alpha * depthFade * uOpacity);
}
`;

export interface DotMatrixProps {
  paused?: boolean;
  className?: string;
}

export function DotMatrix({ paused = false, className = '' }: DotMatrixProps) {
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
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    } catch {
      return undefined;
    }

    const dpr = getSafeDpr(1.5, 1.0);
    renderer.setPixelRatio(dpr);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uGridScale: { value: 36 },
      uMouseAmount: { value: 0.06 },
      uPulseSpeed: { value: 1.2 },
      uRadius: { value: 0.17 },
      uOpacity: { value: 0.72 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(geometry, material));

    const mouse = new THREE.Vector2();
    const target = new THREE.Vector2();
    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

    const onPointer = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      target.x = ((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1;
      target.y = -(((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 2 - 1);
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      renderer.setSize(bounds.width, bounds.height, false);
      uniforms.uResolution.value.set(bounds.width * dpr, bounds.height * dpr);
      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) * 0.001, 0.05);
      last = now;
      if (!pausedRef.current) elapsed += dt;
      mouse.lerp(target, 0.06);
      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.copy(mouse);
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
