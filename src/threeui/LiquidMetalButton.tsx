/**
 * Native React WebGL2 port of ThreeUI Community — LiquidMetalButton (MIT License, github.com/MengTo/threeui).
 * Zero-iframe prismatic liquid-metal CTA with travelling chromatic rim, Kawase bloom,
 * pointer liquid-lens drag, press ripples, and graceful CSS fallback.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getSafeDpr } from './useRuntimeGuards';

const VERT = `#version 300 es
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }`;

const HEAD = `#version 300 es
precision highp float;
out vec4 o;

uniform vec2  uC;
uniform vec2  uHalf;
uniform float uT;
uniform float uHover;
uniform float uPress;
uniform vec4  uRip[3];
uniform vec4  uRipK;
uniform vec4  uRipK2;
uniform vec4  uPtr;
uniform vec4  uPtrK;

#define PI 3.14159265

float sdPill(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float ripple(vec2 p, float t){
  float sum = 0.0;
  for(int i = 0; i < 3; i++){
    if(uRip[i].w < 0.5) continue;
    float age = t - uRip[i].z;
    if(age < 0.0 || age > 4.0) continue;
    vec2 rp = p - uRip[i].xy;
    float facet = 1.0 + uRipK2.x * cos(uRipK2.y * atan(rp.y, rp.x) + age * 2.1 + float(i) * 2.4);
    float x = (length(rp) - age * uRipK.x * facet) / uRipK.y;
    sum += exp(-pow(abs(x) + 1e-4, uRipK2.z)) * exp(-age * uRipK.z);
  }
  return sum;
}

float pointerW(vec2 p){
  if(uPtr.z < 0.001) return 0.0;
  float d = length(p - uPtr.xy) / uPtrK.x;
  return exp(-d * d) * uPtr.z;
}

vec2 pointerWarp(vec2 p){
  float w = pointerW(p);
  if(w <= 0.0) return vec2(0.0);
  return normalize(p - uPtr.xy + vec2(1e-5)) * w * (uPtrK.y + uPtrK.z * uPtr.w);
}
`;

const FRAG_RIM =
  HEAD +
  `
uniform float uBw;
uniform float uE[8];

float perim(vec2 d, float a, float r){
  float P = 4.0 * a + 2.0 * PI * r;
  float s;
  if(d.x >= a){
    float th = atan(d.y, d.x - a); if(th < 0.0) th += 2.0 * PI;
    s = (th <= PI * 0.5) ? r * th : P - r * (2.0 * PI - th);
  } else if(d.x <= -a){
    float th = atan(d.y, d.x + a); if(th < 0.0) th += 2.0 * PI;
    s = r * PI * 0.5 + 2.0 * a + r * (th - PI * 0.5);
  } else if(d.y >= 0.0){
    s = r * PI * 0.5 + (a - d.x);
  } else {
    s = r * PI * 1.5 + 2.0 * a + (d.x + a);
  }
  return s / max(P, 1.0);
}

float pb(float u, float w){ u = fract(u); float x = min(u, 1.0 - u); return exp(-(x * x) / (w * w)); }

float rimHot(float s, float t){
  float v = uE[0];
  v += 0.62 * pb(s - t * uE[4],              0.075);
  v += 0.44 * pb(s + t * uE[4] * 0.63 + 0.41, 0.135);
  v += 0.30 * pb(s - t * uE[4] * 0.34 + 0.73, 0.200);
  return v;
}

float rimBand(float sd, float off){ return 1.0 - smoothstep(0.0, uBw * 1.08, abs(sd + uBw * 0.55 + off)); }

void main(){
  vec2 d = gl_FragCoord.xy - uC;
  float sd = sdPill(d, uHalf, uHalf.y);
  if(sd > uBw * 2.5 || sd < -uBw * 3.5){ o = vec4(0.0); return; }

  float a = max(uHalf.x - uHalf.y, 0.0);
  float s = perim(d, a, uHalf.y);
  float top = mix(1.0, 0.5 + 0.5 * (d.y / max(uHalf.y, 1.0)), uE[5]);

  vec2 p = vec2(d.x, -d.y) / max(uHalf.y * 2.0, 1.0);
  float lift = 1.0 + uPress * uE[6] + ripple(p, uT) * uE[7] + pointerW(p) * uPtrK.w;

  o = vec4(vec3(
    rimBand(sd,  uE[2]) * rimHot(s + uE[3], uT),
    rimBand(sd,  0.0  ) * rimHot(s,         uT),
    rimBand(sd, -uE[2]) * rimHot(s - uE[3], uT)
  ) * uE[1] * top * lift, 1.0);
}`;

const FRAG_SCENE =
  HEAD +
  `
uniform float uP[21];

float h21(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = h21(i), b = h21(i + vec2(1.0, 0.0)), c = h21(i + vec2(0.0, 1.0)), d = h21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y) * 2.0 - 1.0;
}
float fbm(vec2 p, float g){
  float s = 0.0, a = 1.0, n = 0.0;
  for(int i = 0; i < 4; i++){ s += a * vn(p); n += a; p = p * 2.03 + 11.7; a *= g; }
  return s / n;
}
float wig(float x, float t, float seed){
  return vn(vec2(x, t * 0.150 + seed)) * 0.60
       + vn(vec2(x * 2.07 + 4.0, t * 0.105 + seed)) * 0.27
       + vn(vec2(x * 4.30 - 7.0, t * 0.080 + seed)) * 0.13;
}
float valleyAt(vec2 p, float t){ return wig(p.x * uP[0], t, 0.0) * uP[1]; }
float densAt(vec2 p, float t){ return uP[2] * exp(uP[3] * wig(p.x * uP[4] + 9.0, t, 2.7)); }
float surface(vec2 p, float t){
  float V = (p.y - valleyAt(p, t)) * densAt(p, t);
  V += uP[5] * fbm(p * vec2(0.8, 1.7) * uP[6] + vec2(t * 0.05, -t * 0.03), uP[17]);
  return V - uP[7];
}
float tone(float v){
  float u = fract(v);
  float e = uP[9], W = uP[10] * 0.5;
  return smoothstep(0.5 - W - e, 0.5 - W, u) * (1.0 - smoothstep(0.5 + W, 0.5 + W + e, u));
}
vec3 spec(float t){ return clamp(vec3(1.5) - abs(4.0 * t - vec3(3.0, 2.0, 1.0)), 0.0, 1.0); }

void main(){
  vec2 d = gl_FragCoord.xy - uC;
  float sd = sdPill(d, uHalf, uHalf.y);
  float pill = 1.0 - smoothstep(-1.0, 1.0, sd);
  float S = max(uHalf.y * 2.0, 1.0);
  float t = uT;

  if(uHover <= 0.0015 || pill <= 0.0015){ o = vec4(0.0, 0.0, 0.0, pill); return; }

  vec2 p = vec2(d.x, -d.y) / S;
  vec2 q = p + pointerWarp(p);

  float h0 = surface(q, t);
  vec2 gp = vec2(dFdx(h0), -dFdy(h0)) * S;
  float V = surface(q - gp * uP[8] / max(uP[2], 0.001), t);

  float rip = ripple(p, t);
  float well = pointerW(p);
  V += rip * uRipK.w;

  const int N = 15;
  float mid = 1.0 - pow(0.5, uP[12]);
  vec3 col = vec3(0.0), wsum = vec3(0.0);
  for(int i = 0; i < N; i++){
    float k = float(i) / float(N - 1);
    vec3 w = spec(k);
    col += w * tone(V + ((1.0 - pow(1.0 - k, uP[12])) - mid) * uP[11]);
    wsum += w;
  }
  col /= wsum;
  col = pow(col, vec3(uP[15]));

  float lit = smoothstep(uP[18], uP[19], q.y - valleyAt(q, t));
  lit *= mix(1.0, lit, 0.55);
  col *= uP[16] * lit;
  col = col * (1.0 + rip * 1.15 + well * 0.60);

  o = vec4(col * pill * uHover, pill);
}`;

const FRAG_DOWN = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uTex, uTex2;
uniform vec2 uDstTexel;
uniform float uAdd;
void main(){
  vec2 uv = gl_FragCoord.xy * uDstTexel;
  vec2 e = uDstTexel * 0.25;
  vec4 s = texture(uTex, uv + vec2(-e.x, -e.y)) + texture(uTex, uv + vec2(e.x, -e.y))
         + texture(uTex, uv + vec2(-e.x,  e.y)) + texture(uTex, uv + vec2(e.x,  e.y));
  s *= 0.25;
  if(uAdd > 0.5){
    vec4 r = texture(uTex2, uv + vec2(-e.x, -e.y)) + texture(uTex2, uv + vec2(e.x, -e.y))
           + texture(uTex2, uv + vec2(-e.x,  e.y)) + texture(uTex2, uv + vec2(e.x,  e.y));
    s.rgb += r.rgb * 0.25;
  }
  o = s;
}`;

const FRAG_BLUR = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform vec2 uDir;
uniform float uR;
void main(){
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 st = uTexel * uDir * uR;
  vec4 s = texture(uTex, uv) * 0.1964;
  s += (texture(uTex, uv + st * 1.4118) + texture(uTex, uv - st * 1.4118)) * 0.2969;
  s += (texture(uTex, uv + st * 3.2941) + texture(uTex, uv - st * 3.2941)) * 0.0944;
  s += (texture(uTex, uv + st * 5.1765) + texture(uTex, uv - st * 5.1765)) * 0.0104;
  o = s;
}`;

const FRAG_COMP =
  HEAD +
  `
uniform sampler2D uSoft, uRim, uGlow;
uniform vec2 uRes;
uniform float uGlowGain, uGlowIn, uOccl, uDim, uPunch;

void main(){
  vec2 uv = gl_FragCoord.xy / max(uRes, vec2(1.0));
  vec3 glow = texture(uGlow, uv).rgb;

  vec2 d = gl_FragCoord.xy - uC;
  float sd = sdPill(d, uHalf, uHalf.y);
  float pill = 1.0 - smoothstep(-1.0, 1.0, sd);

  vec4 m = texture(uSoft, uv);
  float veil = 1.0 - smoothstep(0.46, 0.88, abs(d.y) / max(uHalf.y, 1.0));
  vec3 metal = pow(max(m.rgb / max(m.a, 1e-3), 0.0), vec3(uPunch));
  vec3 core = metal * pill * mix(1.0, uDim, veil) + texture(uRim, uv).rgb;

  float rip = ripple(vec2(d.x, -d.y) / max(uHalf.y * 2.0, 1.0), uT);
  core += vec3(rip * rip) * uRipK2.w * pill * mix(1.0, 0.42, veil);

  float sdSh = sdPill(d + vec2(0.0, uHalf.y * 0.62), uHalf * 0.94, uHalf.y * 0.94);
  float occl = uOccl * exp(-max(sdSh, 0.0) / max(uHalf.y * 0.75, 1.0));

  vec3 rgb = core + glow * uGlowGain * mix(1.0, uGlowIn, pill) * (1.0 - occl * (1.0 - pill));
  float a = clamp(max(rgb.r, max(rgb.g, rgb.b)), 0.0, 1.0);
  o = vec4(min(rgb, vec3(1.0)), a);
}`;

const P_ARR = new Float32Array([
  0.5, 0.55, 2.4, 2.2, 0.32, 0.12, 1.6, 0.05, 0.18, 0.04, 0.46, 0.3, 1.5, 0.0, 9.0, 1.0, 1.9, 0.32, -0.26, 0.1, 0.44,
]);
const E_ARR = new Float32Array([0.24, 0.9, 0.42, 0.03, 0.075, 0.35, 0.85, 1.6]);

export interface LiquidMetalButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  paused?: boolean;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function LiquidMetalButton({
  href,
  target,
  rel,
  onClick,
  paused = false,
  children,
  className = '',
  ariaLabel,
}: LiquidMetalButtonProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controlRef = useRef<HTMLElement>(null);
  const [hot, setHot] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const control = controlRef.current;
    if (!stage || !canvas || !control) return undefined;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
    if (!gl) {
      setWebglReady(false);
      return undefined;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) throw new Error('Shader creation failed');
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'Compile failed');
      return s;
    };

    const createProg = (fsSrc: string) => {
      const p = gl.createProgram();
      if (!p) throw new Error('Program creation failed');
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      gl.attachShader(p, vs);
      gl.attachShader(p, fs);
      gl.bindAttribLocation(p, 0, 'position');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'Link failed');
      const u: Record<string, WebGLUniformLocation | null> = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i += 1) {
        const info = gl.getActiveUniform(p, i);
        if (info) u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name);
      }
      return { p, u, vs, fs };
    };

    let programs: ReturnType<typeof createProg>[];
    try {
      programs = [
        createProg(FRAG_SCENE),
        createProg(FRAG_RIM),
        createProg(FRAG_DOWN),
        createProg(FRAG_BLUR),
        createProg(FRAG_COMP),
      ];
    } catch {
      setWebglReady(false);
      return undefined;
    }

    const [pScene, pRim, pDown, pBlur, pComp] = programs;

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const hasFloat = !!gl.getExtension('EXT_color_buffer_half_float');
    const makeTarget = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fbo, w: 0, h: 0 };
    };
    const sizeTarget = (t: ReturnType<typeof makeTarget>, w: number, h: number) => {
      if (t.w === w && t.h === h) return;
      t.w = w;
      t.h = h;
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      if (hasFloat) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    };

    const T_core = makeTarget();
    const T_rim = makeTarget();
    const T_s1 = makeTarget();
    const T_s2 = makeTarget();
    const T_a = makeTarget();
    const T_b = makeTarget();
    const targets = [T_core, T_rim, T_s1, T_s2, T_a, T_b];

    let W = 0;
    let H = 0;
    let BW = 0;
    let BH = 0;
    let CX = 0;
    let CY = 0;
    let DOWN = 2;
    const GLOW_TEX = 110;
    let needResize = true;

    const resize = () => {
      const r = stage.getBoundingClientRect();
      const br = control.getBoundingClientRect();
      const dpr = getSafeDpr(2, 1.5);
      const w = Math.max(2, Math.round(r.width * dpr));
      const h = Math.max(2, Math.round(r.height * dpr));
      if (w !== W || h !== H) {
        W = w;
        H = h;
        canvas.width = W;
        canvas.height = H;
      }
      BW = Math.max(4, br.width * dpr);
      BH = Math.max(4, br.height * dpr);
      CX = (br.left - r.left) * dpr + BW / 2;
      CY = H - ((br.top - r.top) * dpr + BH / 2);

      sizeTarget(T_core, W, H);
      sizeTarget(T_rim, W, H);
      const hw = Math.max(2, Math.ceil(W / 2));
      const hh = Math.max(2, Math.ceil(H / 2));
      sizeTarget(T_s1, hw, hh);
      sizeTarget(T_s2, hw, hh);
      DOWN = Math.max(1, Math.min(4, Math.round(BH / GLOW_TEX)));
      const dw = Math.max(2, Math.ceil(W / DOWN));
      const dh = Math.max(2, Math.ceil(H / DOWN));
      sizeTarget(T_a, dw, dh);
      sizeTarget(T_b, dw, dh);
      needResize = false;
    };

    const drawTo = (t: ReturnType<typeof makeTarget> | null) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.fbo : null);
      gl.viewport(0, 0, t ? t.w : W, t ? t.h : H);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let hover = 0.22;
    let hoverTarget = 0.22;
    let press = 0;
    let pressTarget = 0;
    let clock = 0.6;
    let last = performance.now();
    let frame = 0;
    let visible = true;

    const RIP = [0, 1, 2].map(() => ({ x: 0, y: 0, t: -99, on: 0 }));
    const ripArr = new Float32Array(12);
    let ripNext = 0;
    const ptr = { x: 0, y: 0 };
    const ptrS = { x: 0, y: 0 };
    let ptrAmt = 0;
    let ptrSpeed = 0;

    const state = { over: false, press: false, focus: false };
    const syncState = () => {
      const active = state.over || state.press || state.focus;
      hoverTarget = active ? 1 : 0.22;
      pressTarget = state.press ? 1 : 0;
      setHot(active);
      setPressed(state.press);
    };

    const localPt = (e: PointerEvent): [number, number] => {
      const b = control.getBoundingClientRect();
      const s = Math.max(1, b.height);
      return [(e.clientX - (b.left + b.width / 2)) / s, (e.clientY - (b.top + b.height / 2)) / s];
    };

    const addRipple = (x: number, y: number) => {
      const r = RIP[ripNext];
      ripNext = (ripNext + 1) % RIP.length;
      r.x = x;
      r.y = y;
      r.t = clock;
      r.on = 1;
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      [ptr.x, ptr.y] = localPt(e);
      ptrS.x = ptr.x;
      ptrS.y = ptr.y;
      ptrSpeed = 0;
      state.over = true;
      syncState();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        state.over = false;
        syncState();
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!state.over && !state.press) return;
      [ptr.x, ptr.y] = localPt(e);
    };
    const onDown = (e: PointerEvent) => {
      [ptr.x, ptr.y] = localPt(e);
      state.press = true;
      syncState();
      addRipple(ptr.x, ptr.y);
    };
    const onUp = () => {
      if (!state.press) return;
      state.press = false;
      syncState();
    };
    const onFocus = () => {
      state.focus = control.matches(':focus-visible');
      syncState();
    };
    const onBlur = () => {
      state.focus = false;
      syncState();
    };

    const renderFrame = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      if (!pausedRef.current) clock += dt;

      const k = hoverTarget > hover ? 1 - Math.pow(0.0012, dt) : 1 - Math.pow(0.0002, dt);
      hover += (hoverTarget - hover) * k;
      const pk = pressTarget > press ? 1 - Math.pow(1e-9, dt) : 1 - Math.pow(0.004, dt);
      press += (pressTarget - press) * pk;

      for (let i = 0; i < RIP.length; i += 1) {
        const r = RIP[i];
        if (r.on && clock - r.t > 4) r.on = 0;
        ripArr[i * 4] = r.x;
        ripArr[i * 4 + 1] = r.y;
        ripArr[i * 4 + 2] = r.t;
        ripArr[i * 4 + 3] = r.on;
      }

      const lag = 1 - Math.pow(0.0016, dt);
      const dx = (ptr.x - ptrS.x) * lag;
      const dy = (ptr.y - ptrS.y) * lag;
      ptrS.x += dx;
      ptrS.y += dy;
      const inst = Math.min(Math.hypot(dx, dy) / Math.max(dt, 1e-3) / 4.5, 1);
      ptrSpeed += (inst - ptrSpeed) * (1 - Math.pow(inst > ptrSpeed ? 0.001 : 0.02, dt));
      const wantWell = state.over || state.press ? 1 : 0;
      ptrAmt += (wantWell - ptrAmt) * (1 - Math.pow(0.004, dt));

      if (needResize) resize();

      const bw = Math.max(1.5, 3.2 * (BH / 516));

      gl.bindVertexArray(vao);
      gl.useProgram(pScene.p);
      gl.uniform2f(pScene.u.uC, CX, CY);
      gl.uniform2f(pScene.u.uHalf, BW / 2, BH / 2);
      gl.uniform1f(pScene.u.uT, clock);
      gl.uniform1f(pScene.u.uHover, hover);
      gl.uniform1f(pScene.u.uPress, press);
      gl.uniform4fv(pScene.u.uRip, ripArr);
      gl.uniform4f(pScene.u.uRipK, 1.85, 0.2, 1.35, 1.35);
      gl.uniform4f(pScene.u.uRipK2, 0.18, 6.0, 1.15, 0.45);
      gl.uniform4f(pScene.u.uPtr, ptrS.x, ptrS.y, ptrAmt, ptrSpeed);
      gl.uniform4f(pScene.u.uPtrK, 0.55, 0.32, 0.4, 0.8);
      gl.uniform1fv(pScene.u.uP, P_ARR);
      drawTo(T_core);

      gl.useProgram(pRim.p);
      gl.uniform2f(pRim.u.uC, CX, CY);
      gl.uniform2f(pRim.u.uHalf, BW / 2, BH / 2);
      gl.uniform1f(pRim.u.uT, clock);
      gl.uniform1f(pRim.u.uBw, bw);
      gl.uniform1f(pRim.u.uPress, press);
      gl.uniform4fv(pRim.u.uRip, ripArr);
      gl.uniform4f(pRim.u.uRipK, 1.85, 0.2, 1.35, 1.35);
      gl.uniform4f(pRim.u.uRipK2, 0.18, 6.0, 1.15, 0.45);
      gl.uniform4f(pRim.u.uPtr, ptrS.x, ptrS.y, ptrAmt, ptrSpeed);
      gl.uniform4f(pRim.u.uPtrK, 0.55, 0.32, 0.4, 0.8);
      gl.uniform1fv(pRim.u.uE, E_ARR);
      drawTo(T_rim);

      gl.useProgram(pDown.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, T_core.tex);
      gl.uniform1i(pDown.u.uTex, 0);
      gl.uniform1f(pDown.u.uAdd, 0);
      gl.uniform2f(pDown.u.uDstTexel, 1 / T_s1.w, 1 / T_s1.h);
      drawTo(T_s1);

      gl.useProgram(pBlur.p);
      gl.uniform1i(pBlur.u.uTex, 0);
      gl.uniform2f(pBlur.u.uTexel, 1 / T_s1.w, 1 / T_s1.h);
      const sigTex = 0.24 * (BH * 0.5) * 0.95;
      if (sigTex > 0.1) {
        const iters = Math.min(3, Math.max(1, Math.ceil(sigTex / 3.0)));
        gl.uniform1f(pBlur.u.uR, sigTex / Math.sqrt(iters) / 1.95);
        for (let i = 0; i < iters; i += 1) {
          gl.bindTexture(gl.TEXTURE_2D, T_s1.tex);
          gl.uniform2f(pBlur.u.uDir, 1, 0);
          drawTo(T_s2);
          gl.bindTexture(gl.TEXTURE_2D, T_s2.tex);
          gl.uniform2f(pBlur.u.uDir, 0, 1);
          drawTo(T_s1);
        }
      }

      gl.useProgram(pDown.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, T_s1.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, T_rim.tex);
      gl.uniform1i(pDown.u.uTex, 0);
      gl.uniform1i(pDown.u.uTex2, 1);
      gl.uniform1f(pDown.u.uAdd, 1);
      gl.uniform2f(pDown.u.uDstTexel, 1 / T_a.w, 1 / T_a.h);
      drawTo(T_a);

      gl.useProgram(pBlur.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(pBlur.u.uTex, 0);
      gl.uniform2f(pBlur.u.uTexel, 1 / T_a.w, 1 / T_a.h);
      const rs = (1.3 * (BH / DOWN)) / GLOW_TEX;
      for (const r of [1.0, 2.5, 5.5]) {
        gl.uniform1f(pBlur.u.uR, r * rs);
        gl.bindTexture(gl.TEXTURE_2D, T_a.tex);
        gl.uniform2f(pBlur.u.uDir, 1, 0);
        drawTo(T_b);
        gl.bindTexture(gl.TEXTURE_2D, T_b.tex);
        gl.uniform2f(pBlur.u.uDir, 0, 1);
        drawTo(T_a);
      }

      gl.useProgram(pComp.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, T_s1.tex);
      gl.uniform1i(pComp.u.uSoft, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, T_rim.tex);
      gl.uniform1i(pComp.u.uRim, 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, T_a.tex);
      gl.uniform1i(pComp.u.uGlow, 2);
      gl.uniform2f(pComp.u.uRes, W, H);
      gl.uniform2f(pComp.u.uC, CX, CY);
      gl.uniform2f(pComp.u.uHalf, BW / 2, BH / 2);
      gl.uniform1f(pComp.u.uT, clock);
      gl.uniform4fv(pComp.u.uRip, ripArr);
      gl.uniform4f(pComp.u.uRipK, 1.85, 0.2, 1.35, 1.35);
      gl.uniform4f(pComp.u.uRipK2, 0.18, 6.0, 1.15, 0.45);
      gl.uniform1f(pComp.u.uGlowGain, 1.85);
      gl.uniform1f(pComp.u.uGlowIn, 0.3);
      gl.uniform1f(pComp.u.uOccl, 0.6);
      gl.uniform1f(pComp.u.uDim, 0.44);
      gl.uniform1f(pComp.u.uPunch, 1.5);
      drawTo(null);

      if (visible && !document.hidden && !pausedRef.current) {
        frame = requestAnimationFrame(renderFrame);
      }
    };

    const schedule = () => {
      if (!frame && visible && !document.hidden && !pausedRef.current) {
        last = performance.now();
        frame = requestAnimationFrame(renderFrame);
      }
    };

    const ro = new ResizeObserver(() => {
      needResize = true;
      resize();
      renderFrame(performance.now());
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) schedule();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    ro.observe(stage);
    ro.observe(control);
    io.observe(stage);
    control.addEventListener('pointerenter', onEnter);
    control.addEventListener('pointerleave', onLeave);
    control.addEventListener('pointerdown', onDown);
    control.addEventListener('focus', onFocus);
    control.addEventListener('blur', onBlur);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    resize();
    renderFrame(performance.now());
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      control.removeEventListener('pointerenter', onEnter);
      control.removeEventListener('pointerleave', onLeave);
      control.removeEventListener('pointerdown', onDown);
      control.removeEventListener('focus', onFocus);
      control.removeEventListener('blur', onBlur);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      targets.forEach((t) => {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      });
      programs.forEach((item) => {
        gl.deleteShader(item.vs);
        gl.deleteShader(item.fs);
        gl.deleteProgram(item.p);
      });
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
    };
  }, []);

  useEffect(() => {
    if (!paused) window.dispatchEvent(new Event('resize'));
  }, [paused]);

  const cls = `lm-stage${hot ? ' is-hot' : ''}${pressed ? ' is-press' : ''}${!webglReady ? ' is-fallback' : ''} ${className}`.trim();

  return (
    <div ref={stageRef} className={cls}>
      <div className="lm-plate" aria-hidden="true" />
      <canvas ref={canvasRef} className="lm-canvas" aria-hidden="true" />
      {href ? (
        <a
          ref={controlRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          className="lm-control"
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </a>
      ) : (
        <button
          ref={controlRef as React.RefObject<HTMLButtonElement>}
          type="button"
          className="lm-control"
          aria-label={ariaLabel}
          onClick={onClick}
        >
          {children}
        </button>
      )}
    </div>
  );
}
