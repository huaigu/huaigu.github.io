/**
 * Adapted from ThreeUI Community — OrbitalSphere (MIT License, github.com/MengTo/threeui).
 * Enhanced with pointer parallax, pulse shockwave resonance, global pause, and mobile particle scaling.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getSafeDpr, isCompactViewport } from './useRuntimeGuards';

export interface OrbitalSphereProps {
  paused?: boolean;
  pulseTick?: number;
  speed?: number;
  hue?: number;
  className?: string;
}

export function OrbitalSphere({
  paused = false,
  pulseTick = 0,
  speed = 1,
  hue = 0,
  className = '',
}: OrbitalSphereProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const speedRef = useRef(speed);
  const pulseEnergyRef = useRef(0);

  pausedRef.current = paused;
  speedRef.current = speed;

  useEffect(() => {
    if (pulseTick > 0) {
      pulseEnergyRef.current = 1.0;
    }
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    const compact = isCompactViewport();
    const radius = 2.25;
    const particleCount = compact ? 7200 : 15000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Emerald-to-violet signal palette matching Obsidian Signal
    const colorBright = new THREE.Color(0x5eead4);
    const colorMid = new THREE.Color(0xa78bfa);
    const colorDim = new THREE.Color(0x312e81);

    let validIndex = 0;
    for (let index = 0; index < particleCount; index += 1) {
      const phi = Math.acos(-1 + (2 * index) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      const noise = Math.sin(x * 3.5) * Math.cos(y * 3.5) * Math.sin(z * 3.5) + Math.cos(x * 6) * 0.4;
      if (noise <= -0.1) continue;

      const distortion = 1 + noise * 0.11;
      positions[validIndex * 3] = x * distortion;
      positions[validIndex * 3 + 1] = y * distortion;
      positions[validIndex * 3 + 2] = z * distortion;

      const mixedColor =
        noise > 0.55
          ? colorMid.clone().lerp(colorBright, 0.72)
          : colorDim.clone().lerp(colorMid, noise > 0.15 ? 0.75 : 0.3);
      colors[validIndex * 3] = mixedColor.r;
      colors[validIndex * 3 + 1] = mixedColor.g;
      colors[validIndex * 3 + 2] = mixedColor.b;
      validIndex += 1;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions.slice(0, validIndex * 3), 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors.slice(0, validIndex * 3), 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: compact ? 0.028 : 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    networkGroup.add(new THREE.Points(particleGeometry, particleMaterial));

    const orbitMaterial = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
    });

    const orbitGeometries: THREE.BufferGeometry[] = [];
    const nodeGeometries: THREE.BufferGeometry[] = [];
    const nodeMaterials: THREE.Material[] = [];
    const haloMaterials: THREE.MeshBasicMaterial[] = [];
    const orbits: THREE.Line[] = [];

    for (let index = 0; index < 6; index += 1) {
      const geometry = new THREE.BufferGeometry();
      const points: number[] = [];
      const orbitRadius = radius * (1.08 + ((index * 0.037) % 0.22));
      for (let pt = 0; pt <= 90; pt += 1) {
        const angle = (pt / 90) * Math.PI * 2;
        points.push(Math.cos(angle) * orbitRadius, Math.sin(angle) * orbitRadius, Math.sin(angle * 4) * 0.1);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
      orbitGeometries.push(geometry);

      const line = new THREE.Line(geometry, orbitMaterial);
      line.rotation.x = index * 0.85 + 0.4;
      line.rotation.y = index * 1.12;
      networkGroup.add(line);
      orbits.push(line);

      if (index % 2 !== 0) {
        const nodeGeometry = new THREE.SphereGeometry(0.032, 16, 16);
        const nodeMaterial = new THREE.MeshBasicMaterial({ color: index === 1 ? 0x5eead4 : 0xc084fc });
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        const angle = index * 2.1;
        node.position.set(Math.cos(angle) * orbitRadius, Math.sin(angle) * orbitRadius, 0);
        line.add(node);

        const haloGeometry = new THREE.SphereGeometry(0.1, 16, 16);
        const haloMaterial = new THREE.MeshBasicMaterial({
          color: index === 1 ? 0x2dd4bf : 0xa855f7,
          transparent: true,
          opacity: 0.26,
          blending: THREE.AdditiveBlending,
        });
        const halo = new THREE.Mesh(haloGeometry, haloMaterial);
        node.add(halo);

        nodeGeometries.push(nodeGeometry, haloGeometry);
        nodeMaterials.push(nodeMaterial, haloMaterial);
        haloMaterials.push(haloMaterial);
      }
    }

    let responsiveScale = 1;
    let basePosX = 0;
    let basePosY = 0;
    let basePosZ = -2;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);

      if (width >= 1024) {
        basePosX = 1.85;
        basePosY = 0.05;
        basePosZ = -1.6;
        responsiveScale = 1.18;
        camera.position.z = 5.4;
      } else if (width >= 768) {
        basePosX = 0.9;
        basePosY = -0.15;
        basePosZ = -2.2;
        responsiveScale = 1.02;
        camera.position.z = 5.9;
      } else {
        basePosX = 0;
        basePosY = -0.35;
        basePosZ = -2.8;
        responsiveScale = 0.92;
        camera.position.z = 6.3;
      }
      networkGroup.position.set(basePosX, basePosY, basePosZ);
      networkGroup.scale.setScalar(responsiveScale);
      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetPtrX = nx;
      targetPtrY = ny;
    };

    const renderFrame = () => {
      frame = 0;
      const pulse = pulseEnergyRef.current;
      if (pulse > 0.002) {
        pulseEnergyRef.current *= 0.945;
      } else {
        pulseEnergyRef.current = 0;
      }

      ptrX += (targetPtrX - ptrX) * 0.04;
      ptrY += (targetPtrY - ptrY) * 0.04;

      const s = speedRef.current * (1 + pulse * 3.2);
      const pulseBoost = 1 + Math.sin(pulse * Math.PI) * 0.14;

      if (!pausedRef.current) {
        networkGroup.rotation.y += 0.0014 * s;
        networkGroup.rotation.x += 0.00045 * s;
        orbits.forEach((line, index) => {
          line.rotation.z += 0.0009 * s * (index % 2 === 0 ? 1 : -1);
        });
      }

      networkGroup.position.x = basePosX + ptrX * 0.28;
      networkGroup.position.y = basePosY - ptrY * 0.22;
      networkGroup.scale.setScalar(responsiveScale * pulseBoost);

      particleMaterial.opacity = Math.min(1, 0.85 + pulse * 0.15);
      orbitMaterial.opacity = Math.min(0.75, 0.28 + pulse * 0.42);
      haloMaterials.forEach((mat) => {
        mat.opacity = Math.min(0.7, 0.26 + pulse * 0.35);
      });

      renderer.render(scene, camera);

      if (visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(renderFrame);
      }
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(renderFrame);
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
      particleGeometry.dispose();
      particleMaterial.dispose();
      orbitMaterial.dispose();
      orbitGeometries.forEach((g) => g.dispose());
      nodeGeometries.forEach((g) => g.dispose());
      nodeMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  // Re-trigger render loop if unpaused
  useEffect(() => {
    if (!paused && canvasRef.current) {
      window.dispatchEvent(new Event('resize'));
    }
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
