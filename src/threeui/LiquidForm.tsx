/**
 * Adapted from ThreeUI Community — LiquidForm (MIT License, github.com/MengTo/threeui).
 * Re-engineered into an ultra-fast Zero-Knowledge / FHE Cryptographic Chrome Vault:
 * - Localized 3D billboard + analytical bounding-sphere cull (~10x lower fragment ALU cost)
 * - 3D Gyroid cryptographic lattice SDF with glowing violet/cyan ciphertext veins & 4-tap normals
 * - Hardware-occluded 3D hexagonal cipher shield rings & orbiting encrypted shards
 */
import * as THREE from 'three';
import type { HeroWorldInstance, HeroWorldUpdate } from './heroWorldTypes';

const VAULT_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const VAULT_FRAG = `
precision highp float;

uniform float uTime;
uniform float uPulse;
uniform float uWeight;
uniform vec2 uMouse;

varying vec2 vUv;

#define MAX_STEPS 36
#define SURF_DIST 0.003

float gyroid(vec3 p) {
  return dot(sin(p), cos(p.yzx));
}

float evalVault(vec3 p, float t, float morphAmt, out float groove) {
  float ang = t * 0.28;
  float ca = cos(ang), sa = sin(ang);
  vec3 q = vec3(ca * p.x + sa * p.z, p.y, -sa * p.x + ca * p.z);

  float g1 = gyroid(q * 2.25 + vec3(0.0, t * 0.52, -t * 0.34));
  float g2 = gyroid(q * 4.5 - vec3(t * 0.38, 0.0, t * 0.42)) * 0.3;
  groove = g1 + g2;

  float baseR = 1.56 + sin(t * 1.1) * 0.02 + uPulse * 0.08;
  float disp = groove * 0.145 * morphAmt;
  return (length(p) - baseR + disp) * 0.72;
}

float mapDist(vec3 p, float t, float morphAmt) {
  float g;
  return evalVault(p, t, morphAmt, g);
}

// Fast 4-tap tetrahedral normal (33% fewer evaluations than 6-tap central diff)
vec3 calcNormal(vec3 p, float t, float morphAmt) {
  const vec2 k = vec2(1.0, -1.0) * 0.0032;
  return normalize(
    k.xyy * mapDist(p + k.xyy, t, morphAmt) +
    k.yyx * mapDist(p + k.yyx, t, morphAmt) +
    k.yxy * mapDist(p + k.yxy, t, morphAmt) +
    k.xxx * mapDist(p + k.xxx, t, morphAmt)
  );
}

vec3 studioEnv(vec3 rd, vec2 mouse) {
  // Deep obsidian base so chrome contrast pops like polished dark mercury
  vec3 col = vec3(0.012, 0.01, 0.026);

  // Crisp studio softbox light strips (essential for true liquid-metal mirror look)
  float strip1 = smoothstep(0.58, 0.86, dot(rd, normalize(vec3(0.55 + mouse.x * 0.6, 0.82 + mouse.y * 0.45, 0.65))));
  col += vec3(0.95, 0.96, 1.0) * pow(strip1, 2.2) * 2.4;

  // Sharp architectural horizon band reflection
  float band = exp(-pow((rd.y * 2.6 - rd.x * 0.55 - 0.15) * 3.4, 2.0)) * smoothstep(-0.35, 0.75, rd.z);
  col += vec3(0.76, 0.68, 1.0) * band * 1.45;

  // Secondary cyber-cyan studio tube reflection
  float tube = exp(-pow((rd.x * 2.2 + rd.y * 0.9 + 0.85) * 4.2, 2.0));
  col += vec3(0.28, 0.96, 0.86) * tube * 1.35;

  // Electric violet rim backlight
  vec3 violetRim = normalize(vec3(-0.82, -0.32, -0.65));
  float rimV = pow(max(dot(rd, violetRim), 0.0), 5.0);
  col += vec3(0.68, 0.44, 1.0) * rimV * 1.85;

  return col;
}

void main() {
  float r2 = dot(vUv, vUv);
  if (r2 > 1.0) discard;

  // Ambient cryptographic aura behind the liquid-chrome vault
  float radial = sqrt(r2);
  float aura = exp(-radial * 3.3) * (0.28 + uPulse * 0.25);
  vec3 auraCol = mix(vec3(0.46, 0.28, 0.94), vec3(0.2, 0.86, 0.78), radial) * aura;

  // Analytical ray setup into local vault space (quad spans [-3.1, +3.1])
  vec3 ro = vec3(0.0, 0.0, 5.1);
  vec2 planeXY = vUv * 3.05;
  vec3 target = vec3(planeXY + uMouse * 0.14, 0.0);
  vec3 rd = normalize(target - ro);

  // Generous bounding-sphere intersection (R = 2.32) — zero lobe clipping, skips empty space!
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 2.32 * 2.32;
  float disc = b * b - c;

  if (disc <= 0.0) {
    float edgeFade = smoothstep(1.0, 0.45, radial);
    gl_FragColor = vec4(auraCol, clamp(aura * 0.85, 0.0, 1.0) * edgeFade * uWeight);
    return;
  }

  float sqrtDisc = sqrt(disc);
  float tMin = max(0.0, -b - sqrtDisc);
  float tMax = -b + sqrtDisc;

  float morphAmt = 1.12 + uPulse * 0.8;
  float d = tMin;
  float hit = 0.0;
  float groove = 0.0;

  for (int i = 0; i < MAX_STEPS; i++) {
    vec3 p = ro + rd * d;
    float ds = evalVault(p, uTime, morphAmt, groove);
    if (abs(ds) < SURF_DIST) {
      hit = 1.0;
      break;
    }
    d += ds;
    if (d > tMax) break;
  }

  if (hit < 0.5) {
    float edgeFade = smoothstep(1.0, 0.45, radial);
    gl_FragColor = vec4(auraCol, clamp(aura * 0.9, 0.0, 1.0) * edgeFade * uWeight);
    return;
  }

  vec3 p = ro + rd * d;
  vec3 n = calcNormal(p, uTime, morphAmt);
  vec3 ref = reflect(rd, n);

  float ndv = max(dot(n, -rd), 0.0);
  float fresnel = pow(1.0 - ndv, 3.0);

  vec3 env = studioEnv(ref, uMouse);
  // Chromatic thin-film dispersion along grazing angles
  vec3 thinFilm = mix(vec3(0.68, 0.46, 1.0), vec3(0.35, 0.96, 0.86), sin(ndv * 7.5 + uTime * 1.2) * 0.5 + 0.5);
  vec3 col = env * mix(0.55, 1.55, fresnel);
  col += thinFilm * pow(fresnel, 1.4) * 0.72;

  // Pinpoint mirror specular highlights
  vec3 specDir = normalize(vec3(0.48 + uMouse.x * 0.65, 0.88 + uMouse.y * 0.45, 1.0));
  float spec = pow(max(dot(ref, specDir), 0.0), 96.0);
  col += vec3(1.0, 0.98, 1.0) * spec * 3.2;

  // Glowing encrypted FHE ciphertext energy veins deep inside gyroid channels
  float veinMask = smoothstep(0.15, 1.05, groove);
  float veinPulse = 0.7 + 0.3 * sin(p.y * 6.0 - uTime * 3.4) + uPulse * 1.5;
  vec3 veinCol = mix(vec3(0.68, 0.4, 1.0), vec3(0.25, 0.96, 0.86), sin(groove * 4.0 + uTime) * 0.5 + 0.5);
  col += veinCol * pow(veinMask, 1.6) * veinPulse * 1.15;

  // Ambient cavity occlusion for deep sculpted 3D relief
  float cavity = smoothstep(1.25, -0.6, groove);
  col *= mix(0.42, 1.08, cavity);

  // Tone map & gamma
  col = col / (col + 0.48);
  col = pow(col, vec3(1.0 / 2.2));

  // Crisp anti-aliased silhouette
  float edgeAA = smoothstep(0.0, 0.1, ndv + 0.04);
  gl_FragColor = vec4(col, edgeAA * uWeight);
}
`;

