var e={base:`#121316`,surface:`#2A2C32`,accent:`#F02814`,accentText:`#FF6352`,type:`#F5F3EF`},t=(e=0)=>({x:e,v:0});function n(e,t,n,r,i){let a=2*Math.sqrt(n)*r,o=Math.max(1,Math.ceil(i/.008)),s=i/o;for(let r=0;r<o;r++)e.v+=(n*(t-e.x)-a*e.v)*s,e.x+=e.v*s;return e.x}var r=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),i=()=>Array.from({length:6},()=>({x:0,y:0,z:0,age:10,amp:0}));function a(e,t,n,r,i){let a=e[0];for(let t of e)t.age>a.age&&(a=t);a.x=t,a.y=n,a.z=r,a.age=0,a.amp=i}var o=2.3,s=`
uniform float uTime, uBlend, uPortrait, uReveal, uMagStr, uHitT;
uniform float uShapeA, uShapeB;
uniform vec4 uPA, uPB;
uniform vec3 uMagPos, uMagAxis, uRayO, uRayD, uDir, uSphereC;
uniform float uExc;
uniform vec4 uRip[6];
uniform float uRipAmp[6];
varying float vRise, vCore, vMag, vAlpha, vSphere, vTrough;

#define R_DOM 2.3

float hsh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/* shape ids: 0 crown, 1 ridge, 2 orb, 3 six clusters, 4 lattice,
   5 conduit, 6 ripples, 7 spire, 8 gather, 9 flat, 10 living sphere */

float clusterDist(vec2 p) {
  float d = 9.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(mod(fi, 3.0) - 1.0, floor(fi / 3.0) * 2.0 - 1.0);
    c = uPortrait > 0.5 ? vec2(c.y * 0.66, c.x * 1.24) : vec2(c.x * 1.34, c.y * 0.66);
    d = min(d, length(p - c));
  }
  return d;
}
float waves(vec2 p) {
  float a = length(p - vec2(-0.75, 0.0)), b = length(p - vec2(0.75, 0.0));
  return 0.5 * (sin(a * 9.0 - uTime * 4.0) + sin(b * 9.0 - uTime * 4.0));
}
float stations(float x) {
  return exp(-(x + 2.0) * (x + 2.0) * 6.0) + exp(-x * x * 6.0) + exp(-(x - 2.0) * (x - 2.0) * 6.0);
}

float mound(float id, vec2 q) {
  float r2 = dot(q, q);
  if (id < 0.5) return 0.32 * exp(-r2 * 0.55);
  if (id < 1.5) return 0.2 * exp(-q.y * q.y * 4.0 - q.x * q.x * 0.22);
  if (id > 2.5 && id < 3.5) return 0.1 * smoothstep(0.66, 0.3, clusterDist(q));
  if (id > 5.5 && id < 6.5) return 0.07 * waves(q) * exp(-r2 * 0.25);
  if (id > 6.5 && id < 7.5) return 0.2 * exp(-r2 * 1.6) - 0.025 * sin(sqrt(r2) * 11.0 - uTime * 2.0) * exp(-r2 * 0.7);
  if (id > 7.5 && id < 8.5) return 0.34 * exp(-r2 * 0.9);
  if (id > 8.5) return 0.05 * exp(-r2 * 0.3) * (1.0 + 0.3 * sin(uTime * 1.2 - sqrt(r2) * 3.0));
  return 0.02;
}

/* Base surface point and outward normal for domain coordinate q. */
vec3 basePoint(float id, vec2 q, out vec3 n) {
  if (id > 1.5 && id < 2.5) {                       // orb with twin rotating poles
    float r = max(length(q), 1e-4), th = min(r / R_DOM, 1.0) * PI;
    n = vec3(sin(th) * q / r, cos(th));
    vec3 a = normalize(vec3(cos(uTime * 0.35), 0.75 * sin(uTime * 0.35), 0.3));
    float k = dot(n, a);
    return n * 0.95 * (1.0 + 0.4 * pow(abs(k), 6.0) - 0.13 * exp(-k * k * 10.0));
  }
  if (id > 4.5 && id < 5.5) {                       // conduit through three stations
    float x = q.x * 1.5;
    float chord = sqrt(max(R_DOM * R_DOM - q.x * q.x, 0.05));
    float phi = clamp(q.y / chord, -1.0, 1.0) * PI;
    float taper = sqrt(max(1.0 - q.x * q.x / (R_DOM * R_DOM), 0.0));
    float rt = (0.17 + 0.24 * stations(x)) * smoothstep(0.02, 0.45, taper);
    n = vec3(0.0, sin(phi), cos(phi));
    vec3 p = vec3(x, 0.2 * sin(x * 1.5 - uTime * 1.2), 0.18 * cos(x * 1.1 - uTime * 0.8)) + n * rt;
    if (uPortrait > 0.5) { p.xy = rot2(1.08) * p.xy; n.xy = rot2(1.08) * n.xy; }
    return p;
  }
  n = vec3(0.0, 1.0, 0.0);
  float r = length(q);
  return vec3(q.x, mound(id, q) - 0.04 * smoothstep(1.7, R_DOM, r), -q.y);
}

/* Lattice coordinates and their inverse (cell centre back to the domain). */
vec2 toLattice(float id, vec2 q) {
  if (id > 1.5 && id < 2.5) return rot2(uTime * 0.12) * q * (0.95 * PI / R_DOM);
  if (id > 4.5 && id < 5.5) {
    float chord = sqrt(max(R_DOM * R_DOM - q.x * q.x, 0.05));
    return vec2(q.x * 1.5 - uTime * 0.4, clamp(q.y / chord, -1.0, 1.0) * PI * 0.33);
  }
  return q;
}
vec2 fromLattice(float id, vec2 c) {
  if (id > 1.5 && id < 2.5) return rot2(-uTime * 0.12) * c / (0.95 * PI / R_DOM);
  if (id > 4.5 && id < 5.5) {
    float qx = clamp((c.x + uTime * 0.4) / 1.5, -R_DOM, R_DOM);
    return vec2(qx, c.y / (PI * 0.33) * sqrt(max(R_DOM * R_DOM - qx * qx, 0.05)));
  }
  return c;
}

/* Spike height envelope, evaluated once per cone (at its centre). */
float envelope(float id, vec2 q, vec3 n) {
  float r = length(q);
  if (id < 0.5) return exp(-r * r * 0.55) * smoothstep(1.95, 1.0, r) + 0.08 * smoothstep(2.15, 1.5, r);
  if (id < 1.5) return 0.42 * exp(-q.y * q.y * 6.0 - q.x * q.x * 0.3) * (0.8 + 0.2 * sin(q.x * 3.0 - uTime * 1.6));
  if (id < 2.5) {
    vec3 a = normalize(vec3(cos(uTime * 0.35), 0.75 * sin(uTime * 0.35), 0.3));
    float k = dot(n, a);
    return 0.4 + 0.85 * k * k;
  }
  if (id < 3.5) {
    float d = clusterDist(q);
    return smoothstep(0.56, 0.4, d) * (0.6 + 0.55 * exp(-d * d * 9.0));
  }
  if (id < 4.5) {
    float hexd = max(abs(q.x) * 0.866 + abs(q.y) * 0.5, abs(q.y));
    return smoothstep(1.68, 1.45, hexd) * (0.8 + 0.28 * sin(q.x * 2.2 + q.y * 1.3 - uTime * 2.2));
  }
  if (id < 5.5) return (0.5 + 0.85 * stations(q.x * 1.5)) * smoothstep(R_DOM, R_DOM * 0.82, abs(q.x));
  if (id < 6.5) return (0.07 + 0.34 * max(0.0, waves(q))) * smoothstep(2.05, 1.1, r);
  if (id < 7.5) return 0.17 * exp(-(r - 1.05) * (r - 1.05) * 9.0);
  if (id < 8.5) return 0.85 * exp(-r * r * 0.9) * smoothstep(1.8, 1.0, r);
  return 0.045 * exp(-r * r * 0.4);
}

/* Magnet influence: distance to the cursor ray, weighted around the hit depth. */
float magnetAt(vec3 p) {
  vec3 rel = p - uRayO;
  float t = dot(rel, uRayD);
  vec3 perp = rel - uRayD * t;
  float dz = t - uHitT;
  return uMagStr * exp(-(dot(perp, perp) * 3.4 + dz * dz * 0.7));
}

float cone(float d, float sharp) {
  float dd = sqrt(d * d + 0.0016) - 0.04;           // tiny rounding at the apex
  return pow(max(1.0 - dd, 0.0), sharp) + 0.045 * exp(-d * d * 5.0);
}

float spikes(float id, vec2 q, vec4 prm) {
  float s = prm.x;
  vec2 p = toLattice(id, q) / s;
  const vec2 k = vec2(1.0, 1.7320508);
  vec2 a = mod(p, k) - k * 0.5, b = mod(p - k * 0.5, k) - k * 0.5;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;
  vec2 cell = p - g;
  float h = 0.0;
  for (int i = 0; i < 7; i++) {
    vec2 o = i == 0 ? vec2(0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(-1.0, 0.0)
      : i == 3 ? vec2(0.5, 0.866) : i == 4 ? vec2(-0.5, 0.866) : i == 5 ? vec2(0.5, -0.866) : vec2(-0.5, -0.866);
    vec2 c = cell + o;
    float d = length(p - c) / 0.64;
    if (d > 1.6) continue;
    vec2 cq = fromLattice(id, c * s);
    vec3 cn;
    vec3 cp = basePoint(id, cq, cn);
    float m = magnetAt(cp);
    float grow = smoothstep(0.0, 1.0, uReveal * 2.2 - length(cp.xz) * 0.55);
    float breathe = 1.0 + 0.06 * sin(uTime * 1.9 + hsh(floor(c * 7.0 + 0.5)) * 6.283);
    float H = prm.y * envelope(id, cq, cn) * breathe * grow;
    H = H * (1.0 + 0.22 * m) + 0.85 * m * m * grow * (1.0 - min(H, 0.8));    // the magnet raises its own cluster
    float y = H * cone(d, prm.z);
    float k2 = max(0.028 - abs(h - y), 0.0) / 0.028;   // smooth union: liquid fillets, no creases
    h = max(h, y) + k2 * k2 * 0.007;
  }
  if (id > 6.5 && id < 7.5) {                       // one tall Rosensweig spire
    float d = length(q) / 0.82;
    h = max(h, prm.y * 2.0 * cone(d, 2.7) * smoothstep(0.0, 1.0, uReveal));
  }
  return h;
}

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

/* ---------- beat 0/1: the living sphere (shape 10) ---------- */
#define PHI_G 1.6180339887
#define TAU_F 6.28318530718
const float CONES = 180.0;
const float CONE_R = 0.183;

vec3 sfPoint(float i) {
  float phi = TAU_F * fract(i * (PHI_G - 1.0));
  float z = 1.0 - (2.0 * i + 1.0) / CONES;
  float s = sqrt(clamp(1.0 - z * z, 0.0, 1.0));
  return vec3(cos(phi) * s, sin(phi) * s, z);
}

/* Spikes on a spherical Fibonacci lattice. Inverse mapping after Keinert et al.,
   "Spherical Fibonacci Mapping" (2015): only 4 candidate cones per vertex. */
vec3 sphereSurface(vec2 q, vec4 prm, out float rise, out float trough, out float mag) {
  float r = max(length(q), 1e-4), th = r / R_DOM * 0.5 * TAU_F;
  vec3 d = vec3(sin(th) * q.x / r, cos(th), -sin(th) * q.y / r);
  float grow = smoothstep(0.0, 1.0, uReveal);

  // surface tension: breathing, slow convection waves, faint capillary rings
  float wob = 0.022 * sin(dot(d, vec3(2.1, 1.3, -1.7)) * 1.6 + uTime * 1.15)
            + 0.015 * sin(dot(d, vec3(-1.4, 2.6, 1.9)) * 1.9 - uTime * 0.83)
            + 0.005 * sin(dot(d, vec3(2.9, -2.2, 2.4)) * 2.3 + uTime * 1.7)
            + 0.0022 * sin(acos(clamp(dot(d, normalize(vec3(sin(uTime * 0.21), 0.5, cos(uTime * 0.21)))), -0.999, 0.999)) * 17.0 - uTime * 2.4);
  float toward = max(dot(d, uDir), 0.0);
  float R = 0.93 * (1.0 - 0.07 * uExc) * (1.0 + 0.016 * sin(uTime * 1.35)) * mix(0.2, 1.0, grow)
          + wob * (1.0 + 0.5 * uExc) + 0.11 * uExc * toward * toward * toward;

  mat2 spin = rot2(uTime * 0.07);
  vec3 p = d;
  p.xz = spin * p.xz;                                // lattice drifts slowly around the sphere
  float k = max(2.0, floor(log(CONES * 3.14159265 * sqrt(5.0) * max(1.0 - p.z * p.z, 1e-6)) / log(PHI_G * PHI_G)));
  float fk = pow(PHI_G, k) / sqrt(5.0);
  vec2 F = vec2(floor(fk + 0.5), floor(fk * PHI_G + 0.5));
  vec2 dphi = TAU_F * (fract((F + 1.0) * (PHI_G - 1.0)) - (PHI_G - 1.0));
  vec2 dz = -2.0 * F / CONES;
  float phi = atan(p.y, p.x);
  vec2 cell = floor(inverse(mat2(dphi.x, dz.x, dphi.y, dz.y)) * vec2(phi, p.z - (1.0 - 1.0 / CONES)));

  float h = 0.0, top = 0.0, wsum = 1e-5;
  vec3 axis = d * 1e-5;
  float sharp = mix(1.8, 2.9, clamp(uExc, 0.0, 1.0));
  float blend = 0.003 + 0.02 * uExc;
  for (int s = 0; s < 4; s++) {
    float z = dot(dz, vec2(float(s - (s / 2) * 2), float(s / 2)) + cell) + (1.0 - 1.0 / CONES);
    z = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(CONES * 0.5 - z * CONES * 0.5);
    vec3 c = sfPoint(i);
    float v = cone(length(p - c) / CONE_R, sharp);
    vec3 cw = c;
    cw.xz = c.xz * spin;                             // back to world space (transpose)
    float w = exp(-(1.0 - dot(cw, uDir)) * 1.9);
    float patchy = max(0.0, sin(dot(cw, vec3(2.6, 1.7, -2.1)) + uTime * 0.7));
    float H = 0.006 + 0.036 * patchy * patchy * patchy; // micro spikes at rest, in drifting patches
    H += uExc * (1.0 - 0.2 * uPortrait) * (0.05 + 1.0 * w) * (0.8 + 0.4 * hsh(vec2(i, 3.0))) * (1.0 - 0.36 * smoothstep(0.15, 0.95, cw.y));
    H += 0.16 * sin(3.14159265 * clamp(uReveal, 0.0, 1.0));   // erupts as the intro hands off
    H *= prm.y * mix(0.2, 1.0, grow);
    float y = H * v;
    float k2 = max(blend - abs(h - y), 0.0) / blend;
    h = max(h, y) + k2 * k2 * blend * 0.25;
    top = max(top, v);
    float pull = v * v * v * v;
    axis += cw * pull;
    wsum += pull;
  }
  float wHere = exp(-(1.0 - dot(d, uDir)) * 1.9);
  vec3 lean = normalize(mix(normalize(axis / wsum), uDir, 0.24 * wHere * clamp(uExc, 0.0, 1.0)));
  vec3 dir = normalize(mix(d, lean, 0.7));
  vec3 base = uSphereC + d * R;
  rise = h;
  trough = 1.0 - smoothstep(0.03, 0.4, top);
  mag = wHere * uExc;
  return base + dir * h + d * ripples(base) * 0.7;
}

vec3 surfaceAt(float id, vec2 q, vec4 prm, out float rise, out float trough, out float mag) {
  trough = 0.0;
  if (id > 9.5) return sphereSurface(q, prm, rise, trough, mag);
  vec3 n;
  vec3 p = basePoint(id, q, n);
  rise = spikes(id, q, prm);
  mag = magnetAt(p);
  // point-dipole field: B = 3 (m . r) r - m
  vec3 r = normalize(p - uMagPos);
  vec3 B = normalize(3.0 * dot(uMagAxis, r) * r - uMagAxis);
  if (dot(B, n) < 0.0) B = n;
  vec3 dir = normalize(mix(n, B, clamp(mag * 0.62, 0.0, 0.55)));
  return p + dir * (rise + 0.4 * mag * mag) + n * ripples(p);
}

vec3 ferroPoint(vec2 q, out float rise, out float trough, out float mag) {
  vec3 p = surfaceAt(uShapeA, q, uPA, rise, trough, mag);
  if (uBlend > 0.001) {
    float r2, t2, m2;
    vec3 p2 = surfaceAt(uShapeB, q, uPB, r2, t2, m2);
    trough = mix(trough, t2, uBlend);
    p = mix(p, p2, uBlend);
    rise = mix(rise, r2, uBlend);
    mag = mix(mag, m2, uBlend);
  }
  return p;
}

/* radial falloff of the molten core, and rim fade of the pool */
vec2 coreAndAlpha(float id, vec2 q) {
  float r = length(q);
  if (id > 9.5) return vec2(1.0, 1.0);
  if (id > 1.5 && id < 2.5) return vec2(0.56, 1.0);
  if (id > 4.5 && id < 5.5) {
    float x = q.x * 1.5;
    return vec2(0.12 + 0.8 * pow(max(sin(x * 2.3 - uTime * 4.0), 0.0), 8.0) + 0.42 * stations(x), 1.0);
  }
  float core = exp(-r * r * 0.75);
  if (id > 2.5 && id < 3.5) core = smoothstep(0.62, 0.0, clusterDist(q)) * 0.7;
  if (id > 3.5 && id < 4.5) core = exp(-r * r * 0.45) * 0.8;
  if (id > 5.5 && id < 6.5) core = exp(-r * r * 0.5) * (0.45 + 0.75 * max(0.0, waves(q)));
  float alpha = 1.0 - smoothstep(1.35, 2.2, r);
  if (id > 2.5 && id < 3.5) alpha = smoothstep(0.66, 0.5, clusterDist(q));   // six separate puddles
  return vec2(core, alpha);
}
`,c=`
vec2 q = position.xy;
float rise0, trough0, mag0, ra, ta, ma;
vec3 fP = ferroPoint(q, rise0, trough0, mag0);
const float EPS = 0.012;
vec3 fU = ferroPoint(q + vec2(EPS, 0.0), ra, ta, ma);
vec3 fV = ferroPoint(q + vec2(0.0, EPS), ra, ta, ma);
vec3 objectNormal = cross(fU - fP, fV - fP);
objectNormal = dot(objectNormal, objectNormal) > 1e-14 ? normalize(objectNormal) : vec3(0.0, 1.0, 0.0);
vec2 ca = mix(coreAndAlpha(uShapeA, q), coreAndAlpha(uShapeB, q), uBlend);
vRise = rise0; vMag = mag0; vCore = ca.x; vAlpha = ca.y; vTrough = trough0;
vSphere = mix(step(9.5, uShapeA), step(9.5, uShapeB), uBlend);
`,l=`
uniform float uGlow, uTime, uExc;
uniform vec3 uAccent, uAccentText;
varying float vRise, vCore, vMag, vAlpha, vSphere, vTrough;
`,u=`
{
  float ndv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float valley = exp(-vRise * 9.0);
  float flank = exp(-vRise * 2.3) * (1.0 - ndv);
  float ember = 0.9 + 0.1 * sin(uTime * 2.4 + vRise * 9.0);
  vec3 glow = uAccent * (valley * 0.95 + flank * 0.26) * vCore * vCore * uGlow * ember;
  glow += vec3(1.0, 0.14, 0.04) * valley * valley * valley * vCore * vCore * 0.28 * uGlow;
  glow += uAccent * vMag * vMag * (valley * 0.7 + flank * 0.6 + 0.04);
  glow += uAccentText * vMag * pow(1.0 - ndv, 3.0) * 0.5;
  glow += uAccent * pow(1.0 - ndv, 4.0) * 0.07;       // thin molten rim everywhere
  // living sphere: restrained vermilion rim at rest, molten troughs under the magnet
  float exc = clamp(uExc, 0.0, 1.0);
  vec3 orb = uAccent * pow(1.0 - ndv, 4.5) * (0.32 + 0.3 * exc);
  orb += uAccent * vTrough * (vMag * vMag * 0.72 + exc * 0.05) * ember;
  orb += uAccentText * vTrough * vTrough * vTrough * vMag * vMag * 0.22;
  totalEmissiveRadiance += mix(glow, orb, vSphere);
}
`,d=`
varying vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,f=`
uniform vec2 uRes, uCenter, uSize;
uniform float uGlow;
uniform vec3 uBase, uSurface, uAccent;
varying vec2 vUv;
void main() {
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 d = (px - uCenter) / uSize;
  vec3 col = mix(uBase, uSurface, 0.5 * exp(-dot(d, d) * 1.1));
  vec2 f = d - vec2(0.0, 0.3);
  col += uAccent * 0.17 * uGlow * exp(-(f.x * f.x * 2.2 + f.y * f.y * 7.0));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 128.0;
  gl_FragColor = vec4(col, 1.0);
}
`,p=`
attribute vec4 seed;
uniform float uTime, uGather, uMagStr, uScale, uReveal, uSpread, uSphere;
uniform vec3 uMagPos, uRayO, uRayD, uCenter;
varying float vHot, vFade;
void main() {
  float a = seed.x * 6.2831 + uTime * (0.08 + 0.22 * seed.y) * (seed.w > 0.5 ? 1.0 : -1.0);
  float r = (1.35 + seed.z * 1.25) * uSpread;
  r = mix(r, 1.34 + seed.z * 0.3, uSphere);                // a tight, sparse orbit around the sphere
  vec3 p = uCenter + vec3(cos(a) * r, (sin(a * 2.0 + seed.w * 6.28) * 0.28 + (seed.y - 0.25) * 1.3) * (1.0 - 0.45 * uSphere), sin(a) * r * 0.65);
  // beat 3 and beat 9: droplets stream inward and merge
  float fall = fract(seed.z + uTime * (0.22 + 0.2 * seed.y));
  vec3 target = mix(uCenter, uMagPos, step(0.5, uMagStr));
  p = mix(p, mix(p, target, fall * fall), uGather);
  vec3 rel = p - uRayO;
  vec3 perp = rel - uRayD * dot(rel, uRayD);
  float m = uMagStr * exp(-dot(perp, perp) * 1.1);
  p = mix(p, uMagPos + (seed.xyz - 0.5) * 0.5, m * 0.75);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = (0.012 + 0.05 * pow(seed.y, 4.0) + 0.012 * m) * (1.0 - 0.5 * uGather * fall);
  gl_PointSize = clamp(size * uScale / -mv.z, 1.0, 26.0);
  vHot = m;
  vFade = uReveal * mix(1.0, step(0.8, fract(seed.w * 7.31)), uSphere);
}
`,m=`
uniform vec3 uAccent;
varying float vHot, vFade;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(c, c);
  if (r2 > 1.0) discard;
  vec3 n = vec3(c.x, -c.y, sqrt(1.0 - r2));
  vec3 col = vec3(0.055, 0.056, 0.068);
  col += vec3(0.92, 0.93, 0.95) * pow(max(dot(n, normalize(vec3(-0.5, 0.65, 0.55))), 0.0), 28.0);
  col += uAccent * (pow(max(-n.y, 0.0), 1.5) * 0.85 + pow(1.0 - n.z, 3.0) * 0.5 + vHot * 0.45);
  gl_FragColor = vec4(col, (1.0 - smoothstep(0.7, 1.0, r2)) * vFade);
}
`;export{p as a,c,r as d,a as f,e as h,m as i,s as l,n as m,f as n,u as o,t as p,d as r,l as s,o as t,i as u};