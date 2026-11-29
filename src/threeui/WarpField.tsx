/**
 * Adapted from ThreeUI Community — WarpField (MIT License, github.com/MengTo/threeui).
 * Re-engineered into a 100% GPU-driven Multiplayer Synth-Grid Hyper-Arena:
 * - Zero per-frame CPU vertex buffer loops or uploads (all streak & gate motion in vertex shaders)
 * - Streaming perspective neon synth-grid floor/ceiling + hexagonal speed-gates + banking camera
 */
import * as THREE from 'three';
import type { HeroWorldInstance, HeroWorldUpdate } from './heroWorldTypes';

const STREAK_VERT = `
attribute vec2 aXY;
attribute float aBaseZ;
attribute float aLen;
attribute float aSpeed;
attribute float aEnd;
attribute vec3 aColor;

uniform float uTravel;
uniform float uPulse;
uniform float uWeight;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float zHead = mod(aBaseZ + uTravel * aSpeed, 2000.0) - 1820.0;
  float stretch = aLen * (1.0 + uPulse * 1.75);
  float z = zHead - aEnd * stretch;

  // Subtle spiral twist in deep tunnel
  float twist = z * 0.00045;
  float ca = cos(twist), sa = sin(twist);
  vec2 xy = vec2(ca * aXY.x - sa * aXY.y, sa * aXY.x + ca * aXY.y);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(xy, z, 1.0);

  float depthFade = smoothstep(-1820.0, -450.0, zHead) * smoothstep(180.0, -40.0, zHead);
  float tailFade = 1.0 - aEnd * 0.78;
  vColor = mix(aColor, vec3(1.0, 0.96, 0.84), (1.0 - aEnd) * (0.35 + uPulse * 0.45));
  vAlpha = depthFade * tailFade * (0.85 + uPulse * 0.25) * uWeight;
}
`;

const STREAK_FRAG = `
varying vec3 vColor;
varying float vAlpha;

void main() {
  gl_FragColor = vec4(vColor, vAlpha);
}
`;

const GATE_VERT = `
attribute float aGateZ;
attribute vec3 aColor;

uniform float uTravel;
uniform float uPulse;
uniform float uWeight;
uniform float uTime;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float z = mod(aGateZ + uTravel * 460.0, 1680.0) - 1520.0;
  float ang = z * 0.0007 + uTime * 0.18;
  float ca = cos(ang), sa = sin(ang);
  vec2 xy = vec2(ca * position.x - sa * position.y, sa * position.x + ca * position.y);
  float scale = 1.0 + uPulse * 0.12;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(xy * scale, z, 1.0);

  float depthFade = smoothstep(-1520.0, -520.0, z) * smoothstep(160.0, -60.0, z);
  vColor = aColor;
  vAlpha = depthFade * (0.48 + uPulse * 0.42) * uWeight;
}
`;

const GRID_VERT = `
varying vec2 vWorldXZ;
varying float vDist;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldXZ = world.xz;
  vDist = -world.z;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const GRID_FRAG = `
uniform float uTravel;
uniform float uPulse;
uniform float uWeight;
uniform float uTime;

varying vec2 vWorldXZ;
varying float vDist;