const SHARD_VERT = `
attribute float aPhase;
attribute float aRadius;
attribute float aTilt;
attribute vec3 aColor;

uniform float uTime;
uniform float uPulse;
uniform float uWeight;
uniform float uPixelRatio;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float ang = aPhase * 6.2831853 + uTime * (0.28 + fract(aPhase * 5.3) * 0.24);
  float r = aRadius + sin(uTime * 1.6 + aPhase * 12.0) * 0.06 + uPulse * 0.22;
  vec3 pos = vec3(cos(ang) * r, sin(ang) * r * sin(aTilt), sin(ang) * r * cos(aTilt));

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (6.5 + uPulse * 4.5) * uPixelRatio * (5.2 / max(1.2, -mv.z));

  vColor = aColor;
  vAlpha = (0.68 + 0.32 * sin(uTime * 3.0 + aPhase * 19.0)) * uWeight;
}
`;

const SHARD_FRAG = `
varying vec3 vColor;
varying float vAlpha;

void main() {
  // Crisp diamond cryptographic glyph sprite
  vec2 d = abs(gl_PointCoord - vec2(0.5));
  float manhattan = d.x + d.y;
  if (manhattan > 0.5) discard;
  float core = smoothstep(0.5, 0.05, manhattan);
  gl_FragColor = vec4(mix(vColor, vec3(1.0), core * 0.55), core * vAlpha);
}
`;

