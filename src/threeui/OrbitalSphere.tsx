/**
 * Adapted from ThreeUI Community — OrbitalSphere (MIT License, github.com/MengTo/threeui).
 * Upgraded into a 100% GPU-driven AI Neural Routing Constellation:
 * - Soft radial optical cortex particles with travelling synaptic wavefronts & pointer lensing
 * - 48 geodesic fiber-optic pathways with live GPU data-packet photons racing between 26 hub nodes
 * - Holographic core + counter-rotating telemetry gimbal rings (zero per-frame CPU buffer updates)
 */
import * as THREE from 'three';
import type { HeroWorldInstance, HeroWorldUpdate } from './heroWorldTypes';

const CORTEX_VERT = `
attribute vec3 aColor;
attribute float aSeed;

uniform float uTime;
uniform float uPulse;
uniform float uWeight;
uniform float uPixelRatio;
uniform float uBaseSize;
uniform vec2 uPointer;

varying vec3 vColor;
varying float vGlow;

void main() {
  vec3 pos = position;
  vec3 dir = normalize(pos);

  // Travelling synaptic routing wave across the cortex
  vec3 waveAxis = normalize(vec3(sin(uTime * 0.42), cos(uTime * 0.31) * 0.65, cos(uTime * 0.42)));
  float wave = sin(dot(dir, waveAxis) * 5.2 - uTime * 2.8 + aSeed * 1.8);
  float firing = smoothstep(0.35, 0.98, wave);

  // Radial pulse shockwave + entrance scale warp
  float shock = sin(dir.y * 7.0 - uPulse * 9.0) * uPulse * 0.085;
  float warpScale = mix(0.78, 1.0, uWeight) + firing * 0.032 + uPulse * 0.09 + shock;
  pos *= warpScale;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

  // Subtle screen-space magnetic pull toward pointer
  vec4 clipPos = projectionMatrix * mvPosition;
  vec2 ndc = clipPos.xy / max(0.0001, clipPos.w);
  float ptrDist = length(ndc - vec2(uPointer.x, -uPointer.y));
  float ptrInfluence = smoothstep(0.65, 0.0, ptrDist);
  mvPosition.xy += normalize(vec2(uPointer.x, -uPointer.y) - ndc + vec2(0.0001)) * ptrInfluence * 0.12;
  mvPosition.z += ptrInfluence * 0.18;

  gl_Position = projectionMatrix * mvPosition;

  float sizeBoost = 1.0 + firing * 0.72 + ptrInfluence * 0.65 + uPulse * 0.8;
  gl_PointSize = uBaseSize * sizeBoost * uPixelRatio * (5.4 / max(1.2, -mvPosition.z));

  vec3 hotCyan = vec3(0.55, 0.99, 0.92);
  vColor = mix(aColor, hotCyan, firing * 0.68 + ptrInfluence * 0.45 + uPulse * 0.35);
  vGlow = (0.62 + firing * 0.38 + ptrInfluence * 0.3) * uWeight;
}
`;

const CORTEX_FRAG = `
varying vec3 vColor;
varying float vGlow;

void main() {
  vec2 d = gl_PointCoord - vec2(0.5);
  float r2 = dot(d, d);
  if (r2 > 0.25) discard;
  float core = exp(-r2 * 15.0);
  float halo = smoothstep(0.25, 0.0, r2) * 0.55;
  float alpha = (core + halo) * vGlow;
  gl_FragColor = vec4(vColor * (0.75 + core * 0.85), alpha);
}
`;

const ARC_VERT = `
attribute float aProgress;
attribute float aSeed;
attribute vec3 aColor;

varying float vProgress;
varying float vSeed;
varying vec3 vColor;

void main() {
  vProgress = aProgress;
  vSeed = aSeed;
  vColor = aColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ARC_FRAG = `
uniform float uTime;
uniform float uPulse;
uniform float uWeight;

varying float vProgress;
varying float vSeed;
varying vec3 vColor;

