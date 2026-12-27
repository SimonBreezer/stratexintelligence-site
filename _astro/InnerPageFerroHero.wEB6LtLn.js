import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{t}from"./react.D5YvUFAZ.js";import{d,f as ot,h as i,m as a,n as o,p as s,r as c,u}from"./ferrofluid.0KFNnWId.js";import{t as n}from"./jsx-runtime.CCsx2DCg.js";import{A,E,H,J,K,N,O,P as ee,T as te,U as ne,W as re,_,d as ie,i as ae,n as oe,q as se,r as ce,s as le,t as ue,z as de}from"./environment.CMYCIYkk.js";var y=e(t(),1);function et(e,t,n){return e>=768&&n===`right`?{top:88,bottom:32,left:Math.round(e*.48),right:24}:{top:Math.round(t*.48),bottom:20,left:0,right:0}}var b=n(),x=Math.PI*2,S=e=>Array.from({length:e},(e,t)=>t),C=(e,t,n,r)=>[e+Math.cos(r)*n,t+Math.sin(r)*n];function w(e,t,n,r,i){let a=``;for(let o of S(r)){let s=o/r*x,[c,u]=C(e,t,n,s),[d,A]=C(e,t,n+i,s+Math.PI/r),[E,H]=C(e,t,n,s+x/r),[J,K]=C(e,t,n,s+.75*Math.PI/r),[N,O]=C(e,t,n,s+1.25*Math.PI/r);a+=`${o?``:`M${c} ${u}`}Q${J} ${K} ${d} ${A}Q${N} ${O} ${E} ${H}`}return a+`Z`}var T={fill:`url(#ferro-page-iron)`,stroke:i.accent,strokeWidth:1.4,strokeOpacity:.85},f={fill:`none`,stroke:i.accent,strokeWidth:1.5},D={solutions:()=>{let e=S(6).map(e=>C(200,150,105,e/6*x));return b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M`+e.map(e=>e.join(` `)).join(`L`)+`Z`,...f,strokeWidth:5,strokeOpacity:.55}),e.map(([e,t])=>b.jsx(`path`,{d:w(e,t,30,14,9),...T},e+`,`+t))]})},workshops:()=>b.jsxs(b.Fragment,{children:[S(6).map(e=>b.jsx(`ellipse`,{cx:200,cy:180,rx:190-e*30,ry:(190-e*30)*.42,...T},e)),b.jsx(`path`,{d:`M170 184 Q196 170 200 105 Q204 170 230 184 Z`,...T})]}),work:()=>b.jsx(b.Fragment,{children:S(3).flatMap(e=>S(4).map(t=>{let n=92+t*62-e*26,r=118+t*24+e*44;return b.jsxs(`g`,{children:[b.jsx(`path`,{d:`M${n} ${r-20}L${n+33} ${r}L${n} ${r+20}L${n-33} ${r}Z`,...T}),b.jsx(`path`,{d:`M${n-9} ${r}Q${n-1} ${r-4} ${n} ${r-36}Q${n+1} ${r-4} ${n+9} ${r}Z`,...T})]},`${e}-${t}`)}))}),rd:()=>b.jsxs(b.Fragment,{children:[[60,105,150,190].flatMap(e=>[-1,1].map(t=>b.jsx(`path`,{d:`M200 108C${200+t*e} 40 ${200+t*e} 260 200 192`,...f,strokeOpacity:.35+40/e},e*t))),b.jsx(`path`,{d:w(200,150,42,18,8),...T})]}),security:()=>b.jsxs(b.Fragment,{children:[[0,62,122].map(e=>b.jsx(`ellipse`,{cx:200,cy:150,rx:138,ry:46,transform:`rotate(${e} 200 150)`,...f,strokeOpacity:.7},e)),b.jsx(`path`,{d:`M`+S(8).map(e=>C(200,150,80,e/8*x).join(` `)).join(`L`)+`Z`,...T}),b.jsx(`path`,{d:`M`+S(8).map(e=>C(200,150,80,e*3/8*x).join(` `)).join(`L`)+`Z`,...f,strokeOpacity:.4})]}),vision:()=>b.jsxs(b.Fragment,{children:[b.jsx(`ellipse`,{cx:200,cy:248,rx:170,ry:30,...T}),b.jsx(`path`,{d:`M118 250 Q188 232 200 20 Q212 232 282 250 Z`,...T}),S(9).map(e=>{let t=64+e*34;return e===4?null:b.jsx(`path`,{d:`M${t-9} 262Q${t} 256 ${t} 224Q${t} 256 ${t+9} 262Z`,...T},e)})]}),"get-started":()=>b.jsx(`path`,{d:w(200,150,112,40,9),...T}),resources:()=>b.jsxs(b.Fragment,{children:[b.jsx(`ellipse`,{cx:200,cy:150,rx:162,ry:40,transform:`rotate(-14 200 150)`,...f}),b.jsx(`circle`,{cx:200,cy:150,r:94,...T}),S(5).map(e=>b.jsx(`circle`,{cx:48+e*76,cy:[196,204,190,142,106][e],r:7,...T},e))]}),"ai-receptionist":()=>b.jsx(b.Fragment,{children:S(39).map(e=>{let t=20+e*9.5,n=(e-19)/19,r=6+92*Math.exp(-n*n*3)*Math.abs(Math.sin(e*.72));return b.jsx(`rect`,{x:t-3,y:150-r,width:6,height:r*2,rx:3,...T},e)})}),assessment:()=>b.jsxs(b.Fragment,{children:[b.jsx(`path`,{d:`M56 214L128 182L200 150L272 118L344 86`,...f}),S(5).map(e=>b.jsx(`path`,{d:w(56+e*72,214-e*32,17+e*4,14,3+e*2),...T},e))]})};function v({variant:e,safeInsets:t,align:n}){let r=y.useRef(null),[a,o]=y.useState({w:1440,h:900});y.useEffect(()=>{if(!r.current)return;let e=new ResizeObserver(([e])=>o({w:e.contentRect.width,h:e.contentRect.height}));return e.observe(r.current),()=>e.disconnect()},[]);let s=t??et(a.w,a.h,n);return b.jsx(`div`,{ref:r,"data-ferro-fallback":e,style:{position:`absolute`,inset:0,background:i.base},children:b.jsxs(`svg`,{viewBox:`0 0 400 300`,"aria-hidden":`true`,style:{position:`absolute`,left:s.left??0,top:s.top??0,width:Math.max(0,a.w-(s.left??0)-(s.right??0)),height:Math.max(0,a.h-(s.top??0)-(s.bottom??0))},children:[b.jsx(`defs`,{children:b.jsxs(`radialGradient`,{id:`ferro-page-iron`,cx:`35%`,cy:`25%`,r:`80%`,children:[b.jsx(`stop`,{offset:`0%`,stopColor:`#8a8f9c`}),b.jsx(`stop`,{offset:`28%`,stopColor:i.surface}),b.jsx(`stop`,{offset:`100%`,stopColor:`#07070a`})]})}),D[e]()]})})}function k(e,t,n,r,i,a){let o=[],s=[];for(let s=0;s<=t;s++)for(let c=0;c<=e;c++)o.push(n+(r-n)*c/e,i+(a-i)*s/t,0);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+e+1;s.push(r,r+1,i,r+1,i+1,i)}return{position:o,index:s}}function l(e,t){let n=[0,0,0],r=[],i=[0];for(let r=1;r<=e;r++){i.push(n.length/3);let a=6*r;for(let i=0;i<a;i++){let o=i/a*Math.PI*2;n.push(Math.cos(o)*t*r/e,Math.sin(o)*t*r/e,0)}}let a=(e,t)=>e===0?0:i[e]+t%(6*e);for(let t=0;t<e;t++)for(let e=0;e<6;e++)for(let n=0;n<=t;n++){let i=a(t+1,e*(t+1)+n),o=a(t+1,e*(t+1)+n+1),s=a(t,e*t+n);r.push(s,i,o),n<t&&r.push(s,o,a(t,e*t+n+1))}return{position:n,index:r}}function j(e){let t=(1+Math.sqrt(5))/2,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],i=[],a=[],o=new Map;for(let t of r){let[r,s,c]=[n[t[0]],n[t[1]],n[t[2]]],u=[];for(let t=0;t<=e;t++){u.push([]);for(let n=0;n<=e-t;n++){let a=e-t-n,d=[0,1,2].map(i=>(r[i]*a+s[i]*t+c[i]*n)/e),A=Math.hypot(d[0],d[1],d[2]),E=d.map(e=>e/A),H=E.map(e=>e.toFixed(5)).join(`,`),J=o.get(H);J===void 0&&(J=i.length/3,o.set(H,J),i.push(E[0],E[1],E[2])),u[t].push(J)}}for(let t=0;t<e;t++)for(let n=0;n<e-t;n++)a.push(u[t][n],u[t+1][n],u[t][n+1]),n<e-t-1&&a.push(u[t+1][n],u[t+1][n+1],u[t][n+1])}return{position:i,index:a}}var M=`
attribute float part;
uniform float uTime, uExc, uScroll, uAspect;
uniform vec3 uMag, uDir;
uniform vec3 uC[6];
uniform float uClose, uSize;
uniform vec2 uGrid;
uniform vec4 uRip[6];
uniform float uRipAmp[6];
varying float vTrough, vGlow, vMag, vAlpha;

#define TAU 6.28318530718
#define PHI 1.6180339887

struct Out { float trough; float glow; float mag; float alpha; };

mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float hsh(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float cone(float d, float sharp) {
  float dd = sqrt(d * d + 0.0016) - 0.04;
  return pow(max(1.0 - dd, 0.0), sharp) + 0.045 * exp(-d * d * 5.0);
}
float breathe(vec3 d, float amp) {
  return amp * (0.55 * sin(dot(d, vec3(2.1, 1.3, -1.7)) * 1.6 + uTime * 1.15)
              + 0.35 * sin(dot(d, vec3(-1.4, 2.6, 1.9)) * 1.9 - uTime * 0.83)
              + 0.10 * sin(dot(d, vec3(2.9, -2.2, 2.4)) * 2.3 + uTime * 1.7));
}

/* cones on a spherical Fibonacci lattice: 4 candidates per vertex */
vec3 sfPoint(float i, float n) {
  float phi = TAU * fract(i * (PHI - 1.0));
  float z = 1.0 - (2.0 * i + 1.0) / n;
  return vec3(vec2(cos(phi), sin(phi)) * sqrt(clamp(1.0 - z * z, 0.0, 1.0)), z);
}
float fibSpikes(vec3 p, float n, float radius, float sharp) {
  float k = max(2.0, floor(log(n * 3.14159265 * sqrt(5.0) * max(1.0 - p.z * p.z, 1e-6)) / log(PHI * PHI)));
  float fk = pow(PHI, k) / sqrt(5.0);
  vec2 F = vec2(floor(fk + 0.5), floor(fk * PHI + 0.5));
  vec2 dphi = TAU * (fract((F + 1.0) * (PHI - 1.0)) - (PHI - 1.0));
  vec2 dz = -2.0 * F / n;
  vec2 cell = floor(inverse(mat2(dphi.x, dz.x, dphi.y, dz.y)) * vec2(atan(p.y, p.x), p.z - (1.0 - 1.0 / n)));
  float v = 0.0;
  for (int s = 0; s < 4; s++) {
    float z = dot(dz, vec2(float(s - (s / 2) * 2), float(s / 2)) + cell) + (1.0 - 1.0 / n);
    z = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(n * 0.5 - z * n * 0.5);
    v = max(v, cone(length(p - sfPoint(i, n)) / radius, sharp));
  }
  return v;
}
float troughOf(float v) { return 1.0 - smoothstep(0.03, 0.4, v); }
float facing(vec3 d, vec3 to, float k) { return exp(-(1.0 - dot(d, to)) * k); }

float ripples(vec3 p) {
  float y = 0.0;
  for (int i = 0; i < 6; i++) {
    float t = uRip[i].w;
    if (t > 2.2 || uRipAmp[i] <= 0.0) continue;
    float r = distance(p, uRip[i].xyz), w = 0.11 + 0.14 * t;
    float x = (r - 1.55 * t) / w;
    y += uRipAmp[i] * exp(-x * x) * sin((r - 1.55 * t) * 22.0 + 1.6 * x * x) * exp(-t * 1.4) / sqrt(0.35 + r);
  }
  return y;
}

/* point on a tube of radius r around the curve (a = centre, b = centre slightly ahead) */
vec3 tube(vec3 a, vec3 b, vec3 ref, float v, float r) {
  vec3 t = normalize(b - a);
  vec3 n = normalize(cross(t, ref));
  vec3 m = cross(t, n);
  return a + (cos(v) * n - sin(v) * m) * r;
}
`,g={solutions:`
bool onSphere(float part) { return part < 5.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 5.5) {
    int i = int(part + 0.5);
    vec3 c = uC[i], d = p;
    vec3 to = normalize(uMag - c + vec3(0.0, 0.0, 0.25));
    float near = uExc * exp(-dot(uMag.xy - c.xy, uMag.xy - c.xy) * 0.85);
    vec3 hub = normalize(-c + vec3(0.0, 0.0, 0.7));
    vec3 q = d; q.xz = rot2(uTime * 0.11 + part) * q.xz; q.xy = rot2(part * 1.3) * q.xy;
    float v = fibSpikes(q, 96.0, 0.25, mix(1.8, 2.6, uExc));
    float h = pow(max(dot(d, hub), 0.0), 3.0);
    float w = facing(d, to, 2.2);
    float H = 0.01 + 0.09 * h + uExc * w * (0.07 + 0.34 * near);
    o.trough = troughOf(v); o.mag = w * near; o.glow = o.trough * h * 0.16;
    float R = uSize * (1.0 + 0.02 * sin(uTime * 1.4 + part * 1.7)) + breathe(d, 0.016);
    return c + d * (R + H * v) + to * near * 0.1 + d * ripples(c + d * R);
  }
  int i = int(part - 5.5);
  vec3 a = uC[i], b = uC[(i + 1) - 6 * ((i + 1) / 6)];
  float u = p.x;
  vec3 sag = vec3(0.0, 0.05 * sin(uTime * 1.2 + part), 0.1 * sin(u * 3.14159));
  vec3 c0 = mix(a, b, u) + sag * sin(u * 3.14159);
  vec3 c1 = mix(a, b, u + 0.02) + sag * sin((u + 0.02) * 3.14159);
  float pulse = pow(0.5 + 0.5 * sin(u * 9.0 - uTime * 3.2 + part * 1.1), 8.0);
  float r = (0.016 + 0.05 * pow(abs(u - 0.5) * 2.0, 4.0) + 0.028 * pulse * (1.0 + uExc)) * mix(1.0, uClose, step(10.5, part));
  o.glow = 0.05 + pulse * 0.55;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), p.y, r);
}
`,workshops:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  vec2 q = p.xy, s = vec2(uMag.x, -uMag.z);
  float r = length(q), k = 10.5, w = 1.7;
  float dm = length(q - s);
  float wave = sin(r * k - uTime * w) * exp(-r * 0.28);
  float second = uExc * sin(dm * 13.0 - uTime * 7.0) * exp(-dm * 1.5);
  float rim = 1.0 - smoothstep(1.85, 2.2, r);
  float h = (0.085 * wave + 0.07 * second) * rim + 0.3 * exp(-r * r * 9.0) * (1.0 + 0.06 * sin(uTime * 1.7));
  /* small spikes riding the crests */
  float ring = floor((r * k - uTime * w - 1.5708) / TAU + 0.5);
  float rk = (ring * TAU + 1.5708 + uTime * w) / k;
  float v = 0.0;
  if (rk > 0.22 && rk < 2.0) {
    float n = floor(TAU * rk / 0.19);
    float a = (floor(atan(q.y, q.x) / TAU * n) + 0.5) / n * TAU;
    vec2 c = vec2(cos(a), sin(a)) * rk;
    float near = uExc * exp(-dot(c - s, c - s) * 2.6);
    v = cone(length(q - c) / 0.095, 2.2);
    h += v * (0.045 * exp(-rk * 0.4) + 0.42 * near) * rim;
    o.mag = near;
  }
  o.mag = max(o.mag, uExc * exp(-dm * dm * 2.6));
  o.trough = smoothstep(0.1, -0.95, wave) * rim;
  o.glow = o.trough * exp(-r * 0.9) * 0.15 + 0.1 * exp(-r * r * 14.0) * (1.0 - v);
  o.alpha = 1.0 - smoothstep(1.75, 2.2, r);
  vec3 pos = vec3(q.x, h, -q.y);
  pos.y += ripples(pos);
  return pos;
}
`,work:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  float cols = uGrid.x, rows = uGrid.y;
  float ix = mod(part, cols), iz = floor(part / cols);
  if (part > cols * rows - 0.5) { o.alpha = 0.0; return vec3(p.x * 0.001, -3.0, -p.y * 0.001); }
  vec2 q = p.xy;
  float e = max(abs(q.x), abs(q.y));
  float se = pow(pow(abs(q.x), 6.0) + pow(abs(q.y), 6.0), 1.0 / 6.0);
  vec2 local = q * (e / max(se, 1e-4)) * 0.3;                // rounded square
  vec2 c = vec2(ix - (cols - 1.0) * 0.5, iz - (rows - 1.0) * 0.5) * 0.68;
  vec2 cw = rot2(0.5) * c;
  float near = uExc * exp(-dot(cw - uMag.xz, cw - uMag.xz) * 1.7);
  float wave = 0.5 + 0.5 * sin(uTime * 1.25 - (ix + iz) * 0.85 + uScroll * 6.0);
  float plate = 0.1 * (1.0 - pow(e, 14.0)) - 0.09 * smoothstep(0.9, 1.0, e);
  float v = cone(length(q) / 0.72, 2.7);
  float H = 0.12 + 0.22 * wave * wave + 0.6 * near;
  float nodes = cone(length(abs(q) - 0.62) / 0.2, 1.8) * (0.035 + 0.12 * near);
  float lift = 0.2 * near + 0.015 * sin(uTime + part);
  float seam = 1.0 - smoothstep(0.0, 0.07, abs(e - 0.82));
  o.trough = troughOf(v) * step(e, 0.8); o.mag = near;
  o.glow = seam * (0.07 + 0.5 * wave * wave * wave + 0.7 * near);
  vec2 xz = rot2(0.5) * (c + vec2(local.x, -local.y));
  vec3 pos = vec3(xz.x, lift + plate + H * v + nodes, xz.y);
  pos.y += ripples(pos) * 0.6;
  return pos;
}
`,rd:`
bool onSphere(float part) { return part < 0.5; }
vec3 axisDir() {
  vec3 a = normalize(vec3(0.42 + 0.1 * sin(uTime * 0.31), 1.0, 0.3 * cos(uTime * 0.23)));
  return normalize(mix(a, normalize(uMag + vec3(0.0, 0.5, 0.3)), 0.42 * uExc));
}
vec3 surface(vec3 p, float part, inout Out o) {
  vec3 A = axisDir();
  vec3 E1 = normalize(cross(A, vec3(0.0, 0.0, 1.0))), E2 = cross(A, E1);
  if (part < 0.5) {
    vec3 d = p, q = d; q.xz = rot2(uTime * 0.16) * q.xz;
    float v = fibSpikes(q, 150.0, 0.2, 2.4);
    float pole = pow(abs(dot(d, A)), 5.0);
    float w = facing(d, uDir, 2.4);
    float H = 0.008 + 0.3 * pole + uExc * w * 0.3;
    o.trough = troughOf(v); o.mag = w * uExc; o.glow = o.trough * pole * 0.3;
    return d * (0.46 + breathe(d, 0.012) + H * v) + d * ripples(d * 0.46);
  }
  float fi = part - 1.0;
  float L = mix(0.95, 1.95, fract(fi * 0.381));
  float phi = fi * 2.39996 + uTime * (0.1 + 0.11 * hsh(fi)) + uScroll * 2.5;
  float th0 = asin(sqrt(0.36 / L));
  vec3 c0, c1;
  for (int s = 0; s < 2; s++) {
    float u = p.x + float(s) * 0.012;
    float th = mix(th0, 3.14159 - th0, u);
    float rr = L * sin(th) * sin(th);
    vec3 c = rr * (sin(th) * (cos(phi) * E1 + sin(phi) * E2) + cos(th) * A);
    vec3 pull = uMag - c;
    c += pull * uExc * 0.5 * exp(-dot(pull, pull) * 0.9) * sin(clamp(u, 0.0, 1.0) * 3.14159);
    c *= 1.0 + 0.025 * sin(uTime * 1.5 + fi + u * 9.0);
    if (s == 0) c0 = c; else c1 = c;
  }
  float bead = pow(0.5 + 0.5 * sin(p.x * 26.0 - uTime * 3.4 + fi * 2.0), 6.0);
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.2);
  o.mag = near;
  o.glow = 0.008 + bead * 0.5 + near * 0.35;
  float r = 0.014 + 0.036 * bead * (1.0 + 1.6 * near);
  return tube(c0, c1, A, p.y, r);
}
`,security:`
bool onSphere(float part) { return part < 0.5; }
/* 32 facet normals: icosahedron (12) and dodecahedron (20) vertices */
void facet(vec3 d, out float m1, out float m2, out float soft) {
  m1 = -1.0; m2 = -1.0; soft = 0.0;
  const float a = 0.525731112, b = 0.850650808, c = 0.577350269, e = 0.356822090, f = 0.934172359;
  vec3 base[8] = vec3[8](vec3(0.0, a, b), vec3(a, b, 0.0), vec3(b, 0.0, a), vec3(c, c, c),
                         vec3(0.0, e, f), vec3(e, f, 0.0), vec3(f, 0.0, e), vec3(c, -c, c));
  for (int i = 0; i < 8; i++) {
    for (int s = 0; s < 4; s++) {
      vec3 sg = vec3((s == 1 || s == 3) ? -1.0 : 1.0, s >= 2 ? -1.0 : 1.0, 1.0);
      vec3 n = base[i];
      if (i == 3) n = vec3(c, c, c) * sg;
      else if (i == 7) n = vec3(c, c, -c) * sg;
      else if (i == 0 || i == 4) n = n * vec3(1.0, sg.x, sg.y);
      else if (i == 1 || i == 5) n = n * vec3(sg.x, sg.y, 1.0);
      else n = n * vec3(sg.x, 1.0, sg.y);
      float x = dot(d, n);
      if (x > m1) { m2 = m1; m1 = x; } else if (x > m2) m2 = x;
      soft += exp(90.0 * (x - 1.0));
    }
  }
  soft = 1.0 + log(soft) / 90.0;
}
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 0.5) {
    vec3 d = p, q = d;
    q.xz = rot2(uTime * 0.14 + uScroll * 2.0) * q.xz; q.yz = rot2(0.45) * q.yz;
    float m1, m2, soft; facet(q, m1, m2, soft);
    float w = facing(d, uDir, 2.2);
    float v = cone(acos(clamp(m1, -1.0, 1.0)) / 0.2, 2.4);
    float H = 0.012 + uExc * (0.04 + 0.34 * w);
    float seam = 1.0 - smoothstep(0.0, 0.018, m1 - m2);
    float sweep = exp(-pow((d.y - 1.25 * sin(uTime * 0.85)) * 5.0, 2.0));
    o.trough = troughOf(v) * 0.6; o.mag = w * uExc;
    o.glow = seam * (0.2 + 0.85 * sweep + 0.6 * w * uExc) + sweep * 0.02;
    float R = 0.8 / soft * (1.0 + 0.006 * sin(uTime * 1.6));
    return d * (R + H * v) + d * ripples(d * R);
  }
  float i = part - 1.0;
  float u = p.x * TAU;
  float tiltX = 1.15 + i * 1.05 + uTime * (0.13 + 0.05 * i) * (i > 0.5 && i < 1.5 ? -1.0 : 1.0);
  float tiltY = i * 1.9 + uTime * 0.11;
  float R = 1.14 + 0.13 * i;
  vec3 c0 = vec3(cos(u) * R, sin(u) * R, 0.0), c1 = vec3(cos(u + 0.02) * R, sin(u + 0.02) * R, 0.0);
  c0.yz = rot2(tiltX) * c0.yz; c1.yz = rot2(tiltX) * c1.yz;
  c0.xz = rot2(tiltY) * c0.xz; c1.xz = rot2(tiltY) * c1.xz;
  float tick = pow(0.5 + 0.5 * cos(u * 3.0 - uTime * (2.0 + i)), 14.0);
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.1);
  o.mag = near;
  o.glow = tick * 0.7 + near * 0.6 + 0.03;
  float r = 0.017 + 0.022 * tick + 0.02 * near;
  return tube(c0, c1, normalize(c0), p.y, r);
}
`,vision:`
bool onSphere(float part) { return false; }
vec3 surface(vec3 p, float part, inout Out o) {
  float rr = length(p.xy) / 2.1;
  float ang = atan(p.y, p.x + 1e-6);
  float r = 2.1 * pow(rr, 1.7);
  vec2 q = vec2(cos(ang), sin(ang)) * r;
  float flute = 1.0 + (0.055 + 0.13 * uExc) * sin(ang * 11.0 + r * 16.0 - uTime * 2.2) * smoothstep(0.02, 0.2, r);
  float H = 2.15 * (1.0 + 0.025 * sin(uTime * 1.3)) * (1.0 + 0.06 * uExc);
  float base = max(1.0 - sqrt(r * r + 0.0004) / 0.8 + 0.02, 0.0);
  float spire = H * pow(min(base, 1.0), 3.0) * flute;
  float h = spire + 0.12 * exp(-r * r * 2.2) - 0.018 * sin(r * 13.0 - uTime * 2.4) * exp(-r);
  vec2 s = vec2(uMag.x, -uMag.z);
  for (int k = 0; k < 2; k++) {                              // two rings of attendant spikes
    float rk = k == 0 ? 0.92 : 1.3, n = k == 0 ? 26.0 : 40.0;
    float a = (floor((ang + uTime * 0.04) / TAU * n) + 0.5) / n * TAU - uTime * 0.04;
    vec2 c = vec2(cos(a), sin(a)) * rk;
    float near = uExc * exp(-dot(c - s, c - s) * 0.9);
    h += cone(length(q - c) / 0.11, 2.1) * ((k == 0 ? 0.11 : 0.07) + 0.6 * near);
    o.mag = max(o.mag, near * exp(-dot(q - c, q - c) * 20.0));
  }
  float t = clamp(h / H, 0.0, 1.0);
  vec2 lean = clamp(vec2(uMag.x, uMag.z), -1.5, 1.5) * 0.3 * uExc;
  o.trough = exp(-h * 7.0) * step(r, 1.55);
  o.glow = 0.13 * exp(-pow((r - 0.6) * 4.0, 2.0)) * (1.0 - t) + 0.015 * (1.0 - t) + o.mag * 0.3;
  o.alpha = 1.0 - smoothstep(1.55, 2.1, r);
  vec3 pos = vec3(q.x + lean.x * t * t, h, -q.y + lean.y * t * t);
  pos.y += ripples(pos) * step(0.4, r);
  return pos;
}
`,"get-started":`
bool onSphere(float part) { return true; }
vec3 surface(vec3 d, float part, inout Out o) {
  vec3 q = d; q.xz = rot2(uTime * 0.09) * q.xz;
  float v = fibSpikes(q, 190.0, 0.175, 2.2);
  float w = facing(d, uDir, 2.0);
  float reach = pow(max(dot(d, uDir), 0.0), 12.0);
  vec3 up = normalize(vec3(0.0, 1.0, 0.25));
  float hello = pow(max(dot(d, up), 0.0), 18.0) * (0.5 + 0.5 * sin(uTime * 1.1));
  float H = 0.006 + uExc * w * 0.17 + 0.025 * pow(max(sin(dot(q, vec3(2.6, 1.7, -2.1)) + uTime * 0.7), 0.0), 3.0);
  float R = 0.9 * (1.0 + 0.022 * sin(uTime * 1.5)) + breathe(d, 0.034) + uExc * 0.46 * reach + 0.11 * hello;
  o.trough = troughOf(v); o.mag = w * uExc;
  o.glow = 0.09 * pow(max(-d.y, 0.0), 2.0) + 0.2 * reach * uExc;
  return d * (R + H * v) + d * ripples(d * R);
}
`,resources:`
bool onSphere(float part) { return part < 0.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 0.5) {
    vec3 d = p, q = d; q.xz = rot2(uTime * 0.05) * q.xz;
    float v = fibSpikes(q, 120.0, 0.2, 2.0);
    float w = facing(d, uDir, 3.0);
    float swell = sin(d.y * 7.0 - uTime * 0.9) * 0.014 + breathe(d, 0.022);
    o.trough = troughOf(v); o.mag = w * uExc;
    float R = 0.78 * (1.0 + 0.028 * sin(uTime * 0.7)) + swell;
    return d * (R + (0.004 + uExc * w * 0.2) * v) + d * ripples(d * R);
  }
  float u = p.x * TAU;
  vec3 c0 = vec3(cos(u), 0.0, sin(u)) * 1.3, c1 = vec3(cos(u + 0.02), 0.0, sin(u + 0.02)) * 1.3;
  c0.yz = rot2(0.3) * c0.yz; c1.yz = rot2(0.3) * c1.yz;
  c0.xy = rot2(-0.24) * c0.xy; c1.xy = rot2(-0.24) * c1.xy;
  float near = uExc * exp(-dot(uMag - c0, uMag - c0) * 1.4);
  float bead = pow(0.5 + 0.5 * cos(u * 9.0 - uTime * 0.9), 24.0);
  o.mag = near; o.glow = bead * 0.5 + 0.05 + near * 0.5;
  return tube(c0, c1, vec3(0.0, 1.0, 0.0), p.y, 0.009 + 0.05 * bead * (1.0 + near));
}
`,"ai-receptionist":`
bool onSphere(float part) { return false; }
float voice(float x) {
  return exp(-x * x * 0.42) * (0.58 + 0.42 * sin(x * 2.3 - uTime * 2.4) * sin(x * 0.9 + uTime * 1.3));
}
vec3 spine(float u, float part) {
  float x = (u - 0.5) * 4.6 * uAspect;
  float xs = x / uAspect;
  float y = voice(xs) * (0.55 + 0.14 * part) * sin(xs * (4.6 + part * 1.3) - uTime * (3.6 - part * 0.7) + part * 2.1) / mix(1.0, uAspect, 0.6);
  float near = uExc * exp(-(x - uMag.x) * (x - uMag.x) * 2.2);
  y = mix(y, clamp(uMag.y, -0.8, 0.8), near * 0.62);
  return vec3(x, y, part * 0.16 * cos(xs * 2.0 + uTime));
}
vec3 surface(vec3 p, float part, inout Out o) {
  float u = p.x, v = p.y, k = part > 1.5 ? -1.0 : part;
  vec3 c0 = spine(u, k), c1 = spine(u + 0.004, k);
  float x = (u - 0.5) * 4.6;
  float env = voice(x);
  float ends = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
  float near = uExc * exp(-(c0.x - uMag.x) * (c0.x - uMag.x) * 2.2);
  o.mag = near;
  if (abs(part) < 0.5) {
    vec2 cell = vec2(u * 46.0, v / TAU * 9.0);
    cell.x += 0.5 * step(1.0, mod(floor(cell.y), 2.0));
    float cv = cone(length(fract(cell) - 0.5) / 0.55, 2.2);
    float r = (0.035 + 0.16 * env) * ends;
    r += cv * (0.075 * env + 0.3 * near) * ends;
    o.trough = troughOf(cv) * ends; o.glow = o.trough * env * 0.17 + 0.03;
    return tube(c0, c1, vec3(0.0, 0.0, 1.0), v, r);
  }
  float pulse = pow(0.5 + 0.5 * sin(x * 3.0 - uTime * 4.0 * k), 10.0);
  o.glow = 0.12 + 0.6 * pulse;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), v, (0.009 + 0.012 * pulse + 0.012 * near) * ends);
}
`,assessment:`
bool onSphere(float part) { return part < 4.5; }
vec3 surface(vec3 p, float part, inout Out o) {
  if (part < 4.5) {
    int i = int(part + 0.5);
    vec3 c = uC[i], d = p, q = d;
    q.xz = rot2(uTime * 0.12 + part) * q.xz;
    float near = uExc * exp(-(uMag.x - c.x) * (uMag.x - c.x) * 3.0);
    float v = fibSpikes(q, 70.0 + part * 16.0, 0.29 - part * 0.016, 2.3);
    float w = facing(d, normalize(uMag - c + vec3(0.0, 0.0, 0.6)), 1.4);
    float H = 0.004 + part * 0.018 + near * (0.05 + 0.22 * w);
    float lit = pow(0.5 + 0.5 * cos(uTime * 1.5 - part * 1.25), 6.0);
    o.trough = troughOf(v); o.mag = w * near; o.glow = o.trough * (0.03 + 0.11 * part * lit) + near * 0.04;
    float R = uSize * (0.72 + 0.14 * part) * (1.0 + 0.1 * near) + breathe(d, 0.01);
    return c + d * (R + H * v) + d * ripples(c + d * R);
  }
  float u = p.x * 4.0;
  int i = int(min(floor(u), 3.0));
  vec3 a = uC[i], b = uC[i + 1];
  vec3 c0, c1;
  for (int s = 0; s < 2; s++) {
    float f = u - float(i) + float(s) * 0.02;
    vec3 c = mix(a, b, f);
    c.y += sin(f * 3.14159) * sin(f * 12.566 - uTime * 3.0) * (0.08 + 0.22 * uExc * exp(-(uMag.x - c.x) * (uMag.x - c.x) * 2.0));
    if (s == 0) c0 = c; else c1 = c;
  }
  float pulse = pow(0.5 + 0.5 * sin(u * 4.0 - uTime * 3.0), 10.0);
  o.glow = 0.1 + pulse * 0.6;
  return tube(c0, c1, vec3(0.0, 0.0, 1.0), p.y, 0.016 + 0.02 * pulse);
}
`},tt=e=>M+g[e],nt=`
Out o = Out(0.0, 0.0, 0.0, 1.0);
vec3 fP = surface(position, part, o);
Out n1 = o, n2 = o;
vec3 pu, pv;
if (onSphere(part)) {
  vec3 d = normalize(position);
  vec3 t1 = normalize(cross(abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), d));
  vec3 t2 = cross(d, t1);
  pu = surface(normalize(d + t1 * 0.006), part, n1);
  pv = surface(normalize(d + t2 * 0.006), part, n2);
} else {
  pu = surface(position + vec3(0.003, 0.0, 0.0), part, n1);
  pv = surface(position + vec3(0.0, 0.003, 0.0), part, n2);
}
vec3 objectNormal = cross(pu - fP, pv - fP);
objectNormal = dot(objectNormal, objectNormal) > 1e-16 ? normalize(objectNormal) : vec3(0.0, 1.0, 0.0);
vTrough = o.trough; vGlow = o.glow; vMag = o.mag; vAlpha = o.alpha;
`,rt=`
uniform float uExc, uTime;
uniform vec3 uAccent, uAccentText;
varying float vTrough, vGlow, vMag, vAlpha;
`,it=`
{
  float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float exc = clamp(uExc, 0.0, 1.0);
  float ember = 0.9 + 0.1 * sin(uTime * 2.4);
  totalEmissiveRadiance += uAccent * pow(1.0 - ndv, 4.5) * (0.3 + 0.18 * exc);
  totalEmissiveRadiance += uAccent * vTrough * (vMag * vMag * 0.42 + exc * 0.02) * ember;
  totalEmissiveRadiance += uAccentText * vTrough * vTrough * vTrough * vMag * vMag * 0.2;
  totalEmissiveRadiance += uAccent * vGlow;
}
`,P=Math.PI*2,F=(e,t,n)=>Math.min(n,Math.max(t,e)),I=(e,t,n)=>new se(e,t,n),L=(e,t,n=24)=>Array.from({length:n},(r,i)=>I(Math.cos(i/n*P)*e,t,Math.sin(i/n*P)*e)),R=(e,t)=>[...[-1,1].flatMap(e=>[I(e*t,0,0),I(0,e*t,0),I(0,0,e*t)]),...[-1,1].flatMap(e=>[-1,1].flatMap(n=>[I(e,n,.5),I(e,n,-.5)].map(e=>e.multiplyScalar(t*.74))))].map(t=>t.add(e)),z=()=>Array.from({length:6},(e,t)=>I(Math.cos(t/6*P)*1.3,Math.sin(t/6*P)*1.12,t%2?-.18:.18)),B=e=>Array.from({length:5},(t,n)=>I((n-2)*.82,(n-2)*(e?.36:.3),0)),V=e=>j(e?48:72),at={solutions:{bodies:e=>[...Array.from({length:6},()=>j(e?18:28)),...Array.from({length:6},()=>k(e?40:64,10,0,1,0,P))],elevation:4,floor:null,centres:z,extent:()=>z().flatMap(e=>R(e,.56))},workshops:{bodies:e=>[l(e?100:150,2.2)],elevation:36,floor:.1,extent:()=>[...L(2.05,0),...L(1.3,.45),I(0,.65,0)]},work:{bodies:e=>Array.from({length:12},()=>k(e?40:56,e?40:56,-1,1,-1,1)),elevation:37,floor:.2,extent:()=>[-1.02,-.34,.34,1.02].flatMap(e=>[-.68,0,.68].flatMap(t=>[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3],[0,0]].flatMap(([n,r])=>{let i=e+n,a=t+r,o=Math.cos(.5),s=Math.sin(.5),c=e=>I(o*i-s*a,e,s*i+o*a);return[c(-.1),c(n?.3:.95)]})))},rd:{bodies:e=>[j(e?30:44),...Array.from({length:e?16:22},()=>k(e?80:130,8,0,1,0,P))],elevation:12,floor:null,extent:()=>[...L(1.85,0),...L(1.15,.85),...L(1.15,-.85),I(0,1.05,0),I(0,-1.05,0)]},security:{bodies:e=>[V(e),...Array.from({length:3},()=>k(e?120:180,8,0,1,0,P))],elevation:8,floor:null,extent:()=>R(I(0,0,0),1.46),color:`#5a5f6c`},vision:{bodies:e=>[l(e?100:150,2.1)],elevation:11,floor:.15,extent:()=>[I(0,2.4,0),I(-.45,2.3,0),I(.45,2.3,0),...L(1.85,0),...L(.5,.8)]},"get-started":{bodies:e=>[V(e)],elevation:6,floor:null,extent:()=>R(I(0,0,0),1.32)},"ai-receptionist":{bodies:e=>[k(e?330:520,e?36:45,0,1,0,P),k(e?200:300,6,0,1,0,P),k(e?200:300,6,0,1,0,P)],elevation:7,floor:null,extent:e=>[-2.3,0,2.3].flatMap(t=>[I(t*e,.95,.2),I(t*e,-.95,.2)])},resources:{bodies:e=>[V(e),k(e?180:260,10,0,1,0,P)],elevation:10,floor:null,extent:()=>[...R(I(0,0,0),1.02),...L(1.36,0).map(e=>e.applyAxisAngle(I(1,0,0),.3).applyAxisAngle(I(0,0,1),-.24))]},assessment:{bodies:e=>[...Array.from({length:5},()=>j(e?20:30)),k(e?180:260,8,0,1,0,P)],elevation:5,floor:null,centres:B,extent:e=>B(e<1.5).flatMap((e,t)=>R(e,.34+.075*t))}};function p(e,t,n,r){let y=at[t],b=document.createElement(`canvas`);b.style.cssText=`display:block;width:100%;height:100%`,b.setAttribute(`aria-hidden`,`true`);let x=window.matchMedia(`(pointer: coarse)`).matches,S=window.matchMedia(`(max-width: 767px)`).matches||(navigator.hardwareConcurrency||8)<=4,C=new ce({canvas:b,antialias:!0,powerPreference:`high-performance`});e.appendChild(b),C.toneMapping=7,C.debug.onShaderError=(e,t,n,i)=>{console.error(`Ferrofluid shader error`,e.getShaderInfoLog(n),e.getShaderInfoLog(i)),r(!0)};let w=Math.min(window.devicePixelRatio||1,1.5),T=new H,f=new N(30,1,.1,60),D=ue(C);T.environment=D.texture;let v=e=>new ie(e),k=e=>new ie().setStyle(e,te),l={uTime:{value:0},uExc:{value:0},uScroll:{value:0},uAspect:{value:1},uMag:{value:I(0,3,0)},uDir:{value:I(0,0,1)},uC:{value:Array.from({length:6},()=>I(0,0,0))},uClose:{value:1},uSize:{value:.34},uGrid:{value:new K(4,3)},uRip:{value:Array.from({length:6},()=>new J(0,0,0,10))},uRipAmp:{value:[,,,,,,].fill(0)},uAccent:{value:v(i.accent)},uAccentText:{value:v(i.accentText)}},j=new A({color:v(y.color??`#565b68`),metalness:1,roughness:.11,clearcoat:1,clearcoatRoughness:.035,transparent:!0});j.customProgramCacheKey=()=>`ferro-page-`+t,j.onBeforeCompile=e=>{Object.assign(e.uniforms,l),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+tt(t)).replace(`#include <beginnormal_vertex>`,nt).replace(`#include <begin_vertex>`,`vec3 transformed = fP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+rt).replace(`#include <lights_physical_fragment>`,oe.lights_physical_fragment.replace(/float geometryRoughness = [^;]*;/,`float geometryRoughness = 0.0;`)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+it).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
gl_FragColor.a *= vAlpha;`)};let M=function(e){let t=[],n=[],r=[];e.forEach((e,i)=>{let a=t.length/3;for(let n of e.position)t.push(n);for(let t=0;t<e.position.length/3;t++)n.push(i);for(let t of e.index)r.push(a+t)});let i=new le;return i.setAttribute(`position`,new _(t,3)),i.setAttribute(`part`,new _(n,1)),i.setAttribute(`normal`,new _(new Float32Array(t.length),3)),i.setIndex(r),i.boundingSphere=new re(new se,8),i}(y.bodies(S)),g=new O(M,j);g.frustumCulled=!1,T.add(g);let P={uRes:{value:new K(1,1)},uCenter:{value:new K},uSize:{value:new K(1,1)},uGlow:{value:.8},uBase:{value:k(i.base)},uSurface:{value:k(i.surface)},uAccent:{value:k(i.accent)}},L=new le;L.setAttribute(`position`,new _([-1,-1,0,3,-1,0,-1,3,0],3));let R=new ne({uniforms:P,vertexShader:c,fragmentShader:o,depthWrite:!1,depthTest:!1}),z=new O(L,R);z.frustumCulled=!1,z.renderOrder=-1,T.add(z);let B=``,V=E.degToRad(y.elevation),p=I(0,0,0),st=I(0,-Math.sin(V),-Math.cos(V)),ct=(t=!1)=>{let r=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight),a=n().safeInsets??et(r,i,n().align??`center`),o=[r,i,w,a.top,a.right,a.bottom,a.left].join();if(!t&&o===B)return;B=o,C.setPixelRatio(w),C.setSize(r,i,!1);let s=Math.max(40,r-(a.left??0)-(a.right??0)),c=Math.max(40,i-(a.top??0)-(a.bottom??0));l.uAspect.value=F(s/c/2.1,.62,1.5),y.centres?.(s/c<1.5).forEach((e,t)=>l.uC.value[t].copy(e));let u=y.extent(l.uAspect.value);new ae().setFromPoints(u).getCenter(p),f.position.copy(st).multiplyScalar(-11).add(p),f.lookAt(p),f.clearViewOffset(),f.updateMatrixWorld();let d=1/0,A=-1/0,H=1/0,J=-1/0;for(let e of u){let t=e.clone().applyMatrix4(f.matrixWorldInverse);d=Math.min(d,t.x/-t.z),A=Math.max(A,t.x/-t.z),H=Math.min(H,t.y/-t.z),J=Math.max(J,t.y/-t.z)}let K=Math.min(s*.94/(A-d),c*.94/(J-H));f.fov=E.radToDeg(2*Math.atan(i/2/K)),f.aspect=r/i;let N=(a.left??0)+s/2,O=(a.top??0)+c/2;f.setViewOffset(r,i,(d+A)/2*K-(N-r/2),-((H+J)/2)*K-(O-i/2),r,i),f.updateProjectionMatrix(),P.uRes.value.set(r,i),P.uCenter.value.set(N,O),P.uSize.value.set(s*.55,c*.55)},U={x:0,y:0,at:-1e9,down:!1,tapped:!1},lt=(e,t)=>{let n=b.getBoundingClientRect();t<n.top||t>n.bottom||e<n.left||e>n.right||(U.x=(e-n.left)/n.width*2-1,U.y=-((t-n.top)/n.height*2-1),U.at=performance.now())},ut=e=>{e.pointerType!==`touch`&&(lt(e.clientX,e.clientY),e.type===`pointerdown`&&(U.tapped=!0))},dt=e=>{let t=e.touches[0];t&&(U.down=!0,lt(t.clientX,t.clientY),e.type===`touchstart`&&(U.tapped=!0))},en=()=>U.down=!1,tn={passive:!0},nn=[[`pointermove`,ut],[`pointerdown`,ut],[`touchstart`,dt],[`touchmove`,dt],[`touchend`,en],[`touchcancel`,en]];for(let[e,t]of nn)window.addEventListener(e,t,tn);let W=new de,rn=new K,G=new ee,h=I(0,0,0),an=I(0,0,1),on=s(0),sn=s(0),cn=s(0),ln=u(),q=Math.random()*20,m=0,Y=0,X=0,Z=0,Q=0,un=0,dn=!0,er=!1,tr=e=>{X=requestAnimationFrame(tr);let t=Y?F((e-Y)/1e3,.001,.05):1/60;Y&&++un>30&&(Q=e-Y>22?Q+1:Math.max(0,Q-1))>40&&w>.75&&(w=Math.max(.75,w-.25),Q=0),Y=e,ct(),q+=t,m=d(m,F(n().scrollProgressRef?.current??0,0,1),8,t);let r=U.down||performance.now()-U.at<1600,i,o,s;if(r)i=U.x,o=U.y,s=1;else{let e=I(p.x,p.y,p.z).project(f);i=e.x+Math.cos(q*.7)*.45,o=e.y+Math.sin(q*1.1)*.14,s=x?.42:.1}let c=a(on,i,80,.65,t),u=a(sn,o,80,.65,t);l.uExc.value=F(a(cn,s,34,.8,t),0,1.1),W.setFromCamera(rn.set(c,u),f),y.floor===null?G.setFromNormalAndCoplanarPoint(st,p):G.set(I(0,1,0),-y.floor),W.ray.intersectPlane(G,h)||W.ray.at(11,h),h.clampLength(0,4),l.uMag.value.copy(h),an.copy(f.position).normalize(),l.uDir.value.copy(h).clampLength(0,1.6).addScaledVector(an,.42).normalize(),Z-=t;let A=r?Math.hypot(on.v,sn.v):0;if(Z<=0&&(U.tapped||A>2.2)){let e=y.floor===null&&!y.centres?l.uDir.value.clone().multiplyScalar(.9):h;ot(ln,e.x,e.y,e.z,U.tapped?.07:.035),Z=.22}U.tapped=!1,ln.forEach((e,n)=>{e.age+=t,l.uRip.value[n].set(e.x,e.y,e.z,e.age),l.uRipAmp.value[n]=e.amp}),l.uScroll.value=m,l.uTime.value=q+m*3,P.uGlow.value=.75+.35*l.uExc.value,C.render(T,f),b.dataset.drawCalls=String(C.info.render.calls),b.dataset.triangles=String(C.info.render.triangles)},$=()=>{let e=dn&&!er&&document.visibilityState!==`hidden`;e&&!X?(Y=0,X=requestAnimationFrame(tr)):!e&&X&&(cancelAnimationFrame(X),X=0),b.dataset.running=String(e)},nr=new IntersectionObserver(e=>{dn=e[e.length-1].isIntersecting,$()});nr.observe(e);let rr=e=>{e.preventDefault(),er=!0,r(!0),$()},ir=()=>{er=!1,D.dispose(),D=ue(C),T.environment=D.texture,r(!1),$()};return b.addEventListener(`webglcontextlost`,rr),b.addEventListener(`webglcontextrestored`,ir),document.addEventListener(`visibilitychange`,$),ct(!0),$(),{dispose(){X&&cancelAnimationFrame(X),X=0,nr.disconnect();for(let[e,t]of nn)window.removeEventListener(e,t);document.removeEventListener(`visibilitychange`,$),b.removeEventListener(`webglcontextlost`,rr),b.removeEventListener(`webglcontextrestored`,ir),M.dispose(),j.dispose(),L.dispose(),R.dispose(),D.dispose(),C.dispose(),C.forceContextLoss(),b.remove()}}}function r(e){let t=y.useRef(null),n=y.useRef(e);n.current=e;let[r,i]=y.useState(!1),a=function(){let e=`(prefers-reduced-motion: reduce)`,[t,n]=y.useState(()=>typeof window<`u`&&window.matchMedia(e).matches);return y.useEffect(()=>{let t=window.matchMedia(e),r=()=>n(t.matches);return t.addEventListener(`change`,r),r(),()=>t.removeEventListener(`change`,r)},[]),t}(),o=e.reducedMotion??a,{variant:s}=e;return y.useEffect(()=>{if(o||!t.current)return;i(!1);let e;try{e=p(t.current,s,()=>n.current,i)}catch(e){console.warn(`Ferrofluid: WebGL2 unavailable, showing static art.`,e),t.current.replaceChildren(),i(!0)}return()=>e?.dispose()},[o,s]),b.jsxs(`div`,{"aria-hidden":`true`,className:e.className,"data-ferro-variant":s,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:`none`,...e.style},children:[b.jsx(`div`,{ref:t,style:{position:`absolute`,inset:0}}),(o||r)&&b.jsx(v,{variant:s,safeInsets:e.safeInsets,align:e.align??`center`})]})}export{r as InnerPageFerroHero};