void main() {
  vec2 coord = vec2(vWorldXZ.x * 0.018, (vWorldXZ.y + uTravel * 460.0) * 0.012);
  vec2 grid = abs(fract(coord - 0.5) - 0.5);
  vec2 fw = fwidth(coord) * 1.35;
  vec2 line = 1.0 - smoothstep(vec2(0.0), fw, grid);
  float mask = max(line.x, line.y);

  // Fade away toward left copy column & distant horizon
  float zFade = exp(-max(0.0, vDist) * 0.00145) * smoothstep(20.0, 140.0, vDist);
  float xFade = exp(-abs(vWorldXZ.x - 95.0) * 0.0024);

  // Synchronized arena beat wave racing down the grid
  float wave = 0.5 + 0.5 * sin(vDist * 0.012 - uTime * 3.6);
  vec3 amber = vec3(0.984, 0.749, 0.141);
  vec3 cyan = vec3(0.369, 0.918, 0.831);
  vec3 violet = vec3(0.655, 0.545, 0.98);
  vec3 col = mix(amber, cyan, smoothstep(-160.0, 260.0, vWorldXZ.x));
  col = mix(col, violet, wave * 0.28);

  float alpha = mask * zFade * xFade * (0.56 + uPulse * 0.38 + wave * 0.18) * uWeight;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col * (1.15 + uPulse * 0.55), alpha);
}
`;

export function createWarpFieldWorld(compact: boolean): HeroWorldInstance {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, 1, 0.5, 2200);
  camera.position.set(0, 0, 0);

  const arenaGroup = new THREE.Group();
  scene.add(arenaGroup);

  const disposables: { dispose: () => void }[] = [];

  // 1. Streaming Synth-Grid Floor & Ceiling Planes (2 ultra-light quad draw calls)
  const gridUniforms = {
    uTravel: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
    uTime: { value: 0 },
  };

  const gridGeo = new THREE.PlaneGeometry(1600, 1700, 1, 1);
  gridGeo.rotateX(-Math.PI * 0.5);
  const gridMat = new THREE.ShaderMaterial({
    uniforms: gridUniforms,
    vertexShader: GRID_VERT,
    fragmentShader: GRID_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  disposables.push(gridGeo, gridMat);

  const floorGrid = new THREE.Mesh(gridGeo, gridMat);
  floorGrid.position.set(110, -145, -820);
  arenaGroup.add(floorGrid);

  const ceilingGrid = new THREE.Mesh(gridGeo, gridMat);
  ceilingGrid.position.set(110, 165, -820);
  arenaGroup.add(ceilingGrid);

  // 2. GPU Hyper-Velocity Light Streaks (1 draw call, zero CPU updates!)
  const streakCount = compact ? 340 : 680;
  const dummyPos = new Float32Array(streakCount * 6);
  const aXY = new Float32Array(streakCount * 4);
  const aBaseZ = new Float32Array(streakCount * 2);
  const aLen = new Float32Array(streakCount * 2);
  const aSpeed = new Float32Array(streakCount * 2);
  const aEnd = new Float32Array(streakCount * 2);
  const aColor = new Float32Array(streakCount * 6);

  // Amber-gold + cyan + violet + white multiplayer palette
  const palette: [number, number, number][] = [
    [0.984, 0.749, 0.141], // #fbbf24 amber
    [0.369, 0.918, 0.831], // #5eead4 cyan
    [0.992, 0.898, 0.541], // #fde68a warm gold
    [0.655, 0.545, 0.98],  // #a78bfa violet
    [0.22, 0.74, 0.97],    // #38bdf8 electric sky
  ];

  for (let i = 0; i < streakCount; i += 1) {
    // Deterministic Halton-like distribution so build is reproducible & clump-free
    const r1 = ((i * 0.6180339887) % 1 + 1) % 1;
    const r2 = ((i * 0.3819660113) % 1 + 1) % 1;
    const r3 = ((i * 0.7548776662) % 1 + 1) % 1;

    const angle = r1 * Math.PI * 2;
    const rad = 52 + r2 * 540;
    const x = Math.cos(angle) * rad + 95;
    const y = Math.sin(angle) * rad * 0.72;
    const baseZ = r3 * 2000;
    const len = 85 + ((i * 29) % 195);
    const speed = 420 + ((i * 17) % 340);
    const [cr, cg, cb] = palette[i % palette.length];

    // Vertex 0 (head) & Vertex 1 (tail)
    for (let end = 0; end < 2; end += 1) {
      const idx = i * 2 + end;
      aXY[idx * 2] = x;
      aXY[idx * 2 + 1] = y;
      aBaseZ[idx] = baseZ;
      aLen[idx] = len;
      aSpeed[idx] = speed;
      aEnd[idx] = end;
      aColor[idx * 3] = cr;
      aColor[idx * 3 + 1] = cg;
      aColor[idx * 3 + 2] = cb;
    }
  }

  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(dummyPos, 3));
  streakGeo.setAttribute('aXY', new THREE.BufferAttribute(aXY, 2));
  streakGeo.setAttribute('aBaseZ', new THREE.BufferAttribute(aBaseZ, 1));
  streakGeo.setAttribute('aLen', new THREE.BufferAttribute(aLen, 1));
  streakGeo.setAttribute('aSpeed', new THREE.BufferAttribute(aSpeed, 1));
  streakGeo.setAttribute('aEnd', new THREE.BufferAttribute(aEnd, 1));
  streakGeo.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));

  const streakUniforms = {
    uTravel: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
  };
  const streakMat = new THREE.ShaderMaterial({
    uniforms: streakUniforms,
    vertexShader: STREAK_VERT,
    fragmentShader: STREAK_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(streakGeo, streakMat);
  const streaks = new THREE.LineSegments(streakGeo, streakMat);
  streaks.frustumCulled = false;
  arenaGroup.add(streaks);

  // 3. 8 Concentric Hexagonal Multiplayer Speed-Gates (merged into 1 draw call!)
  const gateCount = 8;
  const sides = 6;
  const gateVertCount = gateCount * sides * 2;
  const gatePos = new Float32Array(gateVertCount * 3);
  const gateZAttr = new Float32Array(gateVertCount);
  const gateColAttr = new Float32Array(gateVertCount * 3);

  let gPtr = 0;
  for (let g = 0; g < gateCount; g += 1) {
    const zOffset = (g / gateCount) * 1680;
    const gateRadius = 155;
    const isGold = g % 2 === 0;
    const cr = isGold ? 0.984 : 0.369;
    const cg = isGold ? 0.749 : 0.918;
    const cb = isGold ? 0.141 : 0.831;

    for (let s = 0; s < sides; s += 1) {
      const a0 = (s / sides) * Math.PI * 2;
      const a1 = ((s + 1) / sides) * Math.PI * 2;
      const x0 = Math.cos(a0) * gateRadius;
      const y0 = Math.sin(a0) * gateRadius * 0.78;
      const x1 = Math.cos(a1) * gateRadius;
      const y1 = Math.sin(a1) * gateRadius * 0.78;

      gatePos[gPtr * 3] = x0;
      gatePos[gPtr * 3 + 1] = y0;
      gatePos[gPtr * 3 + 2] = 0;
      gateZAttr[gPtr] = zOffset;
      gateColAttr[gPtr * 3] = cr;
      gateColAttr[gPtr * 3 + 1] = cg;
      gateColAttr[gPtr * 3 + 2] = cb;
      gPtr += 1;

      gatePos[gPtr * 3] = x1;
      gatePos[gPtr * 3 + 1] = y1;
      gatePos[gPtr * 3 + 2] = 0;
      gateZAttr[gPtr] = zOffset;
      gateColAttr[gPtr * 3] = cr;
      gateColAttr[gPtr * 3 + 1] = cg;
      gateColAttr[gPtr * 3 + 2] = cb;
      gPtr += 1;
    }
  }

  const gateGeo = new THREE.BufferGeometry();
  gateGeo.setAttribute('position', new THREE.BufferAttribute(gatePos, 3));
  gateGeo.setAttribute('aGateZ', new THREE.BufferAttribute(gateZAttr, 1));
  gateGeo.setAttribute('aColor', new THREE.BufferAttribute(gateColAttr, 3));

  const gateUniforms = {
    uTravel: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
    uTime: { value: 0 },
  };
  const gateMat = new THREE.ShaderMaterial({
    uniforms: gateUniforms,
    vertexShader: GATE_VERT,
    fragmentShader: STREAK_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(gateGeo, gateMat);
  const gates = new THREE.LineSegments(gateGeo, gateMat);
  gates.position.set(115, 6, 0);
  gates.frustumCulled = false;
  arenaGroup.add(gates);

  // 4. Distant Horizon Arena Portal Beacon
  const beaconGeo = new THREE.RingGeometry(48, 56, 48);
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const haloGeo = new THREE.CircleGeometry(135, 36);
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  disposables.push(beaconGeo, beaconMat, haloGeo, haloMat);

  const beacon = new THREE.Mesh(beaconGeo, beaconMat);
  beacon.position.set(115, 6, -980);
  arenaGroup.add(beacon);

  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.set(115, 6, -990);
  arenaGroup.add(halo);

  let focalX = 115;
  let travel = 0;

  const resize = (width: number, height: number) => {
    camera.aspect = Math.max(1, width) / Math.max(1, height);
    camera.updateProjectionMatrix();
    focalX = width >= 1024 ? 125 : width >= 768 ? 55 : 0;
    gates.position.x = focalX;
    beacon.position.x = focalX;
    halo.position.x = focalX;
    floorGrid.position.x = focalX;
    ceilingGrid.position.x = focalX;
  };

  const update = ({ time, dt, weight, pulse, ptrX, ptrY, paused }: HeroWorldUpdate) => {
    if (!paused) {
      travel += dt * (0.95 + pulse * 2.65);
    }

    // Dynamic pilot banking & FOV hyper-warp
    const targetFov = 72 + pulse * 11 + (1 - weight) * 14;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    camera.position.x = ptrX * 36;
    camera.position.y = -ptrY * 24;
    camera.lookAt(focalX * 0.65, 4, -520);
    camera.rotation.z = -ptrX * 0.11;

    gridUniforms.uTravel.value = travel;
    gridUniforms.uPulse.value = pulse;
    gridUniforms.uWeight.value = weight;
    gridUniforms.uTime.value = time;

    streakUniforms.uTravel.value = travel;
    streakUniforms.uPulse.value = pulse;
    streakUniforms.uWeight.value = weight;

    gateUniforms.uTravel.value = travel;
    gateUniforms.uPulse.value = pulse;
    gateUniforms.uWeight.value = weight;
    gateUniforms.uTime.value = time;

    const beaconScale = 1 + Math.sin(time * 2.4) * 0.05 + pulse * 0.25;
    beacon.scale.setScalar(beaconScale);
    beaconMat.opacity = (0.42 + pulse * 0.45) * weight;
    haloMat.opacity = (0.075 + pulse * 0.14) * weight;
  };

  const dispose = () => {
    for (const item of disposables) item.dispose();
  };

  return { scene, camera, resize, update, dispose };
}
