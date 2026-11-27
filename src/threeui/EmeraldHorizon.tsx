/**
 * Adapted from ThreeUI Community — EmeraldHorizon (MIT License, github.com/MengTo/threeui).
 * Organic moving emerald shader glow rising from the horizon.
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
uniform float u_wave_scale;
uniform float u_variation;
uniform float u_glow;
uniform float u_vignette;
varying vec2 vUv;
float hash(float n) { return fract(sin(n) * 1e4); }
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), u);
}
void main() {
  vec2 st = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  float yPos = st.y;
  float wave1 = sin(st.x * 3.0 + u_time * 0.5) * 0.1 * u_wave_scale;
  float wave2 = sin(st.x * 5.0 - u_time * 0.3) * 0.05 * u_wave_scale;
  float combinedWave = wave1 + wave2;
  float intensity = smoothstep(0.52, -0.08, yPos + combinedWave);
  float variation = noise(st.x * 2.0 + u_time * 0.1) * 0.5 + 0.5;
  intensity *= variation * 1.45 * u_variation;
  vec3 color = vec3(0.012, 0.025, 0.024);
  vec3 glowColor1 = vec3(0.05, 0.8, 0.42);
  vec3 glowColor2 = vec3(0.06, 0.95, 0.72);
  vec3 finalGlow = mix(glowColor1, glowColor2, st.x + sin(u_time * 0.2) * 0.45);
  color += finalGlow * pow(intensity, 1.55) * 1.15 * u_glow;
  float vignette = mix(1.0, smoothstep(1.25, 0.42, length(st - vec2(0.5, 0.05))), u_vignette);
  color *= vignette;
  gl_FragColor = vec4(color, 1.0);
}
`;

export interface EmeraldHorizonProps {
  paused?: boolean;
  speed?: number;
  hue?: number;
  className?: string;
}

export function EmeraldHorizon({ paused = false, speed = 1, hue = 0, className = '' }: EmeraldHorizonProps) {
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
      renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false });
    } catch {
      return undefined;
    }

    const dpr = getSafeDpr(1.5, 1.0);
    renderer.setPixelRatio(dpr);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_wave_scale: { value: 1.0 },
      u_variation: { value: 1.05 },
      u_glow: { value: 1.05 },
      u_vignette: { value: 0.95 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();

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
      if (!pausedRef.current) elapsed += dt * speed;
      uniforms.u_time.value = elapsed;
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
    resize();
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [speed]);

  useEffect(() => {
    if (!paused) window.dispatchEvent(new Event('resize'));
  }, [paused]);

  return (
    <div ref={hostRef} className={`threeui-stage ${className}`.trim()} aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="threeui-canvas"
        style={hue ? { filter: `hue-rotate(${hue}deg)` } : undefined}
      />
    </div>
  );
}