export function createLiquidFormWorld(compact: boolean, pixelRatio: number): HeroWorldInstance {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const vaultGroup = new THREE.Group();
  scene.add(vaultGroup);

  const disposables: { dispose: () => void }[] = [];

  // 1. Hardware depth-only sphere at center so 3D cipher rings naturally pass behind & in front!
  const occluderGeo = new THREE.SphereGeometry(1.48, 24, 24);
  const occluderMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: true,
    depthTest: true,
  });
  disposables.push(occluderGeo, occluderMat);
  const occluder = new THREE.Mesh(occluderGeo, occluderMat);
  occluder.renderOrder = 0;
  vaultGroup.add(occluder);

  // 2. Ray-marched Gyroid Liquid-Chrome Billboard Quad
  const quadGeo = new THREE.PlaneGeometry(6.2, 6.2);
  const vaultUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  };
  const quadMat = new THREE.ShaderMaterial({
    uniforms: vaultUniforms,
    vertexShader: VAULT_VERT,
    fragmentShader: VAULT_FRAG,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  disposables.push(quadGeo, quadMat);
  const billboard = new THREE.Mesh(quadGeo, quadMat);
  billboard.renderOrder = 1;
  vaultGroup.add(billboard);

  // 3. Three Tilted Hexagonal / Segmented Zero-Knowledge Shield Rings (occluded behind vault!)
  const ringGroup = new THREE.Group();
  vaultGroup.add(ringGroup);

  const shieldRings: THREE.LineSegments[] = [];
  const shieldMats: THREE.LineBasicMaterial[] = [];

  for (let rIdx = 0; rIdx < 3; rIdx += 1) {
    const sides = rIdx === 0 ? 6 : 72;
    const rad = 2.15 + rIdx * 0.26;
    const pts: number[] = [];

    if (rIdx === 0) {
      // Crisp outer hexagonal ZK proof frame with corner gaps
      for (let s = 0; s < sides; s += 1) {
        const a0 = (s / sides) * Math.PI * 2 + 0.06;
        const a1 = ((s + 1) / sides) * Math.PI * 2 - 0.06;
        pts.push(
          Math.cos(a0) * rad, Math.sin(a0) * rad, 0,
          Math.cos(a1) * rad, Math.sin(a1) * rad, 0,
        );
      }
    } else {
      // Segmented cipher telemetry arcs
      for (let s = 0; s < sides; s += 1) {
        if (s % 4 === 3) continue;
        const a0 = (s / sides) * Math.PI * 2;
        const a1 = ((s + 0.85) / sides) * Math.PI * 2;
        pts.push(
          Math.cos(a0) * rad, Math.sin(a0) * rad, 0,
          Math.cos(a1) * rad, Math.sin(a1) * rad, 0,
        );
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = new THREE.LineBasicMaterial({
      color: rIdx === 1 ? 0x5eead4 : 0xa78bfa,
      transparent: true,
      opacity: rIdx === 0 ? 0.52 : 0.34,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
    disposables.push(g, m);
    shieldMats.push(m);
    const seg = new THREE.LineSegments(g, m);
    seg.renderOrder = 2;
    seg.rotation.set(0.95 - rIdx * 0.42, 0.32 + rIdx * 0.55, rIdx * 0.3);
    ringGroup.add(seg);
    shieldRings.push(seg);
  }

  // 4. Orbiting Encrypted Diamond Cipher Shards
  const shardCount = compact ? 42 : 76;
  const dummyPos = new Float32Array(shardCount * 3);
  const shardPhase = new Float32Array(shardCount);
  const shardRadius = new Float32Array(shardCount);
  const shardTilt = new Float32Array(shardCount);
  const shardCol = new Float32Array(shardCount * 3);

  for (let i = 0; i < shardCount; i += 1) {
    shardPhase[i] = i / shardCount;
    shardRadius[i] = 2.02 + ((i * 0.37) % 0.82);
    shardTilt[i] = -0.9 + ((i * 0.618) % 1.8);
    const violet = i % 3 !== 0;
    shardCol[i * 3] = violet ? 0.72 : 0.37;
    shardCol[i * 3 + 1] = violet ? 0.56 : 0.94;
    shardCol[i * 3 + 2] = violet ? 1.0 : 0.85;
  }

  const shardGeo = new THREE.BufferGeometry();
  shardGeo.setAttribute('position', new THREE.BufferAttribute(dummyPos, 3));
  shardGeo.setAttribute('aPhase', new THREE.BufferAttribute(shardPhase, 1));
  shardGeo.setAttribute('aRadius', new THREE.BufferAttribute(shardRadius, 1));
  shardGeo.setAttribute('aTilt', new THREE.BufferAttribute(shardTilt, 1));
  shardGeo.setAttribute('aColor', new THREE.BufferAttribute(shardCol, 3));
  shardGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 3.5);

  const shardUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uWeight: { value: 1 },
    uPixelRatio: { value: pixelRatio },
  };
  const shardMat = new THREE.ShaderMaterial({
    uniforms: shardUniforms,
    vertexShader: SHARD_VERT,
    fragmentShader: SHARD_FRAG,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(shardGeo, shardMat);
  const shards = new THREE.Points(shardGeo, shardMat);
  shards.frustumCulled = false;
  shards.renderOrder = 2;
  ringGroup.add(shards);

  let basePosX = 1.78;
  let basePosY = 0.04;
  let basePosZ = -1.35;
  let responsiveScale = 1.08;

  const resize = (width: number, height: number) => {
    camera.aspect = Math.max(1, width) / Math.max(1, height);
    camera.updateProjectionMatrix();
    if (width >= 1024) {
      basePosX = 1.78;
      basePosY = 0.04;
      basePosZ = -1.35;
      responsiveScale = 1.1;
      camera.position.z = 5.35;
    } else if (width >= 768) {
      basePosX = 0.82;
      basePosY = -0.14;
      basePosZ = -1.95;
      responsiveScale = 0.98;
      camera.position.z = 5.85;
    } else {
      basePosX = 0;
      basePosY = -0.3;
      basePosZ = -2.55;
      responsiveScale = 0.88;
      camera.position.z = 6.25;
    }
    vaultGroup.position.set(basePosX, basePosY, basePosZ);
  };

  const update = ({ time, dt, weight, pulse, ptrX, ptrY, paused }: HeroWorldUpdate) => {
    const speed = 1 + pulse * 2.5;
    if (!paused) {
      shieldRings[0].rotation.z += dt * 0.2 * speed;
      shieldRings[1].rotation.z -= dt * 0.28 * speed;
      shieldRings[2].rotation.z += dt * 0.16 * speed;
    }

    vaultGroup.position.x = basePosX + ptrX * 0.22;
    vaultGroup.position.y = basePosY - ptrY * 0.18;
    const scale = responsiveScale * (0.85 + 0.15 * weight);
    vaultGroup.scale.setScalar(scale);

    // Keep ray-marched quad oriented straight toward camera while rings tilt with pointer
    billboard.quaternion.copy(camera.quaternion);
    ringGroup.rotation.y = ptrX * 0.28;
    ringGroup.rotation.x = ptrY * 0.2;

    vaultUniforms.uTime.value = time;
    vaultUniforms.uPulse.value = pulse;
    vaultUniforms.uWeight.value = weight;
    vaultUniforms.uMouse.value.set(ptrX, -ptrY);

    shardUniforms.uTime.value = time;
    shardUniforms.uPulse.value = pulse;
    shardUniforms.uWeight.value = weight;

    shieldMats[0].opacity = (0.52 + pulse * 0.35) * weight;
    shieldMats[1].opacity = (0.36 + pulse * 0.35) * weight;
    shieldMats[2].opacity = (0.24 + pulse * 0.28) * weight;
  };

  const dispose = () => {
    for (const item of disposables) item.dispose();
  };

  return { scene, camera, resize, update, dispose };
}