void main() {
  // Base fiber-optic filament + two racing synaptic data packets with comet tails
  float speed = 0.52 + fract(vSeed * 7.13) * 0.48;
  float head1 = fract(uTime * speed + vSeed);
  float dist1 = fract(head1 - vProgress);
  float packet1 = smoothstep(0.24, 0.0, dist1) * step(dist1, 0.24);

  float head2 = fract(head1 + 0.5);
  float dist2 = fract(head2 - vProgress);
  float packet2 = smoothstep(0.16, 0.0, dist2) * step(dist2, 0.16) * 0.65;

  float endFade = sin(vProgress * 3.14159265);
  float baseLine = 0.16 + uPulse * 0.22;
  float packetGlow = (packet1 + packet2) * (1.15 + uPulse * 1.1);

  vec3 col = mix(vColor, vec3(0.88, 1.0, 0.98), clamp(packet1 * 0.85, 0.0, 1.0));
  float alpha = clamp((baseLine + packetGlow) * endFade, 0.0, 1.0) * uWeight;
  gl_FragColor = vec4(col * (0.8 + packetGlow * 0.9), alpha);
}
`;

export function createOrbitalSphereWorld(compact: boolean, pixelRatio: number): HeroWorldInstance {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const disposables: { dispose: () => void }[] = [];

  const radius = 2.18;
  const rawCount = compact ? 5600 : 11200;
  const tempPos = new Float32Array(rawCount * 3);
  const tempCol = new Float32Array(rawCount * 3);
  const tempSeed = new Float32Array(rawCount);

  // Pure numeric RGB interpolation — zero THREE.Color heap allocations
  let valid = 0;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < rawCount; i += 1) {
    const yNorm = 1 - (i / (rawCount - 1)) * 2;
    const radial = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = golden * i;
    const x = Math.cos(theta) * radial * radius;
    const y = yNorm * radius;
    const z = Math.sin(theta) * radial * radius;

    const noise =
      Math.sin(x * 3.4) * Math.cos(y * 3.4) * Math.sin(z * 3.4) + Math.cos((x + z) * 4.8) * 0.36;
    if (noise <= -0.14) continue;

    const distort = 1 + noise * 0.105;
    const o3 = valid * 3;
    tempPos[o3] = x * distort;
    tempPos[o3 + 1] = y * distort;
    tempPos[o3 + 2] = z * distort;

    // Gradient: deep indigo (#2e2a78) -> violet (#a78bfa) -> bright cyan (#5eead4)
    if (noise > 0.42) {
      const k = Math.min(1, (noise - 0.42) / 0.65);
      tempCol[o3] = 0.655 + (0.369 - 0.655) * k;
      tempCol[o3 + 1] = 0.545 + (0.918 - 0.545) * k;
      tempCol[o3 + 2] = 0.98 + (0.831 - 0.98) * k;
    } else {
      const k = Math.max(0, (noise + 0.14) / 0.56);
      tempCol[o3] = 0.18 + (0.655 - 0.18) * k;
      tempCol[o3 + 1] = 0.22 + (0.545 - 0.22) * k;
      tempCol[o3 + 2] = 0.56 + (0.98 - 0.56) * k;
    }

    tempSeed[valid] = (i * 0.6180339887) % 1;
    valid += 1;
  }

  const cortexGeo = new THREE.BufferGeometry();
  cortexGeo.setAttribute('position', new THREE.BufferAttribute(tempPos.subarray(0, valid * 3), 3));
  cortexGeo.setAttribute('aColor', new THREE.BufferAttribute(tempCol.subarray(0, valid * 3), 3));
  cortexGeo.setAttribute('aSeed', new THREE.BufferAttribute(tempSeed.subarray(0, valid), 1));
  disposables.push(cortexGeo);

  const cortexUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
    uPixelRatio: { value: pixelRatio },
    uBaseSize: { value: compact ? 4.4 : 3.7 },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };

  const cortexMat = new THREE.ShaderMaterial({
    uniforms: cortexUniforms,
    vertexShader: CORTEX_VERT,
    fragmentShader: CORTEX_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(cortexMat);
  rootGroup.add(new THREE.Points(cortexGeo, cortexMat));

  // Inner AI Singularity Core Glow
  const coreGeo = new THREE.SphereGeometry(radius * 0.52, 24, 24);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x0d9488,
    transparent: true,
    opacity: 0.11,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  disposables.push(coreGeo, coreMat);
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  rootGroup.add(coreMesh);

  // 26 Neural Hub Nodes + Merged Geodesic Synaptic Fiber-Optic Arcs (1 draw call for all arcs!)
  const hubCount = compact ? 18 : 26;
  const hubs: THREE.Vector3[] = [];
  const hubPositions = new Float32Array(hubCount * 3);
  const hubColors = new Float32Array(hubCount * 3);
  const hubSeeds = new Float32Array(hubCount);

  for (let i = 0; i < hubCount; i += 1) {
    const yNorm = 1 - ((i + 0.5) / hubCount) * 2;
    const r = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const th = golden * i * 11.0;
    const v = new THREE.Vector3(Math.cos(th) * r, yNorm, Math.sin(th) * r).multiplyScalar(radius * 1.045);
    hubs.push(v);
    hubPositions[i * 3] = v.x;
    hubPositions[i * 3 + 1] = v.y;
    hubPositions[i * 3 + 2] = v.z;
    const isCyan = i % 3 !== 0;
    hubColors[i * 3] = isCyan ? 0.37 : 0.75;
    hubColors[i * 3 + 1] = isCyan ? 0.95 : 0.62;
    hubColors[i * 3 + 2] = isCyan ? 0.86 : 1.0;
    hubSeeds[i] = i / hubCount;
  }

  const hubGeo = new THREE.BufferGeometry();
  hubGeo.setAttribute('position', new THREE.BufferAttribute(hubPositions, 3));
  hubGeo.setAttribute('aColor', new THREE.BufferAttribute(hubColors, 3));
  hubGeo.setAttribute('aSeed', new THREE.BufferAttribute(hubSeeds, 1));
  const hubMat = cortexMat.clone();
  hubMat.uniforms = {
    ...cortexUniforms,
    uBaseSize: { value: compact ? 13.0 : 12.0 },
  };
  disposables.push(hubGeo, hubMat);
  rootGroup.add(new THREE.Points(hubGeo, hubMat));

  // Connect each hub to its 2 nearest neighbors with arched fiber-optic pathways
  const arcSegments = 22;
  const pairs: [number, number][] = [];
  const pairSet = new Set<string>();
  for (let i = 0; i < hubCount; i += 1) {
    const dists = hubs
      .map((h, j) => ({ j, d: h.distanceTo(hubs[i]) }))
      .filter((item) => item.j !== i && item.d < radius * 1.45)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const { j } of dists) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!pairSet.has(key)) {
        pairSet.add(key);
        pairs.push([i, j]);
      }
    }
  }

  const totalArcVerts = pairs.length * arcSegments * 2;
  const arcPos = new Float32Array(totalArcVerts * 3);
  const arcProg = new Float32Array(totalArcVerts);
  const arcSeed = new Float32Array(totalArcVerts);
  const arcCol = new Float32Array(totalArcVerts * 3);

  let ptr = 0;
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const mid = new THREE.Vector3();

  pairs.forEach(([ia, ib], pIdx) => {
    const a = hubs[ia];
    const b = hubs[ib];
    const archHeight = radius * (1.16 + (pIdx % 4) * 0.045);
    mid.copy(a).add(b).multiplyScalar(0.5).normalize().multiplyScalar(archHeight);
    const seed = ((pIdx * 0.3719) % 1 + 1) % 1;
    const cyan = pIdx % 3 !== 0;
    const cr = cyan ? 0.37 : 0.68;
    const cg = cyan ? 0.92 : 0.55;
    const cb = cyan ? 0.84 : 0.99;

    const evalCurve = (t: number, out: THREE.Vector3) => {
      const it = 1 - t;
      out.set(
        it * it * a.x + 2 * it * t * mid.x + t * t * b.x,
        it * it * a.y + 2 * it * t * mid.y + t * t * b.y,
        it * it * a.z + 2 * it * t * mid.z + t * t * b.z,
      );
    };

    for (let s = 0; s < arcSegments; s += 1) {
      const t0 = s / arcSegments;
      const t1 = (s + 1) / arcSegments;
      evalCurve(t0, tmpA);
      evalCurve(t1, tmpB);

      arcPos[ptr * 3] = tmpA.x;
      arcPos[ptr * 3 + 1] = tmpA.y;
      arcPos[ptr * 3 + 2] = tmpA.z;
      arcProg[ptr] = t0;
      arcSeed[ptr] = seed;
      arcCol[ptr * 3] = cr;
      arcCol[ptr * 3 + 1] = cg;
      arcCol[ptr * 3 + 2] = cb;
      ptr += 1;

      arcPos[ptr * 3] = tmpB.x;
      arcPos[ptr * 3 + 1] = tmpB.y;
      arcPos[ptr * 3 + 2] = tmpB.z;
      arcProg[ptr] = t1;
      arcSeed[ptr] = seed;
      arcCol[ptr * 3] = cr;
      arcCol[ptr * 3 + 1] = cg;
      arcCol[ptr * 3 + 2] = cb;
      ptr += 1;
    }
  });

  const arcGeo = new THREE.BufferGeometry();
  arcGeo.setAttribute('position', new THREE.BufferAttribute(arcPos, 3));
  arcGeo.setAttribute('aProgress', new THREE.BufferAttribute(arcProg, 1));
  arcGeo.setAttribute('aSeed', new THREE.BufferAttribute(arcSeed, 1));
  arcGeo.setAttribute('aColor', new THREE.BufferAttribute(arcCol, 3));

  const arcUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
  };
  const arcMat = new THREE.ShaderMaterial({
    uniforms: arcUniforms,
    vertexShader: ARC_VERT,
    fragmentShader: ARC_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(arcGeo, arcMat);
  rootGroup.add(new THREE.LineSegments(arcGeo, arcMat));

  // 3 Counter-Rotating Precision Telemetry Gimbal Rings
  const gimbals: THREE.Line[] = [];
  const gimbalMats: THREE.LineBasicMaterial[] = [];
  for (let i = 0; i < 3; i += 1) {
    const pts: number[] = [];
    const r = radius * (1.19 + i * 0.085);
    const segs = 128;
    for (let s = 0; s <= segs; s += 1) {
      const ang = (s / segs) * Math.PI * 2;
      pts.push(Math.cos(ang) * r, Math.sin(ang) * r, 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = new THREE.LineBasicMaterial({
      color: i === 1 ? 0xa78bfa : 0x5eead4,
      transparent: true,
      opacity: i === 0 ? 0.34 : 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(g, m);
    gimbalMats.push(m);
    const ring = new THREE.Line(g, m);
    ring.rotation.set(0.55 + i * 0.85, 0.35 + i * 1.05, i * 0.4);
    rootGroup.add(ring);
    gimbals.push(ring);
  }

  let basePosX = 1.85;
  let basePosY = 0.05;
  let basePosZ = -1.55;
  let responsiveScale = 1.18;

  const resize = (width: number, height: number) => {
    camera.aspect = Math.max(1, width) / Math.max(1, height);
    camera.updateProjectionMatrix();
    if (width >= 1024) {
      basePosX = 1.82;
      basePosY = 0.04;
      basePosZ = -1.55;
      responsiveScale = 1.18;
      camera.position.z = 5.35;
    } else if (width >= 768) {
      basePosX = 0.85;
      basePosY = -0.14;
      basePosZ = -2.15;
      responsiveScale = 1.02;
      camera.position.z = 5.85;
    } else {
      basePosX = 0;
      basePosY = -0.32;
      basePosZ = -2.75;
      responsiveScale = 0.92;
      camera.position.z = 6.25;
    }
    rootGroup.position.set(basePosX, basePosY, basePosZ);
  };

  let rotY = 0.35;
  let rotX = 0.12;

  const update = ({ time, dt, weight, pulse, ptrX, ptrY, paused }: HeroWorldUpdate) => {
    const speed = 1 + pulse * 2.8;
    if (!paused) {
      rotY += dt * 0.15 * speed;
      rotX = Math.sin(time * 0.28) * 0.11;
      gimbals[0].rotation.z += dt * 0.22 * speed;
      gimbals[1].rotation.z -= dt * 0.17 * speed;
      gimbals[2].rotation.x += dt * 0.14 * speed;
    }

    rootGroup.rotation.y = rotY + ptrX * 0.22;
    rootGroup.rotation.x = rotX + ptrY * 0.16;
    rootGroup.position.x = basePosX + ptrX * 0.26;
    rootGroup.position.y = basePosY - ptrY * 0.2;

    const transitionScale = responsiveScale * (0.86 + 0.14 * weight) * (1 + Math.sin(pulse * Math.PI) * 0.08);
    rootGroup.scale.setScalar(transitionScale);

    cortexUniforms.uTime.value = time;
    cortexUniforms.uPulse.value = pulse;
    cortexUniforms.uWeight.value = weight;
    cortexUniforms.uPointer.value.set(ptrX, ptrY);

    hubMat.uniforms.uTime.value = time;
    hubMat.uniforms.uPulse.value = pulse;
    hubMat.uniforms.uWeight.value = weight;
    hubMat.uniforms.uPointer.value.set(ptrX, ptrY);

    arcUniforms.uTime.value = time;
    arcUniforms.uPulse.value = pulse;
    arcUniforms.uWeight.value = weight;

    coreMat.opacity = (0.1 + pulse * 0.16) * weight;
    gimbalMats[0].opacity = (0.32 + pulse * 0.32) * weight;
    gimbalMats[1].opacity = (0.22 + pulse * 0.28) * weight;
    gimbalMats[2].opacity = (0.16 + pulse * 0.24) * weight;
  };

  const dispose = () => {
    for (const item of disposables) item.dispose();
  };

  return { scene, camera, resize, update, dispose };
}
