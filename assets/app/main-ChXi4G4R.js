import{r as v,j as e,c as Ft}from"./react-vendor-CI6SGl1L.js";import{S as We,P as ot,G as qe,a as Rt,M as Ye,b as Ne,c as He,V as Ae,d as Re,B as ke,F as _t,L as Pt,A as je,e as Ke,f as ce,g as It,h as Ue,i as nt,j as Lt,D as xt,R as Dt,C as Ot,W as Ze,O as at,k as gt}from"./three-vendor-Cnyp9uHo.js";(function(){const h=document.createElement("link").relList;if(h&&h.supports&&h.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))j(a);new MutationObserver(a=>{for(const y of a)if(y.type==="childList")for(const u of y.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&j(u)}).observe(document,{childList:!0,subtree:!0});function o(a){const y={};return a.integrity&&(y.integrity=a.integrity),a.referrerPolicy&&(y.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?y.credentials="include":a.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function j(a){if(a.ep)return;a.ep=!0;const y=o(a);fetch(a.href,y)}})();const re=(t,h)=>h==="zh"?t.zh:t.en,bt={title:{en:"Alex Wang · huaigu — Curiosity, made real.",zh:"Alex Wang · huaigu — 让好奇心成为现实。"},description:{en:"Alex Wang, also known as Bojack / huaigu. AI agents, encrypted applications, on-chain games, and developer tools. Explore the work and the complete public repository archive.",zh:"Alex Wang，也叫 Bojack / huaigu。探索 AI 智能体、加密应用、链上游戏和开发工具，了解我的作品与全部公开代码仓库。"}},yt={en:["AI that takes action.","Games with a private side.","Tools for curious builders."],zh:["会行动的 AI 智能体。","把选择藏好的加密游戏。","给好奇开发者的实用工具。"]},Ce=[{id:"ai",symbol:"⌘",hotkey:"1",index:{en:"01 / AI NETWORK · WORKFLOWS",zh:"01 / AI 神经网络与工作流"},label:{en:"AI network",zh:"AI 网络"},caption:{en:"Classify. Check. Route.",zh:"识别意图，判断置信度，再分流。"},stack:{en:"Python · FastAPI · Agent routing",zh:"Python · FastAPI · 智能体路由"},linkHref:"#applied-ai",linkLabel:{en:"Explore the Laya examples",zh:"查看 Laya 实战示例"},shaderTag:{en:"NEURAL MESH",zh:"神经突触网"},telemetry:{en:"11K NODES · LIVE SYNAPSES",zh:"1.1万节点 · 实时突触脉冲"},flow:[{en:"INTENT",zh:"意图识别"},{en:"SCORE 0.94",zh:"置信 0.94"},{en:"AUTO-ROUTE",zh:"自动分流"}],accent:"#5eead4"},{id:"privacy",symbol:"◈",hotkey:"2",index:{en:"02 / PRIVATE NETWORK · FHE",zh:"02 / 隐私网络与密态计算"},label:{en:"Private network",zh:"隐私网络"},caption:{en:"Keep the choice encrypted.",zh:"让选择留在密文里。"},stack:{en:"Solidity · Zama FHEVM · zkTLS",zh:"Solidity · Zama FHEVM · zkTLS"},linkHref:"#work",linkLabel:{en:"Explore privacy projects",zh:"查看隐私计算项目"},shaderTag:{en:"CHROME VAULT",zh:"零知液态金库"},telemetry:{en:"GYROID SDF · ZK ORBITALS",zh:"陀螺晶格 · 零知识星环"},flow:[{en:"INPUT",zh:"明文输入"},{en:"FHE CIPHER",zh:"同态密文"},{en:"ZK SETTLE",zh:"零知结算"}],accent:"#a78bfa"},{id:"play",symbol:"◎",hotkey:"3",index:{en:"03 / REAL-TIME PLAY · SYNC",zh:"03 / 实时竞技与共享状态"},label:{en:"Real-time play",zh:"实时游戏"},caption:{en:"Shared worlds. Live state.",zh:"共享世界，实时同步。"},stack:{en:"TypeScript · React · Multisynq",zh:"TypeScript · React · Multisynq"},linkHref:"#project-neon-snake",linkLabel:{en:"Explore multiplayer work",zh:"查看多人游戏项目"},shaderTag:{en:"HYPER ARENA",zh:"跃迁竞技场"},telemetry:{en:"SYNTH GRID · 60HZ TUNNEL",zh:"霓虹网格 · 60HZ 同步场"},flow:[{en:"INPUT <8MS",zh:"极速输入"},{en:"MULTISYNQ",zh:"状态同步"},{en:"60HZ ROOM",zh:"实时房间"}],accent:"#fbbf24"}],Wt=[{en:"AI AGENTS",zh:"AI 智能体"},{en:"TYPESCRIPT",zh:"TYPESCRIPT"},{en:"SOLIDITY",zh:"SOLIDITY"},{en:"FHEVM",zh:"全同态加密 FHE"},{en:"ZKTLS",zh:"ZKTLS 证明"},{en:"GAME SYSTEMS",zh:"游戏系统"},{en:"FASTAPI",zh:"FASTAPI"},{en:"OPEN SOURCE",zh:"开源探索"}],st=[{id:"transfer",text:{en:"“My transfer hasn’t arrived.”",zh:"“我的转账还没到账。”"},intent:{en:"payment.transfer_delay",zh:"支付 · 转账延迟排查"},confidence:.94,route:{en:"POST /v1/routes/payments-priority",zh:"自动分流 → 支付高优处理队列"},status:"auto",stage:"layers",auditCode:"AUDIT#94A · PASS >= 0.85"},{id:"invoice",text:{en:"“Need a corporate VAT invoice reissued.”",zh:"“帮我重开一张企业增值税发票。”"},intent:{en:"billing.invoice_reissue",zh:"账务 · 发票重开申请"},confidence:.89,route:{en:"POST /v1/routes/billing-selfservice",zh:"自动分流 → 账务自助工单接口"},status:"auto",stage:"flow",auditCode:"AUDIT#89B · PASS >= 0.85"},{id:"ambiguous",text:{en:"“My account looks weird after changing phones.”",zh:"“换了手机之后账号好像有点不太对劲。”"},intent:{en:"security.device_binding_uncertain",zh:"风控 · 设备异常（置信度不足）"},confidence:.62,route:{en:"FLAG /v1/triage/human-escalation",zh:"置信度拦截 → 人工复核与数据审计"},status:"review",stage:"nodes",auditCode:"AUDIT#62C · FLAG < 0.85"}],Gt=[{en:"AI agents & workflows",zh:"AI 智能体与工作流"},{en:"Privacy with FHE / ZK",zh:"FHE / ZK 隐私技术"},{en:"Web3 & on-chain games",zh:"Web3 与链上游戏"},{en:"Tools for other builders",zh:"给开发者的工具"}],Ut=[{id:"all",label:{en:"Everything",zh:"全部"}},{id:"ai",label:{en:"AI & agents",zh:"AI 与智能体"}},{id:"web3",label:{en:"Web3 & privacy",zh:"Web3 与隐私"}},{id:"tools",label:{en:"Developer tools",zh:"开发工具"}},{id:"creative",label:{en:"Creative & play",zh:"创意与游戏"}}];function Qe(){return typeof window>"u"?!1:window.innerWidth<=768||window.matchMedia("(pointer: coarse)").matches}function _e(t=2,h=1.35){if(typeof window>"u")return 1;const o=window.devicePixelRatio||1;return Math.min(o,Qe()?h:t)}function Ht({paused:t=!1,className:h=""}){const o=v.useRef(null),j=v.useRef(null),a=v.useRef(t);return a.current=t,v.useEffect(()=>{const y=o.current,u=j.current;if(!y||!u)return;const r=u.getContext("2d");if(!r)return;const S=Qe(),c=S?28:58,w=S?125:165;let p=1,g=1,_=0,A=!0;const z={x:-1e3,y:-1e3};let N=[];const R=()=>{N=Array.from({length:c},()=>({x:Math.random()*p,y:Math.random()*g,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.8+1.2}))},O=x=>{r.clearRect(0,0,p,g),r.strokeStyle="#5eead4",r.lineWidth=.85;for(let d=0;d<N.length;d+=1)for(let k=d+1;k<N.length;k+=1){const n=Math.hypot(N[d].x-N[k].x,N[d].y-N[k].y);n<w&&(r.globalAlpha=(1-n/w)*.28,r.beginPath(),r.moveTo(N[d].x,N[d].y),r.lineTo(N[k].x,N[k].y),r.stroke())}for(const d of N){a.current||(d.x+=d.vx,d.y+=d.vy,(d.x<0||d.x>p)&&(d.vx*=-1),(d.y<0||d.y>g)&&(d.vy*=-1),Math.hypot(d.x-z.x,d.y-z.y)<200&&(d.x-=(d.x-z.x)*.004,d.y-=(d.y-z.y)*.004));const k=.72+Math.sin(x*.001+d.x)*.28;r.fillStyle="#5eead4",r.globalAlpha=k*.2,r.beginPath(),r.arc(d.x,d.y,d.r*2.5,0,Math.PI*2),r.fill(),r.globalAlpha=k*.72,r.beginPath(),r.arc(d.x,d.y,d.r,0,Math.PI*2),r.fill()}r.globalAlpha=1},M=()=>{const x=y.getBoundingClientRect();p=Math.max(1,x.width),g=Math.max(1,x.height);const d=_e(1.5,1);u.width=Math.round(p*d),u.height=Math.round(g*d),r.setTransform(d,0,0,d,0,0),N.length||R(),O(performance.now())},T=x=>{const d=y.getBoundingClientRect();z.x=x.clientX-d.left,z.y=x.clientY-d.top},F=()=>{z.x=-1e3,z.y=-1e3},s=x=>{_=0,O(x),A&&!document.hidden&&!a.current&&(_=requestAnimationFrame(s))},i=()=>{!_&&A&&!document.hidden&&!a.current&&(_=requestAnimationFrame(s))},E=new ResizeObserver(M),m=new IntersectionObserver(([x])=>{A=(x==null?void 0:x.isIntersecting)??!0,A?i():_&&(cancelAnimationFrame(_),_=0)});return E.observe(y),m.observe(y),y.addEventListener("pointermove",T,{passive:!0}),y.addEventListener("pointerleave",F),M(),i(),()=>{_&&cancelAnimationFrame(_),E.disconnect(),m.disconnect(),y.removeEventListener("pointermove",T),y.removeEventListener("pointerleave",F)}},[]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:o,className:`threeui-stage ${h}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:j,className:"threeui-canvas"})})}function Bt({lang:t,paused:h}){return e.jsxs("section",{className:"section-block about-band",id:"about","aria-labelledby":"about-title",children:[e.jsx(Ht,{paused:h}),e.jsxs("div",{className:"wrap about-grid",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"04 / 代码仓库背后的我":"04 / THE PERSON BEHIND THE REPOS"}),e.jsx("h2",{id:"about-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["一个好奇，",e.jsx("br",{}),"牵出",e.jsx("em",{children:"下一个。"})]}):e.jsxs(e.Fragment,{children:["One curiosity",e.jsx("br",{}),"leads to ",e.jsx("em",{children:"another."})]})}),e.jsxs("div",{className:"identity-card",children:[e.jsxs("div",{className:"identity-monogram","aria-hidden":"true",children:["aw",e.jsx("span",{children:"↗"})]}),e.jsxs("div",{children:[e.jsx("strong",{children:"Alex Wang"}),e.jsx("span",{className:"identity-card__sub",children:t==="zh"?"GitHub 上叫 huaigu，也叫 Bojack":"huaigu on GitHub · also Bojack"})]})]})]}),e.jsxs("div",{className:"about-copy",children:[e.jsx("p",{className:"about-lead",children:t==="zh"?"我喜欢把有意思的想法，做成真正能用的东西。":"I like the part where an interesting idea becomes something you can actually use."}),e.jsx("p",{children:t==="zh"?"我做 Solidity 合约、链上游戏、FHE 开发工具，也尝试让 AI 解决实际问题。碰到难点，就先做个 Demo 弄明白，再把学到的东西整理成工具、示例和笔记。":"My work spans Solidity contracts, on-chain games, FHE developer tools, and practical AI experiments. I build demos to understand the hard parts, then turn what I learn into tools, examples, and notes."}),e.jsx("p",{children:t==="zh"?"这里有我自己做的项目，也有拿来研究和学习的 Fork。这些尝试，都记录了我是怎么一路探索过来的。":"Some repositories are projects I've built. Others are forks I explore and learn from. Both belong here—the experiments are part of the story."}),e.jsx("div",{className:"interest-grid",children:Gt.map(o=>e.jsx("div",{className:"interest-pill",children:re(o,t)},o.en))}),e.jsxs("a",{className:"glass-cta",href:"https://github.com/huaigu/huaigu",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:t==="zh"?"在 GitHub 认识我":"Meet me on GitHub"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})]})}const me=(t,h,o)=>{const j=Math.PI/6;return{x:(t-o)*Math.cos(j),y:h+(t+o)*Math.sin(j)}},Ge=(t,h,o,j,a,y)=>{const u=[me(h-a,o-a,j-a),me(h+a,o-a,j-a),me(h+a,o-a,j+a),me(h-a,o-a,j+a),me(h-a,o+a,j-a),me(h+a,o+a,j-a),me(h+a,o+a,j+a),me(h-a,o+a,j+a)];t.strokeStyle=y,t.lineWidth=1.1,t.beginPath(),t.moveTo(u[0].x,u[0].y),t.lineTo(u[1].x,u[1].y),t.lineTo(u[2].x,u[2].y),t.lineTo(u[3].x,u[3].y),t.closePath(),t.moveTo(u[4].x,u[4].y),t.lineTo(u[5].x,u[5].y),t.lineTo(u[6].x,u[6].y),t.lineTo(u[7].x,u[7].y),t.closePath(),t.moveTo(u[0].x,u[0].y),t.lineTo(u[4].x,u[4].y),t.moveTo(u[1].x,u[1].y),t.lineTo(u[5].x,u[5].y),t.moveTo(u[2].x,u[2].y),t.lineTo(u[6].x,u[6].y),t.moveTo(u[3].x,u[3].y),t.lineTo(u[7].x,u[7].y),t.stroke()};function $t({variant:t,paused:h=!1,className:o=""}){const j=v.useRef(null),a=v.useRef(null),y=v.useRef(h),u=v.useRef(t);return y.current=h,u.current=t,v.useEffect(()=>{const r=j.current,S=a.current;if(!r||!S)return;const c=S.getContext("2d",{alpha:!0});if(!c)return;let w=240,p=220,g=0,_=!0,A=.8;const z=()=>{const F=r.getBoundingClientRect();w=Math.max(1,F.width),p=Math.max(1,F.height);const s=_e(2,1.5);S.width=Math.round(w*s),S.height=Math.round(p*s),c.setTransform(s,0,0,s,0,0),N()},N=()=>{c.clearRect(0,0,w,p),c.save(),c.translate(w/2,p/2+4);const F=Math.min(w,p)/210;c.scale(F,F);const s=u.current;if(s==="layers"){c.lineWidth=1;for(let x=4;x>=0;x-=1){const d=x*20-50+Math.sin(A+x*.45)*4.5,k=me(-44,d,-44),n=me(44,d,-44),P=me(44,d,44),l=me(-44,d,44);if(c.beginPath(),c.moveTo(k.x,k.y),c.lineTo(n.x,n.y),c.lineTo(P.x,P.y),c.lineTo(l.x,l.y),c.closePath(),c.fillStyle="rgba(5, 12, 11, 0.88)",c.fill(),c.strokeStyle=x===0?"rgba(94, 234, 212, 0.92)":"rgba(52, 211, 153, 0.22)",c.stroke(),x===0){c.save();const I=me(0,d,0);c.translate(I.x,I.y),c.scale(1,.5);const f=44*.55;c.beginPath(),c.rect(-f,-f,f*2,f*2),c.strokeStyle="rgba(94, 234, 212, 0.55)",c.stroke(),c.clip();for(let b=-f;b<f;b+=4.5)c.beginPath(),c.moveTo(-f,b),c.lineTo(f,b),c.strokeStyle="rgba(94, 234, 212, 0.25)",c.stroke();c.restore()}if(x<4){const I=(x+1)*20-50+Math.sin(A+(x+1)*.45)*4.5,f=me(-44,I,-44),b=me(44,I,44);c.beginPath(),c.setLineDash([2,2]),c.moveTo(k.x,k.y),c.lineTo(f.x,f.y),c.moveTo(P.x,P.y),c.lineTo(b.x,b.y),c.strokeStyle="rgba(52, 211, 153, 0.16)",c.stroke(),c.setLineDash([])}}}else if(s==="nodes"){const E=Math.sin(A)*4.5;Ge(c,-38,-E,-38,23,"rgba(52, 211, 153, 0.24)"),Ge(c,38,E,-38,23,"rgba(52, 211, 153, 0.24)"),Ge(c,-38,E,38,23,"rgba(52, 211, 153, 0.24)"),Ge(c,38,-E,38,23,"rgba(52, 211, 153, 0.24)"),Ge(c,0,Math.cos(A)*6-14,0,23*.94,"rgba(94, 234, 212, 0.88)")}else{const m=7.333333333333333;c.lineWidth=.95;const x=(d,k)=>{const n=Math.sqrt(d*d+k*k),P=Math.max(0,44-n*1.08),l=Math.sin(d*.2+A*1.4)*Math.cos(k*.2+A*1.4)*5;return-P-l+16};for(let d=-66;d<66;d+=m)for(let k=-66;k<66;k+=m){const n=x(k,d),P=x(k+m,d),l=x(k+m,d+m),I=x(k,d+m),f=me(k,n,d),b=me(k+m,P,d),L=me(k+m,l,d+m),U=me(k,I,d+m);c.beginPath(),c.moveTo(f.x,f.y),c.lineTo(b.x,b.y),c.lineTo(L.x,L.y),c.lineTo(U.x,U.y),c.closePath(),c.fillStyle="rgba(5, 11, 10, 0.92)",c.fill();const B=Math.max(0,-n/30),H=.08+B*.45;c.strokeStyle=B>.58?`rgba(94, 234, 212, ${H+.3})`:`rgba(52, 211, 153, ${H+.08})`,c.stroke()}}c.restore()},R=()=>{g=0,y.current||(A+=.016),N(),_&&!document.hidden&&!y.current&&(g=requestAnimationFrame(R))},O=()=>{!g&&_&&!document.hidden&&!y.current&&(g=requestAnimationFrame(R))},M=new ResizeObserver(z),T=new IntersectionObserver(([F])=>{_=(F==null?void 0:F.isIntersecting)??!0,_?O():g&&(cancelAnimationFrame(g),g=0)});return M.observe(r),T.observe(r),z(),O(),()=>{g&&cancelAnimationFrame(g),M.disconnect(),T.disconnect()}},[]),v.useEffect(()=>{window.dispatchEvent(new Event("resize"))},[t,h]),e.jsx("div",{ref:j,className:`threeui-diag ${o}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:a,className:"threeui-canvas"})})}const Xt=`#version 300 es
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }`,it=`#version 300 es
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
`,Vt=it+`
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
}`,qt=it+`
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
}`,Yt=`#version 300 es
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
}`,Kt=`#version 300 es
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
}`,Zt=it+`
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
}`,Qt=new Float32Array([.5,.55,2.4,2.2,.32,.12,1.6,.05,.18,.04,.46,.3,1.5,0,9,1,1.9,.32,-.26,.1,.44]),Jt=new Float32Array([.24,.9,.42,.03,.075,.35,.85,1.6]);function ct({href:t,target:h,rel:o,onClick:j,paused:a=!1,children:y,className:u="",ariaLabel:r}){const S=v.useRef(null),c=v.useRef(null),w=v.useRef(null),[p,g]=v.useState(!1),[_,A]=v.useState(!1),[z,N]=v.useState(!0),R=v.useRef(a);R.current=a,v.useEffect(()=>{const M=S.current,T=c.current,F=w.current;if(!M||!T||!F)return;const s=T.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!s){N(!1);return}const i=(G,$)=>{const ee=s.createShader(G);if(!ee)throw new Error("Shader creation failed");if(s.shaderSource(ee,$),s.compileShader(ee),!s.getShaderParameter(ee,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(ee)||"Compile failed");return ee},E=G=>{const $=s.createProgram();if(!$)throw new Error("Program creation failed");const ee=i(s.VERTEX_SHADER,Xt),Fe=i(s.FRAGMENT_SHADER,G);if(s.attachShader($,ee),s.attachShader($,Fe),s.bindAttribLocation($,0,"position"),s.linkProgram($),!s.getProgramParameter($,s.LINK_STATUS))throw new Error(s.getProgramInfoLog($)||"Link failed");const Me={},Ie=s.getProgramParameter($,s.ACTIVE_UNIFORMS);for(let Pe=0;Pe<Ie;Pe+=1){const ze=s.getActiveUniform($,Pe);ze&&(Me[ze.name.replace("[0]","")]=s.getUniformLocation($,ze.name))}return{p:$,u:Me,vs:ee,fs:Fe}};let m;try{m=[E(qt),E(Vt),E(Yt),E(Kt),E(Zt)]}catch{N(!1);return}const[x,d,k,n,P]=m,l=s.createVertexArray();s.bindVertexArray(l);const I=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,I),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,2,s.FLOAT,!1,0,0);const f=!!s.getExtension("EXT_color_buffer_half_float"),b=()=>{const G=s.createTexture();s.bindTexture(s.TEXTURE_2D,G),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE);const $=s.createFramebuffer();return s.bindFramebuffer(s.FRAMEBUFFER,$),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,G,0),{tex:G,fbo:$,w:0,h:0}},L=(G,$,ee)=>{G.w===$&&G.h===ee||(G.w=$,G.h=ee,s.bindTexture(s.TEXTURE_2D,G.tex),f?s.texImage2D(s.TEXTURE_2D,0,s.RGBA16F,$,ee,0,s.RGBA,s.HALF_FLOAT,null):s.texImage2D(s.TEXTURE_2D,0,s.RGBA8,$,ee,0,s.RGBA,s.UNSIGNED_BYTE,null))},U=b(),B=b(),H=b(),te=b(),C=b(),D=b(),ae=[U,B,H,te,C,D];let ne=0,ue=0,q=0,X=0,Z=0,se=0,he=2;const be=110;let we=!0;const W=()=>{const G=M.getBoundingClientRect(),$=F.getBoundingClientRect(),ee=_e(2,1.5),Fe=Math.max(2,Math.round(G.width*ee)),Me=Math.max(2,Math.round(G.height*ee));(Fe!==ne||Me!==ue)&&(ne=Fe,ue=Me,T.width=ne,T.height=ue),q=Math.max(4,$.width*ee),X=Math.max(4,$.height*ee),Z=($.left-G.left)*ee+q/2,se=ue-(($.top-G.top)*ee+X/2),L(U,ne,ue),L(B,ne,ue);const Ie=Math.max(2,Math.ceil(ne/2)),Pe=Math.max(2,Math.ceil(ue/2));L(H,Ie,Pe),L(te,Ie,Pe),he=Math.max(1,Math.min(4,Math.round(X/be)));const ze=Math.max(2,Math.ceil(ne/he)),Ve=Math.max(2,Math.ceil(ue/he));L(C,ze,Ve),L(D,ze,Ve),we=!1},Y=G=>{s.bindFramebuffer(s.FRAMEBUFFER,G?G.fbo:null),s.viewport(0,0,G?G.w:ne,G?G.h:ue),s.drawArrays(s.TRIANGLES,0,3)};let V=.22,K=.22,Q=0,ie=0,le=.6,oe=performance.now(),J=0,pe=!0;const ge=[0,1,2].map(()=>({x:0,y:0,t:-99,on:0})),Ee=new Float32Array(12);let fe=0;const ve={x:0,y:0},de={x:0,y:0};let Be=0,Le=0;const xe={over:!1,press:!1,focus:!1},De=()=>{const G=xe.over||xe.press||xe.focus;K=G?1:.22,ie=xe.press?1:0,g(G),A(xe.press)},Je=G=>{const $=F.getBoundingClientRect(),ee=Math.max(1,$.height);return[(G.clientX-($.left+$.width/2))/ee,(G.clientY-($.top+$.height/2))/ee]},Mt=(G,$)=>{const ee=ge[fe];fe=(fe+1)%ge.length,ee.x=G,ee.y=$,ee.t=le,ee.on=1},lt=G=>{G.pointerType==="mouse"&&([ve.x,ve.y]=Je(G),de.x=ve.x,de.y=ve.y,Le=0,xe.over=!0,De())},dt=G=>{G.pointerType==="mouse"&&(xe.over=!1,De())},ut=G=>{!xe.over&&!xe.press||([ve.x,ve.y]=Je(G))},ht=G=>{[ve.x,ve.y]=Je(G),xe.press=!0,De(),Mt(ve.x,ve.y)},$e=()=>{xe.press&&(xe.press=!1,De())},ft=()=>{xe.focus=F.matches(":focus-visible"),De()},mt=()=>{xe.focus=!1,De()},Xe=G=>{J=0;const $=Math.min((G-oe)/1e3,1/20);oe=G,R.current||(le+=$);const ee=K>V?1-Math.pow(.0012,$):1-Math.pow(2e-4,$);V+=(K-V)*ee;const Fe=ie>Q?1-Math.pow(1e-9,$):1-Math.pow(.004,$);Q+=(ie-Q)*Fe;for(let ye=0;ye<ge.length;ye+=1){const Te=ge[ye];Te.on&&le-Te.t>4&&(Te.on=0),Ee[ye*4]=Te.x,Ee[ye*4+1]=Te.y,Ee[ye*4+2]=Te.t,Ee[ye*4+3]=Te.on}const Me=1-Math.pow(.0016,$),Ie=(ve.x-de.x)*Me,Pe=(ve.y-de.y)*Me;de.x+=Ie,de.y+=Pe;const ze=Math.min(Math.hypot(Ie,Pe)/Math.max($,.001)/4.5,1);Le+=(ze-Le)*(1-Math.pow(ze>Le?.001:.02,$));const Ve=xe.over||xe.press?1:0;Be+=(Ve-Be)*(1-Math.pow(.004,$)),we&&W();const kt=Math.max(1.5,3.2*(X/516));s.bindVertexArray(l),s.useProgram(x.p),s.uniform2f(x.u.uC,Z,se),s.uniform2f(x.u.uHalf,q/2,X/2),s.uniform1f(x.u.uT,le),s.uniform1f(x.u.uHover,V),s.uniform1f(x.u.uPress,Q),s.uniform4fv(x.u.uRip,Ee),s.uniform4f(x.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(x.u.uRipK2,.18,6,1.15,.45),s.uniform4f(x.u.uPtr,de.x,de.y,Be,Le),s.uniform4f(x.u.uPtrK,.55,.32,.4,.8),s.uniform1fv(x.u.uP,Qt),Y(U),s.useProgram(d.p),s.uniform2f(d.u.uC,Z,se),s.uniform2f(d.u.uHalf,q/2,X/2),s.uniform1f(d.u.uT,le),s.uniform1f(d.u.uBw,kt),s.uniform1f(d.u.uPress,Q),s.uniform4fv(d.u.uRip,Ee),s.uniform4f(d.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(d.u.uRipK2,.18,6,1.15,.45),s.uniform4f(d.u.uPtr,de.x,de.y,Be,Le),s.uniform4f(d.u.uPtrK,.55,.32,.4,.8),s.uniform1fv(d.u.uE,Jt),Y(B),s.useProgram(k.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,U.tex),s.uniform1i(k.u.uTex,0),s.uniform1f(k.u.uAdd,0),s.uniform2f(k.u.uDstTexel,1/H.w,1/H.h),Y(H),s.useProgram(n.p),s.uniform1i(n.u.uTex,0),s.uniform2f(n.u.uTexel,1/H.w,1/H.h);const tt=.24*(X*.5)*.95;if(tt>.1){const ye=Math.min(3,Math.max(1,Math.ceil(tt/3)));s.uniform1f(n.u.uR,tt/Math.sqrt(ye)/1.95);for(let Te=0;Te<ye;Te+=1)s.bindTexture(s.TEXTURE_2D,H.tex),s.uniform2f(n.u.uDir,1,0),Y(te),s.bindTexture(s.TEXTURE_2D,te.tex),s.uniform2f(n.u.uDir,0,1),Y(H)}s.useProgram(k.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,H.tex),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,B.tex),s.uniform1i(k.u.uTex,0),s.uniform1i(k.u.uTex2,1),s.uniform1f(k.u.uAdd,1),s.uniform2f(k.u.uDstTexel,1/C.w,1/C.h),Y(C),s.useProgram(n.p),s.activeTexture(s.TEXTURE0),s.uniform1i(n.u.uTex,0),s.uniform2f(n.u.uTexel,1/C.w,1/C.h);const Ct=1.3*(X/he)/be;for(const ye of[1,2.5,5.5])s.uniform1f(n.u.uR,ye*Ct),s.bindTexture(s.TEXTURE_2D,C.tex),s.uniform2f(n.u.uDir,1,0),Y(D),s.bindTexture(s.TEXTURE_2D,D.tex),s.uniform2f(n.u.uDir,0,1),Y(C);s.useProgram(P.p),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,H.tex),s.uniform1i(P.u.uSoft,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,B.tex),s.uniform1i(P.u.uRim,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,C.tex),s.uniform1i(P.u.uGlow,2),s.uniform2f(P.u.uRes,ne,ue),s.uniform2f(P.u.uC,Z,se),s.uniform2f(P.u.uHalf,q/2,X/2),s.uniform1f(P.u.uT,le),s.uniform4fv(P.u.uRip,Ee),s.uniform4f(P.u.uRipK,1.85,.2,1.35,1.35),s.uniform4f(P.u.uRipK2,.18,6,1.15,.45),s.uniform1f(P.u.uGlowGain,1.85),s.uniform1f(P.u.uGlowIn,.3),s.uniform1f(P.u.uOccl,.6),s.uniform1f(P.u.uDim,.44),s.uniform1f(P.u.uPunch,1.5),Y(null),pe&&!document.hidden&&!R.current&&(J=requestAnimationFrame(Xe))},pt=()=>{!J&&pe&&!document.hidden&&!R.current&&(oe=performance.now(),J=requestAnimationFrame(Xe))},et=new ResizeObserver(()=>{we=!0,W(),Xe(performance.now())}),vt=new IntersectionObserver(([G])=>{pe=(G==null?void 0:G.isIntersecting)??!0,pe?pt():J&&(cancelAnimationFrame(J),J=0)});return et.observe(M),et.observe(F),vt.observe(M),F.addEventListener("pointerenter",lt),F.addEventListener("pointerleave",dt),F.addEventListener("pointerdown",ht),F.addEventListener("focus",ft),F.addEventListener("blur",mt),window.addEventListener("pointermove",ut,{passive:!0}),window.addEventListener("pointerup",$e),window.addEventListener("pointercancel",$e),W(),Xe(performance.now()),pt(),()=>{J&&cancelAnimationFrame(J),et.disconnect(),vt.disconnect(),F.removeEventListener("pointerenter",lt),F.removeEventListener("pointerleave",dt),F.removeEventListener("pointerdown",ht),F.removeEventListener("focus",ft),F.removeEventListener("blur",mt),window.removeEventListener("pointermove",ut),window.removeEventListener("pointerup",$e),window.removeEventListener("pointercancel",$e),ae.forEach(G=>{s.deleteTexture(G.tex),s.deleteFramebuffer(G.fbo)}),m.forEach(G=>{s.deleteShader(G.vs),s.deleteShader(G.fs),s.deleteProgram(G.p)}),s.deleteBuffer(I),s.deleteVertexArray(l)}},[]),v.useEffect(()=>{a||window.dispatchEvent(new Event("resize"))},[a]);const O=`lm-stage${p?" is-hot":""}${_?" is-press":""}${z?"":" is-fallback"} ${u}`.trim();return e.jsxs("div",{ref:S,className:O,children:[e.jsx("div",{className:"lm-plate","aria-hidden":"true"}),e.jsx("canvas",{ref:c,className:"lm-canvas","aria-hidden":"true"}),t?e.jsx("a",{ref:w,href:t,target:h,rel:o,className:"lm-control","aria-label":r,onClick:j,children:y}):e.jsx("button",{ref:w,type:"button",className:"lm-control","aria-label":r,onClick:j,children:y})]})}const es=[{num:"01",stage:"layers",title:{en:"Understand the intent",zh:"理解意图"},desc:{en:"Classify the request and inspect the prediction.",zh:"给请求分类，并检查模型的预测结果。"}},{num:"02",stage:"nodes",title:{en:"Check the confidence",zh:"检查置信度"},desc:{en:"Apply routing thresholds and flag uncertain cases.",zh:"按阈值分流，把拿不准的情况标出来。"}},{num:"03",stage:"flow",title:{en:"Make it usable",zh:"让它真正可用"},desc:{en:"Connect service endpoints, business rules, and audits.",zh:"接上服务接口、业务规则和审计记录。"}}];function ts({lang:t,paused:h}){const[o,j]=v.useState(0),[a,y]=v.useState("layers"),u=st[o],r=S=>{j(S),y(st[S].stage)};return e.jsx("section",{className:"section-block laya-section",id:"applied-ai","aria-labelledby":"laya-title",children:e.jsxs("div",{className:"wrap laya-grid",children:[e.jsxs("div",{className:"laya-copy",children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"02 / AI 实践":"02 / APPLIED AI"}),e.jsx("h2",{id:"laya-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["从模型预测，",e.jsx("br",{}),"到",e.jsx("em",{children:"真正能用的流程。"})]}):e.jsxs(e.Fragment,{children:["From a prediction",e.jsx("br",{}),"to a ",e.jsx("em",{children:"practical workflow."})]})}),e.jsx("p",{className:"laya-subtitle",children:t==="zh"?"把 Laya 用起来":"Laya, in practice"}),e.jsx("p",{children:t==="zh"?"模型给工单分好类之后，接下来做什么？这组实战示例把中文意图分类、置信度检查、分流规则、数据审计和 FastAPI 服务串了起来。":"What happens after a model classifies a support ticket? These hands-on examples connect Chinese-language intent classification to confidence checks, routing rules, data audits, and a FastAPI service."}),e.jsx("p",{children:t==="zh"?"从 Notebook 里的模型，到业务里能用的流程。这是一组小而实用的示例，配有中英文说明。":"A small, practical collection for taking a model out of a notebook and into a business workflow—with English and Chinese guides."}),e.jsx("div",{className:"laya-actions",children:e.jsxs(ct,{href:"https://github.com/huaigu/laya-article-examples",target:"_blank",rel:"noopener noreferrer",paused:h,children:[e.jsx("span",{children:t==="zh"?"查看 Laya 实战示例":"Explore the Laya examples"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})})]}),e.jsxs("div",{className:"laya-console",children:[e.jsxs("div",{className:"laya-console__top",children:[e.jsx("span",{children:t==="zh"?"示例管道 · 交互演示":"INSIDE THE EXAMPLES · INTERACTIVE"}),e.jsx("span",{children:"PYTHON / FASTAPI"})]}),e.jsx("div",{className:"laya-ticket-picker",role:"group","aria-label":t==="zh"?"选择一条测试工单":"Pick a sample ticket",children:st.map((S,c)=>e.jsx("button",{type:"button",className:"laya-ticket-btn","aria-pressed":o===c,onClick:()=>r(c),children:t==="zh"?`工单 #0${c+1}`:`Ticket #0${c+1}`},S.id))}),e.jsxs("div",{className:"laya-split",children:[e.jsxs("div",{className:"laya-diag-box",children:[e.jsx($t,{variant:a,paused:h}),e.jsx("span",{className:"laya-diag-label",children:a==="layers"?"LAYERS // CLASSIFY":a==="nodes"?"NODES // THRESHOLD":"FLOW // FASTAPI"})]}),e.jsxs("div",{className:"laya-trace","aria-live":"polite",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:8},children:[e.jsx("span",{children:t==="zh"?"客户请求":"CUSTOMER REQUEST"}),e.jsx("span",{children:u.auditCode})]}),e.jsx("p",{className:"laya-trace__quote",children:re(u.text,t)})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:6},children:[e.jsx("span",{children:t==="zh"?"意图预测":"INTENT"}),e.jsx("strong",{children:re(u.intent,t)})]}),e.jsxs("div",{className:"laya-trace__row",style:{marginBottom:6},children:[e.jsx("span",{children:t==="zh"?"置信度":"CONFIDENCE"}),e.jsxs("strong",{children:[Math.round(u.confidence*100),"%"]})]}),e.jsx("div",{className:"laya-confidence-bar",children:e.jsx("div",{className:`laya-confidence-fill ${u.status==="auto"?"is-auto":"is-review"}`,style:{width:`${Math.round(u.confidence*100)}%`}})})]}),e.jsx("div",{className:`laya-route-pill ${u.status==="review"?"is-review":""}`,children:re(u.route,t)})]})]}),e.jsx("div",{className:"laya-steps",role:"group","aria-label":t==="zh"?"流程阶段":"Pipeline stages",children:es.map(S=>e.jsxs("button",{type:"button",className:`laya-step${a===S.stage?" is-active":""}`,onClick:()=>y(S.stage),children:[e.jsx("span",{className:"laya-step__num",children:S.num}),e.jsx("strong",{children:re(S.title,t)}),e.jsx("p",{children:re(S.desc,t)})]},S.num))})]})]})})}function ss({lines:t,paused:h=!1,className:o=""}){const j=v.useId().replace(/:/g,""),a=v.useRef(null),y=v.useRef(null),u=v.useRef([]),r=v.useRef(h);r.current=h;const S=[...t[0].split(/(\s+)/),`
`,...t[1].split(/(\s+)/)];v.useEffect(()=>{const w=a.current,p=y.current;if(!w||!p)return;const g=p.getContext("2d");if(!g)return;const _=Qe(),A=_?24:42;let z=600,N=320,R=0,O=!0;const M={x:-1e3,y:-1e3,inside:!1};let T=[],F=[];const s=()=>{const l=w.getBoundingClientRect();F=[];for(const I of u.current){if(!I)continue;const f=I.getBoundingClientRect();F.push({x:f.left-l.left+f.width*.5,y:f.top-l.top+f.height*.5,el:I,active:!1})}},i=()=>{const l=w.getBoundingClientRect();z=Math.max(1,l.width),N=Math.max(1,l.height);const I=_e(1.5,1);p.width=Math.round(z*I),p.height=Math.round(N*I),g.setTransform(I,0,0,I,0,0),T.length||(T=Array.from({length:A},()=>({x:z*.5+(Math.random()-.5)*z*.45,y:N*.5+(Math.random()-.5)*N*.4,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.5)*1.4,r:(_?11:15)*(.75+Math.random()*.55),angle:Math.random()*Math.PI*2}))),s(),x()},E=l=>{const I=w.getBoundingClientRect();M.x=l.clientX-I.left,M.y=l.clientY-I.top,M.inside=!0},m=()=>{M.inside=!1,M.x=-1e3,M.y=-1e3},x=()=>{if(g.clearRect(0,0,z,N),!r.current)for(const l of T){if(l.angle+=(Math.random()-.5)*.18,l.vx+=Math.cos(l.angle)*.32,l.vy+=Math.sin(l.angle)*.32,l.vx*=.945,l.vy*=.945,M.inside){const b=M.x-l.x,L=M.y-l.y;Math.hypot(b,L)<360&&(l.vx+=b*.0026,l.vy+=L*.0026)}let I=null,f=1/0;for(const b of F){const L=Math.hypot(b.x-l.x,b.y-l.y);L<f&&(f=L,I=b)}I&&f<190&&(l.vx+=(I.x-l.x)*.007,l.vy+=(I.y-l.y)*.007),l.x+=l.vx,l.y+=l.vy,l.x<-30&&(l.x=z+30),l.x>z+30&&(l.x=-30),l.y<-30&&(l.y=N+30),l.y>N+30&&(l.y=-30)}for(const l of F){let I=!1;for(const f of T)if(Math.hypot(l.x-f.x,l.y-f.y)<76){I=!0;break}I!==l.active&&(l.active=I,l.el.classList.toggle("is-lit",I))}g.strokeStyle="rgba(94, 234, 212, 0.17)",g.lineWidth=3.2;for(let l=0;l<T.length;l+=1){const I=T[l];for(let f=l+1;f<T.length;f+=1){const b=T[f];Math.hypot(I.x-b.x,I.y-b.y)<135&&(g.beginPath(),g.moveTo(I.x,I.y),g.lineTo(b.x,b.y),g.stroke())}}for(let l=0;l<T.length;l+=1){const I=T[l];g.beginPath(),g.arc(I.x,I.y,I.r,0,Math.PI*2),g.fillStyle=l%3===0?"rgba(94, 234, 212, 0.34)":"rgba(167, 139, 250, 0.28)",g.fill()}},d=()=>{R=0,x(),O&&!document.hidden&&!r.current&&(R=requestAnimationFrame(d))},k=()=>{!R&&O&&!document.hidden&&!r.current&&(R=requestAnimationFrame(d))},n=new ResizeObserver(i),P=new IntersectionObserver(([l])=>{O=(l==null?void 0:l.isIntersecting)??!0,O?k():R&&(cancelAnimationFrame(R),R=0)});return n.observe(w),P.observe(w),w.addEventListener("pointermove",E,{passive:!0}),w.addEventListener("pointerleave",m),i(),k(),()=>{R&&cancelAnimationFrame(R),n.disconnect(),P.disconnect(),w.removeEventListener("pointermove",E),w.removeEventListener("pointerleave",m)}},[t[0],t[1]]),v.useEffect(()=>{h||window.dispatchEvent(new Event("resize"))},[h]);let c=0;return e.jsxs("div",{ref:a,className:`semantic-bloom ${o}`.trim(),children:[e.jsx("svg",{className:"sr-only",width:"0",height:"0","aria-hidden":"true",children:e.jsx("defs",{children:e.jsxs("filter",{id:`bloom-goo-${j}`,children:[e.jsx("feGaussianBlur",{in:"SourceGraphic",stdDeviation:"11",result:"blur"}),e.jsx("feColorMatrix",{in:"blur",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8",result:"goo"}),e.jsx("feComposite",{in:"SourceGraphic",in2:"goo",operator:"atop"})]})})}),e.jsx("canvas",{ref:y,className:"semantic-bloom__canvas",style:{filter:`url(#bloom-goo-${j})`},"aria-hidden":"true"}),e.jsx("div",{className:"semantic-bloom__text",children:S.map((w,p)=>{if(w===`
`)return e.jsx("br",{},`br-${p}`);if(!w.trim())return e.jsx("span",{children:w},`sp-${p}`);const g=c;c+=1;const _=p>t[0].split(/(\s+)/).length;return e.jsx("span",{ref:A=>{u.current[g]=A},className:`semantic-bloom__word${_?" is-accent":""}`,children:w},`w-${p}`)})})]})}function rs({lang:t,paused:h}){const o=t==="zh"?["一起做点","有意思的东西。"]:["Let's build","something interesting."];return e.jsxs(e.Fragment,{children:[e.jsx("section",{className:"closing-section","aria-label":t==="zh"?"联系与开源":"Connect on GitHub",children:e.jsxs("div",{className:"wrap",children:[e.jsx("p",{className:"closing-eyebrow",children:t==="zh"?"总有下一个值得探索的想法。":"ALWAYS ANOTHER IDEA WORTH EXPLORING."}),e.jsx(ss,{lines:o,paused:h}),e.jsxs("div",{className:"closing-bottom",children:[e.jsx("p",{children:t==="zh"?"看看代码，关注一次实验，或者在 GitHub 上聊聊。":"Find my code, follow an experiment, or start a conversation on GitHub."}),e.jsxs(ct,{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",paused:h,children:[e.jsx("span",{children:t==="zh"?"在 GitHub 找到我":"Find me on GitHub"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})}),e.jsx("footer",{className:"site-footer",children:e.jsxs("div",{className:"wrap site-footer__inner",children:[e.jsxs("a",{href:"#top",className:"footer-brand",children:["huaigu",e.jsx("span",{children:"/"}),"Alex Wang"]}),e.jsx("span",{className:"footer-note",children:t==="zh"?"因好奇而创造，在开源中分享。":"Built with curiosity. Shared in the open."}),e.jsx("a",{href:"#top",className:"footer-top",children:t==="zh"?"回到顶部 ↑":"Back to top ↑"})]})})]})}const zt=[{slug:"vibe42-architecture",source:"vibe42-architecture.md",title:"Vibe42 底层架构拆解与横评：对比 Paseo、Orca 与自建开源栈的工程取舍",summary:"把 Coding Agent 带出工位：从终端透传、连接与加密，到工作区隔离，比较 Vibe42、Paseo、Orca 和自建工具栈的工程取舍。",date:"2026-11-04",language:"zh-CN",category:"技术研究",categoryEn:"Technical research",tags:["AI Agents","Developer tools","Architecture"],minutes:28}],ns=zt;function os(t){try{const h=new URL(t.html_url);return h.protocol==="https:"&&h.hostname==="github.com"&&h.pathname.toLowerCase()===`/huaigu/${t.name}`.toLowerCase()&&!h.username&&!h.password&&!h.search&&!h.hash?h.href:null}catch{return null}}function as({open:t,onClose:h,lang:o,onToggleLang:j,paused:a,reducedMotion:y,onTogglePause:u,pillar:r,onSelectPillar:S,onTriggerPulse:c,snapshot:w}){const p=v.useRef(null),g=v.useRef(null),[_,A]=v.useState(""),[z,N]=v.useState(0);v.useEffect(()=>{if(!t){A(""),N(0);return}const s=document.body.style.overflow;document.body.style.overflow="hidden";const i=requestAnimationFrame(()=>{var E;return(E=p.current)==null?void 0:E.focus()});return()=>{cancelAnimationFrame(i),document.body.style.overflow=s}},[t]);const R=s=>{h();const i=document.querySelector(s);i?(i.scrollIntoView({behavior:y?"auto":"smooth"}),window.history.replaceState(null,"",s)):window.location.hash=s},O=s=>{h(),window.open(s,"_blank","noopener,noreferrer")},M=s=>{h(),window.location.href=s},T=v.useMemo(()=>{const s=o==="zh"?"页面导航":"NAVIGATION",i=o==="zh"?"3D 探索引擎":"3D EXPLORATION ENGINE",E=o==="zh"?"精选项目与文章":"FEATURED WORK & WRITING",m=o==="zh"?"系统控制":"SYSTEM CONTROLS",x=o==="zh"?"公开代码仓库":"PUBLIC REPOSITORIES",d=[{id:"nav-top",group:s,icon:"◈",title:o==="zh"?"00 / 回到顶部舞台":"00 / Hero 3D Stage",subtitle:o==="zh"?"主视觉与实时 WebGL 探索引擎":"Interactive ThreeUI WebGL hero stage",badge:"#top",keywords:"home top hero stage 首页 顶部",run:()=>R("#top")},{id:"nav-work",group:s,icon:"01",title:o==="zh"?"01 / 精选作品":"01 / Selected Work",subtitle:"ShelbyFans · UpDown60 · Number Verse · ProofQuest · Neon Snake",badge:"#work",keywords:"work projects portfolio 作品 项目",run:()=>R("#work")},{id:"nav-ai",group:s,icon:"02",title:o==="zh"?"02 / AI 实战 · Laya 分流台":"02 / Applied AI · Laya Triage",subtitle:o==="zh"?"置信度判断与工单路由模拟器":"Interactive confidence routing & audit simulator",badge:"#applied-ai",keywords:"applied ai laya agents triage 工单 智能体",run:()=>R("#applied-ai")},{id:"nav-writing",group:s,icon:"03",title:o==="zh"?"03 / 写作与研究":"03 / Writing & Research",subtitle:o==="zh"?"静态长文与架构分析":"Long-form architecture notes & essays",badge:"#writing",keywords:"writing blog articles notes 文章 博客 写作",run:()=>R("#writing")},{id:"nav-about",group:s,icon:"04",title:o==="zh"?"04 / 关于 Alex Wang":"04 / About Alex Wang",subtitle:"huaigu · Bojack · AI × Web3",badge:"#about",keywords:"about bio alex wang bojack huaigu 关于 简介",run:()=>R("#about")},{id:"nav-repos",group:s,icon:"05",title:o==="zh"?"05 / 全部公开仓库检索":"05 / Repository Archive",subtitle:o==="zh"?`浏览与筛选全部 ${(w==null?void 0:w.public_repo_count)??194} 个 GitHub 仓库`:`Browse & filter all ${(w==null?void 0:w.public_repo_count)??194} public GitHub repositories`,badge:"#repositories",keywords:"repositories archive github code 仓库 开源 搜索",run:()=>R("#repositories")},...Ce.map(f=>({id:`engine-${f.id}`,group:i,icon:f.symbol,title:o==="zh"?`切换引擎：${f.label.zh}（${f.shaderTag.zh}）`:`Switch 3D World: ${f.label.en} (${f.shaderTag.en})`,subtitle:re(f.caption,o),badge:r===f.id?o==="zh"?"当前激活":"ACTIVE":re(f.shaderTag,o),accent:f.accent,keywords:`3d shader webgl engine ${f.id} ${f.label.en} ${f.label.zh} ${f.shaderTag.en}`,run:()=>{S(f.id),R("#top")}})),...a?[]:[{id:"engine-pulse",group:i,icon:"✧",title:o==="zh"?"向当前 3D 场发送能量脉冲":"Send Energy Pulse to 3D Stage",subtitle:o==="zh"?"触发粒子或液态光波激荡":"Trigger an interactive wave surge in the hero shader",badge:"PULSE",accent:"#5eead4",keywords:"pulse wave surge energy 脉冲 能量",run:()=>{c(),R("#top")}}],...ns.map(f=>({id:`article-${f.slug}`,group:E,icon:"✎",title:f.title,subtitle:`${f.date.replaceAll("-",".")} · ${o==="zh"?f.category:f.categoryEn}`,badge:o==="zh"?`${f.minutes} 分钟`:`${f.minutes}m read`,keywords:`article writing post ${f.title} ${f.summary} ${f.slug}`,run:()=>M(`/writing/${f.slug}/`)})),{id:"writing-index",group:E,icon:"↗",title:o==="zh"?"打开独立文章目录页 (/writing/)":"Open Full Writing Index (/writing/)",subtitle:o==="zh"?"纯静态阅读视图":"Distraction-free static reading index",badge:"/writing/",keywords:"writing index archive blog 全部文章 目录",run:()=>M("/writing/")},{id:"sys-lang",group:m,icon:"⇄",title:o==="zh"?"切换界面语言为 English":"Switch Interface Language to 中文",subtitle:o==="zh"?"中英双语即时切换并记忆偏好":"Toggle bilingual UI and persist preference",badge:o==="zh"?"EN":"中文",keywords:"language english chinese zh en 语言 中文 英文 翻译",run:()=>{j(),h()}},...y?[]:[{id:"sys-motion",group:m,icon:a?"▶":"Ⅱ",title:a?o==="zh"?"恢复全部 3D WebGL 动效":"Resume All 3D WebGL Shaders":o==="zh"?"暂停全部 3D WebGL 动效":"Pause All 3D WebGL Shaders",subtitle:o==="zh"?"全局控制 GPU 粒子与着色器渲染":"Global GPU shader & canvas motion toggle",badge:a?"PLAY":"PAUSE",keywords:"motion pause play gpu shader webgl 暂停 播放 动效",run:()=>{u(),h()}}],{id:"sys-github",group:m,icon:"↗",title:o==="zh"?"访问 GitHub 主页 (@huaigu)":"Open GitHub Profile (@huaigu)",subtitle:"https://github.com/huaigu",badge:"GitHub",keywords:"github profile social source开源 主页",run:()=>O("https://github.com/huaigu")}],k=_.trim().toLowerCase(),n=(w==null?void 0:w.repositories)??[],P=[];n.length>0&&(k?n.filter(b=>{const L=`${b.name} ${b.description??""} ${b.language??""} ${(b.topics??[]).join(" ")}`.toLowerCase();return k.split(/\s+/).every(U=>L.includes(U))}):n.filter(b=>!b.fork)).slice().sort((b,L)=>L.stargazers_count-b.stargazers_count||Date.parse(L.updated_at)-Date.parse(b.updated_at)).slice(0,k?10:5).forEach(b=>{const L=os(b);L&&P.push({id:`repo-${b.id}`,group:x,icon:b.fork?"⑂":"⌘",title:b.name,subtitle:b.description||(o==="zh"?"GitHub 公开仓库":"Public GitHub repository"),badge:[b.language,b.stargazers_count>0?`★ ${b.stargazers_count}`:null].filter(Boolean).join(" · ")||"Repo ↗",keywords:`${b.name} ${b.description??""} ${b.language??""} ${(b.topics??[]).join(" ")}`.toLowerCase(),run:()=>O(L)})});const l=[...d,...P];if(!k)return l;const I=k.split(/\s+/).filter(Boolean);return l.filter(f=>{const b=`${f.title} ${f.subtitle} ${f.keywords} ${f.badge??""}`.toLowerCase();return I.every(L=>b.includes(L))})},[o,a,y,r,_,w]);if(v.useEffect(()=>{N(0)},[_]),v.useEffect(()=>{if(!t)return;const s=i=>{if(i.key==="Escape"){i.preventDefault(),h();return}i.key==="ArrowDown"?(i.preventDefault(),N(E=>T.length?(E+1)%T.length:0)):i.key==="ArrowUp"?(i.preventDefault(),N(E=>T.length?(E-1+T.length)%T.length:0)):i.key==="Enter"&&T[z]&&(i.preventDefault(),T[z].run())};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[t,T,z,h]),v.useEffect(()=>{if(!t||!g.current)return;const s=g.current.querySelector(`[data-cmd-index="${z}"]`);s==null||s.scrollIntoView({block:"nearest"})},[z,t]),!t)return null;const F=[];return T.forEach((s,i)=>{const E=F[F.length-1];E&&E.group===s.group?E.items.push({entry:s,flatIndex:i}):F.push({group:s.group,items:[{entry:s,flatIndex:i}]})}),e.jsx("div",{className:"cmd-backdrop",role:"dialog","aria-modal":"true","aria-label":o==="zh"?"快速命令面板":"Command palette",onMouseDown:s=>{s.target===s.currentTarget&&h()},children:e.jsxs("div",{className:"cmd-dialog",children:[e.jsxs("div",{className:"cmd-search-bar",children:[e.jsx("span",{className:"cmd-search-icon","aria-hidden":"true",children:e.jsxs("svg",{viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:[e.jsx("circle",{cx:"8.8",cy:"8.8",r:"5.6"}),e.jsx("path",{d:"M13.2 13.2L17.2 17.2",strokeLinecap:"round"})]})}),e.jsx("input",{ref:p,type:"text",className:"cmd-input",value:_,onChange:s=>A(s.target.value),placeholder:o==="zh"?"跳转章节、切换 3D 引擎、搜索文章或 194 个仓库…":"Jump to sections, switch 3D worlds, or search 194 repos…","aria-label":o==="zh"?"搜索命令或仓库":"Search commands or repositories"}),_&&e.jsx("button",{type:"button",className:"cmd-clear-btn",onClick:()=>{var s;A(""),(s=p.current)==null||s.focus()},"aria-label":o==="zh"?"清空输入":"Clear query",children:"×"}),e.jsx("button",{type:"button",className:"cmd-esc-btn",onClick:h,children:"ESC"})]}),e.jsx("div",{ref:g,className:"cmd-results",role:"listbox",children:F.length===0?e.jsx("div",{className:"cmd-empty",children:o==="zh"?"没有匹配的命令或仓库":"No matching commands or repositories."}):F.map(s=>e.jsxs("div",{className:"cmd-group",children:[e.jsx("div",{className:"cmd-group__label",children:s.group}),s.items.map(({entry:i,flatIndex:E})=>{const m=E===z;return e.jsxs("button",{type:"button",role:"option","aria-selected":m,"data-cmd-index":E,className:`cmd-item${m?" is-selected":""}`,onMouseEnter:()=>N(E),onClick:i.run,children:[e.jsx("span",{className:"cmd-item__icon",style:i.accent?{color:i.accent,borderColor:`${i.accent}55`}:void 0,"aria-hidden":"true",children:i.icon}),e.jsxs("span",{className:"cmd-item__body",children:[e.jsx("span",{className:"cmd-item__title",children:i.title}),e.jsx("span",{className:"cmd-item__sub",children:i.subtitle})]}),i.badge&&e.jsx("span",{className:"cmd-item__badge",children:i.badge})]},i.id)})]},s.group))}),e.jsxs("div",{className:"cmd-footer",children:[e.jsxs("span",{children:[e.jsx("kbd",{children:"↑"})," ",e.jsx("kbd",{children:"↓"})," ",o==="zh"?"选择":"Navigate"]}),e.jsxs("span",{children:[e.jsx("kbd",{children:"↵"})," ",o==="zh"?"执行":"Open"]}),e.jsxs("span",{children:[e.jsx("kbd",{children:"ESC"})," ",o==="zh"?"关闭":"Close"]}),e.jsx("span",{className:"cmd-footer__brand",children:"OBSIDIAN SIGNAL // HUD"})]})]})})}const is=`
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,cs=`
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
`,ls=`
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
`,ds=`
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
`;function us(t,h){const o=new We,j=new ot(45,1,.1,100),a=new qe;o.add(a);const y=[],u=new Rt(1.48,24,24),r=new Ye({colorWrite:!1,depthWrite:!0,depthTest:!0});y.push(u,r);const S=new Ne(u,r);S.renderOrder=0,a.add(S);const c=new He(6.2,6.2),w={uTime:{value:0},uPulse:{value:0},uWeight:{value:1},uMouse:{value:new Ae(0,0)}},p=new Re({uniforms:w,vertexShader:is,fragmentShader:cs,transparent:!0,depthTest:!1,depthWrite:!1});y.push(c,p);const g=new Ne(c,p);g.renderOrder=1,a.add(g);const _=new qe;a.add(_);const A=[],z=[];for(let f=0;f<3;f+=1){const b=f===0?6:72,L=2.15+f*.26,U=[];if(f===0)for(let C=0;C<b;C+=1){const D=C/b*Math.PI*2+.06,ae=(C+1)/b*Math.PI*2-.06;U.push(Math.cos(D)*L,Math.sin(D)*L,0,Math.cos(ae)*L,Math.sin(ae)*L,0)}else for(let C=0;C<b;C+=1){if(C%4===3)continue;const D=C/b*Math.PI*2,ae=(C+.85)/b*Math.PI*2;U.push(Math.cos(D)*L,Math.sin(D)*L,0,Math.cos(ae)*L,Math.sin(ae)*L,0)}const B=new ke;B.setAttribute("position",new _t(U,3));const H=new Pt({color:f===1?6220500:10980346,transparent:!0,opacity:f===0?.52:.34,blending:je,depthTest:!0,depthWrite:!1});y.push(B,H),z.push(H);const te=new Ke(B,H);te.renderOrder=2,te.rotation.set(.95-f*.42,.32+f*.55,f*.3),_.add(te),A.push(te)}const N=t?42:76,R=new Float32Array(N*3),O=new Float32Array(N),M=new Float32Array(N),T=new Float32Array(N),F=new Float32Array(N*3);for(let f=0;f<N;f+=1){O[f]=f/N,M[f]=2.02+f*.37%.82,T[f]=-.9+f*.618%1.8;const b=f%3!==0;F[f*3]=b?.72:.37,F[f*3+1]=b?.56:.94,F[f*3+2]=b?1:.85}const s=new ke;s.setAttribute("position",new ce(R,3)),s.setAttribute("aPhase",new ce(O,1)),s.setAttribute("aRadius",new ce(M,1)),s.setAttribute("aTilt",new ce(T,1)),s.setAttribute("aColor",new ce(F,3)),s.boundingSphere=new It(new Ue(0,0,0),3.5);const i={uTime:{value:0},uPulse:{value:0},uWeight:{value:1},uPixelRatio:{value:h}},E=new Re({uniforms:i,vertexShader:ls,fragmentShader:ds,transparent:!0,depthTest:!0,depthWrite:!1,blending:je});y.push(s,E);const m=new nt(s,E);m.frustumCulled=!1,m.renderOrder=2,_.add(m);let x=1.78,d=.04,k=-1.35,n=1.08;return{scene:o,camera:j,resize:(f,b)=>{j.aspect=Math.max(1,f)/Math.max(1,b),j.updateProjectionMatrix(),f>=1024?(x=1.78,d=.04,k=-1.35,n=1.1,j.position.z=5.35):f>=768?(x=.82,d=-.14,k=-1.95,n=.98,j.position.z=5.85):(x=0,d=-.3,k=-2.55,n=.88,j.position.z=6.25),a.position.set(x,d,k)},update:({time:f,dt:b,weight:L,pulse:U,ptrX:B,ptrY:H,paused:te})=>{const C=1+U*2.5;te||(A[0].rotation.z+=b*.2*C,A[1].rotation.z-=b*.28*C,A[2].rotation.z+=b*.16*C),a.position.x=x+B*.22,a.position.y=d-H*.18;const D=n*(.85+.15*L);a.scale.setScalar(D),g.quaternion.copy(j.quaternion),_.rotation.y=B*.28,_.rotation.x=H*.2,w.uTime.value=f,w.uPulse.value=U,w.uWeight.value=L,w.uMouse.value.set(B,-H),i.uTime.value=f,i.uPulse.value=U,i.uWeight.value=L,z[0].opacity=(.52+U*.35)*L,z[1].opacity=(.36+U*.35)*L,z[2].opacity=(.24+U*.28)*L},dispose:()=>{for(const f of y)f.dispose()}}}const hs=`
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
`,fs=`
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
`,ms=`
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
`,ps=`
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
`;function vs(t,h){const o=new We,j=new ot(45,1,.1,100),a=new qe;o.add(a);const y=[],u=2.18,r=t?5600:11200,S=new Float32Array(r*3),c=new Float32Array(r*3),w=new Float32Array(r);let p=0;const g=Math.PI*(3-Math.sqrt(5));for(let W=0;W<r;W+=1){const Y=1-W/(r-1)*2,V=Math.sqrt(Math.max(0,1-Y*Y)),K=g*W,Q=Math.cos(K)*V*u,ie=Y*u,le=Math.sin(K)*V*u,oe=Math.sin(Q*3.4)*Math.cos(ie*3.4)*Math.sin(le*3.4)+Math.cos((Q+le)*4.8)*.36;if(oe<=-.14)continue;const J=1+oe*.105,pe=p*3;if(S[pe]=Q*J,S[pe+1]=ie*J,S[pe+2]=le*J,oe>.42){const ge=Math.min(1,(oe-.42)/.65);c[pe]=.655+(.369-.655)*ge,c[pe+1]=.545+(.918-.545)*ge,c[pe+2]=.98+(.831-.98)*ge}else{const ge=Math.max(0,(oe+.14)/.56);c[pe]=.18+(.655-.18)*ge,c[pe+1]=.22+(.545-.22)*ge,c[pe+2]=.56+(.98-.56)*ge}w[p]=W*.6180339887%1,p+=1}const _=new ke;_.setAttribute("position",new ce(S.subarray(0,p*3),3)),_.setAttribute("aColor",new ce(c.subarray(0,p*3),3)),_.setAttribute("aSeed",new ce(w.subarray(0,p),1)),y.push(_);const A={uTime:{value:0},uPulse:{value:0},uWeight:{value:1},uPixelRatio:{value:h},uBaseSize:{value:t?4.4:3.7},uPointer:{value:new Ae(0,0)}},z=new Re({uniforms:A,vertexShader:hs,fragmentShader:fs,transparent:!0,depthWrite:!1,blending:je});y.push(z),a.add(new nt(_,z));const N=new Rt(u*.52,24,24),R=new Ye({color:889992,transparent:!0,opacity:.11,blending:je,depthWrite:!1});y.push(N,R);const O=new Ne(N,R);a.add(O);const M=t?18:26,T=[],F=new Float32Array(M*3),s=new Float32Array(M*3),i=new Float32Array(M);for(let W=0;W<M;W+=1){const Y=1-(W+.5)/M*2,V=Math.sqrt(Math.max(0,1-Y*Y)),K=g*W*11,Q=new Ue(Math.cos(K)*V,Y,Math.sin(K)*V).multiplyScalar(u*1.045);T.push(Q),F[W*3]=Q.x,F[W*3+1]=Q.y,F[W*3+2]=Q.z;const ie=W%3!==0;s[W*3]=ie?.37:.75,s[W*3+1]=ie?.95:.62,s[W*3+2]=ie?.86:1,i[W]=W/M}const E=new ke;E.setAttribute("position",new ce(F,3)),E.setAttribute("aColor",new ce(s,3)),E.setAttribute("aSeed",new ce(i,1));const m=z.clone();m.uniforms={...A,uBaseSize:{value:t?13:12}},y.push(E,m),a.add(new nt(E,m));const x=22,d=[],k=new Set;for(let W=0;W<M;W+=1){const Y=T.map((V,K)=>({j:K,d:V.distanceTo(T[W])})).filter(V=>V.j!==W&&V.d<u*1.45).sort((V,K)=>V.d-K.d).slice(0,2);for(const{j:V}of Y){const K=W<V?`${W}-${V}`:`${V}-${W}`;k.has(K)||(k.add(K),d.push([W,V]))}}const n=d.length*x*2,P=new Float32Array(n*3),l=new Float32Array(n),I=new Float32Array(n),f=new Float32Array(n*3);let b=0;const L=new Ue,U=new Ue,B=new Ue;d.forEach(([W,Y],V)=>{const K=T[W],Q=T[Y],ie=u*(1.16+V%4*.045);B.copy(K).add(Q).multiplyScalar(.5).normalize().multiplyScalar(ie);const le=(V*.3719%1+1)%1,oe=V%3!==0,J=oe?.37:.68,pe=oe?.92:.55,ge=oe?.84:.99,Ee=(fe,ve)=>{const de=1-fe;ve.set(de*de*K.x+2*de*fe*B.x+fe*fe*Q.x,de*de*K.y+2*de*fe*B.y+fe*fe*Q.y,de*de*K.z+2*de*fe*B.z+fe*fe*Q.z)};for(let fe=0;fe<x;fe+=1){const ve=fe/x,de=(fe+1)/x;Ee(ve,L),Ee(de,U),P[b*3]=L.x,P[b*3+1]=L.y,P[b*3+2]=L.z,l[b]=ve,I[b]=le,f[b*3]=J,f[b*3+1]=pe,f[b*3+2]=ge,b+=1,P[b*3]=U.x,P[b*3+1]=U.y,P[b*3+2]=U.z,l[b]=de,I[b]=le,f[b*3]=J,f[b*3+1]=pe,f[b*3+2]=ge,b+=1}});const H=new ke;H.setAttribute("position",new ce(P,3)),H.setAttribute("aProgress",new ce(l,1)),H.setAttribute("aSeed",new ce(I,1)),H.setAttribute("aColor",new ce(f,3));const te={uTime:{value:0},uPulse:{value:0},uWeight:{value:1}},C=new Re({uniforms:te,vertexShader:ms,fragmentShader:ps,transparent:!0,depthWrite:!1,blending:je});y.push(H,C),a.add(new Ke(H,C));const D=[],ae=[];for(let W=0;W<3;W+=1){const Y=[],V=u*(1.19+W*.085),K=128;for(let oe=0;oe<=K;oe+=1){const J=oe/K*Math.PI*2;Y.push(Math.cos(J)*V,Math.sin(J)*V,0)}const Q=new ke;Q.setAttribute("position",new _t(Y,3));const ie=new Pt({color:W===1?10980346:6220500,transparent:!0,opacity:W===0?.34:.2,blending:je,depthWrite:!1});y.push(Q,ie),ae.push(ie);const le=new Lt(Q,ie);le.rotation.set(.55+W*.85,.35+W*1.05,W*.4),a.add(le),D.push(le)}let ne=1.85,ue=.05,q=-1.55,X=1.18;const Z=(W,Y)=>{j.aspect=Math.max(1,W)/Math.max(1,Y),j.updateProjectionMatrix(),W>=1024?(ne=1.82,ue=.04,q=-1.55,X=1.18,j.position.z=5.35):W>=768?(ne=.85,ue=-.14,q=-2.15,X=1.02,j.position.z=5.85):(ne=0,ue=-.32,q=-2.75,X=.92,j.position.z=6.25),a.position.set(ne,ue,q)};let se=.35,he=.12;return{scene:o,camera:j,resize:Z,update:({time:W,dt:Y,weight:V,pulse:K,ptrX:Q,ptrY:ie,paused:le})=>{const oe=1+K*2.8;le||(se+=Y*.15*oe,he=Math.sin(W*.28)*.11,D[0].rotation.z+=Y*.22*oe,D[1].rotation.z-=Y*.17*oe,D[2].rotation.x+=Y*.14*oe),a.rotation.y=se+Q*.22,a.rotation.x=he+ie*.16,a.position.x=ne+Q*.26,a.position.y=ue-ie*.2;const J=X*(.86+.14*V)*(1+Math.sin(K*Math.PI)*.08);a.scale.setScalar(J),A.uTime.value=W,A.uPulse.value=K,A.uWeight.value=V,A.uPointer.value.set(Q,ie),m.uniforms.uTime.value=W,m.uniforms.uPulse.value=K,m.uniforms.uWeight.value=V,m.uniforms.uPointer.value.set(Q,ie),te.uTime.value=W,te.uPulse.value=K,te.uWeight.value=V,R.opacity=(.1+K*.16)*V,ae[0].opacity=(.32+K*.32)*V,ae[1].opacity=(.22+K*.28)*V,ae[2].opacity=(.16+K*.24)*V},dispose:()=>{for(const W of y)W.dispose()}}}const xs=`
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
`,wt=`
varying vec3 vColor;
varying float vAlpha;

void main() {
  gl_FragColor = vec4(vColor, vAlpha);
}
`,gs=`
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
`,bs=`
varying vec2 vWorldXZ;
varying float vDist;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldXZ = world.xz;
  vDist = -world.z;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,ys=`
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
`;function ws(t){const h=new We,o=new ot(72,1,.5,2200);o.position.set(0,0,0);const j=new qe;h.add(j);const a=[],y={uTravel:{value:0},uPulse:{value:0},uWeight:{value:1},uTime:{value:0}},u=new He(1600,1700,1,1);u.rotateX(-Math.PI*.5);const r=new Re({uniforms:y,vertexShader:bs,fragmentShader:ys,transparent:!0,depthWrite:!1,blending:je,side:xt});a.push(u,r);const S=new Ne(u,r);S.position.set(110,-145,-820),j.add(S);const c=new Ne(u,r);c.position.set(110,165,-820),j.add(c);const w=t?340:680,p=new Float32Array(w*6),g=new Float32Array(w*4),_=new Float32Array(w*2),A=new Float32Array(w*2),z=new Float32Array(w*2),N=new Float32Array(w*2),R=new Float32Array(w*6),O=[[.984,.749,.141],[.369,.918,.831],[.992,.898,.541],[.655,.545,.98],[.22,.74,.97]];for(let q=0;q<w;q+=1){const X=(q*.6180339887%1+1)%1,Z=(q*.3819660113%1+1)%1,se=(q*.7548776662%1+1)%1,he=X*Math.PI*2,be=52+Z*540,we=Math.cos(he)*be+95,W=Math.sin(he)*be*.72,Y=se*2e3,V=85+q*29%195,K=420+q*17%340,[Q,ie,le]=O[q%O.length];for(let oe=0;oe<2;oe+=1){const J=q*2+oe;g[J*2]=we,g[J*2+1]=W,_[J]=Y,A[J]=V,z[J]=K,N[J]=oe,R[J*3]=Q,R[J*3+1]=ie,R[J*3+2]=le}}const M=new ke;M.setAttribute("position",new ce(p,3)),M.setAttribute("aXY",new ce(g,2)),M.setAttribute("aBaseZ",new ce(_,1)),M.setAttribute("aLen",new ce(A,1)),M.setAttribute("aSpeed",new ce(z,1)),M.setAttribute("aEnd",new ce(N,1)),M.setAttribute("aColor",new ce(R,3));const T={uTravel:{value:0},uPulse:{value:0},uWeight:{value:1}},F=new Re({uniforms:T,vertexShader:xs,fragmentShader:wt,transparent:!0,depthWrite:!1,blending:je});a.push(M,F);const s=new Ke(M,F);s.frustumCulled=!1,j.add(s);const i=8,E=6,m=i*E*2,x=new Float32Array(m*3),d=new Float32Array(m),k=new Float32Array(m*3);let n=0;for(let q=0;q<i;q+=1){const X=q/i*1680,Z=155,se=q%2===0,he=se?.984:.369,be=se?.749:.918,we=se?.141:.831;for(let W=0;W<E;W+=1){const Y=W/E*Math.PI*2,V=(W+1)/E*Math.PI*2,K=Math.cos(Y)*Z,Q=Math.sin(Y)*Z*.78,ie=Math.cos(V)*Z,le=Math.sin(V)*Z*.78;x[n*3]=K,x[n*3+1]=Q,x[n*3+2]=0,d[n]=X,k[n*3]=he,k[n*3+1]=be,k[n*3+2]=we,n+=1,x[n*3]=ie,x[n*3+1]=le,x[n*3+2]=0,d[n]=X,k[n*3]=he,k[n*3+1]=be,k[n*3+2]=we,n+=1}}const P=new ke;P.setAttribute("position",new ce(x,3)),P.setAttribute("aGateZ",new ce(d,1)),P.setAttribute("aColor",new ce(k,3));const l={uTravel:{value:0},uPulse:{value:0},uWeight:{value:1},uTime:{value:0}},I=new Re({uniforms:l,vertexShader:gs,fragmentShader:wt,transparent:!0,depthWrite:!1,blending:je});a.push(P,I);const f=new Ke(P,I);f.position.set(115,6,0),f.frustumCulled=!1,j.add(f);const b=new Dt(48,56,48),L=new Ye({color:16498468,transparent:!0,opacity:.42,blending:je,side:xt,depthWrite:!1}),U=new Ot(135,36),B=new Ye({color:16096779,transparent:!0,opacity:.08,blending:je,depthWrite:!1});a.push(b,L,U,B);const H=new Ne(b,L);H.position.set(115,6,-980),j.add(H);const te=new Ne(U,B);te.position.set(115,6,-990),j.add(te);let C=115,D=0;return{scene:h,camera:o,resize:(q,X)=>{o.aspect=Math.max(1,q)/Math.max(1,X),o.updateProjectionMatrix(),C=q>=1024?125:q>=768?55:0,f.position.x=C,H.position.x=C,te.position.x=C,S.position.x=C,c.position.x=C},update:({time:q,dt:X,weight:Z,pulse:se,ptrX:he,ptrY:be,paused:we})=>{we||(D+=X*(.95+se*2.65));const W=72+se*11+(1-Z)*14;Math.abs(o.fov-W)>.05&&(o.fov=W,o.updateProjectionMatrix()),o.position.x=he*36,o.position.y=-be*24,o.lookAt(C*.65,4,-520),o.rotation.z=-he*.11,y.uTravel.value=D,y.uPulse.value=se,y.uWeight.value=Z,y.uTime.value=q,T.uTravel.value=D,T.uPulse.value=se,T.uWeight.value=Z,l.uTravel.value=D,l.uPulse.value=se,l.uWeight.value=Z,l.uTime.value=q;const Y=1+Math.sin(q*2.4)*.05+se*.25;H.scale.setScalar(Y),L.opacity=(.42+se*.45)*Z,B.opacity=(.075+se*.14)*Z},dispose:()=>{for(const q of a)q.dispose()}}}const Oe=["ai","privacy","play"];function js({pillar:t,paused:h,pulseTick:o}){const j=v.useRef(null),a=v.useRef(null),y=v.useRef(t),u=v.useRef(h),r=v.useRef(0),S=v.useRef(null);y.current=t,u.current=h,v.useEffect(()=>{var w;o>0&&(r.current=1,(w=S.current)==null||w.call(S,!1))},[o]);const c=v.useRef(t);return v.useEffect(()=>{var w;c.current!==t&&(c.current=t,(w=S.current)==null||w.call(S,!0))},[t]),v.useEffect(()=>{var w;(w=S.current)==null||w.call(S,!1)},[h]),v.useEffect(()=>{const w=j.current,p=a.current;if(!w||!p)return;const g=Qe(),_=_e(1.65,1.25);let A;try{A=new Ze({canvas:p,alpha:!1,antialias:!g,stencil:!1,powerPreference:"high-performance"})}catch{return}A.setPixelRatio(_),A.autoClear=!1,A.setClearColor(329483,1);const z={},N=new Set,R={ai:0,privacy:0,play:0};R[y.current]=1;let O=Math.max(1,w.clientWidth||window.innerWidth),M=Math.max(1,w.clientHeight||window.innerHeight);const T=C=>{let D=z[C];return D||(C==="ai"?D=vs(g,_):C==="privacy"?D=us(g,_):D=ws(g),D.resize(O,M),z[C]=D),N.has(C)||(N.add(C),A.compile(D.scene,D.camera)),D};let F=0,s=0,i=0,E=0,m=0,x=performance.now(),d=0,k=!0,n=!1;const P=C=>{const D=Math.min(.05,Math.max(.001,(C-x)*.001));x=C;const ae=u.current,ne=y.current;T(ne),ae||(m+=D),r.current>.003?r.current*=Math.pow(.16,D):r.current=0;const ue=1-Math.exp(-D*7.5);i+=(F-i)*ue,E+=(s-E)*ue;let q=!1;if(ae)for(const X of Oe)R[X]=X===ne?1:0;else{const X=1-Math.exp(-D*9.5);for(const Z of Oe){const se=Z===ne?1:0,he=R[Z]+(se-R[Z])*X;Math.abs(se-he)<.004?R[Z]=se:(R[Z]=he,q=!0)}}A.clear(!0,!0,!1);for(const X of Oe){if(X===ne||R[X]<=.003)continue;const Z=T(X);Z.update({time:m,dt:D,weight:R[X],pulse:r.current,ptrX:i,ptrY:E,paused:ae}),A.clearDepth(),A.render(Z.scene,Z.camera)}if(R[ne]>.001){const X=T(ne);X.update({time:m,dt:D,weight:R[ne],pulse:r.current,ptrX:i,ptrY:E,paused:ae}),A.clearDepth(),A.render(X.scene,X.camera)}return q},l=C=>{if(d=0,n)return;const D=P(C);k&&!document.hidden&&(!u.current||D||r.current>.003)&&(d=requestAnimationFrame(l))},I=()=>{!d&&!n&&k&&!document.hidden&&(x=performance.now(),d=requestAnimationFrame(l))};S.current=(C=!1)=>{n||(T(y.current),C&&!u.current&&(r.current=Math.max(r.current,.56)),u.current?P(performance.now()):I())};const f=()=>{var D;const C=w.getBoundingClientRect();O=Math.max(1,C.width),M=Math.max(1,C.height),A.setSize(O,M,!1);for(const ae of Oe)(D=z[ae])==null||D.resize(O,M);P(performance.now())},b=C=>{F=C.clientX/Math.max(1,window.innerWidth)*2-1,s=C.clientY/Math.max(1,window.innerHeight)*2-1},L=()=>{document.hidden&&d?(cancelAnimationFrame(d),d=0):I()};T(y.current),f(),I();const U=[];Oe.filter(C=>C!==y.current).forEach((C,D)=>{const ae=window.setTimeout(()=>{n||T(C)},90+D*110);U.push(ae)});const H=new ResizeObserver(f),te=new IntersectionObserver(([C])=>{k=(C==null?void 0:C.isIntersecting)??!0,k?I():d&&(cancelAnimationFrame(d),d=0)});return H.observe(w),te.observe(w),window.addEventListener("pointermove",b,{passive:!0}),document.addEventListener("visibilitychange",L),()=>{var C;n=!0,S.current=null,d&&cancelAnimationFrame(d);for(const D of U)window.clearTimeout(D);H.disconnect(),te.disconnect(),window.removeEventListener("pointermove",b),document.removeEventListener("visibilitychange",L);for(const D of Oe)(C=z[D])==null||C.dispose();A.dispose()}},[]),e.jsx("div",{ref:j,className:"threeui-stage","aria-hidden":"true",children:e.jsx("canvas",{ref:a,className:"threeui-canvas"})})}function Es({lang:t,paused:h,pillar:o,onSelectPillar:j,pulseTick:a,onTriggerPulse:y}){const[u,r]=v.useState(yt[t][0]),S=Math.max(0,Ce.findIndex(p=>p.id===o)),c=Ce[S]??Ce[0];v.useEffect(()=>{const p=g=>{if(g.metaKey||g.ctrlKey||g.altKey||window.scrollY>window.innerHeight*.75)return;const _=document.activeElement;_&&(_.tagName==="INPUT"||_.tagName==="TEXTAREA"||_.tagName==="SELECT")||document.querySelector(".cmd-backdrop")||(g.key==="1"?j("ai"):g.key==="2"?j("privacy"):g.key==="3"&&j("play"))};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[j]),v.useEffect(()=>{const p=yt[t];if(h){r(p[0]);return}let g=0,_=p[0].length,A=!1,z=0;const N=()=>{const R=Array.from(p[g]);if(A){if(_-=1,r(R.slice(0,_).join("")),_<=0){A=!1,g=(g+1)%p.length,z=window.setTimeout(N,280);return}z=window.setTimeout(N,34)}else{if(_+=1,r(R.slice(0,_).join("")),_>=R.length){A=!0,z=window.setTimeout(N,2e3);return}z=window.setTimeout(N,68)}};return r(p[0]),A=!0,z=window.setTimeout(N,2100),()=>window.clearTimeout(z)},[t,h]);const w=v.useCallback(p=>{const g=p.currentTarget,_=g.getBoundingClientRect();g.style.setProperty("--hud-x",`${(p.clientX-_.left).toFixed(1)}px`),g.style.setProperty("--hud-y",`${(p.clientY-_.top).toFixed(1)}px`)},[]);return e.jsxs("section",{id:"top",className:"hero-stage","aria-labelledby":"hero-title",style:{"--pillar-accent":c.accent},children:[e.jsx("div",{className:"hero-backdrop","aria-hidden":"true",children:e.jsx(js,{pillar:o,paused:h,pulseTick:a})}),e.jsx("div",{className:"hero-vignette","aria-hidden":"true"}),e.jsx("div",{className:"hero-grid-overlay","aria-hidden":"true"}),e.jsxs("div",{className:"wrap hero-inner",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs("div",{className:"eyebrow-pill",children:[e.jsx("span",{className:"status-pulse","aria-hidden":"true"}),e.jsx("span",{children:t==="zh"?"动手创造 · 保持探索 · 分享开源":"BUILDER · EXPLORER · OPEN SOURCE"})]}),e.jsx("h1",{id:"hero-title",className:"hero-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["让好奇心，",e.jsx("br",{}),e.jsx("em",{children:"成为现实。"})]}):e.jsxs(e.Fragment,{children:["Curiosity,",e.jsx("br",{}),e.jsx("em",{children:"made real."})]})}),e.jsx("p",{className:"hero-intro",children:t==="zh"?e.jsxs(e.Fragment,{children:["我是 Alex Wang，你可能更熟悉我的名字 ",e.jsx("strong",{children:"Bojack"})," 或"," ",e.jsx("strong",{children:"huaigu"}),"。"]}):e.jsxs(e.Fragment,{children:["I'm Alex Wang. You might know me as ",e.jsx("strong",{children:"Bojack"})," or"," ",e.jsx("strong",{children:"huaigu"}),"."]})}),e.jsx("p",{className:"hero-desc",children:t==="zh"?"我把想法做成能用的软件：AI 智能体、开发工具、加密游戏，还有链上世界。":"I turn ideas into working software—from AI agents and developer tools to encrypted games and on-chain worlds."}),e.jsxs("div",{className:"hero-terminal",children:[e.jsx("span",{className:"hero-terminal__tag",children:t==="zh"?"想法 → 代码":"IDEAS → CODE"}),e.jsxs("p",{className:"hero-terminal__line","aria-hidden":"true",children:[e.jsx("span",{className:"hero-terminal__prompt",children:"›"}),e.jsx("span",{children:u}),e.jsx("span",{className:"typing-caret"})]}),e.jsx("span",{className:"sr-only",children:t==="zh"?"我构建 AI 智能体、加密游戏和实用的开发工具。":"I build AI agents, encrypted games, and useful developer tools."})]}),e.jsxs("div",{className:"hero-actions",children:[e.jsxs(ct,{href:"#work",paused:h,children:[e.jsx("span",{children:t==="zh"?"看看我的作品":"Explore my work"}),e.jsx("span",{"aria-hidden":"true",children:"↘"})]}),e.jsxs("a",{href:"#about",className:"glass-cta",children:[e.jsx("span",{children:t==="zh"?"认识一下我":"A little about me"}),e.jsx("i",{className:"glass-cta__ring","aria-hidden":"true"})]})]})]}),e.jsxs("aside",{className:"engine-hud","aria-label":t==="zh"?"探索这些项目背后的技术":"Explore the technologies behind my projects",onMouseMove:w,style:{"--tab-idx":S},children:[e.jsxs("div",{className:"engine-hud__header",children:[e.jsxs("span",{className:"engine-hud__kicker",children:[e.jsx("i",{className:`engine-hud__dot${h?" is-paused":""}`,"aria-hidden":"true"}),e.jsx("span",{children:t==="zh"?"探索引擎":"EXPLORATION ENGINE"})]}),e.jsx("span",{className:"engine-hud__badge",children:re(c.shaderTag,t)})]}),e.jsxs("div",{className:"engine-tabs",role:"group","aria-label":t==="zh"?"选择一个技术方向":"Pick a system",children:[e.jsx("span",{className:"engine-tabs__glide","aria-hidden":"true"}),Ce.map(p=>e.jsxs("button",{type:"button",className:"engine-tab",style:{"--item-accent":p.accent},"aria-pressed":o===p.id,onClick:()=>j(p.id),children:[e.jsxs("span",{className:"engine-tab__top",children:[e.jsx("span",{className:"engine-tab__sym","aria-hidden":"true",children:p.symbol}),e.jsx("kbd",{className:"engine-tab__key","aria-hidden":"true",children:p.hotkey})]}),e.jsx("span",{className:"engine-tab__label",children:re(p.label,t)})]},p.id))]}),e.jsxs("div",{className:"engine-detail","aria-live":"polite","aria-atomic":"true",children:[e.jsxs("div",{className:"engine-detail__head",children:[e.jsx("span",{className:"engine-detail__index",children:re(c.index,t)}),e.jsx("span",{className:"engine-detail__telemetry",children:re(c.telemetry,t)})]}),e.jsx("p",{className:"engine-detail__caption",children:re(c.caption,t)}),e.jsxs("div",{className:`engine-flow${h?" is-paused":""}`,"aria-hidden":"true",children:[e.jsx("span",{className:"engine-flow__node",children:re(c.flow[0],t)}),e.jsx("span",{className:"engine-flow__wire",children:e.jsx("i",{})}),e.jsx("span",{className:"engine-flow__node is-mid",children:re(c.flow[1],t)}),e.jsx("span",{className:"engine-flow__wire",children:e.jsx("i",{})}),e.jsx("span",{className:"engine-flow__node is-end",children:re(c.flow[2],t)})]}),e.jsxs("div",{className:"engine-detail__bottom",children:[e.jsx("p",{className:"engine-detail__stack",children:re(c.stack,t)}),e.jsxs("a",{href:c.linkHref,className:"engine-detail__link",children:[e.jsx("span",{children:re(c.linkLabel,t)}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]},c.id),e.jsxs("div",{className:"engine-hud__footer",children:[e.jsxs("button",{type:"button",className:"pulse-btn",disabled:h,onClick:y,children:[e.jsx("span",{className:"pulse-btn__spark","aria-hidden":"true",children:"✧"}),e.jsx("span",{children:t==="zh"?"发送能量脉冲":"Send a pulse"})]}),e.jsx("span",{className:"engine-hud__hint",children:t==="zh"?"按 1-3 秒切 · 移动指针交互":"KEYS 1–3 · POINTER REACTIVE"})]})]})]}),e.jsxs("div",{className:"wrap hero-foot",children:[e.jsx("span",{children:t==="zh"?"跟着好奇心走":"FOLLOW THE CURIOSITY"}),e.jsx("span",{children:t==="zh"?"向下探索 ↓":"SCROLL TO EXPLORE ↓"})]})]})}const Se=12;function jt(t){return String(t||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function Ts(t){try{const h=new URL(t.html_url);return h.protocol==="https:"&&h.hostname==="github.com"&&h.pathname.toLowerCase()===`/huaigu/${t.name}`.toLowerCase()&&!h.username&&!h.password&&!h.search&&!h.hash?h.href:null}catch{return null}}function Ns({lang:t,snapshot:h,loadError:o}){const j=v.useRef(null),[a,y]=v.useState(""),[u,r]=v.useState("all"),[S,c]=v.useState("all"),[w,p]=v.useState("updated"),[g,_]=v.useState("all"),[A,z]=v.useState(Se);v.useEffect(()=>{const i=E=>{var x;if(E.key!=="/"||E.ctrlKey||E.metaKey||E.altKey)return;const m=document.activeElement;m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA"||m.tagName==="SELECT")||(E.preventDefault(),(x=j.current)==null||x.focus())};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]);const N=v.useMemo(()=>h!=null&&h.repositories?h.repositories.map(i=>{const E=Ts(i);return!E||i.visibility!=="public"?null:{...i,html_url:E,_search:jt([i.name,i.description,i.language,...i.topics||[]].join(" ")),_ts:Date.parse(i.updated_at)||0}}).filter(i=>i!==null):[],[h]),R=v.useMemo(()=>{const i=new Map;for(const E of N){const m=E.language||"Unspecified";i.set(m,(i.get(m)||0)+1)}return[...i.entries()].sort((E,m)=>E[0].localeCompare(m[0]))},[N]),O=v.useMemo(()=>{const i=jt(a).trim().split(/\s+/).filter(Boolean),E=N.filter(m=>{var x;return u==="owned"&&m.fork||u==="forks"&&!m.fork||S!=="all"&&(m.language||"Unspecified")!==S||g!=="all"&&!((x=m.categories)!=null&&x.includes(g))?!1:i.every(d=>m._search.includes(d))});return E.sort((m,x)=>w==="name"?m.name.localeCompare(x.name,"en",{sensitivity:"base"}):w==="stars"?x.stargazers_count-m.stargazers_count||x._ts-m._ts||m.name.localeCompare(x.name):x._ts-m._ts||m.name.localeCompare(x.name)),E},[N,a,u,S,g,w]),M=t==="zh"?"zh-CN":"en-US",T=v.useMemo(()=>{if(!(h!=null&&h.fetched_at)||!Number.isFinite(Date.parse(h.fetched_at)))return"";const i=new Intl.DateTimeFormat(M,{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(h.fetched_at));return`${t==="zh"?"数据快照 · ":"Snapshot · "}${i}`},[h,M,t]),F=()=>{y(""),r("all"),c("all"),p("updated"),_("all"),z(Se)},s=Math.min(Se,Math.max(0,O.length-A));return e.jsxs("section",{className:"section-block wrap",id:"repositories","aria-labelledby":"repositories-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"05 / 公开的探索记录":"05 / THE OPEN NOTEBOOK"}),e.jsxs("h2",{id:"repositories-title",className:"section-title",children:[t==="zh"?e.jsxs(e.Fragment,{children:["全部",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"项目与探索。"})]}):e.jsxs(e.Fragment,{children:["The whole",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"collection."})]}),e.jsx("sup",{className:"repo-total-sup",children:N.length||194})]})]}),e.jsxs("p",{className:"section-aside",children:[t==="zh"?e.jsxs(e.Fragment,{children:["项目、原型、工具与 Fork。",e.jsx("br",{}),"所有公开仓库，都在这里。"]}):e.jsxs(e.Fragment,{children:["Projects, prototypes, tools, and forks.",e.jsx("br",{}),"Every public repository, in one place."]}),T?e.jsxs(e.Fragment,{children:[e.jsx("br",{}),e.jsx("span",{className:"snapshot-note",children:T})]}):null]})]}),e.jsxs("div",{className:"archive-toolbar",children:[e.jsxs("label",{className:"search-box",htmlFor:"repo-search",children:[e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5",stroke:"currentColor",strokeWidth:"1.6"}),e.jsx("path",{d:"m16 16 5 5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),e.jsx("span",{className:"sr-only",children:t==="zh"?"搜索全部仓库":"Search all repositories"}),e.jsx("input",{ref:j,id:"repo-search",type:"search",value:a,onChange:i=>{y(i.target.value),z(Se)},placeholder:t==="zh"?"搜索项目、语言或想法…":"Find a project, language, or idea…",autoComplete:"off"}),e.jsx("kbd",{"aria-hidden":"true",children:"/"})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-kind",children:t==="zh"?"类型":"Type"}),e.jsxs("select",{id:"repo-kind",value:u,onChange:i=>{r(i.target.value),z(Se)},children:[e.jsx("option",{value:"all",children:t==="zh"?"全部仓库":"All repositories"}),e.jsx("option",{value:"owned",children:t==="zh"?"非 Fork 仓库":"Source repos"}),e.jsx("option",{value:"forks",children:t==="zh"?"Fork 仓库":"Forks"})]})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-language",children:t==="zh"?"编程语言":"Language"}),e.jsxs("select",{id:"repo-language",value:S,onChange:i=>{c(i.target.value),z(Se)},children:[e.jsx("option",{value:"all",children:t==="zh"?"全部语言":"All languages"}),R.map(([i,E])=>e.jsxs("option",{value:i,children:[i==="Unspecified"?t==="zh"?"未标注":"Unspecified":i," (",E,")"]},i))]})]}),e.jsxs("div",{className:"filter-select",children:[e.jsx("label",{htmlFor:"repo-sort",children:t==="zh"?"排序":"Sort by"}),e.jsxs("select",{id:"repo-sort",value:w,onChange:i=>{p(i.target.value),z(Se)},children:[e.jsx("option",{value:"updated",children:t==="zh"?"最近更新":"Recently updated"}),e.jsx("option",{value:"stars",children:t==="zh"?"Star 最多":"Most starred"}),e.jsx("option",{value:"name",children:t==="zh"?"名称 A–Z":"Name A–Z"})]})]})]}),e.jsxs("div",{className:"archive-subbar",children:[e.jsx("div",{className:"category-pills",role:"group","aria-label":t==="zh"?"按主题筛选":"Filter by topic",children:Ut.map(i=>e.jsx("button",{type:"button",className:"category-pill","aria-pressed":g===i.id,onClick:()=>{_(i.id),z(Se)},children:re(i.label,t)},i.id))}),e.jsx("button",{type:"button",className:"reset-btn",onClick:F,children:t==="zh"?"重置筛选 ↺":"Reset filters ↺"})]}),e.jsx("p",{className:"archive-count",role:"status","aria-live":"polite",children:o?t==="zh"?"仓库列表暂不可用":"Archive unavailable":t==="zh"?`已显示 ${Math.min(A,O.length)} 个仓库，共 ${O.length} 个`:`Showing ${Math.min(A,O.length)} of ${O.length} ${O.length===1?"repository":"repositories"}`}),e.jsx("div",{className:"repo-grid",children:o?e.jsx("div",{className:"repo-empty",children:e.jsx("p",{children:t==="zh"?"仓库列表暂时无法加载。可前往 GitHub 查看全部公开仓库。":"The repository archive could not load. Browse all public repositories on GitHub."})}):O.length===0?e.jsxs("div",{className:"repo-empty",children:[e.jsx("h3",{children:t==="zh"?"没有找到匹配的仓库。":"No repositories found."}),e.jsx("p",{children:t==="zh"?"换个关键词试试，或重置筛选条件。":"Try a different search or reset the filters."})]}):O.slice(0,A).map(i=>{var m;const E=i._ts?new Intl.DateTimeFormat(M,{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(i.updated_at)):"";return e.jsxs("article",{className:"repo-card",children:[e.jsxs("div",{className:"repo-card__top",children:[e.jsx("span",{className:`repo-pill ${i.fork?"":"is-source"}`,children:i.fork?t==="zh"?"Fork 仓库":"Fork":t==="zh"?"非 Fork":"Source"}),i.archived?e.jsx("span",{className:"repo-pill is-archived",children:t==="zh"?"已归档":"Archived"}):null]}),e.jsx("h3",{className:"repo-card__title",children:e.jsxs("a",{href:i.html_url,target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:i.name}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{className:"repo-card__desc",children:((m=i.description)==null?void 0:m.trim())||(t==="zh"?"公开仓库，可前往 GitHub 查看代码。":"Public repository. Explore the code on GitHub.")}),e.jsxs("div",{className:"repo-card__meta",children:[e.jsx("span",{className:"repo-lang",children:i.language||(t==="zh"?"未标注语言":"No language listed")}),e.jsxs("span",{children:["☆ ",(i.stargazers_count||0).toLocaleString(M)]}),E?e.jsx("time",{className:"repo-updated",dateTime:i.updated_at,children:E}):null]})]},i.id)})}),e.jsxs("div",{className:"archive-footer",children:[e.jsx("p",{children:t==="zh"?e.jsxs(e.Fragment,{children:["“非 Fork 仓库”表示 GitHub 没有将它标记为 Fork。",e.jsx("br",{}),"Fork 项目的代码中保留了上游项目的来源信息。"]}):e.jsxs(e.Fragment,{children:["“Source repo” means it isn't marked as a fork on GitHub.",e.jsx("br",{}),"Forks are credited to their upstream projects in the code."]})}),A<O.length?e.jsxs("button",{type:"button",className:"glass-cta",onClick:()=>z(i=>i+Se),children:[e.jsx("span",{children:t==="zh"?`再显示 ${s} 个`:`Show ${s} more`}),e.jsx("span",{"aria-hidden":"true",children:"↓"})]}):null]})]})}const As="attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }",Rs=`precision highp float;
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
}`;function _s({paused:t=!1,className:h=""}){const o=v.useRef(null),j=v.useRef(null),a=v.useRef(t);return a.current=t,v.useEffect(()=>{const y=o.current,u=j.current;if(!y||!u)return;const r=u.getContext("webgl",{alpha:!1,antialias:!1});if(!r)return;const S=(b,L)=>{const U=r.createShader(b);return U?(r.shaderSource(U,L),r.compileShader(U),r.getShaderParameter(U,r.COMPILE_STATUS)?U:null):null},c=S(r.VERTEX_SHADER,As),w=S(r.FRAGMENT_SHADER,Rs),p=r.createProgram();if(!c||!w||!p||(r.attachShader(p,c),r.attachShader(p,w),r.linkProgram(p),!r.getProgramParameter(p,r.LINK_STATUS)))return;r.useProgram(p);const g=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,g),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);const _=r.getAttribLocation(p,"aPos");r.enableVertexAttribArray(_),r.vertexAttribPointer(_,2,r.FLOAT,!1,0,0);const A=r.createTexture();r.bindTexture(r.TEXTURE_2D,A),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);const z=r.getUniformLocation(p,"uTex"),N=r.getUniformLocation(p,"uRes"),R=r.getUniformLocation(p,"uTime"),O=r.getUniformLocation(p,"uMotion"),M=document.createElement("canvas");M.width=512,M.height=320;const T=M.getContext("2d");if(!T)return;const F=[[3,12],[4,12],[5,12],[6,12],[7,12],[8,12],[9,12],[9,11],[9,10],[9,9],[9,8],[9,7],[9,6],[9,5],[10,5],[11,5],[12,5],[13,5],[14,5],[15,5],[15,6],[15,7],[15,8],[16,8],[17,8],[18,8],[19,8],[19,9],[19,10],[19,11],[19,12],[18,12],[17,12],[16,12],[15,12],[14,12],[13,12],[12,12],[11,12],[10,12],[9,12],[8,12],[7,12],[6,12],[5,12],[4,12]],s=[[27,4],[26,4],[25,4],[24,4],[23,4],[22,4],[22,5],[22,6],[22,7],[22,8],[22,9],[22,10],[22,11],[22,12],[21,12],[20,12],[19,12],[18,12],[17,12],[16,12],[16,11],[16,10],[16,9],[16,8],[16,7],[16,6],[16,5],[16,4],[17,4],[18,4],[19,4],[20,4],[21,4],[22,4],[23,4],[24,4],[25,4],[26,4]],i=b=>{const L=M.width,U=M.height,B=16;T.fillStyle="#040a0a",T.fillRect(0,0,L,U),T.strokeStyle="rgba(45, 212, 191, 0.11)",T.lineWidth=1;for(let D=0;D<=L;D+=B)T.beginPath(),T.moveTo(D+.5,0),T.lineTo(D+.5,U),T.stroke();for(let D=0;D<=U;D+=B)T.beginPath(),T.moveTo(0,D+.5),T.lineTo(L,D+.5),T.stroke();T.font="600 11px ui-monospace, SFMono-Regular, monospace",T.fillStyle="rgba(94, 234, 212, 0.78)",T.fillText("ROOM #04 // MULTISYNQ 18ms",26,68),T.fillStyle="rgba(251, 146, 60, 0.88)",T.fillText("LIVE 2P",L-82,68);const H=Math.floor(b*7),te=.75+Math.sin(b*5)*.25;T.save(),T.shadowBlur=16,T.shadowColor="#facc15",T.fillStyle=`rgba(250, 204, 21, ${te})`,T.fillRect(13*B+3,10*B+3,B-6,B-6),T.restore();const C=(D,ae,ne,ue,q)=>{T.save(),T.shadowBlur=14,T.shadowColor=ne;for(let X=0;X<ae;X+=1){const Z=(H+q-X+D.length*10)%D.length,[se,he]=D[Z],be=1-X/ae*.65;T.fillStyle=X===0?ue:ne,T.globalAlpha=be,T.fillRect(se*B+2,(he+1)*B+2,B-4,B-4)}T.restore()};C(F,11,"#10b981","#a7f3d0",0),C(s,9,"#fb7185","#fecdd3",7),T.fillStyle="rgba(148, 163, 184, 0.62)",T.fillText("GUEST OR WALLET // SPECTATORS: 12",26,U-54)};let E=0,m=!0,x=1.4,d=performance.now();const k=b=>{const L=Math.min((b-d)*.001,.05);d=b,a.current||(x+=L),i(x),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,A),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,M),r.uniform1i(z,0),r.uniform1f(R,x),r.uniform1f(O,a.current?0:1),r.drawArrays(r.TRIANGLE_STRIP,0,4)},n=()=>{const b=y.getBoundingClientRect(),L=_e(1.5,1);u.width=Math.max(1,Math.round(b.width*L)),u.height=Math.max(1,Math.round(b.height*L)),r.viewport(0,0,u.width,u.height),r.uniform2f(N,u.width,u.height),k(performance.now())},P=b=>{E=0,k(b),m&&!document.hidden&&!a.current&&(E=requestAnimationFrame(P))},l=()=>{!E&&m&&!document.hidden&&!a.current&&(d=performance.now(),E=requestAnimationFrame(P))},I=new ResizeObserver(n),f=new IntersectionObserver(([b])=>{m=(b==null?void 0:b.isIntersecting)??!0,m?l():E&&(cancelAnimationFrame(E),E=0)});return I.observe(y),f.observe(y),n(),l(),()=>{E&&cancelAnimationFrame(E),I.disconnect(),f.disconnect(),r.deleteTexture(A),r.deleteBuffer(g),r.deleteShader(c),r.deleteShader(w),r.deleteProgram(p)}},[]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:o,className:`threeui-stage ${h}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:j,className:"threeui-canvas"})})}const Ps=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,zs=`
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
`;function Ss({paused:t=!1,className:h=""}){const o=v.useRef(null),j=v.useRef(null),a=v.useRef(t);return a.current=t,v.useEffect(()=>{const y=o.current,u=j.current;if(!y||!u)return;let r;try{r=new Ze({canvas:u,antialias:!1,alpha:!0})}catch{return}const S=_e(1.5,1);r.setPixelRatio(S);const c=new We,w=new at(-1,1,1,-1,.1,10);w.position.z=1;const p={uTime:{value:0},uResolution:{value:new Ae(1,1)},uMouse:{value:new Ae(0,0)},uGridScale:{value:36},uMouseAmount:{value:.06},uPulseSpeed:{value:1.2},uRadius:{value:.17},uOpacity:{value:.72}},g=new He(2,2),_=new Re({uniforms:p,vertexShader:Ps,fragmentShader:zs,transparent:!0,depthWrite:!1});c.add(new Ne(g,_));const A=new Ae,z=new Ae;let N=0,R=!0,O=0,M=performance.now();const T=x=>{const d=y.getBoundingClientRect();z.x=(x.clientX-d.left)/Math.max(1,d.width)*2-1,z.y=-((x.clientY-d.top)/Math.max(1,d.height)*2-1)},F=()=>{const x=y.getBoundingClientRect();r.setSize(x.width,x.height,!1),p.uResolution.value.set(x.width*S,x.height*S),r.render(c,w)},s=x=>{N=0;const d=Math.min((x-M)*.001,.05);M=x,a.current||(O+=d),A.lerp(z,.06),p.uTime.value=O,p.uMouse.value.copy(A),r.render(c,w),R&&!document.hidden&&!a.current&&(N=requestAnimationFrame(s))},i=()=>{!N&&R&&!document.hidden&&!a.current&&(M=performance.now(),N=requestAnimationFrame(s))},E=new ResizeObserver(F),m=new IntersectionObserver(([x])=>{R=(x==null?void 0:x.isIntersecting)??!0,R?i():N&&(cancelAnimationFrame(N),N=0)});return E.observe(y),m.observe(y),y.addEventListener("pointermove",T,{passive:!0}),F(),i(),()=>{N&&cancelAnimationFrame(N),E.disconnect(),m.disconnect(),y.removeEventListener("pointermove",T),g.dispose(),_.dispose(),r.dispose()}},[]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:o,className:`threeui-stage ${h}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:j,className:"threeui-canvas"})})}const Ms=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,ks=`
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
`;function Cs({paused:t=!1,speed:h=1,hue:o=0,className:j=""}){const a=v.useRef(null),y=v.useRef(null),u=v.useRef(t);return u.current=t,v.useEffect(()=>{const r=a.current,S=y.current;if(!r||!S)return;let c;try{c=new Ze({canvas:S,alpha:!1,antialias:!1})}catch{return}const w=_e(1.5,1);c.setPixelRatio(w);const p=new We,g=new at(-1,1,1,-1,0,1),_={u_time:{value:0},u_resolution:{value:new Ae(1,1)},u_wave_scale:{value:1},u_variation:{value:1.05},u_glow:{value:1.05},u_vignette:{value:.95}},A=new Re({vertexShader:Ms,fragmentShader:ks,uniforms:_,depthWrite:!1,depthTest:!1}),z=new He(2,2);p.add(new Ne(z,A));let N=0,R=!0,O=0,M=performance.now();const T=()=>{const m=r.getBoundingClientRect();c.setSize(m.width,m.height,!1),_.u_resolution.value.set(m.width*w,m.height*w),c.render(p,g)},F=m=>{N=0;const x=Math.min((m-M)*.001,.05);M=m,u.current||(O+=x*h),_.u_time.value=O,c.render(p,g),R&&!document.hidden&&!u.current&&(N=requestAnimationFrame(F))},s=()=>{!N&&R&&!document.hidden&&!u.current&&(M=performance.now(),N=requestAnimationFrame(F))},i=new ResizeObserver(T),E=new IntersectionObserver(([m])=>{R=(m==null?void 0:m.isIntersecting)??!0,R?s():N&&(cancelAnimationFrame(N),N=0)});return i.observe(r),E.observe(r),T(),s(),()=>{N&&cancelAnimationFrame(N),i.disconnect(),E.disconnect(),z.dispose(),A.dispose(),c.dispose()}},[h]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:a,className:`threeui-stage ${j}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:y,className:"threeui-canvas",style:o?{filter:`hue-rotate(${o}deg)`}:void 0})})}const Fs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,Is=`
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
`;function Ls({paused:t=!1,className:h=""}){const o=v.useRef(null),j=v.useRef(null),a=v.useRef(t);return a.current=t,v.useEffect(()=>{const y=o.current,u=j.current;if(!y||!u)return;let r;try{r=new Ze({canvas:u,antialias:!1,alpha:!1})}catch{return}const S=_e(1.5,1);r.setPixelRatio(S);const c=new We,w=new at(-1,1,1,-1,.1,10);w.position.z=1;const p={u_time:{value:0},u_resolution:{value:new Ae(1,1)},u_mouse:{value:new Ae(.5,.5)},u_colorCore:{value:new gt("#fef08a")},u_colorFringe:{value:new gt("#d97706")}},g=new He(2,2),_=new Re({vertexShader:Fs,fragmentShader:Is,uniforms:p});c.add(new Ne(g,_));const A=new Ae(.5,.5);let z=0,N=!0,R=0,O=performance.now();const M=m=>{const x=y.getBoundingClientRect();A.x=(m.clientX-x.left)/Math.max(1,x.width),A.y=1-(m.clientY-x.top)/Math.max(1,x.height)},T=()=>{const m=y.getBoundingClientRect();r.setSize(m.width,m.height,!1),p.u_resolution.value.set(m.width*S,m.height*S),r.render(c,w)},F=m=>{z=0;const x=Math.min((m-O)*.001,.05);O=m,a.current||(R+=x),p.u_time.value=R,p.u_mouse.value.lerp(A,.05),r.render(c,w),N&&!document.hidden&&!a.current&&(z=requestAnimationFrame(F))},s=()=>{!z&&N&&!document.hidden&&!a.current&&(O=performance.now(),z=requestAnimationFrame(F))},i=new ResizeObserver(T),E=new IntersectionObserver(([m])=>{N=(m==null?void 0:m.isIntersecting)??!0,N?s():z&&(cancelAnimationFrame(z),z=0)});return i.observe(y),E.observe(y),y.addEventListener("pointermove",M,{passive:!0}),T(),s(),()=>{z&&cancelAnimationFrame(z),i.disconnect(),E.disconnect(),y.removeEventListener("pointermove",M),g.dispose(),_.dispose(),r.dispose()}},[]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:o,className:`threeui-stage ${h}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:j,className:"threeui-canvas"})})}const Ds=`
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,Os=`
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
`;function Ws({paused:t=!1,className:h=""}){const o=v.useRef(null),j=v.useRef(null),a=v.useRef(t);return a.current=t,v.useEffect(()=>{const y=o.current,u=j.current;if(!y||!u)return;const r=u.getContext("webgl",{alpha:!1,antialias:!1});if(!r)return;const S=(d,k)=>{const n=r.createShader(d);return n?(r.shaderSource(n,k),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:null):null},c=S(r.VERTEX_SHADER,Ds),w=S(r.FRAGMENT_SHADER,Os),p=r.createProgram();if(!c||!w||!p||(r.attachShader(p,c),r.attachShader(p,w),r.linkProgram(p),!r.getProgramParameter(p,r.LINK_STATUS)))return;r.useProgram(p);const g=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,g),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW);const _=r.getAttribLocation(p,"position");r.enableVertexAttribArray(_),r.vertexAttribPointer(_,2,r.FLOAT,!1,0,0);const A=r.getUniformLocation(p,"u_time"),z=r.getUniformLocation(p,"u_resolution"),N=r.getUniformLocation(p,"u_interactive_fidelity");let R=0,O=!0,M=0,T=performance.now();const F=d=>{const k=Math.min((d-T)*.001,.05);T=d,a.current||(M+=k*.35),r.uniform1f(A,M),r.uniform1f(N,.65),r.drawArrays(r.TRIANGLES,0,6)},s=()=>{const d=y.getBoundingClientRect(),k=_e(1.5,1);u.width=Math.max(1,Math.round(d.width*k)),u.height=Math.max(1,Math.round(d.height*k)),r.viewport(0,0,u.width,u.height),r.uniform2f(z,u.width,u.height),F(performance.now())},i=d=>{R=0,F(d),O&&!document.hidden&&!a.current&&(R=requestAnimationFrame(i))},E=()=>{!R&&O&&!document.hidden&&!a.current&&(T=performance.now(),R=requestAnimationFrame(i))},m=new ResizeObserver(s),x=new IntersectionObserver(([d])=>{O=(d==null?void 0:d.isIntersecting)??!0,O?E():R&&(cancelAnimationFrame(R),R=0)});return m.observe(y),x.observe(y),s(),E(),()=>{R&&cancelAnimationFrame(R),m.disconnect(),x.disconnect(),r.deleteBuffer(g),r.deleteShader(c),r.deleteShader(w),r.deleteProgram(p)}},[]),v.useEffect(()=>{t||window.dispatchEvent(new Event("resize"))},[t]),e.jsx("div",{ref:o,className:`threeui-stage ${h}`.trim(),"aria-hidden":"true",children:e.jsx("canvas",{ref:j,className:"threeui-canvas"})})}function Gs({lang:t,paused:h}){const o=v.useCallback(j=>{const a=j.currentTarget,y=a.getBoundingClientRect();a.style.setProperty("--mx",`${j.clientX-y.left}px`),a.style.setProperty("--my",`${j.clientY-y.top}px`)},[]);return e.jsxs("section",{className:"section-block wrap",id:"work","aria-labelledby":"work-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"01 / 精选作品":"01 / SELECTED WORK"}),e.jsx("h2",{id:"work-title",className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["每个想法，",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"都有点真东西。"})]}):e.jsxs(e.Fragment,{children:["Ideas with",e.jsx("br",{}),e.jsx("span",{className:"muted",children:"something to show."})]})})]}),e.jsx("p",{className:"section-aside",children:t==="zh"?"创作者平台、加密预测，还有适合一起玩的游戏。从我的项目里，选出这五个。":"Creator platforms, encrypted predictions, and games made to be played together. Five projects from my workbench."})]}),e.jsxs("div",{className:"work-grid",children:[e.jsxs("article",{className:"project-card project-card--wide",onMouseMove:o,children:[e.jsxs("div",{className:"project-stage",children:[e.jsx(Ws,{paused:h}),e.jsx("div",{className:"project-stage__scrim","aria-hidden":"true"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"视频 · 创作者 · APTOS":"VIDEO · CREATORS · APTOS"}),e.jsx("span",{children:"STREAM CONVERGENCE"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"shelby-hud",children:[e.jsxs("div",{className:"shelby-hud__top",children:[e.jsxs("div",{children:["shelby",e.jsx("span",{children:"fans"})]}),e.jsx("span",{className:"shelby-hud__badge",children:t==="zh"?"创作者工作室":"CREATOR STUDIO"})]}),e.jsxs("div",{className:"shelby-hud__screen",children:[e.jsx("span",{className:"shelby-hud__play",children:"▶"}),e.jsx("span",{className:"shelby-hud__quote",children:t==="zh"?e.jsxs(e.Fragment,{children:["拍下来。",e.jsx("br",{}),"分享出去。"]}):e.jsxs(e.Fragment,{children:["Make it.",e.jsx("br",{}),"Share it."]})})]}),e.jsxs("div",{className:"shelby-hud__foot",children:[e.jsx("span",{children:t==="zh"?"基于 SHELBY PROTOCOL":"POWERED BY SHELBY PROTOCOL"}),e.jsx("span",{children:"00:00 / ∞"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"给创作者的视频一个新去处":"A NEW HOME FOR CREATOR VIDEO"}),e.jsx("span",{children:"01 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"视频 / 创作者平台":"VIDEO / CREATOR PLATFORMS"}),e.jsx("span",{children:"01"})]}),e.jsx("h3",{children:"ShelbyFans"}),e.jsx("p",{children:t==="zh"?"基于 Shelby Protocol 和 Aptos 的视频订阅与播放平台。探索直接上传、钱包访问，以及创作者分享作品的新方式。":"A video subscription and playback platform built on Shelby Protocol and Aptos. Exploring direct uploads, wallet-based access, and new ways for creators to share their work."}),e.jsxs("div",{className:"project-chips",children:[e.jsx("span",{children:t==="zh"?"创作者上传":"Creator uploads"}),e.jsx("span",{children:t==="zh"?"内容发现":"Content discovery"}),e.jsx("span",{children:t==="zh"?"视频订阅":"Video subscriptions"})]}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"Next.js · Shelby · Aptos"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"开发网原型":"Devnet prototype"})]}),e.jsx("p",{className:"private-note",children:t==="zh"?"源码未公开":"Private source"})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:o,children:[e.jsxs("a",{href:"https://github.com/huaigu/UpDown60",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(Cs,{paused:h}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"两个方向，一轮见分晓":"TWO DIRECTIONS · ONE ROUND"}),e.jsx("span",{children:"EMERALD HORIZON"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"updown-hud",children:[e.jsxs("span",{className:"updown-dir updown-dir--up",children:["↗",e.jsx("small",{children:t==="zh"?"涨":"UP"})]}),e.jsxs("div",{className:"updown-clock",children:[e.jsx("strong",{children:"60"}),e.jsx("span",{children:t==="zh"?"分钟一轮":"MIN ROUNDS"})]}),e.jsxs("span",{className:"updown-dir updown-dir--down",children:["↘",e.jsx("small",{children:t==="zh"?"跌":"DOWN"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"加密选择 · 链上揭晓":"ENCRYPTED CHOICE · ON-CHAIN REVEAL"}),e.jsx("span",{children:"02 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"FHE / 预测实验":"FHE / PREDICTION EXPERIMENT"}),e.jsx("span",{children:"02"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/UpDown60",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"UpDown60"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"一个以 60 分钟为一轮的比特币涨跌预测 Demo。选择的方向在揭晓前保持加密，每轮通过 Chainlink 价格数据在 Sepolia 上结算。":"A Bitcoin up-or-down prediction demo with 60-minute rounds. Directions stay encrypted until reveal, with Chainlink price data settling each round on Sepolia."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"Zama FHEVM · Next.js · Chainlink"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"Sepolia 演示":"Sepolia demo"})]})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:o,children:[e.jsxs("a",{href:"https://github.com/huaigu/number-verse-arena",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(Ss,{paused:h}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"小数字，大博弈":"SMALL NUMBERS · BIG MIND GAMES"}),e.jsx("span",{children:"DOT MATRIX"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"number-hud",children:[e.jsxs("span",{className:"num-tile num-tile--1",children:["07",e.jsx("small",{children:t==="zh"?"你的选择":"YOUR MOVE"})]}),e.jsxs("span",{className:"num-tile num-tile--2",children:["?",e.jsx("small",{children:t==="zh"?"隐藏密文":"HIDDEN"})]}),e.jsxs("span",{className:"num-tile num-tile--3",children:["23",e.jsx("small",{children:t==="zh"?"竞技场":"ARENA"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"加密游戏的一次实验":"AN EXPERIMENT IN ENCRYPTED PLAY"}),e.jsx("span",{children:"03 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"FHE / 多人游戏":"FHE / MULTIPLAYER GAMES"}),e.jsx("span",{children:"03"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/number-verse-arena",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"Number Verse Arena"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"选一个数字，希望没人和你选的一样。这款多人 Web3 游戏用 Zama FHEVM 探索加密选择，选中独一无二的数字，就能分享奖池。":"Pick a number. Hope nobody else picks it. A multiplayer Web3 game exploring encrypted choices with Zama FHEVM, where unique numbers share the prize pool."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Zama FHEVM · Solidity"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"测试网实验":"Testnet experiment"})]})]})]}),e.jsxs("article",{className:"project-card",onMouseMove:o,children:[e.jsxs("a",{href:"https://github.com/huaigu/proofquest-web3-adventures",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(Ls,{paused:h}),e.jsx("div",{className:"project-stage__scrim"}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"完成任务，拿出证明":"DO THE QUEST · SHOW THE PROOF"}),e.jsx("span",{children:"PORTAL FIELD"})]}),e.jsx("div",{className:"stage-center",children:e.jsxs("div",{className:"proof-hud",children:[e.jsxs("span",{className:"proof-node",children:[e.jsx("i",{children:"01"}),e.jsx("b",{children:t==="zh"?"任务":"Quest"}),e.jsx("small",{children:t==="zh"?"接受挑战":"CHALLENGE"})]}),e.jsx("span",{className:"proof-arrow",children:"→"}),e.jsxs("span",{className:"proof-node proof-node--main",children:[e.jsx("i",{children:"✓"}),e.jsx("b",{children:t==="zh"?"证明":"Proof"}),e.jsx("small",{children:t==="zh"?"zkTLS 验证":"ZKTLS VERIFY"})]}),e.jsx("span",{className:"proof-arrow",children:"→"}),e.jsxs("span",{className:"proof-node",children:[e.jsx("i",{children:"03"}),e.jsx("b",{children:t==="zh"?"奖励":"Reward"}),e.jsx("small",{children:t==="zh"?"链上发放":"ON-CHAIN"})]})]})}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"线上任务 → 链上奖励":"ONLINE TASKS → ON-CHAIN REWARDS"}),e.jsx("span",{children:"04 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"ZKTLS / WEB3 任务":"ZKTLS / WEB3 QUESTS"}),e.jsx("span",{children:"04"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/proofquest-web3-adventures",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"ProofQuest"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"把线上任务与链上奖励连接起来的任务平台。通过 React 界面、Fastify 后端和 Solidity 合约，探索用 zkTLS 验证任务完成情况。":"A quest platform connecting online tasks with on-chain rewards. A React interface, Fastify backend, and Solidity contracts explore task verification with zkTLS."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Fastify · Solidity · zkTLS"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"非 Fork 仓库":"Source repo"})]})]})]}),e.jsxs("article",{className:"project-card",id:"project-neon-snake",onMouseMove:o,children:[e.jsxs("a",{href:"https://github.com/huaigu/neon-snake-glitch-arena",target:"_blank",rel:"noopener noreferrer",className:"project-stage",tabIndex:-1,"aria-hidden":"true",children:[e.jsx(_s,{paused:h}),e.jsxs("div",{className:"stage-kicker",children:[e.jsx("span",{children:t==="zh"?"街机游戏，一起玩才过瘾":"THE ARCADE IS BETTER TOGETHER"}),e.jsx("span",{children:"WEBGL CRT"})]}),e.jsxs("div",{className:"stage-foot",children:[e.jsx("span",{children:t==="zh"?"再来一局？":"ONE MORE ROUND?"}),e.jsx("span",{children:"05 / 05"})]})]}),e.jsxs("div",{className:"project-body",children:[e.jsxs("div",{className:"project-tags",children:[e.jsx("span",{children:t==="zh"?"多人 / 街机":"MULTIPLAYER / ARCADE"}),e.jsx("span",{children:"05"})]}),e.jsx("h3",{children:e.jsxs("a",{href:"https://github.com/huaigu/neon-snake-glitch-arena",target:"_blank",rel:"noopener noreferrer",children:[e.jsx("span",{children:"Neon Snake Glitch Arena"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})}),e.jsx("p",{children:t==="zh"?"给贪吃蛇加上霓虹画面、多人房间和实时观战。可以用钱包登录，也可以直接以游客身份加入，由 Multisynq 完成实时同步。":"A multiplayer take on Snake with neon visuals, shared rooms, and live spectators. Join with a wallet or as a guest, with real-time sync powered by Multisynq."}),e.jsxs("div",{className:"project-footer",children:[e.jsx("span",{children:"React · Multisynq · TypeScript"}),e.jsx("span",{className:"project-badge",children:t==="zh"?"多人游戏":"Multiplayer game"})]})]})]})]})]})}const rt=(t,h,o)=>Math.max(h,Math.min(o,t));function Us(t,h){var k;const o=window.matchMedia("(prefers-reduced-motion: reduce)"),j=window.matchMedia("(hover:hover) and (pointer:fine)");let a=[],y=[],u=t.getBoundingClientRect(),r=!1,S=!1,c=!1,w=0,p=u.width*.5,g=u.height*.5,_=p,A=g,z=0,N=0;const R=()=>{const n=Array.from(t.querySelectorAll("[data-dock-item]"));y=Array.from(t.querySelectorAll("[data-dock-pod]")),a=n.map(P=>({element:P,centerX:0,centerY:0,value:0,velocity:0,target:0,shiftX:0,shiftVelocity:0,targetShiftX:0}))},O=()=>!h().disabled&&!o.matches&&t.clientWidth>0&&window.innerWidth>900&&j.matches,M=()=>{a.length===0&&R(),r=O();for(const n of a)n.element.style.transform="",n.element.style.removeProperty("--dock-focus"),n.element.dataset.dockNear="false",n.value=0,n.velocity=0,n.target=0,n.shiftX=0,n.shiftVelocity=0,n.targetShiftX=0;u=t.getBoundingClientRect();for(const n of a){const P=n.element.getBoundingClientRect();n.centerX=P.left+P.width*.5,n.centerY=P.top+P.height*.5}S=!1,N=0,c=!0,t.dataset.dockState=r?"idle":"static"},T=()=>{u=t.getBoundingClientRect();for(const n of a){const P=n.element.getBoundingClientRect();n.centerX=P.left-n.shiftX+P.width*.5,n.centerY=P.top+P.height*.5}},F=(n,P)=>{if(u=t.getBoundingClientRect(),_=n-u.left,A=P-u.top,N=1,!r){t.style.setProperty("--spot-x",`${_.toFixed(1)}px`),t.style.setProperty("--spot-y",`${A.toFixed(1)}px`),t.style.setProperty("--spot-alpha","0.85");for(const I of y)I.style.setProperty("--pod-spot-x",`${(_-I.offsetLeft).toFixed(1)}px`),I.style.setProperty("--pod-spot-y",`${(A-I.offsetTop).toFixed(1)}px`);return}S||T();const l=h();for(let I=0;I<a.length;I+=1){const f=a[I],b=n-f.centerX,L=P-f.centerY,U=Math.hypot(b,L*1.35),B=rt(1-U/Math.max(1,l.proximity),0,1),H=B*B*(3-2*B);f.target=H,f.targetShiftX=rt(b*.08,-l.pullX,l.pullX)*H,f.element.dataset.dockNear=H>.18?"true":"false"}S=!0,c=!0,t.dataset.dockState="active"},s=()=>{S=!1,N=0,c=!0;for(const n of a)n.target=0,n.targetShiftX=0,n.element.dataset.dockNear="false";r||t.style.setProperty("--spot-alpha","0")},i=()=>{if(c){const n=h();let P=!1;p+=(_-p)*.22,g+=(A-g)*.22,z+=(N-z)*.14,Math.abs(N-z)>.004||z>.01&&Math.hypot(_-p,A-g)>.25?P=!0:(p=_,g=A,z=N),t.style.setProperty("--spot-x",`${p.toFixed(1)}px`),t.style.setProperty("--spot-y",`${g.toFixed(1)}px`),t.style.setProperty("--spot-alpha",z.toFixed(3));for(const l of y)l.style.setProperty("--pod-spot-x",`${(p-l.offsetLeft).toFixed(1)}px`),l.style.setProperty("--pod-spot-y",`${(g-l.offsetTop).toFixed(1)}px`);if(r)for(const l of a){l.velocity+=(l.target-l.value)*n.spring,l.velocity*=n.damping,l.value+=l.velocity,l.shiftVelocity+=(l.targetShiftX-l.shiftX)*n.spring,l.shiftVelocity*=n.damping,l.shiftX+=l.shiftVelocity,Math.abs(l.target-l.value)<.001&&Math.abs(l.velocity)<.001&&Math.abs(l.targetShiftX-l.shiftX)<.02&&Math.abs(l.shiftVelocity)<.02?(l.value=l.target,l.velocity=0,l.shiftX=l.targetShiftX,l.shiftVelocity=0):P=!0;const f=rt(l.value,0,1.12);if(f===0&&l.shiftX===0)l.element.style.transform="",l.element.style.removeProperty("--dock-focus");else{const b=-f*n.liftY,L=1+f*n.scaleBoost;l.element.style.transform=`translate3d(${l.shiftX.toFixed(2)}px, ${b.toFixed(2)}px, 0) scale(${L.toFixed(4)})`,l.element.style.setProperty("--dock-focus",f.toFixed(3))}}P||(c=!1,S||(t.dataset.dockState=r?"idle":"static"))}w=requestAnimationFrame(i)},E=n=>F(n.clientX,n.clientY),m=n=>{if(!S&&N===0)return;const P=t.getBoundingClientRect();(n.clientX<P.left-28||n.clientX>P.right+28||n.clientY<P.top-20||n.clientY>P.bottom+32)&&s()};let x=!1;R(),(k=document.fonts)==null||k.ready.then(()=>{x||M()});const d=new ResizeObserver(()=>{M()});return d.observe(t),t.addEventListener("pointermove",E),t.addEventListener("pointerleave",s),window.addEventListener("pointermove",m,{passive:!0}),window.addEventListener("scroll",T,{passive:!0}),o.addEventListener("change",M),j.addEventListener("change",M),M(),w=requestAnimationFrame(i),()=>{x=!0,cancelAnimationFrame(w),d.disconnect(),t.removeEventListener("pointermove",E),t.removeEventListener("pointerleave",s),window.removeEventListener("pointermove",m),window.removeEventListener("scroll",T),o.removeEventListener("change",M),j.removeEventListener("change",M);for(const n of a)n.element.style.transform="",n.element.style.removeProperty("--dock-focus"),delete n.element.dataset.dockNear}}const Et=[{id:"work",index:"01",href:"#work",en:"Work",zh:"作品"},{id:"writing",index:"02",href:"#writing",en:"Writing",zh:"文章"},{id:"about",index:"03",href:"#about",en:"About",zh:"关于我"},{id:"repositories",index:"04",href:"#repositories",en:"Repos",zh:"仓库"}],Hs={stage:{en:"00 · 3D STAGE",zh:"00 · 三维舞台"},work:{en:"01 · SELECTED WORK",zh:"01 · 精选作品"},"applied-ai":{en:"02 · APPLIED AI",zh:"02 · AI 实战"},writing:{en:"03 · WRITING",zh:"03 · 写作研究"},about:{en:"04 · ABOUT",zh:"04 · 关于我"},repositories:{en:"05 · REPO ARCHIVE",zh:"05 · 开源仓库"}};function Tt({paused:t}){return e.jsx("span",{className:`obs-prism${t?" is-paused":""}`,"aria-hidden":"true",children:e.jsxs("svg",{viewBox:"0 0 32 32",fill:"none",className:"obs-prism__svg",children:[e.jsx("circle",{cx:"16",cy:"16",r:"13.5",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"6 4 2 4",className:"obs-prism__orbit"}),e.jsx("polygon",{points:"16,3.8 26.6,9.9 26.6,22.1 16,28.2 5.4,22.1 5.4,9.9",className:"obs-prism__shell"}),e.jsx("polygon",{points:"16,3.8 26.6,9.9 16,16",className:"obs-prism__facet-top"}),e.jsx("polygon",{points:"5.4,9.9 16,3.8 16,16",className:"obs-prism__facet-left"}),e.jsx("polygon",{points:"16,16 26.6,9.9 26.6,22.1 16,28.2",className:"obs-prism__facet-right"}),e.jsx("path",{d:"M12.2 10.6v10.8M12.2 15.8h4.9c1.45 0 2.4.95 2.4 2.4v3.2",stroke:"#040810",strokeWidth:"2.35",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("circle",{cx:"20.4",cy:"11.4",r:"1.55",fill:"#ffffff"})]})})}function Bs({lang:t,onToggleLang:h,paused:o,reducedMotion:j,onTogglePause:a,pillar:y,onSelectPillar:u,repoCount:r,onOpenCommand:S}){const c=v.useRef(null),w=v.useRef(null),p=v.useRef(null),g=v.useRef(null),_=v.useRef({}),[A,z]=v.useState("stage"),[N,R]=v.useState(null),[O,M]=v.useState(!1),[T,F]=v.useState({x:0,w:0,ready:!1}),[s,i]=v.useState({x:0,w:0,visible:!1}),E=v.useRef(o);E.current=o;const m=A==="stage"||A==="work"||A==="applied-ai"?"work":A,x=Ce.find(n=>n.id===y)??Ce[0],d=v.useCallback(()=>{const n=w.current,P=_.current[m];if(n&&P&&F({x:P.offsetLeft,w:P.offsetWidth,ready:!0}),n&&N&&_.current[N]){const l=_.current[N];i({x:l.offsetLeft,w:l.offsetWidth,visible:!0})}else i(l=>l.visible?{...l,visible:!1}:l)},[m,N]);v.useLayoutEffect(()=>{d()},[d,t,r,O]),v.useEffect(()=>{var I;const n=w.current;if(!n)return;let P=!1;(I=document.fonts)==null||I.ready.then(()=>{P||d()});const l=new ResizeObserver(()=>d());return l.observe(n),()=>{P=!0,l.disconnect()}},[d]),v.useEffect(()=>{const n=c.current;if(n)return Us(n,()=>({proximity:118,spring:.2,damping:.74,pullX:4.5,liftY:2.2,scaleBoost:.032,disabled:E.current}))},[]),v.useEffect(()=>{const n=["work","applied-ai","writing","about","repositories"];let P=0;const l=()=>{P=0;const f=window.scrollY,b=f>56;M(C=>C===b?C:b);const L=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),B=`scaleX(${Math.min(1,Math.max(0,f/L)).toFixed(4)})`;p.current&&(p.current.style.transform=B),g.current&&(g.current.style.transform=B);const H=f+window.innerHeight*.34;let te="stage";for(const C of n){const D=document.getElementById(C);D&&D.offsetTop<=H&&(te=C)}z(C=>C===te?C:te)},I=()=>{P||(P=requestAnimationFrame(l))};return l(),window.addEventListener("scroll",I,{passive:!0}),window.addEventListener("resize",I,{passive:!0}),()=>{P&&cancelAnimationFrame(P),window.removeEventListener("scroll",I),window.removeEventListener("resize",I)}},[]);const k=A==="stage"?`00 · ${re(x.shaderTag,t)}`:re(Hs[A],t);return e.jsxs(e.Fragment,{children:[e.jsx("header",{className:`obs-header${O?" is-scrolled":""}`,role:"banner",style:{"--header-accent":x.accent},children:e.jsxs("div",{ref:c,className:"obs-chassis",children:[e.jsx("div",{className:"obs-capsule-shell","aria-hidden":"true",children:e.jsx("span",{ref:p,className:"obs-capsule-progress"})}),e.jsxs("div",{className:"obs-pod obs-pod--brand","data-dock-pod":!0,children:[e.jsxs("a",{href:"#top",className:"obs-brand","data-dock-item":!0,"aria-label":t==="zh"?"huaigu，回到顶部":"huaigu, back to top",children:[e.jsx(Tt,{paused:o}),e.jsxs("span",{className:"obs-brand__stack",children:[e.jsxs("span",{className:"obs-brand__top",children:[e.jsx("strong",{className:"obs-brand__handle",children:"huaigu"}),e.jsx("span",{className:"obs-brand__sub",children:"/ Alex Wang"})]}),e.jsxs("span",{className:"obs-brand__telemetry","aria-live":"polite",children:[e.jsx("i",{className:`obs-beacon${o?" is-paused":""}`,"aria-hidden":"true"}),e.jsx("span",{children:k})]})]})]}),e.jsx("div",{className:"obs-world-dots",role:"group","aria-label":t==="zh"?"切换顶部 3D 场景":"Switch hero 3D world",children:Ce.map(n=>{const P=y===n.id;return e.jsx("button",{type:"button",className:`obs-world-dot${P?" is-active":""}`,style:{"--dot-color":n.accent},"aria-pressed":P,title:`${re(n.label,t)} · ${re(n.shaderTag,t)}`,"aria-label":`${re(n.label,t)} (${re(n.shaderTag,t)})`,onClick:()=>{var l;u(n.id),window.scrollY>window.innerHeight*.7&&((l=document.getElementById("top"))==null||l.scrollIntoView({behavior:j?"auto":"smooth"}))},children:e.jsx("span",{"aria-hidden":"true",children:n.symbol})},n.id)})})]}),e.jsxs("div",{className:"obs-bridge","aria-hidden":"true",children:[e.jsx("span",{className:"obs-bridge__tick",children:"+"}),e.jsx("span",{className:"obs-bridge__line",children:e.jsx("i",{className:`obs-bridge__pulse${o?" is-paused":""}`})}),e.jsx("span",{className:"obs-bridge__tick",children:"+"})]}),e.jsxs("nav",{className:"obs-pod obs-pod--nav","data-dock-pod":!0,"aria-label":t==="zh"?"主导航":"Main navigation",onMouseLeave:()=>R(null),children:[e.jsx("span",{className:"obs-reticle obs-reticle--tl","aria-hidden":"true"}),e.jsx("span",{className:"obs-reticle obs-reticle--tr","aria-hidden":"true"}),e.jsx("span",{className:"obs-reticle obs-reticle--bl","aria-hidden":"true"}),e.jsx("span",{className:"obs-reticle obs-reticle--br","aria-hidden":"true"}),e.jsxs("div",{ref:w,className:"obs-nav-track",children:[e.jsx("span",{className:`obs-nav-pill obs-nav-pill--hover${s.visible?" is-visible":""}`,style:{width:`${s.w}px`,transform:`translate3d(${s.x}px, 0, 0)`},"aria-hidden":"true"}),e.jsx("span",{className:`obs-nav-pill obs-nav-pill--active${T.ready?" is-ready":""}${A==="stage"?" is-ambient":""}`,style:{width:`${T.w}px`,transform:`translate3d(${T.x}px, 0, 0)`},"aria-hidden":"true"}),Et.map(n=>{const P=m===n.id&&A!=="stage";return e.jsxs("a",{ref:l=>{_.current[n.id]=l},href:n.href,className:`obs-nav-link${P?" is-active":""}${m===n.id&&A==="stage"?" is-primed":""}`,"data-dock-item":!0,"aria-current":P?"location":void 0,onMouseEnter:()=>R(n.id),onFocus:()=>R(n.id),onBlur:()=>R(null),children:[e.jsx("span",{className:"obs-nav-link__idx","aria-hidden":"true",children:n.index}),e.jsx("span",{className:"obs-nav-link__label",children:t==="zh"?n.zh:n.en}),n.id==="repositories"&&e.jsx("span",{className:"obs-nav-link__count","aria-hidden":"true",children:r})]},n.id)})]})]}),e.jsxs("div",{className:"obs-bridge","aria-hidden":"true",children:[e.jsx("span",{className:"obs-bridge__tick",children:"+"}),e.jsx("span",{className:"obs-bridge__line",children:e.jsx("i",{className:`obs-bridge__pulse obs-bridge__pulse--rev${o?" is-paused":""}`})}),e.jsx("span",{className:"obs-bridge__tick",children:"+"})]}),e.jsxs("div",{className:"obs-pod obs-pod--actions","data-dock-pod":!0,children:[e.jsxs("button",{type:"button",className:"obs-action-btn obs-cmd-btn","data-dock-item":!0,onClick:S,"aria-label":t==="zh"?"打开快速命令面板 (Command+K)":"Open command palette (Command+K)",title:t==="zh"?"搜索与快速跳转 (⌘K)":"Quick jump & repo search (⌘K)",children:[e.jsxs("svg",{className:"obs-cmd-btn__icon",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[e.jsx("circle",{cx:"7",cy:"7",r:"4.6"}),e.jsx("path",{d:"M10.5 10.5L14 14",strokeLinecap:"round"})]}),e.jsx("span",{className:"obs-cmd-btn__label",children:t==="zh"?"检索":"Cmd"}),e.jsx("kbd",{className:"obs-kbd",children:"⌘K"})]}),e.jsx("span",{className:"obs-sep","aria-hidden":"true"}),e.jsxs("button",{type:"button",className:`obs-action-btn obs-eq-btn${o?" is-paused":""}`,"data-dock-item":!0,onClick:a,disabled:j,"aria-pressed":o,title:j?t==="zh"?"已遵循系统减少动态效果":"Reduced motion enabled":o?t==="zh"?"播放所有 3D 动效":"Play all 3D motion":t==="zh"?"暂停所有 3D 动效":"Pause all 3D motion",children:[e.jsxs("span",{className:"obs-eq","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),e.jsx("span",{className:"obs-eq-btn__text",children:o?t==="zh"?"已暂停":"PAUSED":t==="zh"?"实时":"LIVE"})]}),e.jsxs("button",{type:"button",className:"obs-action-btn obs-lang-btn","data-dock-item":!0,onClick:h,"aria-label":t==="zh"?"切换至英文":"Switch to Chinese",children:[e.jsx("span",{className:t==="en"?"is-on":"",children:"EN"}),e.jsx("span",{className:"obs-lang-btn__slash",children:"/"}),e.jsx("span",{className:t==="zh"?"is-on":"",children:"中"})]}),e.jsxs("a",{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",className:"obs-action-btn obs-github-btn","data-dock-item":!0,children:[e.jsx("svg",{className:"obs-github-btn__icon",viewBox:"0 0 16 16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M8 0.2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 8 0.2Z"})}),e.jsx("span",{children:"GitHub"}),e.jsx("span",{className:"obs-github-btn__arrow","aria-hidden":"true",children:"↗"})]})]})]})}),e.jsxs("div",{className:"mobile-top-bar",style:{"--header-accent":x.accent},children:[e.jsx("span",{ref:g,className:"mobile-top-bar__progress","aria-hidden":"true"}),e.jsxs("a",{href:"#top",className:"mobile-top-brand",children:[e.jsx(Tt,{paused:o}),e.jsxs("span",{className:"mobile-top-brand__text",children:[e.jsx("strong",{children:"huaigu"}),e.jsx("small",{children:k})]})]}),e.jsxs("div",{className:"mobile-top-actions",children:[e.jsx("button",{type:"button",className:"mobile-chip-btn",onClick:S,"aria-label":t==="zh"?"打开搜索与命令面板":"Open search & command palette",children:e.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[e.jsx("circle",{cx:"7",cy:"7",r:"4.6"}),e.jsx("path",{d:"M10.5 10.5L14 14",strokeLinecap:"round"})]})}),e.jsx("button",{type:"button",className:"mobile-chip-btn",onClick:h,"aria-label":t==="zh"?"切换至英文":"Switch to Chinese",children:t==="zh"?"EN":"中文"}),e.jsx("button",{type:"button",className:`mobile-chip-btn mobile-eq-chip${o?" is-paused":""}`,onClick:a,disabled:j,"aria-pressed":o,"aria-label":o?"Play motion":"Pause motion",children:e.jsxs("span",{className:"obs-eq","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})}),e.jsx("a",{href:"https://github.com/huaigu",target:"_blank",rel:"noopener noreferrer",className:"mobile-chip-btn is-accent",children:"GitHub ↗"})]})]}),e.jsx("nav",{className:"mobile-bottom-dock","aria-label":t==="zh"?"移动端导航":"Mobile navigation",style:{"--header-accent":x.accent},children:Et.map(n=>{const P=m===n.id&&A!=="stage";return e.jsxs("a",{href:n.href,className:P?"is-active":"",children:[e.jsx("small",{"aria-hidden":"true",children:n.index}),e.jsx("span",{children:t==="zh"?n.zh:n.en})]},n.id)})})]})}const Nt="#%&@$/\\<>*+=~ABCDEFGHKMNPRSTUVWXYZ0123456789";function $s(t,h=640){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const o=[],j=S=>{var c;for(const w of S.childNodes)w.nodeType===Node.TEXT_NODE&&((c=w.textContent)!=null&&c.trim())?o.push({node:w,original:w.textContent}):w.nodeType===Node.ELEMENT_NODE&&j(w)};j(t);const a=o.reduce((S,c)=>S+c.original.length,0);if(!a)return()=>{};const y=performance.now();let u=0;const r=S=>{const c=Math.min(1,Math.max(0,(S-y)/h)),w=1-Math.pow(1-c,2);let p=Math.floor(w*a);for(const g of o){const _=g.original.length,A=Math.min(_,Math.max(0,p));if(p-=A,A>=_){g.node.textContent=g.original;continue}let z=g.original.slice(0,A);const N=Math.min(_-A,4);for(let R=0;R<N;R+=1){const O=g.original[A+R];z+=O===" "?" ":Nt[Math.random()*Nt.length|0]}z+=g.original.slice(A+N),g.node.textContent=z}c<1&&(u=requestAnimationFrame(r))};return u=requestAnimationFrame(r),()=>{u&&cancelAnimationFrame(u);for(const S of o)S.node.textContent=S.original}}const Xs=zt;function Vs({lang:t,paused:h}){const o=v.useRef(null);return v.useEffect(()=>{const j=o.current;if(!j||h)return;let a=()=>{},y=!1;const u=new IntersectionObserver(([r])=>{r!=null&&r.isIntersecting&&!y&&(y=!0,a=$s(j,620))},{threshold:.35});return u.observe(j),()=>{u.disconnect(),a()}},[t,h]),e.jsxs("section",{className:"section-block wrap",id:"writing","aria-labelledby":"writing-title",children:[e.jsxs("div",{className:"section-heading",children:[e.jsxs("div",{children:[e.jsx("p",{className:"section-eyebrow",children:t==="zh"?"03 / 写作与研究":"03 / THINKING IN PUBLIC"}),e.jsx("h2",{id:"writing-title",ref:o,className:"section-title",children:t==="zh"?e.jsxs(e.Fragment,{children:["写下来的",e.jsx("br",{}),e.jsx("em",{children:"想法与实践。"})]}):e.jsxs(e.Fragment,{children:["Thinking,",e.jsx("br",{}),e.jsx("em",{children:"in public."})]})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"section-aside",children:t==="zh"?"关于 AI、智能体，以及开发实践的思考。静态 Markdown 生成，专注阅读体验。":"Notes on AI, agents, and the way we build. Pre-rendered from Markdown for fast, distraction-free reading."}),e.jsxs("a",{className:"writing-all-btn",href:"/writing/",children:[e.jsx("span",{children:t==="zh"?"全部文章":"All writing"}),e.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]}),e.jsx("ol",{className:"writing-home-list",children:Xs.slice(0,3).map(j=>e.jsxs("li",{className:"writing-row",children:[e.jsx("div",{className:"writing-row__date",children:e.jsx("time",{dateTime:j.date,children:j.date.replaceAll("-",".")})}),e.jsxs("div",{children:[e.jsx("h3",{className:"writing-row__title",lang:j.language,children:e.jsx("a",{href:`/writing/${j.slug}/`,children:j.title})}),e.jsx("p",{className:"writing-row__summary",lang:j.language,children:j.summary}),e.jsxs("div",{className:"writing-row__meta",children:[e.jsx("span",{children:t==="zh"?j.category:j.categoryEn}),e.jsx("span",{children:t==="zh"?`约 ${j.minutes} 分钟`:`${j.minutes} min read`}),e.jsx("span",{children:j.language==="zh-CN"?t==="zh"?"中文原文":"In Chinese":t==="zh"?"英文原文":"In English"})]})]}),e.jsx("span",{className:"writing-row__arrow","aria-hidden":"true",children:"→"})]},j.slug))})]})}const St="huaigu-portfolio-language";function qs(){try{return localStorage.getItem(St)==="zh"?"zh":"en"}catch{return"en"}}function Ys(){var t;if(typeof document>"u")return null;try{const h=document.getElementById("repo-data");if((t=h==null?void 0:h.textContent)!=null&&t.trim()){const o=JSON.parse(h.textContent);if(o.owner==="huaigu"&&Array.isArray(o.repositories))return o}}catch{}return null}function Ks(){const[t,h]=v.useState(qs),[o,j]=v.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),[a,y]=v.useState(!1),[u,r]=v.useState("ai"),[S,c]=v.useState(0),[w,p]=v.useState(!1),[g,_]=v.useState(Ys),[A,z]=v.useState(!1),N=v.useRef(null),R=a||o;v.useEffect(()=>{document.documentElement.lang=t==="zh"?"zh-CN":"en",document.title=re(bt.title,t);const s=document.querySelector('meta[name="description"]');s&&s.setAttribute("content",re(bt.description,t))},[t]),v.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),i=()=>j(s.matches);return s.addEventListener("change",i),()=>s.removeEventListener("change",i)},[]),v.useEffect(()=>{let s=0;const i=()=>{s=0;const m=N.current;if(!m)return;const x=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),d=Math.min(1,Math.max(0,window.scrollY/x));m.style.transform=`scaleX(${d})`},E=()=>{s||(s=requestAnimationFrame(i))};return i(),window.addEventListener("scroll",E,{passive:!0}),window.addEventListener("resize",E,{passive:!0}),()=>{s&&cancelAnimationFrame(s),window.removeEventListener("scroll",E),window.removeEventListener("resize",E)}},[]),v.useEffect(()=>{if(g)return;let s=!1;async function i(){try{const E=await fetch("./assets/portfolio/repos.json");if(!E.ok)throw new Error("Unable to fetch repos.json");const m=await E.json();!s&&m.owner==="huaigu"&&Array.isArray(m.repositories)?_(m):s||z(!0)}catch{s||z(!0)}}return i(),()=>{s=!0}},[g]);const O=()=>{const s=t==="en"?"zh":"en";h(s);try{localStorage.setItem(St,s)}catch{}};v.useEffect(()=>{const s=i=>{(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"&&(i.preventDefault(),p(E=>!E))};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[]);const M=(g==null?void 0:g.source_repo_count)??41,T=(g==null?void 0:g.fork_repo_count)??153,F=(g==null?void 0:g.public_repo_count)??M+T;return e.jsxs(e.Fragment,{children:[e.jsx("div",{ref:N,className:"scroll-progress","aria-hidden":"true"}),e.jsx("a",{className:"skip-link",href:"#main",children:t==="zh"?"跳到正文":"Skip to content"}),e.jsx(Bs,{lang:t,onToggleLang:O,paused:R,reducedMotion:o,onTogglePause:()=>y(s=>!s),pillar:u,onSelectPillar:r,repoCount:F,onOpenCommand:()=>p(!0)}),e.jsx(as,{open:w,onClose:()=>p(!1),lang:t,onToggleLang:O,paused:R,reducedMotion:o,onTogglePause:()=>y(s=>!s),pillar:u,onSelectPillar:r,onTriggerPulse:()=>c(s=>s+1),snapshot:g}),e.jsxs("main",{id:"main",children:[e.jsx(Es,{lang:t,paused:R,pillar:u,onSelectPillar:r,pulseTick:S,onTriggerPulse:()=>c(s=>s+1)}),e.jsx("section",{className:"stats-band","aria-label":t==="zh"?"开源统计":"Repository overview",children:e.jsxs("div",{className:"wrap stats-grid",children:[e.jsxs("div",{className:"stat-cell",children:[e.jsx("strong",{className:"stat-value",children:M}),e.jsx("span",{className:"stat-label",children:t==="zh"?"非 Fork 仓库":"source repositories"})]}),e.jsxs("div",{className:"stat-cell",children:[e.jsx("strong",{className:"stat-value",children:T}),e.jsx("span",{className:"stat-label",children:t==="zh"?"Fork 与探索":"forks & explorations"})]}),e.jsxs("div",{className:"stat-cell",children:[e.jsxs("strong",{className:"stat-value",children:["AI",e.jsx("span",{className:"stat-times",children:"×"}),"Web3"]}),e.jsx("span",{className:"stat-label",children:t==="zh"?"我的兴趣交汇处":"where my interests meet"})]}),e.jsxs("a",{href:"#repositories",className:"stats-cta",children:[e.jsx("div",{children:t==="zh"?"查看全部公开仓库":"The whole collection"}),e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})}),e.jsxs("div",{className:`marquee-band${R?" is-paused":""}`,children:[e.jsx("p",{className:"sr-only",children:t==="zh"?"技术与兴趣：AI 智能体、TypeScript、Solidity、全同态加密、zkTLS、游戏系统和开源。":"Technologies and interests: AI agents, TypeScript, Solidity, FHEVM, zkTLS, game systems, and open source."}),e.jsx("div",{className:"marquee-track","aria-hidden":"true",children:[0,1].map(s=>e.jsx("div",{className:"marquee-group",children:Wt.map(i=>e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:28},children:[e.jsx("span",{children:re(i,t)}),e.jsx("span",{className:"marquee-star",children:"✳"})]},`${s}-${i.en}`))},s))})]}),e.jsx(Gs,{lang:t,paused:R}),e.jsx(ts,{lang:t,paused:R}),e.jsx(Vs,{lang:t,paused:R}),e.jsx(Bt,{lang:t,paused:R}),e.jsx(Ns,{lang:t,snapshot:g,loadError:A}),e.jsx(rs,{lang:t,paused:R})]})]})}const At=document.getElementById("root");At&&Ft.createRoot(At).render(e.jsx(v.StrictMode,{children:e.jsx(Ks,{})}));
