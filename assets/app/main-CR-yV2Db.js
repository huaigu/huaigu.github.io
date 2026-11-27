import{r as h,j as e,c as zt}from"./react-vendor-CI6SGl1L.js";import{W as Ie,S as Le,P as jt,G as Et,C as _e,B as Qe,a as Ge,b as Mt,A as Be,c as St,L as Tt,F as Pt,d as Ft,e as ht,M as Je,f as Fe,g as kt,h as It,i as We,D as Lt,O as et,V as Ee,j as tt}from"./three-vendor-D_7CVBiB.js";(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))g(a);new MutationObserver(a=>{for(const p of a)if(p.type==="childList")for(const i of p.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&g(i)}).observe(document,{childList:!0,subtree:!0});function f(a){const p={};return a.integrity&&(p.integrity=a.integrity),a.referrerPolicy&&(p.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?p.credentials="include":a.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function g(a){if(a.ep)return;a.ep=!0;const p=f(a);fetch(a.href,p)}})();const re=(t,c)=>c==="zh"?t.zh:t.en,mt={title:{en:"Alex Wang · huaigu — Curiosity, made real.",zh:"Alex Wang · huaigu — 让好奇心成为现实。"},description:{en:"Alex Wang, also known as Bojack / huaigu. AI agents, encrypted applications, on-chain games, and developer tools. Explore the work and the complete public repository archive.",zh:"Alex Wang，也叫 Bojack / huaigu。探索 AI 智能体、加密应用、链上游戏和开发工具，了解我的作品与全部公开代码仓库。"}},ft={en:["AI that takes action.","Games with a private side.","Tools for curious builders."],zh:["会行动的 AI 智能体。","把选择藏好的加密游戏。","给好奇开发者的实用工具。"]},Ve=[{id:"ai",symbol:"⌘",index:{en:"01 / APPLIED AI",zh:"01 / AI 应用"},label:{en:"AI workflows",zh:"AI 工作流"},caption:{en:"Classify. Check. Route.",zh:"识别意图，判断置信度，再分流。"},stack:{en:"Python · FastAPI · AI workflows",zh:"Python · FastAPI · AI 工作流"},linkHref:"#applied-ai",linkLabel:{en:"Explore the Laya examples",zh:"查看 Laya 实战示例"},shaderTag:{en:"ORBITAL SPHERE",zh:"星轨粒子球"},accent:"#5eead4"},{id:"privacy",symbol:"◈",index:{en:"02 / PRIVATE COMPUTE",zh:"02 / 隐私计算"},label:{en:"Private compute",zh:"隐私计算"},caption:{en:"Keep the choice encrypted.",zh:"让选择留在密文里。"},stack:{en:"Solidity · Zama FHEVM · zkTLS",zh:"Solidity · Zama FHEVM · zkTLS"},linkHref:"#work",linkLabel:{en:"Explore privacy projects",zh:"查看隐私计算项目"},shaderTag:{en:"LIQUID FORM",zh:"液态铬体"},accent:"#a78bfa"},{id:"play",symbol:"◎",index:{en:"03 / REAL-TIME SYSTEMS",zh:"03 / 实时系统"},label:{en:"Real-time play",zh:"实时游戏"},caption:{en:"Shared worlds. Live state.",zh:"共享世界，实时同步。"},stack:{en:"TypeScript · React · Multisynq",zh:"TypeScript · React · Multisynq"},linkHref:"#project-neon-snake",linkLabel:{en:"Explore multiplayer work",zh:"查看多人游戏项目"},shaderTag:{en:"WARP FIELD",zh:"跃迁光束场"},accent:"#fbbf24"}],Ct=[{en:"AI AGENTS",zh:"AI 智能体"},{en:"TYPESCRIPT",zh:"TYPESCRIPT"},{en:"SOLIDITY",zh:"SOLIDITY"},{en:"FHEVM",zh:"全同态加密 FHE"},{en:"ZKTLS",zh:"ZKTLS 证明"},{en:"GAME SYSTEMS",zh:"游戏系统"},{en:"FASTAPI",zh:"FASTAPI"},{en:"OPEN SOURCE",zh:"开源探索"}],Ke=[{id:"transfer",text:{en:"“My transfer hasn’t arrived.”",zh:"“我的转账还没到账。”"},intent:{en:"payment.transfer_delay",zh:"支付 · 转账延迟排查"},confidence:.94,route:{en:"POST /v1/routes/payments-priority",zh:"自动分流 → 支付高优处理队列"},status:"auto",stage:"layers",auditCode:"AUDIT#94A · PASS >= 0.85"},{id:"invoice",text:{en:"“Need a corporate VAT invoice reissued.”",zh:"“帮我重开一张企业增值税发票。”"},intent:{en:"billing.invoice_reissue",zh:"账务 · 发票重开申请"},confidence:.89,route:{en:"POST /v1/routes/billing-selfservice",zh:"自动分流 → 账务自助工单接口"},status:"auto",stage:"flow",auditCode:"AUDIT#89B · PASS >= 0.85"},{id:"ambiguous",text:{en:"“My account looks weird after changing phones.”",zh:"“换了手机之后账号好像有点不太对劲。”"},intent:{en:"security.device_binding_uncertain",zh:"风控 · 设备异常（置信度不足）"},confidence:.62,route:{en:"FLAG /v1/triage/human-escalation",zh:"置信度拦截 → 人工复核与数据审计"},status:"review",stage:"nodes",auditCode:"AUDIT#62C · FLAG < 0.85"}],Dt=[{en:"AI agents & workflows",zh:"AI 智能体与工作流"},{en:"Privacy with FHE / ZK",zh:"FHE / ZK 隐私技术"},{en:"Web3 & on-chain games",zh:"Web3 与链上游戏"},{en:"Tools for other builders",zh:"给开发者的工具"}],Ot=[{id:"all",label:{en:"Everything",zh:"全部"}},{id:"ai",label:{en:"AI & agents",zh:"AI 与智能体"}},{id:"web3",label:{en:"Web3 & privacy",zh:"Web3 与隐私"}},{id:"tools",label:{en:"Developer tools",zh:"开发工具"}},{id:"creative",label:{en:"Creative & play",zh:"创意与游戏"}}];function Te(){return typeof window>"u"?!1:window.innerWidth<=768||window.matchMedia("(pointer: coarse)").matches}function ue(t=2,c=1.35){if(typeof window>"u")return 1;const f=window.devicePixelRatio||1;return Math.min(f,Te()?c:t)}function Ut({paused:t=!1,className:c=""}){const f=h.useRef(null),g=h.useRef(null),a=h.useRef(t);return a.current=t,h.useEffect(()=>{const p=f.current,i=g.current;if(!p||!i)return;const n=i.getContext("2d");if(!n)return;const j=Te(),r=j?28:58,b=j?125:165;let w=1,m=1,A=0,_=!0;const d={x:-1e3,y:-1e3};let y=[];const E=()=>{y=Array.from({length:r},()=>({x:Math.random()*w,y:Math.random()*m,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.8+1.2}))},z=u=>{n.clearRect(0,0,w,m),n.strokeStyle="#5eead4",n.lineWidth=.85;for(let l=0;l<y.length;l+=1)for(let P=l+1;P<y.length;P+=1){const D=Math.hypot(y[l].x-y[P].x,y[l].y-y[P].y);D<b&&(n.globalAlpha=(1-D/b)*.28,n.beginPath(),n.moveTo(y[l].x,y[l].y),n.lineTo(y[P].x,y[P].y),n.stroke())}for(const l of y){a.current||(l.x+=l.vx,l.y+=l.vy,(l.x<0||l.x>w)&&(l.vx*=-1),(l.y<0||l.y>m)&&(l.vy*=-1),Math.hypot(l.x-d.x,l.y-d.y)<200&&(l.x-=(l.x-d.x)*.004,l.y-=(l.y-d.y)*.004));const P=.72+Math.sin(u*.001+l.x)*.28;n.fillStyle="#5eead4",n.globalAlpha=P*.2,n.beginPath(),n.arc(l.x,l.y,l.r*2.5,0,Math.PI*2),n.fill(),n.globalAlpha=P*.72,n.beginPath(),n.arc(l.x,l.y,l.r,0,Math.PI*2),n.fill()}n.globalAlpha=1},M=()=>{const u=p.getBoundingClientRect();w=Math.max(1,u.width),m=Math.max(1,u.height);const l=ue(1.5,1);i.width=Math.round(w*l),i.height=Math.round(m*l),n.setTransform(l,0,0,l,0,0),y.length||E(),z(performance.now())},o=u=>{const l=p.getBoundingClientRect();d.x=u.clientX-l.left,d.y=u.clientY-l.top},N=()=>{d.x=-1e3,d.y=-1e3},s=u=>{A=0,z(u),_&&!document.hidden&&!a.current&&(A=requestAnimationFrame(s))},v=()=>{!A&&_&&!document.hidden&&!a.current&&(A=requestAnimationFrame(s))},R=new ResizeObserver(M),x=new IntersectionObserver(([u])=>{_=(u==null?void 0:u.isIntersecting)??!0,_?v():A&&(cancelAnimationFrame(A),A=0)});return R.observe(p),x.observe(p),p.addEventListener("pointermove",o,{passive:!0}),p.addEventListener("pointerleave",N),M(),v(),()=>{A&&cancelAnimationFrame(A),R.disconnect(),x.disconnect(),p.removeEventListener("pointermove",o),p.removeEventListener("pointerleave",N)}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:f,className:`threeui-stage ${c}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:g,className:"threeui-canvas"})})}function Ht({lang:t,paused:c}){return e.jsxs("section",{className:"section-block about-band",id:"about","aria-labelledby":"about-title",children:[e.jsx(Ut,{paused:c}),e.jsxs("div",{className:"wrap about-grid",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"04 / 代码仓库背后的我":"04 / THE PERSON BEHIND THE REPOS"}),e.jsx("h2",{id:"about-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["一个好奇，",e.jsx("br",{}),"牵出",e.jsx("em",{children:"下一个。"})]}):e.jsxs(e.Fragment,{children:["One curiosity",e.jsx("br",{}),"leads to ",e.jsx("em",{children:"another."})]})}),e.jsxs("div",{className:"identity-card",children:[e.jsxs("div",{className:"identity-monogram","aria-hidden":"true",children:["aw",e.jsx("span",{children:"↗"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Alex Wang"}),e.jsx("span",{className:"identity-card__sub",children:t==="zh"?"GitHub 上叫 huaigu，也叫 Bojack":"huaigu on GitHub · also Bojack"})]})]})]}),e.jsxs("div",{className:"about-copy",children:[e.jsx("p",{className:"about-lead",children:t==="zh"?"我喜欢把有意思的想法，做成真正能用的东西。":"I like the part where an interesting idea becomes something you can actually use."}),e.jsx("p",{children:t==="zh"?"我做 Solidity 合约、链上游戏、FHE 开发工具，也尝试让 AI 解决实际问题。碰到难点，就先做个 Demo 弄明白，再把学到的东西整理成工具、示例和笔记。":"My work spans Solidity contracts, on-chain games, FHE developer tools, and practical AI experiments. I build demos to understand the hard parts, then turn what I learn into tools, examples, and notes."}),e.jsx("p",{children:t==="zh"?"这里有我自己做的项目，也有拿来研究和学习的 Fork。这些尝试，都记录了我是怎么一路探索过来的。":"Some repositories are projects I've built. Others are forks I explore and learn from. Both belong here—the experiments are part of the story."}),e.jsx("div",{className:"interest-grid",children:Dt.map(f=>e.jsx("div",{className:"interest-pill",children:re(f,t)},f.en))}),e.jsxs("a",{className:"glass-cta",href:"https://github.com/huaigu/huaigu",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:t==="zh"?"在 GitHub 认识我":"Meet me on GitHub"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})]})}const Q=(t,c,f)=>{const g=Math.PI/6;return{x:(t-f)*Math.cos(g),y:c+(t+f)*Math.sin(g)}},ke=(t,c,f,g,a,p)=>{const i=[Q(c-a,f-a,g-a),Q(c+a,f-a,g-a),Q(c+a,f-a,g+a),Q(c-a,f-a,g+a),Q(c-a,f+a,g-a),Q(c+a,f+a,g-a),Q(c+a,f+a,g+a),Q(c-a,f+a,g+a)];t.strokeStyle=p,t.lineWidth=1.1,t.beginPath(),t.moveTo(i[0].x,i[0].y),t.lineTo(i[1].x,i[1].y),t.lineTo(i[2].x,i[2].y),t.lineTo(i[3].x,i[3].y),t.closePath(),t.moveTo(i[4].x,i[4].y),t.lineTo(i[5].x,i[5].y),t.lineTo(i[6].x,i[6].y),t.lineTo(i[7].x,i[7].y),t.closePath(),t.moveTo(i[0].x,i[0].y),t.lineTo(i[4].x,i[4].y),t.moveTo(i[1].x,i[1].y),t.lineTo(i[5].x,i[5].y),t.moveTo(i[2].x,i[2].y),t.lineTo(i[6].x,i[6].y),t.moveTo(i[3].x,i[3].y),t.lineTo(i[7].x,i[7].y),t.stroke()};function Bt({variant:t,paused:c=!1,className:f=""}){const g=h.useRef(null),a=h.useRef(null),p=h.useRef(c),i=h.useRef(t);return p.current=c,i.current=t,h.useEffect(()=>{const n=g.current,j=a.current;if(!n||!j)return;const r=j.getContext("2d",{alpha:!0});if(!r)return;let b=240,w=220,m=0,A=!0,_=.8;const d=()=>{const N=n.getBoundingClientRect();b=Math.max(1,N.width),w=Math.max(1,N.height);const s=ue(2,1.5);j.width=Math.round(b*s),j.height=Math.round(w*s),r.setTransform(s,0,0,s,0,0),y()},y=()=>{r.clearRect(0,0,b,w),r.save(),r.translate(b/2,w/2+4);const N=Math.min(b,w)/210;r.scale(N,N);const s=i.current;if(s==="layers"){r.lineWidth=1;for(let u=4;u>=0;u-=1){const l=u*20-50+Math.sin(_+u*.45)*4.5,P=Q(-44,l,-44),D=Q(44,l,-44),H=Q(44,l,44),T=Q(-44,l,44);if(r.beginPath(),r.moveTo(P.x,P.y),r.lineTo(D.x,D.y),r.lineTo(H.x,H.y),r.lineTo(T.x,T.y),r.closePath(),r.fillStyle="rgba(5, 12, 11, 0.88)",r.fill(),r.strokeStyle=u===0?"rgba(94, 234, 212, 0.92)":"rgba(52, 211, 153, 0.22)",r.stroke(),u===0){r.save();const I=Q(0,l,0);r.translate(I.x,I.y),r.scale(1,.5);const C=44*.55;r.beginPath(),r.rect(-C,-C,C*2,C*2),r.strokeStyle="rgba(94, 234, 212, 0.55)",r.stroke(),r.clip();for(let F=-C;F<C;F+=4.5)r.beginPath(),r.moveTo(-C,F),r.lineTo(C,F),r.strokeStyle="rgba(94, 234, 212, 0.25)",r.stroke();r.restore()}if(u<4){const I=(u+1)*20-50+Math.sin(_+(u+1)*.45)*4.5,C=Q(-44,I,-44),F=Q(44,I,44);r.beginPath(),r.setLineDash([2,2]),r.moveTo(P.x,P.y),r.lineTo(C.x,C.y),r.moveTo(H.x,H.y),r.lineTo(F.x,F.y),r.strokeStyle="rgba(52, 211, 153, 0.16)",r.stroke(),r.setLineDash([])}}}else if(s==="nodes"){const R=Math.sin(_)*4.5;ke(r,-38,-R,-38,23,"rgba(52, 211, 153, 0.24)"),ke(r,38,R,-38,23,"rgba(52, 211, 153, 0.24)"),ke(r,-38,R,38,23,"rgba(52, 211, 153, 0.24)"),ke(r,38,-R,38,23,"rgba(52, 211, 153, 0.24)"),ke(r,0,Math.cos(_)*6-14,0,23*.94,"rgba(94, 234, 212, 0.88)")}else{const x=7.333333333333333;r.lineWidth=.95;const u=(l,P)=>{const D=Math.sqrt(l*l+P*P),H=Math.max(0,44-D*1.08),T=Math.sin(l*.2+_*1.4)*Math.cos(P*.2+_*1.4)*5;return-H-T+16};for(let l=-66;l<66;l+=x)for(let P=-66;P<66;P+=x){const D=u(P,l),H=u(P+x,l),T=u(P+x,l+x),I=u(P,l+x),C=Q(P,D,l),F=Q(P+x,H,l),L=Q(P+x,T,l+x),W=Q(P,I,l+x);r.beginPath(),r.moveTo(C.x,C.y),r.lineTo(F.x,F.y),r.lineTo(L.x,L.y),r.lineTo(W.x,W.y),r.closePath(),r.fillStyle="rgba(5, 11, 10, 0.92)",r.fill();const S=Math.max(0,-D/30),B=.08+S*.45;r.strokeStyle=S>.58?`rgba(94, 234, 212, ${B+.3})`:`rgba(52, 211, 153, ${B+.08})`,r.stroke()}}r.restore()},E=()=>{m=0,p.current||(_+=.016),y(),A&&!document.hidden&&!p.current&&(m=requestAnimationFrame(E))},z=()=>{!m&&A&&!document.hidden&&!p.current&&(m=requestAnimationFrame(E))},M=new ResizeObserver(d),o=new IntersectionObserver(([N])=>{A=(N==null?void 0:N.isIntersecting)??!0,A?z():m&&(cancelAnimationFrame(m),m=0)});return M.observe(n),o.observe(n),d(),z(),()=>{m&&cancelAnimationFrame(m),M.disconnect(),o.disconnect()}},[]),h.useEffect(()=>{window.dispatchEvent(new Event("resize"))},[t,c]),e.jsx("div",{ref:g,className:`threeui-diag ${f}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:a,className:"threeui-canvas"})})}const Gt=`#version 300 es
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }`,st=`#version 300 es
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
`,Wt=st+`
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
}`,Xt=st+`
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
}`,qt=`#version 300 es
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
}`,$t=`#version 300 es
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
}`,Yt=st+`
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
}`,Vt=new Float32Array([.5,.55,2.4,2.2,.32,.12,1.6,.05,.18,.04,.46,.3,1.5,0,9,1,1.9,.32,-.26,.1,.44]),Kt=new Float32Array([.24,.9,.42,.03,.075,.35,.85,1.6]);function nt({href:t,target:c,rel:f,onClick:g,paused:a=!1,children:p,className:i="",ariaLabel:n}){const j=h.useRef(null),r=h.useRef(null),b=h.useRef(null),[w,m]=h.useState(!1),[A,_]=h.useState(!1),[d,y]=h.useState(!0),E=h.useRef(a);E.current=a,h.useEffect(()=>{const M=j.current,o=r.current,N=b.current;if(!M||!o||!N)return;const s=o.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!s){y(!1);return}const v=(k,O)=>{const X=s.createShader(k);if(!X)throw new Error("Shader creation failed");if(s.shaderSource(X,O),s.compileShader(X),!s.getShaderParameter(X,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(X)||"Compile failed");return X},R=k=>{const O=s.createProgram();if(!O)throw new Error("Program creation failed");const X=v(s.VERTEX_SHADER,Gt),Ne=v(s.FRAGMENT_SHADER,k);if(s.attachShader(O,X),s.attachShader(O,Ne),s.bindAttribLocation(O,0,"position"),s.linkProgram(O),!s.getProgramParameter(O,s.LINK_STATUS))throw new Error(s.getProgramInfoLog(O)||"Link failed");const je={},Ae=s.getProgramParameter(O,s.ACTIVE_UNIFORMS);for(let we=0;we<Ae;we+=1){const be=s.getActiveUniform(O,we);be&&(je[be.name.replace("[0]","")]=s.getUniformLocation(O,be.name))}return{p:O,u:je,vs:X,fs:Ne}};let x;try{x=[R(Xt),R(Wt),R(qt),R($t),R(Yt)]}catch{y(!1);return}const[u,l,P,D,H]=x,T=s.createVertexArray();s.bindVertexArray(T);const I=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,I),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,2,s.FLOAT,!1,0,0);const C=!!s.getExtension("EXT_color_buffer_half_float"),F=()=>{const k=s.createTexture();s.bindTexture(s.TEXTURE_2D,k),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);const O=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,O),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0),{tex:k,fbo:O,w:0,h:0}},L=(k,O,X)=>{k.w===O&&k.h===X||(k.w=O,k.h=X,s.bindTexture(s.TEXTURE_2D,k.tex),C?s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,O,X,0,s.RGBA,s.HALF_FLOAT,null):s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,O,X,0,s.RGBA,s.UNSIGNED_BYTE,null))},W=F(),S=F(),B=F(),Y=F(),q=F(),G=F(),te=[W,S,B,Y,q,G];let J=0,V=0,me=0,Z=0,ve=0,xe=0,ge=2;const U=110;let $=!0;const se=()=>{const k=M.getBoundingClientRect(),O=N.getBoundingClientRect(),X=ue(2,1.5),Ne=Math.max(2,Math.round(k.width*X)),je=Math.max(2,Math.round(k.height*X));(Ne!==J||je!==V)&&(J=Ne,V=je,o.width=J,o.height=V),me=Math.max(4,O.width*X),Z=Math.max(4,O.height*X),ve=(O.left-k.left)*X+me/2,xe=V-((O.top-k.top)*X+Z/2),L(W,J,V),L(S,J,V);const Ae=Math.max(2,Math.ceil(J/2)),we=Math.max(2,Math.ceil(V/2));L(B,Ae,we),L(Y,Ae,we),ge=Math.max(1,Math.min(4,Math.round(Z/U)));const be=Math.max(2,Math.ceil(J/ge)),He=Math.max(2,Math.ceil(V/ge));L(q,be,He),L(G,be,He),$=!1},K=k=>{s.bindFramebuffer(s.FRAMEBUFFER,k?k.fbo:null),s.viewport(0,0,k?k.w:J,k?k.h:V),s.drawArrays(s.TRIANGLES,0,3)};let ie=.22,oe=.22,ee=0,he=0,ae=.6,ze=performance.now(),ce=0,Me=!0;const Ce=[0,1,2].map(()=>({x:0,y:0,t:-99,on:0})),Re=new Float32Array(12);let Xe=0;const le={x:0,y:0},fe={x:0,y:0};let De=0,Se=0;const ne={over:!1,press:!1,focus:!1},Pe=()=>{const k=ne.over||ne.press||ne.focus;oe=k?1:.22,he=ne.press?1:0,m(k),_(ne.press)},qe=k=>{const O=N.getBoundingClientRect(),X=Math.max(1,O.height);return[(k.clientX-(O.left+O.width/2))/X,(k.clientY-(O.top+O.height/2))/X]},Nt=(k,O)=>{const X=Ce[Xe];Xe=(Xe+1)%Ce.length,X.x=k,X.y=O,X.t=ae,X.on=1},rt=k=>{k.pointerType==="mouse"&&([le.x,le.y]=qe(k),fe.x=le.x,fe.y=le.y,Se=0,ne.over=!0,Pe())},it=k=>{k.pointerType==="mouse"&&(ne.over=!1,Pe())},ot=k=>{!ne.over&&!ne.press||([le.x,le.y]=qe(k))},at=k=>{[le.x,le.y]=qe(k),ne.press=!0,Pe(),Nt(le.x,le.y)},Oe=()=>{ne.press&&(ne.press=!1,Pe())},ct=()=>{ne.focus=N.matches(":focus-visible"),Pe()},lt=()=>{ne.focus=!1,Pe()},Ue=k=>{ce=0;const O=Math.min((k-ze)/1e3,1/20);ze=k,E.current||(ae+=O);const X=oe>ie?1-Math.pow(.0012,O):1-Math.pow(2e-4,O);ie+=(oe-ie)*X;const Ne=he>ee?1-Math.pow(1e-9,O):1-Math.pow(.004,O);ee+=(he-ee)*Ne;for(let de=0;de<Ce.length;de+=1){const pe=Ce[de];pe.on&&ae-pe.t>4&&(pe.on=0),Re[de*4]=pe.x,Re[de*4+1]=pe.y,Re[de*4+2]=pe.t,Re[de*4+3]=pe.on}const je=1-Math.pow(.0016,O),Ae=(le.x-fe.x)*je,we=(le.y-fe.y)*je;fe.x+=Ae,fe.y+=we;const be=Math.min(Math.hypot(Ae,we)/Math.max(O,.001)/4.5,1);Se+=(be-Se)*(1-Math.pow(be>Se?.001:.02,O));const He=ne.over||ne.press?1:0;De+=(He-De)*(1-Math.pow(.004,O)),$&&se();const At=Math.max(1.5,3.2*(Z/516));s.bindVertexArray(T),s.useProgram(u.p),s.uniform2f(u.u.uC,ve,xe),s.uniform2f(u.u.uHalf,me/2,Z/2),s.uniform1f(u.u.uT,ae),s.uniform1f(u.u.uHover,ie),s.uniform1f(u.u.uPress,ee),s.uniform4fv(u.u.uRip,Re),s.uniform4f(u.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(u.u.uRipK2,.18,6,1.15,.45),s.uniform4f(u.u.uPtr,fe.x,fe.y,De,Se),s.uniform4f(u.u.uPtrK,.55,.32,.4,.8),s.uniform1fv(u.u.uP,Vt),K(W),s.useProgram(l.p),s.uniform2f(l.u.uC,ve,xe),s.uniform2f(l.u.uHalf,me/2,Z/2),s.uniform1f(l.u.uT,ae),s.uniform1f(l.u.uBw,At),s.uniform1f(l.u.uPress,ee),s.uniform4fv(l.u.uRip,Re),s.uniform4f(l.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(l.u.uRipK2,.18,6,1.15,.45),s.uniform4f(l.u.uPtr,fe.x,fe.y,De,Se),s.uniform4f(l.u.uPtrK,.55,.32,.4,.8),s.uniform1fv(l.u.uE,Kt),K(S),s.useProgram(P.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,W.tex),s.uniform1i(P.u.uTex,0),s.uniform1f(P.u.uAdd,0),s.uniform2f(P.u.uDstTexel,1/B.w,1/B.h),K(B),s.useProgram(D.p),s.uniform1i(D.u.uTex,0),s.uniform2f(D.u.uTexel,1/B.w,1/B.h);const Ye=.24*(Z*.5)*.95;if(Ye>.1){const de=Math.min(3,Math.max(1,Math.ceil(Ye/3)));s.uniform1f(D.u.uR,Ye/Math.sqrt(de)/1.95);for(let pe=0;pe<de;pe+=1)s.bindTexture(s.TEXTURE_2D,B.tex),s.uniform2f(D.u.uDir,1,0),K(Y),s.bindTexture(s.TEXTURE_2D,Y.tex),s.uniform2f(D.u.uDir,0,1),K(B)}s.useProgram(P.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,B.tex),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,S.tex),s.uniform1i(P.u.uTex,0),s.uniform1i(P.u.uTex2,1),s.uniform1f(P.u.uAdd,1),s.uniform2f(P.u.uDstTexel,1/q.w,1/q.h),K(q),s.useProgram(D.p),s.activeTexture(s.TEXTURE0),s.uniform1i(D.u.uTex,0),s.uniform2f(D.u.uTexel,1/q.w,1/q.h);const _t=1.3*(Z/ge)/U;for(const de of[1,2.5,5.5])s.uniform1f(D.u.uR,de*_t),s.bindTexture(s.TEXTURE_2D,q.tex),s.uniform2f(D.u.uDir,1,0),K(G),s.bindTexture(s.TEXTURE_2D,G.tex),s.uniform2f(D.u.uDir,0,1),K(q);s.useProgram(H.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,B.tex),s.uniform1i(H.u.uSoft,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,S.tex),s.uniform1i(H.u.uRim,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,q.tex),s.uniform1i(H.u.uGlow,2),s.uniform2f(H.u.uRes,J,V),s.uniform2f(H.u.uC,ve,xe),s.uniform2f(H.u.uHalf,me/2,Z/2),s.uniform1f(H.u.uT,ae),s.uniform4fv(H.u.uRip,Re),s.uniform4f(H.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(H.u.uRipK2,.18,6,1.15,.45),s.uniform1f(H.u.uGlowGain,1.85),s.uniform1f(H.u.uGlowIn,.3),s.uniform1f(H.u.uOccl,.6),s.uniform1f(H.u.uDim,.44),s.uniform1f(H.u.uPunch,1.5),K(null),Me&&!document.hidden&&!E.current&&(ce=requestAnimationFrame(Ue))},dt=()=>{!ce&&Me&&!document.hidden&&!E.current&&(ze=performance.now(),ce=requestAnimationFrame(Ue))},$e=new ResizeObserver(()=>{$=!0,se(),Ue(performance.now())}),ut=new IntersectionObserver(([k])=>{Me=(k==null?void 0:k.isIntersecting)??!0,Me?dt():ce&&(cancelAnimationFrame(ce),ce=0)});return $e.observe(M),$e.observe(N),ut.observe(M),N.addEventListener("pointerenter",rt),N.addEventListener("pointerleave",it),N.addEventListener("pointerdown",at),N.addEventListener("focus",ct),N.addEventListener("blur",lt),window.addEventListener("pointermove",ot,{passive:!0}),window.addEventListener("pointerup",Oe),window.addEventListener("pointercancel",Oe),se(),Ue(performance.now()),dt(),()=>{ce&&cancelAnimationFrame(ce),$e.disconnect(),ut.disconnect(),N.removeEventListener("pointerenter",rt),N.removeEventListener("pointerleave",it),N.removeEventListener("pointerdown",at),N.removeEventListener("focus",ct),N.removeEventListener("blur",lt),window.removeEventListener("pointermove",ot),window.removeEventListener("pointerup",Oe),window.removeEventListener("pointercancel",Oe),te.forEach(k=>{s.deleteTexture(k.tex),s.deleteFramebuffer(k.fbo)}),x.forEach(k=>{s.deleteShader(k.vs),s.deleteShader(k.fs),s.deleteProgram(k.p)}),s.deleteBuffer(I),s.deleteVertexArray(T)}},[]),h.useEffect(()=>{a||window.dispatchEvent(new Event("resize"))},[a]);const z=`lm-stage${w?" is-hot":""}${A?" is-press":""}${d?"":" is-fallback"} ${i}`.trim();return e.jsxs("div",{ref:j,className:z,children:[e.jsx("div",{className:"lm-plate","aria-hidden":"true"}),e.jsx("canvas",{ref:r,className:"lm-canvas","aria-hidden":"true"}),t?e.jsx("a",{ref:b,href:t,target:c,rel:f,className:"lm-control","aria-label":n,onClick:g,children:p}):e.jsx("button",{ref:b,type:"button",className:"lm-control","aria-label":n,onClick:g,children:p})]})}const Zt=[{num:"01",stage:"layers",title:{en:"Understand the intent",zh:"理解意图"},desc:{en:"Classify the request and inspect the prediction.",zh:"给请求分类，并检查模型的预测结果。"}},{num:"02",stage:"nodes",title:{en:"Check the confidence",zh:"检查置信度"},desc:{en:"Apply routing thresholds and flag uncertain cases.",zh:"按阈值分流，把拿不准的情况标出来。"}},{num:"03",stage:"flow",title:{en:"Make it usable",zh:"让它真正可用"},desc:{en:"Connect service endpoints, business rules, and audits.",zh:"接上服务接口、业务规则和审计记录。"}}];function Qt({lang:t,paused:c}){const[f,g]=h.useState(0),[a,p]=h.useState("layers"),i=Ke[f],n=j=>{g(j),p(Ke[j].stage)};return e.jsx("section",{className:"section-block laya-section",id:"applied-ai","aria-labelledby":"laya-title",children:e.jsxs("div",{className:"wrap laya-grid",children:[e.jsxs("div",{className:"laya-copy",children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"02 / AI 实践":"02 / APPLIED AI"}),e.jsx("h2",{id:"laya-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["从模型预测，",e.jsx("br",{}),"到",e.jsx("em",{children:"真正能用的流程。"})]}):e.jsxs(e.Fragment,{children:["From a prediction",e.jsx("br",{}),"to a ",e.jsx("em",{children:"practical workflow."})]})}),e.jsx("p",{className:"laya-subtitle",children:t==="zh"?"把 Laya 用起来":"Laya, in practice"}),e.jsx("p",{children:t==="zh"?"模型给工单分好类之后，接下来做什么？这组实战示例把中文意图分类、置信度检查、分流规则、数据审计和 FastAPI 服务串了起来。":"What happens after a model classifies a support ticket? These hands-on examples connect Chinese-language intent classification to confidence checks, routing rules, data audits, and a FastAPI service."}),e.jsx("p",{children:t==="zh"?"从 Notebook 里的模型，到业务里能用的流程。这是一组小而实用的示例，配有中英文说明。":"A small, practical collection for taking a model out of a notebook and into a business workflow—with English and Chinese guides."}),e.jsx("div",{className:"laya-actions",children:e.jsxs(nt,{href:"https://github.com/huaigu/laya-article-examples",target:"_blank",rel:"noopener noreferrer",paused:c,children:[e.jsx("span",{children:t==="zh"?"查看 Laya 实战示例":"Explore the Laya examples"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})})]}),e.jsxs("div",{className:"laya-console",children:[e.jsxs("div",{className:"laya-console__top",children:[e.jsx("span",{children:t==="zh"?"示例管道 · 交互演示":"INSIDE THE EXAMPLES · INTERACTIVE"}),e.jsx("span",{children:"PYTHON / FASTAPI"})]}),e.jsx("div",{className:"laya-ticket-picker",role:"group","aria-label":t==="zh"?"选择一条测试工单":"Pick a sample ticket",children:Ke.map((j,r)=>e.jsx("button",{type:"button",className:"laya-ticket-btn","aria-pressed":f===r,onClick:()=>n(r),children:t==="zh"?`工单 #0${r+1}`:`Ticket #0${r+1}`},j.id))}),e.jsxs("div",{className:"laya-split",children:[e.jsxs("div",{className:"laya-diag-box",children:[e.jsx(Bt,{variant:a,paused:c}),e.jsx("span",{className:"laya-diag-label",children:a==="layers"?"LAYERS // CLASSIFY":a==="nodes"?"NODES // THRESHOLD":"FLOW // FASTAPI"})]}),e.jsxs("div",{className:"laya-trace","aria-live":"polite",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:8},children:[e.jsx("span",{children:t==="zh"?"客户请求":"CUSTOMER REQUEST"}),e.jsx("span",{children:i.auditCode})]}),e.jsx("p",{className:"laya-trace__quote",children:re(i.text,t)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:6},children:[e.jsx("span",{children:t==="zh"?"意图预测":"INTENT"}),e.jsx("strong",{children:re(i.intent,t)})]}),e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:6},children:[e.jsx("span",{children:t==="zh"?"置信度":"CONFIDENCE"}),e.jsxs("strong",{children:[Math.round(i.confidence*100),"%"]})]}),e.jsx("div",{className:"laya-confidence-bar",children:e.jsx("div",{className:`laya-confidence-fill ${i.status==="auto"?"is-auto":"is-review"}`,style:{width:`${Math.round(i.confidence*100)}%`}})})]}),e.jsx("div",{className:`laya-route-pill ${i.status==="review"?"is-review":""}`,children:re(i.route,t)})]})]}),e.jsx("div",{className:"laya-steps",role:"group","aria-label":t==="zh"?"流程阶段":"Pipeline stages",children:Zt.map(j=>e.jsxs("button",{type:"button",className:`laya-step${a===j.stage?" is-active":""}`,onClick:()=>p(j.stage),children:[e.jsx("span",{className:"laya-step__num",children:j.num}),e.jsx("strong",{children:re(j.title,t)}),e.jsx("p",{children:re(j.desc,t)})]},j.num))})]})]})})}function Jt({lines:t,paused:c=!1,className:f=""}){const g=h.useId().replace(/:/g,""),a=h.useRef(null),p=h.useRef(null),i=h.useRef([]),n=h.useRef(c);n.current=c;const j=[...t[0].split(/(\s+)/),`
`,...t[1].split(/(\s+)/)];h.useEffect(()=>{const b=a.current,w=p.current;if(!b||!w)return;const m=w.getContext("2d");if(!m)return;const A=Te(),_=A?24:42;let d=600,y=320,E=0,z=!0;const M={x:-1e3,y:-1e3,inside:!1};let o=[],N=[];const s=()=>{const T=b.getBoundingClientRect();N=[];for(const I of i.current){if(!I)continue;const C=I.getBoundingClientRect();N.push({x:C.left-T.left+C.width*.5,y:C.top-T.top+C.height*.5,el:I,active:!1})}},v=()=>{const T=b.getBoundingClientRect();d=Math.max(1,T.width),y=Math.max(1,T.height);const I=ue(1.5,1);w.width=Math.round(d*I),w.height=Math.round(y*I),m.setTransform(I,0,0,I,0,0),o.length||(o=Array.from({length:_},()=>({x:d*.5+(Math.random()-.5)*d*.45,y:y*.5+(Math.random()-.5)*y*.4,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.5)*1.4,r:(A?11:15)*(.75+Math.random()*.55),angle:Math.random()*Math.PI*2}))),s(),u()},R=T=>{const I=b.getBoundingClientRect();M.x=T.clientX-I.left,M.y=T.clientY-I.top,M.inside=!0},x=()=>{M.inside=!1,M.x=-1e3,M.y=-1e3},u=()=>{if(m.clearRect(0,0,d,y),!n.current)for(const T of o){if(T.angle+=(Math.random()-.5)*.18,T.vx+=Math.cos(T.angle)*.32,T.vy+=Math.sin(T.angle)*.32,T.vx*=.945,T.vy*=.945,M.inside){const F=M.x-T.x,L=M.y-T.y;Math.hypot(F,L)<360&&(T.vx+=F*.0026,T.vy+=L*.0026)}let I=null,C=1/0;for(const F of N){const L=Math.hypot(F.x-T.x,F.y-T.y);L<C&&(C=L,I=F)}I&&C<190&&(T.vx+=(I.x-T.x)*.007,T.vy+=(I.y-T.y)*.007),T.x+=T.vx,T.y+=T.vy,T.x<-30&&(T.x=d+30),T.x>d+30&&(T.x=-30),T.y<-30&&(T.y=y+30),T.y>y+30&&(T.y=-30)}for(const T of N){let I=!1;for(const C of o)if(Math.hypot(T.x-C.x,T.y-C.y)<76){I=!0;break}I!==T.active&&(T.active=I,T.el.classList.toggle("is-lit",I))}m.strokeStyle="rgba(94, 234, 212, 0.17)",m.lineWidth=3.2;for(let T=0;T<o.length;T+=1){const I=o[T];for(let C=T+1;C<o.length;C+=1){const F=o[C];Math.hypot(I.x-F.x,I.y-F.y)<135&&(m.beginPath(),m.moveTo(I.x,I.y),m.lineTo(F.x,F.y),m.stroke())}}for(let T=0;T<o.length;T+=1){const I=o[T];m.beginPath(),m.arc(I.x,I.y,I.r,0,Math.PI*2),m.fillStyle=T%3===0?"rgba(94, 234, 212, 0.34)":"rgba(167, 139, 250, 0.28)",m.fill()}},l=()=>{E=0,u(),z&&!document.hidden&&!n.current&&(E=requestAnimationFrame(l))},P=()=>{!E&&z&&!document.hidden&&!n.current&&(E=requestAnimationFrame(l))},D=new ResizeObserver(v),H=new IntersectionObserver(([T])=>{z=(T==null?void 0:T.isIntersecting)??!0,z?P():E&&(cancelAnimationFrame(E),E=0)});return D.observe(b),H.observe(b),b.addEventListener("pointermove",R,{passive:!0}),b.addEventListener("pointerleave",x),v(),P(),()=>{E&&cancelAnimationFrame(E),D.disconnect(),H.disconnect(),b.removeEventListener("pointermove",R),b.removeEventListener("pointerleave",x)}},[t[0],t[1]]),h.useEffect(()=>{c||window.dispatchEvent(new Event("resize"))},[c]);let r=0;return e.jsxs("div",{ref:a,className:`semantic-bloom ${f}`.trim(),children:[e.jsx("svg",{className:"sr-only",width:"0",height:"0","aria-hidden":"true",children:e.jsx("defs",{children:e.jsxs("filter",{id:`bloom-goo-${g}`,children:[e.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"11",result:"blur"}),e.jsx("feColorMatrix",{in:"blur",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8",result:"goo"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"goo",operator:"atop"})]})})}),e.jsx("canvas",{ref:p,className:"semantic-bloom__canvas",style:{filter:`url(#bloom-goo-${g})`},"aria-hidden":"true"}),e.jsx("div",{className:"semantic-bloom__text",children:j.map((b,w)=>{if(b===`
`)return e.jsx("br",{},`br-${w}`);if(!b.trim())return e.jsx("span",{children:b},`sp-${w}`);const m=r;r+=1;const A=w>t[0].split(/(\s+)/).length;return e.jsx("span",{ref:_=>{i.current[m]=_},className:`semantic-bloom__word${A?" is-accent":""}`,children:b},`w-${w}`)})})]})}function es({lang:t,paused:c}){const f=t==="zh"?["一起做点","有意思的东西。"]:["Let's build","something interesting."];return e.jsxs(e.Fragment,{children:[e.jsx("section",{className:"closing-section","aria-label":t==="zh"?"联系与开源":"Connect on GitHub",children:e.jsxs("div",{className:"wrap",children:[e.jsx("p",{className:"closing-eyebrow",children:t==="zh"?"总有下一个值得探索的想法。":"ALWAYS ANOTHER IDEA WORTH EXPLORING."}),e.jsx(Jt,{lines:f,paused:c}),e.jsxs("div",{className:"closing-bottom",children:[e.jsx("p",{children:t==="zh"?"看看代码，关注一次实验，或者在 GitHub 上聊聊。":"Find my code, follow an experiment, or start a conversation on GitHub."}),e.jsxs(nt,{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",paused:c,children:[e.jsx("span",{children:t==="zh"?"在 GitHub 找到我":"Find me on GitHub"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})}),e.jsx("footer",{className:"site-footer",children:e.jsxs("div",{className:"wrap site-footer__inner",children:[e.jsxs("a",{href:"#top",className:"footer-brand",children:["huaigu",e.jsx("span",{children:"/"}),"Alex Wang"]}),e.jsx("span",{className:"footer-note",children:t==="zh"?"因好奇而创造，在开源中分享。":"Built with curiosity. Shared in the open."}),e.jsx("a",{href:"#top",className:"footer-top",children:t==="zh"?"回到顶部 ↑":"Back to top ↑"})]})})]})}const ts=`
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }
`,ss=`
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_morph;
uniform float u_noise_scale;
uniform float u_mouse_amount;
uniform float u_metal;
uniform float u_camera;
uniform vec2 u_offset;

#define MAX_STEPS 64
#define MAX_DIST 18.0
#define SURF_DIST 0.0025

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

float map(vec3 p, float t) {
  float radius = 1.78;
  float morph = snoise(p * (0.8 * u_noise_scale) + t * 0.11) * 0.22;
  morph += snoise(p * (1.5 * u_noise_scale) - t * 0.06 + 10.0) * 0.09;
  morph += snoise(p * (3.0 * u_noise_scale) + t * 0.03) * 0.025;
  return length(p) - radius + morph * u_morph;
}

vec3 calcNormal(vec3 p, float t) {
  vec2 e = vec2(0.0025, 0.0);
  return normalize(vec3(
    map(p+e.xyy, t) - map(p-e.xyy, t),
    map(p+e.yxy, t) - map(p-e.yxy, t),
    map(p+e.yyx, t) - map(p-e.yyx, t)
  ));
}

vec3 envLighting(vec3 rd, vec2 mouse) {
  vec3 col = vec3(0.025, 0.028, 0.045);
  vec3 keyDir = normalize(vec3(0.5 + mouse.x, 1.0 + mouse.y * 0.5, 1.2));
  float key = pow(max(dot(rd, keyDir), 0.0), 10.0);
  col += vec3(0.88, 0.92, 1.0) * key * 1.45;
  vec3 rimDir = normalize(vec3(-0.8, -0.2, -1.0));
  float rim = pow(max(dot(rd, rimDir), 0.0), 5.0);
  col += vec3(0.54, 0.36, 0.96) * rim * 1.15;
  vec3 fillDir = normalize(vec3(-1.0, 0.5, 0.5));
  float fill = pow(max(dot(rd, fillDir), 0.0), 3.0);
  col += vec3(0.18, 0.82, 0.72) * fill * 0.55;
  float panel = exp(-pow((rd.y - 0.2) * 4.0, 2.0)) * smoothstep(-0.5, 0.5, rd.z);
  col += vec3(0.18, 0.16, 0.26) * panel;
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y) - u_offset;
  float t = u_time * 0.85;
  vec2 m = u_mouse * u_mouse_amount;
  vec3 ro = vec3(0.0, 0.0, u_camera);
  vec3 lookAt = vec3(m.x, m.y, 0.0);
  vec3 fwd = normalize(lookAt - ro);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
  vec3 up = cross(fwd, right);
  vec3 rd = normalize(fwd + uv.x * right + uv.y * up);
  vec3 col = vec3(0.02, 0.026, 0.042);
  float d = 0.0;
  for(int i=0; i<MAX_STEPS; i++) {
    vec3 p = ro + rd * d;
    float ds = map(p, t);
    d += ds;
    if(d > MAX_DIST || abs(ds) < SURF_DIST) break;
  }
  if(d < MAX_DIST) {
    vec3 p = ro + rd * d;
    vec3 n = calcNormal(p, t);
    vec3 ref = reflect(rd, n);
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.5);
    fresnel = mix(0.42, 1.0, fresnel);
    vec3 env = envLighting(ref, u_mouse);
    col = env * fresnel * 1.85 * u_metal;
    vec3 lightPos = normalize(vec3(0.5 + u_mouse.x, 1.0, 1.0));
    float spec = pow(max(dot(ref, lightPos), 0.0), 54.0);
    col += vec3(0.95, 0.96, 1.0) * spec * 1.9 * u_metal;
    float disp = map(p, t) - (length(p) - 1.78);
    col *= mix(0.72, 1.0, smoothstep(-0.1, 0.1, disp));
  }
  float bloom = exp(-length(uv) * 2.2);
  col += vec3(0.07, 0.04, 0.14) * bloom;
  col = col / (col + 0.52);
  col = pow(col, vec3(1.0/2.2));
  gl_FragColor = vec4(col, 1.0);
}
`;function pt(t,c,f){const g=t.createShader(c);if(!g)throw new Error("Unable to create LiquidForm shader");if(t.shaderSource(g,f),t.compileShader(g),!t.getShaderParameter(g,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(g)??"LiquidForm compile failed");return g}function ns({paused:t=!1,pulseTick:c=0,className:f=""}){const g=h.useRef(null),a=h.useRef(null),p=h.useRef(t),i=h.useRef(0);return p.current=t,h.useEffect(()=>{c>0&&(i.current=1)},[c]),h.useEffect(()=>{const n=g.current,j=a.current;if(!n||!j)return;const r=j.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!r)return;let b,w;const m=r.createProgram();if(!m)return;try{if(b=pt(r,r.VERTEX_SHADER,ts),w=pt(r,r.FRAGMENT_SHADER,ss),r.attachShader(m,b),r.attachShader(m,w),r.linkProgram(m),!r.getProgramParameter(m,r.LINK_STATUS))return}catch{return}r.useProgram(m);const A=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,A),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);const _=r.getAttribLocation(m,"a_pos");r.enableVertexAttribArray(_),r.vertexAttribPointer(_,2,r.FLOAT,!1,0,0);const d={res:r.getUniformLocation(m,"u_res"),time:r.getUniformLocation(m,"u_time"),mouse:r.getUniformLocation(m,"u_mouse"),morph:r.getUniformLocation(m,"u_morph"),noiseScale:r.getUniformLocation(m,"u_noise_scale"),mouseAmount:r.getUniformLocation(m,"u_mouse_amount"),metal:r.getUniformLocation(m,"u_metal"),camera:r.getUniformLocation(m,"u_camera"),offset:r.getUniformLocation(m,"u_offset")};let y=0,E=0,z=0,M=0,o=0,N=!0,s=0,v=performance.now(),R=.28,x=0,u=5.1;const l=()=>{const L=n.getBoundingClientRect(),W=Math.min(ue(1.5,1),Te()?1:1.5);j.width=Math.max(1,Math.round(L.width*W)),j.height=Math.max(1,Math.round(L.height*W)),r.viewport(0,0,j.width,j.height),L.width>=1024?(R=.34,x=.02,u=5):(R=0,x=-.14,u=5.8),D(performance.now())},P=L=>{y=L.clientX/Math.max(1,window.innerWidth)*2-1,E=-(L.clientY/Math.max(1,window.innerHeight)*2-1)},D=L=>{const W=Math.min((L-v)*.001,.05);v=L,p.current||(s+=W),i.current>.002?i.current*=.94:i.current=0,z+=(y-z)*.05,M+=(E-M)*.05,r.uniform2f(d.res,j.width,j.height),r.uniform1f(d.time,s),r.uniform2f(d.mouse,z,M),r.uniform1f(d.morph,1.15+i.current*1.1),r.uniform1f(d.noiseScale,1+i.current*.35),r.uniform1f(d.mouseAmount,.22),r.uniform1f(d.metal,1.08),r.uniform1f(d.camera,u),r.uniform2f(d.offset,R,x),r.drawArrays(r.TRIANGLE_STRIP,0,4)},H=L=>{o=0,D(L),N&&!document.hidden&&!p.current&&(o=requestAnimationFrame(H))},T=()=>{!o&&N&&!document.hidden&&!p.current&&(v=performance.now(),o=requestAnimationFrame(H))},I=()=>{document.hidden&&o?(cancelAnimationFrame(o),o=0):T()},C=new ResizeObserver(l),F=new IntersectionObserver(([L])=>{N=(L==null?void 0:L.isIntersecting)??!0,N?T():o&&(cancelAnimationFrame(o),o=0)});return C.observe(n),F.observe(n),window.addEventListener("pointermove",P,{passive:!0}),document.addEventListener("visibilitychange",I),l(),T(),()=>{o&&cancelAnimationFrame(o),C.disconnect(),F.disconnect(),window.removeEventListener("pointermove",P),document.removeEventListener("visibilitychange",I),r.deleteBuffer(A),r.deleteShader(b),r.deleteShader(w),r.deleteProgram(m)}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:g,className:`threeui-stage ${f}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:a,className:"threeui-canvas"})})}function rs({paused:t=!1,pulseTick:c=0,speed:f=1,hue:g=0,className:a=""}){const p=h.useRef(null),i=h.useRef(null),n=h.useRef(t),j=h.useRef(f),r=h.useRef(0);return n.current=t,j.current=f,h.useEffect(()=>{c>0&&(r.current=1)},[c]),h.useEffect(()=>{const b=p.current,w=i.current;if(!b||!w)return;let m;try{m=new Ie({canvas:w,alpha:!0,antialias:!Te(),powerPreference:"high-performance"})}catch{return}m.setPixelRatio(ue(2,1.35));const A=new Le,_=new jt(45,1,.1,1e3),d=new Et;A.add(d);const y=Te(),E=2.25,z=y?7200:15e3,M=new Float32Array(z*3),o=new Float32Array(z*3),N=new _e(6220500),s=new _e(10980346),v=new _e(3223169);let R=0;for(let U=0;U<z;U+=1){const $=Math.acos(-1+2*U/z),se=Math.sqrt(z*Math.PI)*$,K=E*Math.cos(se)*Math.sin($),ie=E*Math.sin(se)*Math.sin($),oe=E*Math.cos($),ee=Math.sin(K*3.5)*Math.cos(ie*3.5)*Math.sin(oe*3.5)+Math.cos(K*6)*.4;if(ee<=-.1)continue;const he=1+ee*.11;M[R*3]=K*he,M[R*3+1]=ie*he,M[R*3+2]=oe*he;const ae=ee>.55?s.clone().lerp(N,.72):v.clone().lerp(s,ee>.15?.75:.3);o[R*3]=ae.r,o[R*3+1]=ae.g,o[R*3+2]=ae.b,R+=1}const x=new Qe;x.setAttribute("position",new Ge(M.slice(0,R*3),3)),x.setAttribute("color",new Ge(o.slice(0,R*3),3));const u=new Mt({size:y?.028:.022,vertexColors:!0,transparent:!0,opacity:.94,blending:Be,depthWrite:!1});d.add(new St(x,u));const l=new Tt({color:6809849,transparent:!0,opacity:.34,blending:Be}),P=[],D=[],H=[],T=[],I=[];for(let U=0;U<6;U+=1){const $=new Qe,se=[],K=E*(1.08+U*.037%.22);for(let oe=0;oe<=90;oe+=1){const ee=oe/90*Math.PI*2;se.push(Math.cos(ee)*K,Math.sin(ee)*K,Math.sin(ee*4)*.1)}$.setAttribute("position",new Pt(se,3)),P.push($);const ie=new Ft($,l);if(ie.rotation.x=U*.85+.4,ie.rotation.y=U*1.12,d.add(ie),I.push(ie),U%2!==0){const oe=new ht(.032,16,16),ee=new Je({color:U===1?6220500:12616956}),he=new Fe(oe,ee),ae=U*2.1;he.position.set(Math.cos(ae)*K,Math.sin(ae)*K,0),ie.add(he);const ze=new ht(.1,16,16),ce=new Je({color:U===1?3003583:11032055,transparent:!0,opacity:.26,blending:Be}),Me=new Fe(ze,ce);he.add(Me),D.push(oe,ze),H.push(ee,ce),T.push(ce)}}let C=1,F=0,L=0,W=-2,S=0,B=0,Y=0,q=0,G=0,te=!0;const J=()=>{const U=b.getBoundingClientRect(),$=Math.max(1,U.width),se=Math.max(1,U.height);_.aspect=$/se,_.updateProjectionMatrix(),m.setSize($,se,!1),$>=1024?(F=1.85,L=.05,W=-1.6,C=1.18,_.position.z=5.4):$>=768?(F=.9,L=-.15,W=-2.2,C=1.02,_.position.z=5.9):(F=0,L=-.35,W=-2.8,C=.92,_.position.z=6.3),d.position.set(F,L,W),d.scale.setScalar(C),m.render(A,_)},V=U=>{const $=U.clientX/Math.max(1,window.innerWidth)*2-1,se=U.clientY/Math.max(1,window.innerHeight)*2-1;S=$,B=se},me=()=>{G=0;const U=r.current;U>.002?r.current*=.945:r.current=0,Y+=(S-Y)*.04,q+=(B-q)*.04;const $=j.current*(1+U*3.2),se=1+Math.sin(U*Math.PI)*.14;n.current||(d.rotation.y+=.0014*$,d.rotation.x+=45e-5*$,I.forEach((K,ie)=>{K.rotation.z+=9e-4*$*(ie%2===0?1:-1)})),d.position.x=F+Y*.28,d.position.y=L-q*.22,d.scale.setScalar(C*se),u.opacity=Math.min(1,.85+U*.15),l.opacity=Math.min(.75,.28+U*.42),T.forEach(K=>{K.opacity=Math.min(.7,.26+U*.35)}),m.render(A,_),te&&!document.hidden&&!n.current&&(G=requestAnimationFrame(me))},Z=()=>{!G&&te&&!document.hidden&&!n.current&&(G=requestAnimationFrame(me))},ve=()=>{document.hidden&&G?(cancelAnimationFrame(G),G=0):Z()},xe=new ResizeObserver(J),ge=new IntersectionObserver(([U])=>{te=(U==null?void 0:U.isIntersecting)??!0,te?Z():G&&(cancelAnimationFrame(G),G=0)});return xe.observe(b),ge.observe(b),window.addEventListener("pointermove",V,{passive:!0}),document.addEventListener("visibilitychange",ve),J(),Z(),()=>{G&&cancelAnimationFrame(G),xe.disconnect(),ge.disconnect(),window.removeEventListener("pointermove",V),document.removeEventListener("visibilitychange",ve),x.dispose(),u.dispose(),l.dispose(),P.forEach(U=>U.dispose()),D.forEach(U=>U.dispose()),H.forEach(U=>U.dispose()),m.dispose()}},[]),h.useEffect(()=>{!t&&i.current&&window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:p,className:`threeui-stage ${a}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:i,className:"threeui-canvas",style:g?{filter:`hue-rotate(${g}deg)`}:void 0})})}const vt=200,Ze=-1800;function is({paused:t=!1,pulseTick:c=0,className:f=""}){const g=h.useRef(null),a=h.useRef(null),p=h.useRef(t),i=h.useRef(0);return p.current=t,h.useEffect(()=>{c>0&&(i.current=1)},[c]),h.useEffect(()=>{const n=g.current,j=a.current;if(!n||!j)return;let r;try{r=new Ie({canvas:j,alpha:!0,antialias:!Te(),powerPreference:"high-performance"})}catch{return}r.setPixelRatio(ue(2,1.35));const b=Te(),w=198156,m=new Le;m.background=new _e(w),m.fog=new kt(w,.00105);const A=new jt(75,1,.1,2e3);A.position.z=0;const _=new Et;m.add(_);const d=b?280:620,y=new Qe,E=new Float32Array(d*6),z=new Float32Array(d*6),M=[1096065,3003583,3718648,16498468,16777215].map(S=>new _e(S));for(let S=0;S<d;S+=1){const B=Math.random()*Math.PI*2,Y=Math.random()*640+28,q=Math.cos(B)*Y,G=Math.sin(B)*Y,te=(Math.random()-.5)*2e3,J=Math.random()*210+80;E[S*6]=q,E[S*6+1]=G,E[S*6+2]=te,E[S*6+3]=q,E[S*6+4]=G,E[S*6+5]=te+J;const V=M[S%M.length];z[S*6]=V.r,z[S*6+1]=V.g,z[S*6+2]=V.b,z[S*6+3]=V.r,z[S*6+4]=V.g,z[S*6+5]=V.b}y.setAttribute("position",new Ge(E,3)),y.setAttribute("color",new Ge(z,3));const o=new Tt({vertexColors:!0,transparent:!0,opacity:.88,blending:Be});_.add(new It(y,o));const N=y.attributes.position,s=b?22:40,v=new We(8,22),R=[],x=[];for(let S=0;S<s;S+=1){const B=new Je({color:S%3===0?6220500:S%3===1?10090212:16639626,transparent:!0,opacity:.8,side:Lt}),Y=new Fe(v,B),q=Math.random()*Math.PI*2,G=Math.random()*380+110;Y.position.set(Math.cos(q)*G,Math.sin(q)*G,(Math.random()-.5)*2e3),Y.lookAt(0,0,Y.position.z+100);const te=Math.random()*1.4+.5;Y.scale.set(te,te,te),_.add(Y),x.push(Y),R.push(B)}let u=0,l=!0,P=0,D=0;const H=()=>{const S=n.getBoundingClientRect();A.aspect=S.width/Math.max(1,S.height),A.updateProjectionMatrix(),r.setSize(S.width,S.height,!1),r.render(m,A)},T=S=>{P=(S.clientX/Math.max(1,window.innerWidth)-.5)*42,D=-(S.clientY/Math.max(1,window.innerHeight)-.5)*28},I=()=>{u=0,i.current>.002?i.current*=.94:i.current=0;const S=12+i.current*34;if(!p.current){for(let B=0;B<d;B+=1)if(E[B*6+2]+=S,E[B*6+5]+=S,E[B*6+2]>vt){const Y=E[B*6+5]-E[B*6+2];E[B*6+2]=Ze,E[B*6+5]=Ze+Y}N.needsUpdate=!0;for(const B of x)B.position.z+=S,B.position.z>vt&&(B.position.z=Ze)}A.position.x+=(P-A.position.x)*.04,A.position.y+=(D-A.position.y)*.04,A.lookAt(0,0,-400),r.render(m,A),l&&!document.hidden&&!p.current&&(u=requestAnimationFrame(I))},C=()=>{!u&&l&&!document.hidden&&!p.current&&(u=requestAnimationFrame(I))},F=()=>{document.hidden&&u?(cancelAnimationFrame(u),u=0):C()},L=new ResizeObserver(H),W=new IntersectionObserver(([S])=>{l=(S==null?void 0:S.isIntersecting)??!0,l?C():u&&(cancelAnimationFrame(u),u=0)});return L.observe(n),W.observe(n),window.addEventListener("pointermove",T,{passive:!0}),document.addEventListener("visibilitychange",F),H(),C(),()=>{u&&cancelAnimationFrame(u),L.disconnect(),W.disconnect(),window.removeEventListener("pointermove",T),document.removeEventListener("visibilitychange",F),y.dispose(),o.dispose(),v.dispose(),R.forEach(S=>S.dispose()),r.dispose()}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:g,className:`threeui-stage ${f}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:a,className:"threeui-canvas"})})}function os({lang:t,paused:c}){const[f,g]=h.useState("ai"),[a,p]=h.useState(0),[i,n]=h.useState(ft[t][0]),j=Ve.find(r=>r.id===f)??Ve[0];return h.useEffect(()=>{const r=ft[t];if(c){n(r[0]);return}let b=0,w=r[0].length,m=!1,A=0;const _=()=>{const d=Array.from(r[b]);if(m){if(w-=1,n(d.slice(0,w).join("")),w<=0){m=!1,b=(b+1)%r.length,A=window.setTimeout(_,280);return}A=window.setTimeout(_,34)}else{if(w+=1,n(d.slice(0,w).join("")),w>=d.length){m=!0,A=window.setTimeout(_,2e3);return}A=window.setTimeout(_,68)}};return n(r[0]),m=!0,A=window.setTimeout(_,2100),()=>window.clearTimeout(A)},[t,c]),e.jsxs("section",{id:"top",className:"hero-stage","aria-labelledby":"hero-title",style:{"--pillar-accent":j.accent},children:[e.jsxs("div",{className:"hero-backdrop","aria-hidden":"true",children:[f==="ai"&&e.jsx(rs,{paused:c,pulseTick:a}),f==="privacy"&&e.jsx(ns,{paused:c,pulseTick:a}),f==="play"&&e.jsx(is,{paused:c,pulseTick:a})]}),e.jsx("div",{className:"hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"hero-grid-overlay","aria-hidden":"true"}),e.jsxs("div",{className:"wrap hero-inner",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs("div",{className:"eyebrow-pill",children:[e.jsx("span",{className:"status-pulse","aria-hidden":"true"}),e.jsx("span",{children:t==="zh"?"动手创造 · 保持探索 · 分享开源":"BUILDER · EXPLORER · OPEN SOURCE"})]}),e.jsx("h1",{id:"hero-title",className:"hero-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["让好奇心，",e.jsx("br",{}),e.jsx("em",{children:"成为现实。"})]}):e.jsxs(e.Fragment,{children:["Curiosity,",e.jsx("br",{}),e.jsx("em",{children:"made real."})]})}),e.jsx("p",{className:"hero-intro",children:t==="zh"?e.jsxs(e.Fragment,{children:["我是 Alex Wang，你可能更熟悉我的名字 ",e.jsx("strong",{children:"Bojack"})," 或"," ",e.jsx("strong",{children:"huaigu"}),"。"]}):e.jsxs(e.Fragment,{children:["I'm Alex Wang. You might know me as ",e.jsx("strong",{children:"Bojack"})," or"," ",e.jsx("strong",{children:"huaigu"}),"."]})}),e.jsx("p",{className:"hero-desc",children:t==="zh"?"我把想法做成能用的软件：AI 智能体、开发工具、加密游戏，还有链上世界。":"I turn ideas into working software—from AI agents and developer tools to encrypted games and on-chain worlds."}),e.jsxs("div",{className:"hero-terminal",children:[e.jsx("span",{className:"hero-terminal__tag",children:t==="zh"?"想法 → 代码":"IDEAS → CODE"}),e.jsxs("p",{className:"hero-terminal__line","aria-hidden":"true",children:[e.jsx("span",{className:"hero-terminal__prompt",children:"›"}),e.jsx("span",{children:i}),e.jsx("span",{className:"typing-caret"})]}),e.jsx("span",{className:"sr-only",children:t==="zh"?"我构建 AI 智能体、加密游戏和实用的开发工具。":"I build AI agents, encrypted games, and useful developer tools."})]}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs(nt,{href:"#work",paused:c,children:[e.jsx("span",{children:t==="zh"?"看看我的作品":"Explore my work"}),e.jsx("span",{"aria-hidden":"true",children:"↘"})]}),e.jsxs("a",{href:"#about",className:"glass-cta",children:[e.jsx("span",{children:t==="zh"?"认识一下我":"A little about me"}),e.jsx("i",{className:"glass-cta__ring","aria-hidden":"true"})]})]})]}),e.jsxs("aside",{className:"engine-hud","aria-label":t==="zh"?"探索这些项目背后的技术":"Explore the technologies behind my projects",children:[e.jsxs("div",{className:"engine-hud__header",children:[e.jsx("span",{children:t==="zh"?"探索引擎":"EXPLORATION ENGINE"}),e.jsx("span",{className:"engine-hud__badge",children:re(j.shaderTag,t)})]}),e.jsx("div",{className:"engine-tabs",role:"group","aria-label":t==="zh"?"选择一个技术方向":"Pick a system",children:Ve.map(r=>e.jsxs("button",{type:"button",className:"engine-tab","aria-pressed":f===r.id,onClick:()=>g(r.id),children:[e.jsx("span",{className:"engine-tab__sym","aria-hidden":"true",children:r.symbol}),e.jsx("span",{children:re(r.label,t)})]},r.id))}),e.jsxs("div",{className:"engine-detail","aria-live":"polite","aria-atomic":"true",children:[e.jsx("span",{className:"engine-detail__index",children:re(j.index,t)}),e.jsx("p",{className:"engine-detail__caption",children:re(j.caption,t)}),e.jsx("p",{className:"engine-detail__stack",children:re(j.stack,t)}),e.jsxs("a",{href:j.linkHref,className:"engine-detail__link",children:[e.jsx("span",{children:re(j.linkLabel,t)}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]}),e.jsxs("div",{className:"engine-hud__footer",children:[e.jsxs("button",{type:"button",className:"pulse-btn",disabled:c,onClick:()=>p(r=>r+1),children:[e.jsx("span",{"aria-hidden":"true",children:"✧"}),e.jsx("span",{children:t==="zh"?"发送能量脉冲":"Send a pulse"})]}),e.jsx("span",{className:"engine-hud__hint",children:t==="zh"?"移动指针交互 3D 场":"POINTER REACTIVE"})]})]})]}),e.jsxs("div",{className:"wrap hero-foot",children:[e.jsx("span",{children:t==="zh"?"跟着好奇心走":"FOLLOW THE CURIOSITY"}),e.jsx("span",{children:t==="zh"?"向下探索 ↓":"SCROLL TO EXPLORE ↓"})]})]})}const ye=12;function xt(t){return String(t||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function as(t){try{const c=new URL(t.html_url);return c.protocol==="https:"&&c.hostname==="github.com"&&c.pathname.toLowerCase()===`/huaigu/${t.name}`.toLowerCase()&&!c.username&&!c.password&&!c.search&&!c.hash?c.href:null}catch{return null}}function cs({lang:t,snapshot:c,loadError:f}){const g=h.useRef(null),[a,p]=h.useState(""),[i,n]=h.useState("all"),[j,r]=h.useState("all"),[b,w]=h.useState("updated"),[m,A]=h.useState("all"),[_,d]=h.useState(ye);h.useEffect(()=>{const v=R=>{var u;if(R.key!=="/"||R.ctrlKey||R.metaKey||R.altKey)return;const x=document.activeElement;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.tagName==="SELECT")||(R.preventDefault(),(u=g.current)==null||u.focus())};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[]);const y=h.useMemo(()=>c!=null&&c.repositories?c.repositories.map(v=>{const R=as(v);return!R||v.visibility!=="public"?null:{...v,html_url:R,_search:xt([v.name,v.description,v.language,...v.topics||[]].join(" ")),_ts:Date.parse(v.updated_at)||0}}).filter(v=>v!==null):[],[c]),E=h.useMemo(()=>{const v=new Map;for(const R of y){const x=R.language||"Unspecified";v.set(x,(v.get(x)||0)+1)}return[...v.entries()].sort((R,x)=>R[0].localeCompare(x[0]))},[y]),z=h.useMemo(()=>{const v=xt(a).trim().split(/\s+/).filter(Boolean),R=y.filter(x=>{var u;return i==="owned"&&x.fork||i==="forks"&&!x.fork||j!=="all"&&(x.language||"Unspecified")!==j||m!=="all"&&!((u=x.categories)!=null&&u.includes(m))?!1:v.every(l=>x._search.includes(l))});return R.sort((x,u)=>b==="name"?x.name.localeCompare(u.name,"en",{sensitivity:"base"}):b==="stars"?u.stargazers_count-x.stargazers_count||u._ts-x._ts||x.name.localeCompare(u.name):u._ts-x._ts||x.name.localeCompare(u.name)),R},[y,a,i,j,m,b]),M=t==="zh"?"zh-CN":"en-US",o=h.useMemo(()=>{if(!(c!=null&&c.fetched_at)||!Number.isFinite(Date.parse(c.fetched_at)))return"";const v=new Intl.DateTimeFormat(M,{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(c.fetched_at));return`${t==="zh"?"数据快照 · ":"Snapshot · "}${v}`},[c,M,t]),N=()=>{p(""),n("all"),r("all"),w("updated"),A("all"),d(ye)},s=Math.min(ye,Math.max(0,z.length-_));return e.jsxs("section",{className:"section-block wrap",id:"repositories","aria-labelledby":"repositories-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"05 / 公开的探索记录":"05 / THE OPEN NOTEBOOK"}),e.jsxs("h2",{id:"repositories-title",className:"section-title",children:[t==="zh"?e.jsxs(e.Fragment,{children:["全部",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"项目与探索。"})]}):e.jsxs(e.Fragment,{children:["The whole",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"collection."})]}),e.jsx("sup",{className:"repo-total-sup",children:y.length||194})]})]}),e.jsxs("p",{className:"section-aside",children:[t==="zh"?e.jsxs(e.Fragment,{children:["项目、原型、工具与 Fork。",e.jsx("br",{}),"所有公开仓库，都在这里。"]}):e.jsxs(e.Fragment,{children:["Projects, prototypes, tools, and forks.",e.jsx("br",{}),"Every public repository, in one place."]}),o?e.jsxs(e.Fragment,{children:[e.jsx("br",{}),e.jsx("span",{className:"snapshot-note",children:o})]}):null]})]}),e.jsxs("div",{className:"archive-toolbar",children:[e.jsxs("label",{className:"search-box",htmlFor:"repo-search",children:[e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5",stroke:"currentColor",strokeWidth:"1.6"}),e.jsx("path",{d:"m16 16 5 5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),e.jsx("span",{className:"sr-only",children:t==="zh"?"搜索全部仓库":"Search all repositories"}),e.jsx("input",{ref:g,id:"repo-search",type:"search",value:a,onChange:v=>{p(v.target.value),d(ye)},placeholder:t==="zh"?"搜索项目、语言或想法…":"Find a project, language, or idea…",autoComplete:"off"}),e.jsx("kbd",{"aria-hidden":"true",children:"/"})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-kind",children:t==="zh"?"类型":"Type"}),e.jsxs("select",{id:"repo-kind",value:i,onChange:v=>{n(v.target.value),d(ye)},children:[e.jsx("option",{value:"all",children:t==="zh"?"全部仓库":"All repositories"}),e.jsx("option",{value:"owned",children:t==="zh"?"非 Fork 仓库":"Source repos"}),e.jsx("option",{value:"forks",children:t==="zh"?"Fork 仓库":"Forks"})]})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-language",children:t==="zh"?"编程语言":"Language"}),e.jsxs("select",{id:"repo-language",value:j,onChange:v=>{r(v.target.value),d(ye)},children:[e.jsx("option",{value:"all",children:t==="zh"?"全部语言":"All languages"}),E.map(([v,R])=>e.jsxs("option",{value:v,children:[v==="Unspecified"?t==="zh"?"未标注":"Unspecified":v," (",R,")"]},v))]})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-sort",children:t==="zh"?"排序":"Sort by"}),e.jsxs("select",{id:"repo-sort",value:b,onChange:v=>{w(v.target.value),d(ye)},children:[e.jsx("option",{value:"updated",children:t==="zh"?"最近更新":"Recently updated"}),e.jsx("option",{value:"stars",children:t==="zh"?"Star 最多":"Most starred"}),e.jsx("option",{value:"name",children:t==="zh"?"名称 A–Z":"Name A–Z"})]})]})]}),e.jsxs("div",{className:"archive-subbar",children:[e.jsx("div",{className:"category-pills",role:"group","aria-label":t==="zh"?"按主题筛选":"Filter by topic",children:Ot.map(v=>e.jsx("button",{type:"button",className:"category-pill","aria-pressed":m===v.id,onClick:()=>{A(v.id),d(ye)},children:re(v.label,t)},v.id))}),e.jsx("button",{type:"button",className:"reset-btn",onClick:N,children:t==="zh"?"重置筛选 ↺":"Reset filters ↺"})]}),e.jsx("p",{className:"archive-count",role:"status","aria-live":"polite",children:f?t==="zh"?"仓库列表暂不可用":"Archive unavailable":t==="zh"?`已显示 ${Math.min(_,z.length)} 个仓库，共 ${z.length} 个`:`Showing ${Math.min(_,z.length)} of ${z.length} ${z.length===1?"repository":"repositories"}`}),e.jsx("div",{className:"repo-grid",children:f?e.jsx("div",{className:"repo-empty",children:e.jsx("p",{children:t==="zh"?"仓库列表暂时无法加载。可前往 GitHub 查看全部公开仓库。":"The repository archive could not load. Browse all public repositories on GitHub."})}):z.length===0?e.jsxs("div",{className:"repo-empty",children:[e.jsx("h3",{children:t==="zh"?"没有找到匹配的仓库。":"No repositories found."}),e.jsx("p",{children:t==="zh"?"换个关键词试试，或重置筛选条件。":"Try a different search or reset the filters."})]}):z.slice(0,_).map(v=>{var x;const R=v._ts?new Intl.DateTimeFormat(M,{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(v.updated_at)):"";return e.jsxs("article",{className:"repo-card",children:[e.jsxs("div",{className:"repo-card__top",children:[e.jsx("span",{className:`repo-pill ${v.fork?"":"is-source"}`,children:v.fork?t==="zh"?"Fork 仓库":"Fork":t==="zh"?"非 Fork":"Source"}),v.archived?e.jsx("span",{className:"repo-pill is-archived",children:t==="zh"?"已归档":"Archived"}):null]}),e.jsx("h3",{className:"repo-card__title",children:e.jsxs("a",{href:v.html_url,target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:v.name}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{className:"repo-card__desc",children:((x=v.description)==null?void 0:x.trim())||(t==="zh"?"公开仓库，可前往 GitHub 查看代码。":"Public repository. Explore the code on GitHub.")}),e.jsxs("div",{className:"repo-card__meta",children:[e.jsx("span",{className:"repo-lang",children:v.language||(t==="zh"?"未标注语言":"No language listed")}),e.jsxs("span",{children:["☆ ",(v.stargazers_count||0).toLocaleString(M)]}),R?e.jsx("time",{className:"repo-updated",dateTime:v.updated_at,children:R}):null]})]},v.id)})}),e.jsxs("div",{className:"archive-footer",children:[e.jsx("p",{children:t==="zh"?e.jsxs(e.Fragment,{children:["“非 Fork 仓库”表示 GitHub 没有将它标记为 Fork。",e.jsx("br",{}),"Fork 项目的代码中保留了上游项目的来源信息。"]}):e.jsxs(e.Fragment,{children:["“Source repo” means it isn't marked as a fork on GitHub.",e.jsx("br",{}),"Forks are credited to their upstream projects in the code."]})}),_<z.length?e.jsxs("button",{type:"button",className:"glass-cta",onClick:()=>d(v=>v+ye),children:[e.jsx("span",{children:t==="zh"?`再显示 ${s} 个`:`Show ${s} more`}),e.jsx("span",{"aria-hidden":"true",children:"↓"})]}):null]})]})}const ls="attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }",ds=`precision highp float;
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
}`;function us({paused:t=!1,className:c=""}){const f=h.useRef(null),g=h.useRef(null),a=h.useRef(t);return a.current=t,h.useEffect(()=>{const p=f.current,i=g.current;if(!p||!i)return;const n=i.getContext("webgl",{alpha:!1,antialias:!1});if(!n)return;const j=(F,L)=>{const W=n.createShader(F);return W?(n.shaderSource(W,L),n.compileShader(W),n.getShaderParameter(W,n.COMPILE_STATUS)?W:null):null},r=j(n.VERTEX_SHADER,ls),b=j(n.FRAGMENT_SHADER,ds),w=n.createProgram();if(!r||!b||!w||(n.attachShader(w,r),n.attachShader(w,b),n.linkProgram(w),!n.getProgramParameter(w,n.LINK_STATUS)))return;n.useProgram(w);const m=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,m),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);const A=n.getAttribLocation(w,"aPos");n.enableVertexAttribArray(A),n.vertexAttribPointer(A,2,n.FLOAT,!1,0,0);const _=n.createTexture();n.bindTexture(n.TEXTURE_2D,_),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const d=n.getUniformLocation(w,"uTex"),y=n.getUniformLocation(w,"uRes"),E=n.getUniformLocation(w,"uTime"),z=n.getUniformLocation(w,"uMotion"),M=document.createElement("canvas");M.width=512,M.height=320;const o=M.getContext("2d");if(!o)return;const N=[[3,12],[4,12],[5,12],[6,12],[7,12],[8,12],[9,12],[9,11],[9,10],[9,9],[9,8],[9,7],[9,6],[9,5],[10,5],[11,5],[12,5],[13,5],[14,5],[15,5],[15,6],[15,7],[15,8],[16,8],[17,8],[18,8],[19,8],[19,9],[19,10],[19,11],[19,12],[18,12],[17,12],[16,12],[15,12],[14,12],[13,12],[12,12],[11,12],[10,12],[9,12],[8,12],[7,12],[6,12],[5,12],[4,12]],s=[[27,4],[26,4],[25,4],[24,4],[23,4],[22,4],[22,5],[22,6],[22,7],[22,8],[22,9],[22,10],[22,11],[22,12],[21,12],[20,12],[19,12],[18,12],[17,12],[16,12],[16,11],[16,10],[16,9],[16,8],[16,7],[16,6],[16,5],[16,4],[17,4],[18,4],[19,4],[20,4],[21,4],[22,4],[23,4],[24,4],[25,4],[26,4]],v=F=>{const L=M.width,W=M.height,S=16;o.fillStyle="#040a0a",o.fillRect(0,0,L,W),o.strokeStyle="rgba(45, 212, 191, 0.11)",o.lineWidth=1;for(let G=0;G<=L;G+=S)o.beginPath(),o.moveTo(G+.5,0),o.lineTo(G+.5,W),o.stroke();for(let G=0;G<=W;G+=S)o.beginPath(),o.moveTo(0,G+.5),o.lineTo(L,G+.5),o.stroke();o.font="600 11px ui-monospace, SFMono-Regular, monospace",o.fillStyle="rgba(94, 234, 212, 0.78)",o.fillText("ROOM #04 // MULTISYNQ 18ms",26,68),o.fillStyle="rgba(251, 146, 60, 0.88)",o.fillText("LIVE 2P",L-82,68);const B=Math.floor(F*7),Y=.75+Math.sin(F*5)*.25;o.save(),o.shadowBlur=16,o.shadowColor="#facc15",o.fillStyle=`rgba(250, 204, 21, ${Y})`,o.fillRect(13*S+3,10*S+3,S-6,S-6),o.restore();const q=(G,te,J,V,me)=>{o.save(),o.shadowBlur=14,o.shadowColor=J;for(let Z=0;Z<te;Z+=1){const ve=(B+me-Z+G.length*10)%G.length,[xe,ge]=G[ve],U=1-Z/te*.65;o.fillStyle=Z===0?V:J,o.globalAlpha=U,o.fillRect(xe*S+2,(ge+1)*S+2,S-4,S-4)}o.restore()};q(N,11,"#10b981","#a7f3d0",0),q(s,9,"#fb7185","#fecdd3",7),o.fillStyle="rgba(148, 163, 184, 0.62)",o.fillText("GUEST OR WALLET // SPECTATORS: 12",26,W-54)};let R=0,x=!0,u=1.4,l=performance.now();const P=F=>{const L=Math.min((F-l)*.001,.05);l=F,a.current||(u+=L),v(u),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,_),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,M),n.uniform1i(d,0),n.uniform1f(E,u),n.uniform1f(z,a.current?0:1),n.drawArrays(n.TRIANGLE_STRIP,0,4)},D=()=>{const F=p.getBoundingClientRect(),L=ue(1.5,1);i.width=Math.max(1,Math.round(F.width*L)),i.height=Math.max(1,Math.round(F.height*L)),n.viewport(0,0,i.width,i.height),n.uniform2f(y,i.width,i.height),P(performance.now())},H=F=>{R=0,P(F),x&&!document.hidden&&!a.current&&(R=requestAnimationFrame(H))},T=()=>{!R&&x&&!document.hidden&&!a.current&&(l=performance.now(),R=requestAnimationFrame(H))},I=new ResizeObserver(D),C=new IntersectionObserver(([F])=>{x=(F==null?void 0:F.isIntersecting)??!0,x?T():R&&(cancelAnimationFrame(R),R=0)});return I.observe(p),C.observe(p),D(),T(),()=>{R&&cancelAnimationFrame(R),I.disconnect(),C.disconnect(),n.deleteTexture(_),n.deleteBuffer(m),n.deleteShader(r),n.deleteShader(b),n.deleteProgram(w)}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:f,className:`threeui-stage ${c}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:g,className:"threeui-canvas"})})}const hs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,ms=`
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
`;function fs({paused:t=!1,className:c=""}){const f=h.useRef(null),g=h.useRef(null),a=h.useRef(t);return a.current=t,h.useEffect(()=>{const p=f.current,i=g.current;if(!p||!i)return;let n;try{n=new Ie({canvas:i,antialias:!1,alpha:!0})}catch{return}const j=ue(1.5,1);n.setPixelRatio(j);const r=new Le,b=new et(-1,1,1,-1,.1,10);b.position.z=1;const w={uTime:{value:0},uResolution:{value:new Ee(1,1)},uMouse:{value:new Ee(0,0)},uGridScale:{value:36},uMouseAmount:{value:.06},uPulseSpeed:{value:1.2},uRadius:{value:.17},uOpacity:{value:.72}},m=new We(2,2),A=new tt({uniforms:w,vertexShader:hs,fragmentShader:ms,transparent:!0,depthWrite:!1});r.add(new Fe(m,A));const _=new Ee,d=new Ee;let y=0,E=!0,z=0,M=performance.now();const o=u=>{const l=p.getBoundingClientRect();d.x=(u.clientX-l.left)/Math.max(1,l.width)*2-1,d.y=-((u.clientY-l.top)/Math.max(1,l.height)*2-1)},N=()=>{const u=p.getBoundingClientRect();n.setSize(u.width,u.height,!1),w.uResolution.value.set(u.width*j,u.height*j),n.render(r,b)},s=u=>{y=0;const l=Math.min((u-M)*.001,.05);M=u,a.current||(z+=l),_.lerp(d,.06),w.uTime.value=z,w.uMouse.value.copy(_),n.render(r,b),E&&!document.hidden&&!a.current&&(y=requestAnimationFrame(s))},v=()=>{!y&&E&&!document.hidden&&!a.current&&(M=performance.now(),y=requestAnimationFrame(s))},R=new ResizeObserver(N),x=new IntersectionObserver(([u])=>{E=(u==null?void 0:u.isIntersecting)??!0,E?v():y&&(cancelAnimationFrame(y),y=0)});return R.observe(p),x.observe(p),p.addEventListener("pointermove",o,{passive:!0}),N(),v(),()=>{y&&cancelAnimationFrame(y),R.disconnect(),x.disconnect(),p.removeEventListener("pointermove",o),m.dispose(),A.dispose(),n.dispose()}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:f,className:`threeui-stage ${c}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:g,className:"threeui-canvas"})})}const ps=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,vs=`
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
`;function xs({paused:t=!1,speed:c=1,hue:f=0,className:g=""}){const a=h.useRef(null),p=h.useRef(null),i=h.useRef(t);return i.current=t,h.useEffect(()=>{const n=a.current,j=p.current;if(!n||!j)return;let r;try{r=new Ie({canvas:j,alpha:!1,antialias:!1})}catch{return}const b=ue(1.5,1);r.setPixelRatio(b);const w=new Le,m=new et(-1,1,1,-1,0,1),A={u_time:{value:0},u_resolution:{value:new Ee(1,1)},u_wave_scale:{value:1},u_variation:{value:1.05},u_glow:{value:1.05},u_vignette:{value:.95}},_=new tt({vertexShader:ps,fragmentShader:vs,uniforms:A,depthWrite:!1,depthTest:!1}),d=new We(2,2);w.add(new Fe(d,_));let y=0,E=!0,z=0,M=performance.now();const o=()=>{const x=n.getBoundingClientRect();r.setSize(x.width,x.height,!1),A.u_resolution.value.set(x.width*b,x.height*b),r.render(w,m)},N=x=>{y=0;const u=Math.min((x-M)*.001,.05);M=x,i.current||(z+=u*c),A.u_time.value=z,r.render(w,m),E&&!document.hidden&&!i.current&&(y=requestAnimationFrame(N))},s=()=>{!y&&E&&!document.hidden&&!i.current&&(M=performance.now(),y=requestAnimationFrame(N))},v=new ResizeObserver(o),R=new IntersectionObserver(([x])=>{E=(x==null?void 0:x.isIntersecting)??!0,E?s():y&&(cancelAnimationFrame(y),y=0)});return v.observe(n),R.observe(n),o(),s(),()=>{y&&cancelAnimationFrame(y),v.disconnect(),R.disconnect(),d.dispose(),_.dispose(),r.dispose()}},[c]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:a,className:`threeui-stage ${g}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:p,className:"threeui-canvas",style:f?{filter:`hue-rotate(${f}deg)`}:void 0})})}const gs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,ws=`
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
`;function bs({paused:t=!1,className:c=""}){const f=h.useRef(null),g=h.useRef(null),a=h.useRef(t);return a.current=t,h.useEffect(()=>{const p=f.current,i=g.current;if(!p||!i)return;let n;try{n=new Ie({canvas:i,antialias:!1,alpha:!1})}catch{return}const j=ue(1.5,1);n.setPixelRatio(j);const r=new Le,b=new et(-1,1,1,-1,.1,10);b.position.z=1;const w={u_time:{value:0},u_resolution:{value:new Ee(1,1)},u_mouse:{value:new Ee(.5,.5)},u_colorCore:{value:new _e("#fef08a")},u_colorFringe:{value:new _e("#d97706")}},m=new We(2,2),A=new tt({vertexShader:gs,fragmentShader:ws,uniforms:w});r.add(new Fe(m,A));const _=new Ee(.5,.5);let d=0,y=!0,E=0,z=performance.now();const M=x=>{const u=p.getBoundingClientRect();_.x=(x.clientX-u.left)/Math.max(1,u.width),_.y=1-(x.clientY-u.top)/Math.max(1,u.height)},o=()=>{const x=p.getBoundingClientRect();n.setSize(x.width,x.height,!1),w.u_resolution.value.set(x.width*j,x.height*j),n.render(r,b)},N=x=>{d=0;const u=Math.min((x-z)*.001,.05);z=x,a.current||(E+=u),w.u_time.value=E,w.u_mouse.value.lerp(_,.05),n.render(r,b),y&&!document.hidden&&!a.current&&(d=requestAnimationFrame(N))},s=()=>{!d&&y&&!document.hidden&&!a.current&&(z=performance.now(),d=requestAnimationFrame(N))},v=new ResizeObserver(o),R=new IntersectionObserver(([x])=>{y=(x==null?void 0:x.isIntersecting)??!0,y?s():d&&(cancelAnimationFrame(d),d=0)});return v.observe(p),R.observe(p),p.addEventListener("pointermove",M,{passive:!0}),o(),s(),()=>{d&&cancelAnimationFrame(d),v.disconnect(),R.disconnect(),p.removeEventListener("pointermove",M),m.dispose(),A.dispose(),n.dispose()}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:f,className:`threeui-stage ${c}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:g,className:"threeui-canvas"})})}const ys=`
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,js=`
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
`;function Es({paused:t=!1,className:c=""}){const f=h.useRef(null),g=h.useRef(null),a=h.useRef(t);return a.current=t,h.useEffect(()=>{const p=f.current,i=g.current;if(!p||!i)return;const n=i.getContext("webgl",{alpha:!1,antialias:!1});if(!n)return;const j=(l,P)=>{const D=n.createShader(l);return D?(n.shaderSource(D,P),n.compileShader(D),n.getShaderParameter(D,n.COMPILE_STATUS)?D:null):null},r=j(n.VERTEX_SHADER,ys),b=j(n.FRAGMENT_SHADER,js),w=n.createProgram();if(!r||!b||!w||(n.attachShader(w,r),n.attachShader(w,b),n.linkProgram(w),!n.getProgramParameter(w,n.LINK_STATUS)))return;n.useProgram(w);const m=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,m),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);const A=n.getAttribLocation(w,"position");n.enableVertexAttribArray(A),n.vertexAttribPointer(A,2,n.FLOAT,!1,0,0);const _=n.getUniformLocation(w,"u_time"),d=n.getUniformLocation(w,"u_resolution"),y=n.getUniformLocation(w,"u_interactive_fidelity");let E=0,z=!0,M=0,o=performance.now();const N=l=>{const P=Math.min((l-o)*.001,.05);o=l,a.current||(M+=P*.35),n.uniform1f(_,M),n.uniform1f(y,.65),n.drawArrays(n.TRIANGLES,0,6)},s=()=>{const l=p.getBoundingClientRect(),P=ue(1.5,1);i.width=Math.max(1,Math.round(l.width*P)),i.height=Math.max(1,Math.round(l.height*P)),n.viewport(0,0,i.width,i.height),n.uniform2f(d,i.width,i.height),N(performance.now())},v=l=>{E=0,N(l),z&&!document.hidden&&!a.current&&(E=requestAnimationFrame(v))},R=()=>{!E&&z&&!document.hidden&&!a.current&&(o=performance.now(),E=requestAnimationFrame(v))},x=new ResizeObserver(s),u=new IntersectionObserver(([l])=>{z=(l==null?void 0:l.isIntersecting)??!0,z?R():E&&(cancelAnimationFrame(E),E=0)});return x.observe(p),u.observe(p),s(),R(),()=>{E&&cancelAnimationFrame(E),x.disconnect(),u.disconnect(),n.deleteBuffer(m),n.deleteShader(r),n.deleteShader(b),n.deleteProgram(w)}},[]),h.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:f,className:`threeui-stage ${c}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:g,className:"threeui-canvas"})})}function Ts({lang:t,paused:c}){const f=h.useCallback(g=>{const a=g.currentTarget,p=a.getBoundingClientRect();a.style.setProperty("--mx",`${g.clientX-p.left}px`),a.style.setProperty("--my",`${g.clientY-p.top}px`)},[]);return e.jsxs("section",{className:"section-block wrap",id:"work","aria-labelledby":"work-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"01 / 精选作品":"01 / SELECTED WORK"}),e.jsx("h2",{id:"work-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["每个想法，",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"都有点真东西。"})]}):e.jsxs(e.Fragment,{children:["Ideas with",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"something to show."})]})})]}),e.jsx("p",{className:"section-aside",children:t==="zh"?"创作者平台、加密预测，还有适合一起玩的游戏。从我的项目里，选出这五个。":"Creator platforms, encrypted predictions, and games made to be played together. Five projects from my workbench."})]}),e.jsxs("div",{className:"work-grid",children:[e.jsxs("article",{className:"project-card project-card--wide",onMouseMove:f,children:[e.jsxs("div",{className:"project-stage",children:[e.jsx(Es,{paused:c}),e.jsx("div",{className:"project-stage__scrim","aria-hidden":"true"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"视频 · 创作者 · APTOS":"VIDEO · CREATORS · APTOS"}),e.jsx("span",{children:"STREAM CONVERGENCE"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"shelby-hud",children:[e.jsxs("div",{className:"shelby-hud__top",children:[e.jsxs("div",{children:["shelby",e.jsx("span",{children:"fans"})]}),e.jsx("span",{className:"shelby-hud__badge",children:t==="zh"?"创作者工作室":"CREATOR STUDIO"})]}),e.jsxs("div",{className:"shelby-hud__screen",children:[e.jsx("span",{className:"shelby-hud__play",children:"▶"}),e.jsx("span",{className:"shelby-hud__quote",children:t==="zh"?e.jsxs(e.Fragment,{children:["拍下来。",e.jsx("br",{}),"分享出去。"]}):e.jsxs(e.Fragment,{children:["Make it.",e.jsx("br",{}),"Share it."]})})]}),e.jsxs("div",{className:"shelby-hud__foot",children:[e.jsx("span",{children:t==="zh"?"基于 SHELBY PROTOCOL":"POWERED BY SHELBY PROTOCOL"}),e.jsx("span",{children:"00:00 / ∞"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"给创作者的视频一个新去处":"A NEW HOME FOR CREATOR VIDEO"}),e.jsx("span",{children:"01 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"视频 / 创作者平台":"VIDEO / CREATOR PLATFORMS"}),e.jsx("span",{children:"01"})]}),e.jsx("h3",{children:"ShelbyFans"}),e.jsx("p",{children:t==="zh"?"基于 Shelby Protocol 和 Aptos 的视频订阅与播放平台。探索直接上传、钱包访问，以及创作者分享作品的新方式。":"A video subscription and playback platform built on Shelby Protocol and Aptos. Exploring direct uploads, wallet-based access, and new ways for creators to share their work."}),e.jsxs("div",{className:"project-chips",children:[e.jsx("span",{children:t==="zh"?"创作者上传":"Creator uploads"}),e.jsx("span",{children:t==="zh"?"内容发现":"Content discovery"}),e.jsx("span",{children:t==="zh"?"视频订阅":"Video subscriptions"})]}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"Next.js · Shelby · Aptos"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"开发网原型":"Devnet prototype"})]}),e.jsx("p",{className:"private-note",children:t==="zh"?"源码未公开":"Private source"})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:f,children:[e.jsxs("a",{href:"https://github.com/huaigu/UpDown60",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(xs,{paused:c}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"两个方向，一轮见分晓":"TWO DIRECTIONS · ONE ROUND"}),e.jsx("span",{children:"EMERALD HORIZON"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"updown-hud",children:[e.jsxs("span",{className:"updown-dir updown-dir--up",children:["↗",e.jsx("small",{children:t==="zh"?"涨":"UP"})]}),e.jsxs("div",{className:"updown-clock",children:[e.jsx("strong",{children:"60"}),e.jsx("span",{children:t==="zh"?"分钟一轮":"MIN ROUNDS"})]}),e.jsxs("span",{className:"updown-dir updown-dir--down",children:["↘",e.jsx("small",{children:t==="zh"?"跌":"DOWN"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"加密选择 · 链上揭晓":"ENCRYPTED CHOICE · ON-CHAIN REVEAL"}),e.jsx("span",{children:"02 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"FHE / 预测实验":"FHE / PREDICTION EXPERIMENT"}),e.jsx("span",{children:"02"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/UpDown60",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"UpDown60"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"一个以 60 分钟为一轮的比特币涨跌预测 Demo。选择的方向在揭晓前保持加密，每轮通过 Chainlink 价格数据在 Sepolia 上结算。":"A Bitcoin up-or-down prediction demo with 60-minute rounds. Directions stay encrypted until reveal, with Chainlink price data settling each round on Sepolia."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"Zama FHEVM · Next.js · Chainlink"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"Sepolia 演示":"Sepolia demo"})]})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:f,children:[e.jsxs("a",{href:"https://github.com/huaigu/number-verse-arena",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(fs,{paused:c}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"小数字，大博弈":"SMALL NUMBERS · BIG MIND GAMES"}),e.jsx("span",{children:"DOT MATRIX"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"number-hud",children:[e.jsxs("span",{className:"num-tile num-tile--1",children:["07",e.jsx("small",{children:t==="zh"?"你的选择":"YOUR MOVE"})]}),e.jsxs("span",{className:"num-tile num-tile--2",children:["?",e.jsx("small",{children:t==="zh"?"隐藏密文":"HIDDEN"})]}),e.jsxs("span",{className:"num-tile num-tile--3",children:["23",e.jsx("small",{children:t==="zh"?"竞技场":"ARENA"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"加密游戏的一次实验":"AN EXPERIMENT IN ENCRYPTED PLAY"}),e.jsx("span",{children:"03 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"FHE / 多人游戏":"FHE / MULTIPLAYER GAMES"}),e.jsx("span",{children:"03"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/number-verse-arena",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"Number Verse Arena"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"选一个数字，希望没人和你选的一样。这款多人 Web3 游戏用 Zama FHEVM 探索加密选择，选中独一无二的数字，就能分享奖池。":"Pick a number. Hope nobody else picks it. A multiplayer Web3 game exploring encrypted choices with Zama FHEVM, where unique numbers share the prize pool."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Zama FHEVM · Solidity"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"测试网实验":"Testnet experiment"})]})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:f,children:[e.jsxs("a",{href:"https://github.com/huaigu/proofquest-web3-adventures",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(bs,{paused:c}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"完成任务，拿出证明":"DO THE QUEST · SHOW THE PROOF"}),e.jsx("span",{children:"PORTAL FIELD"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"proof-hud",children:[e.jsxs("span",{className:"proof-node",children:[e.jsx("i",{children:"01"}),e.jsx("b",{children:t==="zh"?"任务":"Quest"}),e.jsx("small",{children:t==="zh"?"接受挑战":"CHALLENGE"})]}),e.jsx("span",{className:"proof-arrow",children:"→"}),e.jsxs("span",{className:"proof-node proof-node--main",children:[e.jsx("i",{children:"✓"}),e.jsx("b",{children:t==="zh"?"证明":"Proof"}),e.jsx("small",{children:t==="zh"?"zkTLS 验证":"ZKTLS VERIFY"})]}),e.jsx("span",{className:"proof-arrow",children:"→"}),e.jsxs("span",{className:"proof-node",children:[e.jsx("i",{children:"03"}),e.jsx("b",{children:t==="zh"?"奖励":"Reward"}),e.jsx("small",{children:t==="zh"?"链上发放":"ON-CHAIN"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"线上任务 → 链上奖励":"ONLINE TASKS → ON-CHAIN REWARDS"}),e.jsx("span",{children:"04 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"ZKTLS / WEB3 任务":"ZKTLS / WEB3 QUESTS"}),e.jsx("span",{children:"04"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/proofquest-web3-adventures",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"ProofQuest"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"把线上任务与链上奖励连接起来的任务平台。通过 React 界面、Fastify 后端和 Solidity 合约，探索用 zkTLS 验证任务完成情况。":"A quest platform connecting online tasks with on-chain rewards. A React interface, Fastify backend, and Solidity contracts explore task verification with zkTLS."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Fastify · Solidity · zkTLS"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"非 Fork 仓库":"Source repo"})]})]})]}),e.jsxs("article",{className:"project-card",id:"project-neon-snake",onMouseMove:f,children:[e.jsxs("a",{href:"https://github.com/huaigu/neon-snake-glitch-arena",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(us,{paused:c}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"街机游戏，一起玩才过瘾":"THE ARCADE IS BETTER TOGETHER"}),e.jsx("span",{children:"WEBGL CRT"})]}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"再来一局？":"ONE MORE ROUND?"}),e.jsx("span",{children:"05 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"多人 / 街机":"MULTIPLAYER / ARCADE"}),e.jsx("span",{children:"05"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/neon-snake-glitch-arena",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"Neon Snake Glitch Arena"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"给贪吃蛇加上霓虹画面、多人房间和实时观战。可以用钱包登录，也可以直接以游客身份加入，由 Multisynq 完成实时同步。":"A multiplayer take on Snake with neon visuals, shared rooms, and live spectators. Join with a wallet or as a guest, with real-time sync powered by Multisynq."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Multisynq · TypeScript"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"多人游戏":"Multiplayer game"})]})]})]})]})]})}const gt=(t,c,f)=>Math.max(c,Math.min(f,t));function Rs(t,c){var M;const f=window.matchMedia("(prefers-reduced-motion: reduce)"),g=window.matchMedia("(hover:hover) and (pointer:fine)"),a=Array.from(t.querySelectorAll("[data-dock-item]")).map(o=>({element:o,baseWidth:0,baseHeight:0,value:0,velocity:0,target:0}));let p=!1,i=!1,n=!1,j=0;const r=()=>!c().disabled&&!f.matches&&t.clientWidth>0&&window.innerWidth>900&&g.matches,b=()=>{p=r();for(const o of a)o.element.style.width="",o.element.style.height="",o.element.style.transform="",o.element.dataset.dockNear="false";for(const o of a){const N=o.element.getBoundingClientRect();o.baseWidth=N.width,o.baseHeight=N.height,o.value=0,o.velocity=0,o.target=0}i=!1,n=!1,t.dataset.dockState=p?"idle":"static"},w=o=>{if(!p)return;const N=c(),s=a.map(v=>v.element.getBoundingClientRect());for(let v=0;v<a.length;v+=1){const R=s[v],x=R.left+R.width*.5,u=gt(1-Math.abs(o-x)/Math.max(1,N.proximity),0,1),l=u*u*(3-2*u);a[v].target=l,a[v].element.dataset.dockNear=l>.12?"true":"false"}i=!0,n=!0,t.dataset.dockState="active"},m=()=>{i=!1,n=!0,a.forEach(o=>{o.target=0,o.element.dataset.dockNear="false"})},A=()=>{const o=c();for(const N of a){const s=gt(N.value,0,1.08),v=Math.min(o.widthGrowth,N.baseWidth*.18);N.element.style.width=`${(N.baseWidth+v*s).toFixed(2)}px`,N.element.style.height=`${(N.baseHeight+o.heightGrowth*s).toFixed(2)}px`,N.element.style.transform=`translateY(${(s*o.drop).toFixed(2)}px)`}},_=()=>{if(p&&n){const o=c();let N=!1;for(const s of a)s.velocity+=(s.target-s.value)*o.spring,s.velocity*=o.damping,s.value+=s.velocity,Math.abs(s.target-s.value)<.001&&Math.abs(s.velocity)<.001?(s.value=s.target,s.velocity=0):N=!0;A(),N||(n=!1,a.every(s=>s.target===0)&&(t.dataset.dockState="idle"))}j=requestAnimationFrame(_)},d=o=>w(o.clientX),y=o=>{if(!i)return;const N=t.getBoundingClientRect();(o.clientX<N.left-12||o.clientX>N.right+12||o.clientY<N.top-12||o.clientY>N.bottom+24)&&m()};let E=!1;(M=document.fonts)==null||M.ready.then(()=>{E||b()});const z=new ResizeObserver(b);return z.observe(t.parentElement??t),t.addEventListener("pointermove",d),t.addEventListener("pointerleave",m),window.addEventListener("pointermove",y,{passive:!0}),f.addEventListener("change",b),g.addEventListener("change",b),b(),j=requestAnimationFrame(_),()=>{E=!0,cancelAnimationFrame(j),z.disconnect(),t.removeEventListener("pointermove",d),t.removeEventListener("pointerleave",m),window.removeEventListener("pointermove",y),f.removeEventListener("change",b),g.removeEventListener("change",b);for(const o of a)o.element.style.width="",o.element.style.height="",o.element.style.transform="",delete o.element.dataset.dockNear}}const wt=[{id:"work",href:"#work",en:"Work",zh:"作品"},{id:"writing",href:"#writing",en:"Writing",zh:"文章"},{id:"about",href:"#about",en:"About",zh:"关于我"},{id:"repositories",href:"#repositories",en:"Repos",zh:"仓库"}];function Ns({lang:t,onToggleLang:c,paused:f,reducedMotion:g,onTogglePause:a}){const p=h.useRef(null),[i,n]=h.useState("work"),j=h.useRef(f);return j.current=f,h.useEffect(()=>{const r=p.current;if(r)return Rs(r,()=>({proximity:128,spring:.19,damping:.72,widthGrowth:14,heightGrowth:10,drop:3,disabled:j.current}))},[]),h.useEffect(()=>{const r=["work","applied-ai","writing","about","repositories"],b=()=>{const w=window.scrollY+window.innerHeight*.34;let m="work";for(const A of r){const _=document.getElementById(A);_&&_.offsetTop<=w&&(m=A==="applied-ai"?"work":A)}n(m)};return b(),window.addEventListener("scroll",b,{passive:!0}),()=>window.removeEventListener("scroll",b)},[]),e.jsxs(e.Fragment,{children:[e.jsx("header",{className:"dock-shell",role:"banner",children:e.jsxs("nav",{ref:p,className:"dock-nav","aria-label":t==="zh"?"主导航":"Main navigation",children:[e.jsxs("a",{href:"#top",className:"dock-item dock-brand","data-dock-item":!0,"aria-label":t==="zh"?"huaigu，回到顶部":"huaigu, back to top",children:[e.jsx("span",{className:"dock-brand-mark","aria-hidden":"true",children:"h·"}),e.jsx("span",{children:"huaigu"})]}),e.jsx("span",{className:"dock-divider","aria-hidden":"true"}),wt.map(r=>e.jsx("a",{href:r.href,className:`dock-item${i===r.id?" is-active":""}`,"data-dock-item":!0,children:t==="zh"?r.zh:r.en},r.id)),e.jsx("span",{className:"dock-divider","aria-hidden":"true"}),e.jsx("button",{type:"button",className:"dock-item dock-util","data-dock-item":!0,onClick:c,"aria-label":t==="zh"?"切换至英文":"Switch to Chinese",children:t==="zh"?"EN":"中文"}),e.jsxs("button",{type:"button",className:"dock-item dock-util","data-dock-item":!0,onClick:a,disabled:g,"aria-pressed":f,title:g?t==="zh"?"已遵循系统减少动态效果":"Reduced motion enabled":f?t==="zh"?"播放所有 3D 动效":"Play all 3D motion":t==="zh"?"暂停所有 3D 动效":"Pause all 3D motion",children:[e.jsx("span",{"aria-hidden":"true",children:f?"▶":"Ⅱ"}),e.jsx("span",{children:f?t==="zh"?"播放":"Play":t==="zh"?"暂停":"Live"})]}),e.jsx("a",{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",className:"dock-item dock-github","data-dock-item":!0,children:"GitHub ↗"})]})}),e.jsxs("div",{className:"mobile-top-bar",children:[e.jsxs("a",{href:"#top",className:"mobile-top-brand",children:[e.jsx("span",{className:"dock-brand-mark","aria-hidden":"true",children:"h·"}),e.jsx("span",{children:"huaigu"})]}),e.jsxs("div",{className:"mobile-top-actions",children:[e.jsx("button",{type:"button",className:"mobile-chip-btn",onClick:c,"aria-label":t==="zh"?"切换至英文":"Switch to Chinese",children:t==="zh"?"EN":"中文"}),e.jsx("button",{type:"button",className:"mobile-chip-btn",onClick:a,disabled:g,"aria-pressed":f,"aria-label":f?"Play motion":"Pause motion",children:f?"▶":"Ⅱ"}),e.jsx("a",{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",className:"mobile-chip-btn is-accent",children:"GitHub ↗"})]})]}),e.jsx("nav",{className:"mobile-bottom-dock","aria-label":t==="zh"?"移动端导航":"Mobile navigation",children:wt.map(r=>e.jsx("a",{href:r.href,className:i===r.id?"is-active":"",children:t==="zh"?r.zh:r.en},r.id))})]})}const As=[{slug:"vibe42-architecture",source:"vibe42-architecture.md",title:"Vibe42 底层架构拆解与横评：对比 Paseo、Orca 与自建开源栈的工程取舍",summary:"把 Coding Agent 带出工位：从终端透传、连接与加密，到工作区隔离，比较 Vibe42、Paseo、Orca 和自建工具栈的工程取舍。",date:"2026-11-04",language:"zh-CN",category:"技术研究",categoryEn:"Technical research",tags:["AI Agents","Developer tools","Architecture"],minutes:28}],bt="#%&@$/\\<>*+=~ABCDEFGHKMNPRSTUVWXYZ0123456789";function _s(t,c=640){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const f=[],g=j=>{var r;for(const b of j.childNodes)b.nodeType===Node.TEXT_NODE&&((r=b.textContent)!=null&&r.trim())?f.push({node:b,original:b.textContent}):b.nodeType===Node.ELEMENT_NODE&&g(b)};g(t);const a=f.reduce((j,r)=>j+r.original.length,0);if(!a)return()=>{};const p=performance.now();let i=0;const n=j=>{const r=Math.min(1,Math.max(0,(j-p)/c)),b=1-Math.pow(1-r,2);let w=Math.floor(b*a);for(const m of f){const A=m.original.length,_=Math.min(A,Math.max(0,w));if(w-=_,_>=A){m.node.textContent=m.original;continue}let d=m.original.slice(0,_);const y=Math.min(A-_,4);for(let E=0;E<y;E+=1){const z=m.original[_+E];d+=z===" "?" ":bt[Math.random()*bt.length|0]}d+=m.original.slice(_+y),m.node.textContent=d}r<1&&(i=requestAnimationFrame(n))};return i=requestAnimationFrame(n),()=>{i&&cancelAnimationFrame(i);for(const j of f)j.node.textContent=j.original}}const zs=As;function Ms({lang:t,paused:c}){const f=h.useRef(null);return h.useEffect(()=>{const g=f.current;if(!g||c)return;let a=()=>{},p=!1;const i=new IntersectionObserver(([n])=>{n!=null&&n.isIntersecting&&!p&&(p=!0,a=_s(g,620))},{threshold:.35});return i.observe(g),()=>{i.disconnect(),a()}},[t,c]),e.jsxs("section",{className:"section-block wrap",id:"writing","aria-labelledby":"writing-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"03 / 写作与研究":"03 / THINKING IN PUBLIC"}),e.jsx("h2",{id:"writing-title",ref:f,className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["写下来的",e.jsx("br",{}),e.jsx("em",{children:"想法与实践。"})]}):e.jsxs(e.Fragment,{children:["Thinking,",e.jsx("br",{}),e.jsx("em",{children:"in public."})]})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"section-aside",children:t==="zh"?"关于 AI、智能体，以及开发实践的思考。静态 Markdown 生成，专注阅读体验。":"Notes on AI, agents, and the way we build. Pre-rendered from Markdown for fast, distraction-free reading."}),e.jsxs("a",{className:"writing-all-btn",href:"/writing/",children:[e.jsx("span",{children:t==="zh"?"全部文章":"All writing"}),e.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]}),e.jsx("ol",{className:"writing-home-list",children:zs.slice(0,3).map(g=>e.jsxs("li",{className:"writing-row",children:[e.jsx("div",{className:"writing-row__date",children:e.jsx("time",{dateTime:g.date,children:g.date.replaceAll("-",".")})}),e.jsxs("div",{children:[e.jsx("h3",{className:"writing-row__title",lang:g.language,children:e.jsx("a",{href:`/writing/${g.slug}/`,children:g.title})}),e.jsx("p",{className:"writing-row__summary",lang:g.language,children:g.summary}),e.jsxs("div",{className:"writing-row__meta",children:[e.jsx("span",{children:t==="zh"?g.category:g.categoryEn}),e.jsx("span",{children:t==="zh"?`约 ${g.minutes} 分钟`:`${g.minutes} min read`}),e.jsx("span",{children:g.language==="zh-CN"?t==="zh"?"中文原文":"In Chinese":t==="zh"?"英文原文":"In English"})]})]}),e.jsx("span",{className:"writing-row__arrow","aria-hidden":"true",children:"→"})]},g.slug))})]})}const Rt="huaigu-portfolio-language";function Ss(){try{return localStorage.getItem(Rt)==="zh"?"zh":"en"}catch{return"en"}}function Ps(){var t;if(typeof document>"u")return null;try{const c=document.getElementById("repo-data");if((t=c==null?void 0:c.textContent)!=null&&t.trim()){const f=JSON.parse(c.textContent);if(f.owner==="huaigu"&&Array.isArray(f.repositories))return f}}catch{}return null}function Fs(){const[t,c]=h.useState(Ss),[f,g]=h.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),[a,p]=h.useState(!1),[i,n]=h.useState(Ps),[j,r]=h.useState(!1),b=h.useRef(null),w=a||f;h.useEffect(()=>{document.documentElement.lang=t==="zh"?"zh-CN":"en",document.title=re(mt.title,t);const d=document.querySelector('meta[name="description"]');d&&d.setAttribute("content",re(mt.description,t))},[t]),h.useEffect(()=>{const d=window.matchMedia("(prefers-reduced-motion: reduce)"),y=()=>g(d.matches);return d.addEventListener("change",y),()=>d.removeEventListener("change",y)},[]),h.useEffect(()=>{let d=0;const y=()=>{d=0;const z=b.current;if(!z)return;const M=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),o=Math.min(1,Math.max(0,window.scrollY/M));z.style.transform=`scaleX(${o})`},E=()=>{d||(d=requestAnimationFrame(y))};return y(),window.addEventListener("scroll",E,{passive:!0}),window.addEventListener("resize",E,{passive:!0}),()=>{d&&cancelAnimationFrame(d),window.removeEventListener("scroll",E),window.removeEventListener("resize",E)}},[]),h.useEffect(()=>{if(i)return;let d=!1;async function y(){try{const E=await fetch("./assets/portfolio/repos.json");if(!E.ok)throw new Error("Unable to fetch repos.json");const z=await E.json();!d&&z.owner==="huaigu"&&Array.isArray(z.repositories)?n(z):d||r(!0)}catch{d||r(!0)}}return y(),()=>{d=!0}},[i]);const m=()=>{const d=t==="en"?"zh":"en";c(d);try{localStorage.setItem(Rt,d)}catch{}},A=(i==null?void 0:i.source_repo_count)??41,_=(i==null?void 0:i.fork_repo_count)??153;return e.jsxs(e.Fragment,{children:[e.jsx("div",{ref:b,className:"scroll-progress","aria-hidden":"true"}),e.jsx("a",{className:"skip-link",href:"#main",children:t==="zh"?"跳到正文":"Skip to content"}),e.jsx(Ns,{lang:t,onToggleLang:m,paused:w,reducedMotion:f,onTogglePause:()=>p(d=>!d)}),e.jsxs("main",{id:"main",children:[e.jsx(os,{lang:t,paused:w}),e.jsx("section",{className:"stats-band","aria-label":t==="zh"?"开源统计":"Repository overview",children:e.jsxs("div",{className:"wrap stats-grid",children:[e.jsxs("div",{className:"stat-cell",children:[e.jsx("strong",{className:"stat-value",children:A}),e.jsx("span",{className:"stat-label",children:t==="zh"?"非 Fork 仓库":"source repositories"})]}),e.jsxs("div",{className:"stat-cell",children:[e.jsx("strong",{className:"stat-value",children:_}),e.jsx("span",{className:"stat-label",children:t==="zh"?"Fork 与探索":"forks & explorations"})]}),e.jsxs("div",{className:"stat-cell",children:[e.jsxs("strong",{className:"stat-value",children:["AI",e.jsx("span",{className:"stat-times",children:"×"}),"Web3"]}),e.jsx("span",{className:"stat-label",children:t==="zh"?"我的兴趣交汇处":"where my interests meet"})]}),e.jsxs("a",{href:"#repositories",className:"stats-cta",children:[e.jsx("div",{children:t==="zh"?"查看全部公开仓库":"The whole collection"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})}),e.jsxs("div",{className:`marquee-band${w?" is-paused":""}`,children:[e.jsx("p",{className:"sr-only",children:t==="zh"?"技术与兴趣：AI 智能体、TypeScript、Solidity、全同态加密、zkTLS、游戏系统和开源。":"Technologies and interests: AI agents, TypeScript, Solidity, FHEVM, zkTLS, game systems, and open source."}),e.jsx("div",{className:"marquee-track","aria-hidden":"true",children:[0,1].map(d=>e.jsx("div",{className:"marquee-group",children:Ct.map(y=>e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:28},children:[e.jsx("span",{children:re(y,t)}),e.jsx("span",{className:"marquee-star",children:"✳"})]},`${d}-${y.en}`))},d))})]}),e.jsx(Ts,{lang:t,paused:w}),e.jsx(Qt,{lang:t,paused:w}),e.jsx(Ms,{lang:t,paused:w}),e.jsx(Ht,{lang:t,paused:w}),e.jsx(cs,{lang:t,snapshot:i,loadError:j}),e.jsx(es,{lang:t,paused:w})]})]})}const yt=document.getElementById("root");yt&&zt.createRoot(yt).render(e.jsx(h.StrictMode,{children:e.jsx(Fs,{})}));
