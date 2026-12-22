import * as T from './vendor/three.module.min.js';
import MODEL from './model.js';
import { POSES } from './poses.js';
const V = T.Vector3, Q = T.Quaternion, rad = Math.PI / 180;
const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
const v = a => new V(a[0], a[1], a[2]), aa = (ax, d) => new Q().setFromAxisAngle(ax, d * rad);
const bytes = (s, A) => new A(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
const frame = (d, n) => { const m = new T.Matrix4(), b = new V().crossVectors(d, n).normalize(), k = new V().crossVectors(b, d).normalize(); return new Q().setFromRotationMatrix(m.makeBasis(d, k, b)) };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// ---------- pozy: uzupełnianie, lustro, interpolacja ----------
const NUM = ['a', 't', 'l', 'w', 'c', 'ct', 'cl', 'n', 'nl', 'grip'];
function norm(q) {
  const o = { p: q.p, L: {}, R: {} };
  for (const k of NUM) o[k] = q[k] || 0;
  for (const s of ['L', 'R']) {
    const x = s === 'L' ? 1 : -1, mir = a => a && [a[0] * x, ...a.slice(1)], g = k => q[k + s] || mir(q[k]), A = o[s];
    A.h = g('h'); A.e = g('e') || [.35 * x, -.2, -1]; A.hd = g('hd'); A.hn = g('hn'); A.k = g('k');
    if ((q['h' + s] && !q['hd' + s] && q.hdL !== undefined) || !A.hd) A.hd = q['hd' + s];
    let f = q['g' + s] ? 0 : q['f' + s] ? 1 : q.g ? 0 : 1, r = f ? g('f') : g('g');
    r = [r[0], r[1], r[2], r[3] || 0, r[4] === undefined ? 0 : q['f' + s] || q['g' + s] ? r[4] * (Math.abs(r[4]) > 60 ? 1 : x) : r[4] * x];
    if (f) { const o = v([0, -.04, .15]).applyQuaternion(aa(Y, r[4]).multiply(aa(X, r[3]))); r = [r[0] - o.x, r[1] - o.y, r[2] - o.z, r[3], r[4]] }
    A.f = r;
  }
  return o;
}
function mirror(q) {
  const m = a => a && [-a[0], a[1], a[2], a[3], a[4] === undefined ? undefined : -a[4]].slice(0, a.length), side = s => Object.fromEntries(Object.entries(s).map(([k, a]) => [k, m(a)]));
  return { ...q, p: m(q.p), t: -q.t, l: -q.l, w: -q.w, ct: -q.ct, cl: -q.cl, nl: -q.nl, L: side(q.R), R: side(q.L) };
}
function build(id) {
  const P = POSES[id]; let k = P.k.map(([d, q]) => [d, norm(q)]);
  if (P.m) { let a = k; for (let i = 1; i < (P.rep || 1); i++) k = k.concat(a); k = k.concat(k.map(([d, q]) => [d, mirror(q)])) }
  let T0 = 0; const t = k.map(([d]) => T0 += d);
  return { P, k, t, len: T0 };
}
const mix = (a, b, u) => a && b ? a.map((x, i) => x + (b[i] - x) * u) : u < .5 ? a : b;
function lerpPose(a, b, u) {
  const o = { p: mix(a.p, b.p, u), L: {}, R: {} }; for (const k of NUM) o[k] = a[k] + (b[k] - a[k]) * u;
  for (const s of ['L', 'R']) { for (const k of ['h', 'e', 'f']) o[s][k] = mix(a[s][k], b[s][k], u); for (const k of ['hd', 'hn', 'k']) o[s][k] = mix(a[s][k], b[s][k], u); o[s].free = a[s].hd ? b[s].hd ? 0 : u : b[s].hd ? 1 - u : 1 }
  return o;
}
function sample(A, time, half) {
  let tt = time % A.len, i = A.t.findIndex(x => tt < x); if (i < 0) i = 0;
  const a = A.k[(i + A.k.length - 1) % A.k.length][1], b = A.k[i][1], d = A.k[i][0], u = (tt - (A.t[i] - d)) / d;
  const q = lerpPose(a, b, A.P.lin ? u : u * u * (3 - 2 * u));
  return A.P.half && half ? mirror(q) : q;
}

// ---------- postać ----------
class Figure {
  constructor(sex, uni) {
    const M = MODEL, D = M[sex], n = M.n, k = .93 / D.joints[0][1];
    this.J = D.joints.map(j => v(j).multiplyScalar(k)); this.ix = Object.fromEntries(M.bones.map((b, i) => [b, i]));
    const p16 = bytes(D.pos, Int16Array), pos = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) pos[i] = p16[i] / 32767 * 2 * k;
    const g = new T.BufferGeometry(); g.setIndex(new T.BufferAttribute(bytes(M.index, Uint16Array), 1));
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.computeVertexNormals();
    const rg = bytes(M.region, Uint8Array), col = new Float32Array(n * 3), rough = new Float32Array(n), N = g.attributes.normal.array;
    // skóra jasnobrązowa u obojga; strój: biała koszulka, granatowe spodenki
    const pal = sex === 'm' ? ['#c18a60', '#2b1a11', '#f6f4ee', '#1d3557', '#efebe6', '#3b2413', '', ''] : ['#c99368', '#3a2115', '#f6f4ee', '#1d3557', '#efebe6', '#41301c', '', ''];
    const hr = bytes(M.hair, Uint8Array); g.setAttribute('aH', new T.BufferAttribute(hr, 1, true));
    const hc = this.J[this.ix.head].clone().add(v([0, .1, -.02])), eye = v(D.eye).multiplyScalar(k), mouth = v(D.mouth).multiplyScalar(k);
    g.setAttribute('aC', new T.BufferAttribute(Float32Array.from(rg, r => r === 2 ? 1 : 0), 1)); g.setAttribute('aA', new T.BufferAttribute(bytes(M.arm, Uint8Array), 1, true));
    const jy = b => this.J[this.ix[b]], cut = { value: new V(jy('spineA').y + .012, jy('thigh.L').y - (jy('thigh.L').y - jy('shin.L').y) * .5, 0) }, nk = { value: jy('neck').clone().add(v([0, .01, .015])) }, sc = { value: new T.Color(pal[3]) }, wc = { value: new T.Color(sex === 'm' ? '#ffc21f' : '#ff7a59') };
    const cs = pal.map(c => new T.Color(c)), ro = [.56, .9, .85, .8, .2, .1, .8, .5];
    for (let i = 0; i < n; i++) { const r = rg[i], c = cs[r]; col.set([c.r, c.g, c.b], i * 3); rough[i] = ro[r]; const e = r === 2 ? .003 : 0; if (e) for (let j = 0; j < 3; j++) pos[i * 3 + j] += N[i * 3 + j] * e;
      if (hr[i]) { const d = new V(pos[i * 3] - hc.x, pos[i * 3 + 1] - hc.y, pos[i * 3 + 2] - hc.z), h = hr[i] / 255, l = d.length(); d.multiplyScalar(h * (sex === 'm' ? .009 + .014 * Math.max(0, d.y / l) : .010) / l); pos[i * 3] += d.x; pos[i * 3 + 1] += d.y; pos[i * 3 + 2] += d.z } }
    const mu = bytes(M.mus, Uint8Array), A = new Uint8Array(n * 4), B = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { A.set(mu.subarray(i * 8, i * 8 + 4), i * 4); B.set(mu.subarray(i * 8 + 4, i * 8 + 8), i * 4) }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('aR', new T.BufferAttribute(rough, 1));
    g.setAttribute('mA', new T.BufferAttribute(A, 4, true)); g.setAttribute('mB', new T.BufferAttribute(B, 4, true));
    g.setAttribute('skinIndex', new T.BufferAttribute(bytes(M.si, Uint8Array), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(bytes(M.sw, Uint8Array), 4, true));
    const mat = new T.MeshPhysicalMaterial({ vertexColors: true, sheen: .25, sheenRoughness: .6, sheenColor: '#ffb48c', specularIntensity: .6 });
    mat.onBeforeCompile = s => {
      Object.assign(s.uniforms, uni, { uCut: cut, uNk: nk, uSh: sc, uWc: wc, uEye: { value: eye }, uMo: { value: mouth }, uHair: { value: new T.Color(pal[1]) } });
      s.vertexShader = 'attribute vec4 mA,mB;attribute float aR,aC,aA,aH;varying float vM,vR,vC,vA,vH;varying vec3 vP;uniform vec4 uA,uB;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=clamp(dot(mA,uA)+dot(mB,uB),0.,1.);vR=aR;vC=aC;vA=aA;vH=aH;vP=position;');
      s.fragmentShader = 'varying float vM,vR,vC,vA,vH;varying vec3 vP;uniform float uP;uniform vec3 uG,uCut,uNk,uSh,uWc,uEye,uMo,uHair;float kH;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        kH = 0.; if (vC < .5 && vP.y > uMo.y - .1) { // twarz liczona w pikselach: gładka linia włosów, brwi i usta
          float st = sin(vP.x * 900. + sin(vP.y * 260.) * 2.) * sin(vP.z * 700. + vP.y * 300.); kH = smoothstep(.40, .62, vH + st * .05);
          if (vP.z > uEye.z - .02) { float q = (abs(vP.x) - uEye.x - .002) / .021, by = vP.y - uEye.y - .0185 - .0045 * (1. - q * q) + .0015 * q; float br = (1. - smoothstep(.0014, .0034, abs(by) * (1. + .5 * max(q, 0.)))) * (1. - smoothstep(.8, 1.05, abs(q))); kH = max(kH, br * .8);
            vec2 m = vec2(vP.x / .025, (vP.y - uMo.y) / .0085); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .12, .09), .42 * (1. - smoothstep(.65, 1.05, length(m)))); }
          diffuseColor.rgb = mix(diffuseColor.rgb, uHair * (1. + .35 * st), kH); }
        if (vC > .5) { vec3 nd = (vP - uNk) * vec3(1., .82, .9); float rn = length(nd) - .098, ra = .5 - vA, rh = vP.y - uCut.y;
          if (rn < 0. || ra < 0. || rh < 0.) discard;
          if (vP.y < uCut.x) diffuseColor.rgb = uSh; if (rn < .009 || ra < .05 || rh < .01 || abs(vP.y - uCut.x) < .007) diffuseColor.rgb = uWc; }`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vR,.78,kH);').replace('#include <emissivemap_fragment>', 'float mm=smoothstep(.15,.85,vM);diffuseColor.rgb=mix(diffuseColor.rgb,uG,mm*.92);totalEmissiveRadiance+=uG*mm*uP;');
    };
    const bones = M.bones.map((b, i) => { const o = new T.Bone(); o.matrixAutoUpdate = false; return o });
    const inv = this.J.map(j => new T.Matrix4().makeTranslation(-j.x, -j.y, -j.z));
    this.mesh = new T.SkinnedMesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    const root = new T.Group(); bones.forEach(b => root.add(b)); this.mesh.add(root); this.mesh.bind(new T.Skeleton(bones, inv), new T.Matrix4());
    this.bones = bones; this.q = bones.map(() => new Q()); this.w = this.J.map(j => j.clone());
    { // buty do biegania, sztywno związane ze stopą i palcami
      const W = M.shoeW, m = W.length, P = new Float32Array(m * 6), C = new Float32Array(m * 6), I = [], si = new Uint8Array(m * 8), sw = new Float32Array(m * 8), a = new T.Color('#f4f4f1'), b2 = new T.Color(sex === 'm' ? '#ff7a1a' : '#19b5a5');
      D.shoes.forEach((b, q) => { const p = bytes(b, Int16Array); let lo = 9; for (let i = 0; i < m; i++) lo = Math.min(lo, p[i * 3 + 1]); for (let i = 0; i < m; i++) { const o = (q * m + i) * 3; for (let j = 0; j < 3; j++) P[o + j] = p[i * 3 + j] / 32767 * 2 * k; const h = (p[i * 3 + 1] - lo) / 32767 * 2, c = h < .02 ? b2 : a; C.set([c.r, c.g, c.b], o); const w = (q * m + i) * 4, S = q ? '.R' : '.L'; si[w] = this.ix['foot' + S]; si[w + 1] = this.ix['toes' + S]; sw[w] = 1 - W[i]; sw[w + 1] = W[i] } for (let i = 0; i < M.shoeT.length; i++) I.push(M.shoeT[i] + q * m) });
      const sg = new T.BufferGeometry(); sg.setIndex(I); sg.setAttribute('position', new T.BufferAttribute(P, 3)); sg.setAttribute('color', new T.BufferAttribute(C, 3)); sg.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); sg.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); sg.computeVertexNormals();
      const sm = new T.SkinnedMesh(sg, new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: T.DoubleSide })); sm.frustumCulled = false; sm.castShadow = sm.receiveShadow = true; sm.bind(this.mesh.skeleton, new T.Matrix4()); this.mesh.add(sm); this.mesh.position.y = .012;
    }
    if (sex === 'f') { const hm = new T.MeshStandardMaterial({ color: pal[1], roughness: .85 }), h = this.J[this.ix.head]; for (const [r, x, y, z, sy] of [[.05, 0, .16, -.135, 1], [.028, 0, .15, -.1, 1]]) { const b = new T.Mesh(new T.SphereGeometry(r, 24, 16), hm); b.position.set(x, y, z); b.castShadow = true; bones[this.ix.head].add(b) } }
    const pn = v(D.palm); this.rest = {};
    for (const s of ['L', 'R']) {
      const j = b => this.J[this.ix[b + '.' + s]], S = j('uarm'), E = j('farm'), W = j('hand'), H = j('thigh'), K = j('shin'), F = j('foot');
      const u = W.clone().sub(S).normalize(), pole = E.clone().sub(S); pole.addScaledVector(u, -pole.dot(u)).normalize();
      const na = new V().crossVectors(pole, u).normalize(), nl = new V().crossVectors(Z, F.clone().sub(H).normalize()).normalize();
      const palm = pn.clone(); if (s === 'R') palm.x *= -1; const hd = j('fing1').clone().sub(W).normalize(); palm.addScaledVector(hd, -palm.dot(hd)).normalize();
      this.rest[s] = { d1: E.clone().sub(S).normalize(), l1: E.distanceTo(S), d2: W.clone().sub(E).normalize(), l2: W.distanceTo(E), na, k1: K.clone().sub(H).normalize(), m1: K.distanceTo(H), k2: F.clone().sub(K).normalize(), m2: F.distanceTo(K), nl, hd, palm };
      const R = this.rest[s]; R.fa1 = frame(R.d1, na).invert(); R.fa2 = frame(R.d2, na).invert(); R.fl1 = frame(R.k1, nl).invert(); R.fl2 = frame(R.k2, nl).invert(); R.fh = frame(hd, palm).invert(); R.curl = new V().crossVectors(hd, palm).normalize();
    }
  }
  set(name, parent, q) {
    const i = this.ix[name], p = this.ix[parent];
    if (parent) this.w[i].copy(this.J[i]).sub(this.J[p]).applyQuaternion(this.q[p]).add(this.w[p]);
    this.q[i].copy(q); return this.w[i];
  }
  ik(S, tgt, l1, l2, pole) { // zwraca kierunki obu kości i normalną płaszczyzny zgięcia
    const u = tgt.clone().sub(S); let D = u.length(); u.normalize(); D = clamp(D, Math.abs(l1 - l2) + .02, (l1 + l2) * .9995);
    const k = pole.clone().addScaledVector(u, -pole.dot(u)); if (k.lengthSq() < 1e-5) k.set(.01, .1, 1).addScaledVector(u, -u.z); k.normalize();
    const a = (D * D + l1 * l1 - l2 * l2) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const d1 = u.clone().multiplyScalar(a).addScaledVector(k, h).normalize(), d2 = u.clone().multiplyScalar(D - a).addScaledVector(k, -h).normalize();
    return { d1, d2, n: new V().crossVectors(k, u).normalize() };
  }
  pose(o) {
    const q0 = aa(Y, o.w).multiply(aa(X, o.a)).multiply(aa(Y, o.t)).multiply(aa(Z, o.l));
    this.w[0].set(...o.p); this.q[0].copy(q0);
    const bend = f => q0.clone().multiply(aa(X, o.c * f)).multiply(aa(Y, o.ct * f)).multiply(aa(Z, o.cl * f)), qc = bend(1);
    this.set('spineA', 'root', bend(.33)); this.set('spineB', 'spineA', bend(.66)); this.set('chest', 'spineB', qc);
    this.set('neck', 'chest', qc.clone().multiply(aa(X, o.n * .5)).multiply(aa(Z, o.nl * .5))); this.set('head', 'neck', qc.clone().multiply(aa(X, o.n)).multiply(aa(Z, o.nl)));
    for (const s of ['L', 'R']) {
      const A = o[s], R = this.rest[s], x = s === 'L' ? 1 : -1, n = b => b + '.' + s, tgt = v(A.h); tgt.y -= .012; // figura stoi wyżej o grubość podeszwy
     
      // obojczyk unosi się razem z ramieniem
      const S0 = this.set(n('clav'), 'chest', qc), sh0 = this.J[this.ix[n('uarm')]].clone().sub(this.J[this.ix.chest]).applyQuaternion(qc).add(this.w[this.ix.chest]);
      const loc = tgt.clone().sub(sh0).normalize().applyQuaternion(qc.clone().invert()), up = clamp(loc.y, -.3, 1), fw = clamp(loc.z, -.6, 1) * (1 - Math.max(0, up));
      const qk = qc.clone().multiply(aa(Z, x * (up > 0 ? up * 24 : up * 8))).multiply(aa(Y, -x * fw * 14)); this.set(n('clav'), 'chest', qk);
      const S = this.set(n('uarm'), n('clav'), qk), a = this.ik(S, tgt, R.l1, R.l2, v(A.e));
      const full = frame(a.d1, a.n).multiply(R.fa1), sw = new Q().setFromUnitVectors(R.d1.clone().applyQuaternion(qk), a.d1).multiply(qk);
      this.q[this.ix[n('uarm')]].copy(sw).slerp(full, .45);
      const u2 = this.ix[n('uarm2')]; this.w[u2].copy(S).addScaledVector(a.d1, this.J[u2].distanceTo(this.J[this.ix[n('uarm')]])); this.q[u2].copy(full);
      const fi = this.ix[n('farm')], qf = frame(a.d2, a.n).multiply(R.fa2); this.w[fi].copy(S).addScaledVector(a.d1, R.l1);
      let qh = qf.clone();
      if (A.hd && A.hn) { const q = frame(v(A.hd).normalize(), v(A.hn).normalize()).multiply(R.fh); A.free ? q.slerp(qf, A.free) : 0; qh = q }
      const p0 = R.palm.clone().applyQuaternion(qf), p1 = R.palm.clone().applyQuaternion(qh); p0.addScaledVector(a.d2, -p0.dot(a.d2)).normalize(); p1.addScaledVector(a.d2, -p1.dot(a.d2)).normalize();
      let ph = Math.atan2(new V().crossVectors(p0, p1).dot(a.d2), p0.dot(p1)); if (!isFinite(ph)) ph = 0;
      const tw = f => new Q().setFromAxisAngle(a.d2, ph * f).multiply(qf);
      this.q[fi].copy(tw(.15)); const f2 = this.ix[n('farm2')]; this.w[f2].copy(this.w[fi]).addScaledVector(a.d2, this.J[f2].distanceTo(this.J[fi])); this.q[f2].copy(tw(.65));
      const hi = this.ix[n('hand')]; this.w[hi].copy(this.w[fi]).addScaledVector(a.d2, R.l2); this.q[hi].copy(qh);
      const gr = A.hd ? o.grip : .22, cu = d => new Q().setFromAxisAngle(R.curl, d * rad);
      this.set(n('fing1'), n('hand'), qh.clone().multiply(cu(gr * 75))); this.set(n('fing2'), n('fing1'), qh.clone().multiply(cu(gr * 165)));
      // noga
      const H = this.set(n('thigh'), 'root', q0), f = A.f, pole = A.k ? v(A.k) : new V(x * .12, 0, 1).applyQuaternion(q0), b = this.ik(H, v(f), R.m1, R.m2, pole);
      this.q[this.ix[n('thigh')]].copy(frame(b.d1, b.n).multiply(R.fl1));
      const ki = this.ix[n('shin')]; this.w[ki].copy(H).addScaledVector(b.d1, R.m1); this.q[ki].copy(frame(b.d2, b.n).multiply(R.fl2));
      const ai = this.ix[n('foot')], qF = aa(Y, f[4]).multiply(aa(X, f[3])); this.w[ai].copy(this.w[ki]).addScaledVector(b.d2, R.m2); this.q[ai].copy(qF);
      const ball = f[1] + v([0, -.04, .15]).applyQuaternion(qF).y; const toe = f[3] > 15 && f[3] < 100 && ball < .09 ? -Math.min(f[3], 62) * clamp((.09 - ball) / .04, 0, 1) : 0;
      this.set(n('toes'), n('foot'), qF.clone().multiply(aa(X, toe)));
    }
    this.bones.forEach((b, i) => { b.matrix.compose(this.w[i], this.q[i], ONE); b.matrixWorldNeedsUpdate = true });
  }
}
const ONE = new V(1, 1, 1);

// ---------- scena ----------
const TEMPO = 2; // tempo ruchu postaci; czas ćwiczenia (30 s) się nie zmienia
export class Stage {
  constructor(canvas) {
    this.c = canvas; this.uni = { uA: { value: new T.Vector4() }, uB: { value: new T.Vector4() }, uP: { value: 0 }, uG: { value: new T.Color('#b8001a') } };
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setPixelRatio(1);
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(32, 1, .1, 400);
    // bufor 16-bitowy (half float) na kanał + wygładzanie MSAA
    this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 });
    this.post = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { t: { value: this.rt.texture } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor.rgb+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/255.;}' }));
    this.post.frustumCulled = false; this.ps = new T.Scene(); this.ps.add(this.post); this.pc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = .8;
    this.hemi = new T.HemisphereLight('#ffffff', '#b5533c', 1.5); this.sun = new T.DirectionalLight('#fff1dc', 3.6); this.rim = new T.DirectionalLight('#9fd8ff', 1.8);
    this.sun.position.set(2.4, 5, 3.2); this.rim.position.set(-3, 3, -4); this.sun.castShadow = true; Object.assign(this.sun.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -2.2, near: 1, far: 12 }); this.sun.shadow.radius = 5; this.sun.shadow.normalBias = .012;
    this.scene.add(this.hemi, this.sun, this.rim); this.floor(); this.props = {}; this.makeProps();
    this.az = .7; this.el = .16; this.zoom = 1; this.uaz = 0; this.uel = 0; this.ctr = new V(0, .9, 0); this.dist = 5; this.time = 0; this.speed = 1; this.half = false; this.quality = 'auto'; this.scale = 1; this.asp = 1; this.lo = .14; this.lf = 0; this.box = new T.Box3(new V(-.5, 0, -.5), new V(.5, 1.8, .5)); this.az0 = .62; this.el0 = .13; this.ft = 16; this.on = true;
    this.figs = {}; this.setSex('m'); this.setTheme(false); this.size(); this.show('march', true);
    this.drag(); new ResizeObserver(() => this.size()).observe(canvas.parentElement); this.size();
    matchMedia?.(`(resolution:${devicePixelRatio}dppx)`).addEventListener?.('change', () => this.size());
    this.last = performance.now(); const loop = t => { requestAnimationFrame(loop); if (this.on && !document.hidden && this.w > 2) this.tick(t); else this.last = t }; if (!Stage.manual) requestAnimationFrame(loop);
  }
  floor() {
    // tartan z liniami torów
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 1024);
    const im = g.getImageData(0, 0, 1024, 1024), d = im.data; let s = 7; for (let i = 0; i < d.length; i += 4) { s = (s * 16807) % 2147483647; const k = 205 + (s % 50); d[i] = d[i + 1] = d[i + 2] = k } g.putImageData(im, 0, 0);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(16, 16); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    this.gm = new T.MeshStandardMaterial({ map: t, roughness: .95, bumpMap: t, bumpScale: .6 }); t.repeat.set(1, 1);
    this.stadium();
    const sh = new T.Shape(), w = .42, h = 1.12, r = .05; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
    this.mat = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: false }), new T.MeshStandardMaterial({ color: '#1d3557', roughness: .85 })); this.mat.rotation.x = -Math.PI / 2; this.mat.position.y = .001; this.mat.receiveShadow = true; this.scene.add(this.mat);
  }
  // stadion lekkoatletyczny w skali 1:1: owal 400 m, 8 torów po 1,22 m, murawa, trybuny z publicznością, maszty
  stadium() {
    const L = 42.2, cx = -(36.5 + 4.27), N = 40, g = this.std = new T.Group(); g.position.x = cx; this.scene.add(g);
    const oval = r => { const q = []; for (let i = 0; i <= N; i++) { const a = Math.PI * i / N; q.push([r * Math.cos(a), L + r * Math.sin(a)]) } for (let i = 0; i <= N; i++) { const a = Math.PI + Math.PI * i / N; q.push([r * Math.cos(a), -L + r * Math.sin(a)]) } q.push(q[0]); return q };
    const band = (r1, y1, r2, y2, mat, us = .1, seg) => { const A = oval(r1), B = oval(r2), P = [], U = [], I = []; let d = 0; A.forEach((a, i) => { if (i) d += Math.hypot(B[i][0] - B[i - 1][0], B[i][1] - B[i - 1][1]); P.push(a[0], y1, a[1], B[i][0], y2, B[i][1]); U.push(d * us, 0, d * us, 1); if (i) { const k = i * 2; I.push(k - 2, k, k - 1, k - 1, k, k + 1) } }); const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('uv', new T.BufferAttribute(new Float32Array(U), 2)); G.setIndex(I); G.computeVertexNormals(); const m = new T.Mesh(G, mat); g.add(m); return m };
    const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.wrapS = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }; let sd = 11; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647, ds = T.DoubleSide;
    this.gm.side = ds; this.lm = new T.MeshStandardMaterial({ color: '#f7f3ea', roughness: .9, side: ds, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const tr = band(36.5, 0, 46.26, 0, this.gm), tp = tr.geometry.attributes.position, tu = tr.geometry.attributes.uv; tr.receiveShadow = true; for (let i = 0; i < tp.count; i++) tu.setXY(i, tp.getX(i) / 1.55, tp.getZ(i) / 1.55); for (let i = 0; i <= 8; i++) band(36.5 + i * 1.22 - .025, .004, 36.5 + i * 1.22 + .025, .004, this.lm).receiveShadow = true;
    const gt = tex(64, 256, c => { for (let i = 0; i < 2; i++) { c.fillStyle = i ? '#4a7f3b' : '#558c45'; c.fillRect(i * 32, 0, 32, 256) } }); gt.wrapT = T.RepeatWrapping; this.grass = new T.MeshStandardMaterial({ map: gt, roughness: 1, side: ds }); const sh = new T.Shape(oval(36.4).map(p => new T.Vector2(p[0], p[1]))), gg = new T.ShapeGeometry(sh), gu = gg.attributes.uv; for (let i = 0; i < gu.count; i++) gu.setXY(i, gu.getY(i) / 12, 0); const gr = new T.Mesh(gg, this.grass); gr.rotation.x = Math.PI / 2; gr.position.y = -.005; g.add(gr);
    this.apron = new T.MeshStandardMaterial({ color: '#8fa3ad', roughness: 1, side: ds }); band(46.26, -.004, 53, -.004, this.apron);
    // bandy reklamowe bez napisów i prawdziwych znaków
    const bt = tex(512, 32, c => { ['#1d3557', '#ffc21f', '#2a7fb8', '#f4f1e8'].forEach((q, i) => { c.fillStyle = q; c.fillRect(i * 128, 0, 128, 32) }) }); band(53, 0, 53, 1.1, new T.MeshBasicMaterial({ map: bt, side: ds }), .04);
    const crowd = (rows, seat) => tex(1024, 256, c => { c.fillStyle = seat; c.fillRect(0, 0, 1024, 256); const h = 256 / rows, C = ['#e8e2d6', '#d8b08c', '#2f4a6d', '#c9423a', '#e9c64a', '#5f9ec4', '#f7f7f4', '#4c4c55', '#7fae6a', '#b98a6a']; for (let y = 0; y < rows; y++) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, y * h + h * .82, 1024, h * .18); for (let x = 0; x < 1024; x += 9) { if (x % 256 < 12 || rn() < .14) continue; c.fillStyle = C[rn() * C.length | 0]; c.fillRect(x + 1, y * h + h * .34, 7, h * .5); c.fillStyle = ['#e0b48f', '#a9744f', '#6b452e', '#caa07a'][rn() * 4 | 0]; c.beginPath(); c.arc(x + 4.5, y * h + h * .24, h * .16, 0, 7); c.fill() } } });
    this.far = []; const B = (o) => { const m = new T.MeshBasicMaterial({ side: ds, ...o }); this.far.push(m); return m };
    band(53.4, 1.2, 68, 9.5, B({ map: crowd(14, '#33506f') }), .03); band(68, 9.5, 68, 12.6, B({ color: '#dfe5e8' })); band(68, 12.6, 82, 24.5, B({ map: crowd(16, '#3f6284') }), .026); band(82, 24.5, 84, 33, B({ color: '#c9d3d8' })); band(84, 33, 63, 30.5, B({ color: '#f3f5f5' })); band(63, 30.5, 63, 31.6, B({ color: '#ffffff' }));
    this.lamps = new T.MeshBasicMaterial({ color: '#ffffff' }); for (const [r, z] of [[62.6, -60], [62.6, -25], [62.6, 10], [-62.6, -55], [-62.6, -20], [-62.6, 15]]) { const m = new T.Mesh(new T.BoxGeometry(.4, .9, 14), this.lamps); m.position.set(r, 30, z * .7); g.add(m) }
    // numery torów i linia startu
    const F = i => tex(128, 160, c => { c.fillStyle = '#f7f3ea'; c.font = '800 150px SofiaC,Arial Narrow,sans-serif'; c.textAlign = 'center'; c.fillText(i, 64, 134) }); const flat = (w, h, x, z, m) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), m); p.rotation.x = -Math.PI / 2; p.position.set(x, .006, z); p.receiveShadow = true; g.add(p) };
    const paint = () => { for (let i = 1; i <= 8; i++) { const t = F(i); t.wrapS = T.ClampToEdgeWrapping; flat(.62, .8, 36.5 + (i - .5) * 1.22, -2.35, new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })) } }; document.fonts?.load ? document.fonts.load('800 150px SofiaC').then(paint, paint) : paint(); flat(9.76, .06, 41.38, -1.75, this.lm);
  }
  makeProps() {
    const steel = new T.MeshStandardMaterial({ color: '#ffc21f', roughness: .45, metalness: .25 }), wood = new T.MeshStandardMaterial({ color: '#e9b872', roughness: .6 }), dark = new T.MeshStandardMaterial({ color: '#28354a', roughness: .5 });
    const cyl = (g, a, b, rr, mt) => { const A = v(a), B = v(b), m = new T.Mesh(new T.CylinderGeometry(rr, rr, A.distanceTo(B), 24), mt); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(Y, B.sub(A).normalize()); m.castShadow = m.receiveShadow = true; g.add(m) };
    const box = (g, s, p, mt) => { const m = new T.Mesh(new T.BoxGeometry(...s), mt); m.position.set(...p); m.castShadow = m.receiveShadow = true; g.add(m) };
    const rig = (y, z, x) => { const g = new T.Group(); cyl(g, [-x, y, z], [x, y, z], .017, steel); for (const s of [-x, x]) { cyl(g, [s, 0, z], [s, y + .06, z], .035, dark); box(g, [.16, .02, .5], [s, .01, z], dark) } return g };
    this.props.bar = rig(2.27, .02, .85); this.props.low = rig(1.03, -.05, .72);
    let g = this.props.chair = new T.Group(); box(g, [.5, .045, .44], [0, .49, -.36], wood); for (const [x, z] of [[-.21, -.18], [.21, -.18], [-.21, -.54], [.21, -.54]]) cyl(g, [x, 0, z], [x, .48, z], .018, dark); for (const x of [-.21, .21]) cyl(g, [x, .48, -.55], [x, .95, -.62], .016, dark); box(g, [.48, .2, .03], [0, .86, -.61], wood);
    g = this.props.par = new T.Group(); for (const x of [-.26, .26]) { cyl(g, [x, .25, -.2], [x, .25, .36], .02, steel); for (const z of [-.14, .3]) { cyl(g, [x, 0, z], [x, .25, z], .016, dark); cyl(g, [x - .13, .015, z], [x + .13, .015, z], .015, dark) } }
    for (const k in this.props) { this.props[k].visible = false; this.scene.add(this.props[k]) }
    // sprzęt trzymany w dłoniach: ciężarki, gryf z małymi obciążeniami, sznur
    const K = this.kits = { db: new T.Group(), bb: new T.Group(), rope: new T.Group() }, chrome = new T.MeshStandardMaterial({ color: '#d5dade', roughness: .3, metalness: .6 }), rubber = new T.MeshStandardMaterial({ color: '#22272e', roughness: .75 }), acc = new T.MeshStandardMaterial({ color: '#ffc21f', roughness: .5 });
    const rod = (g, r, l, x, mt) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, l, 28), mt); m.rotation.z = Math.PI / 2; m.position.x = x; m.castShadow = m.receiveShadow = true; g.add(m) };
    for (let i = 0; i < 2; i++) { const g = new T.Group(); rod(g, .014, .17, 0, chrome); for (const s of [-1, 1]) { rod(g, .052, .055, s * .095, rubber); rod(g, .034, .012, s * .128, acc) } K.db.add(g) }
    rod(K.bb, .014, 1.9, 0, chrome); for (const s of [-1, 1]) { rod(K.bb, .112, .03, s * .8, rubber); rod(K.bb, .07, .034, s * .8, acc); rod(K.bb, .024, .03, s * .84, chrome) }
    for (let i = 0; i < 2; i++) { const g = new T.Group(); rod(g, .015, .15, 0, acc); K.rope.add(g) }
    const n = 49, rg = this.rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 6 * 3), 3)); const I = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < 6; j++) { const a = i * 6 + j, b = i * 6 + (j + 1) % 6; I.push(a, a + 6, b, b, a + 6, b + 6) } rg.setIndex(I); const rm = new T.Mesh(rg, new T.MeshStandardMaterial({ color: '#ffd23d', roughness: .55, side: T.DoubleSide })); rm.frustumCulled = false; rm.castShadow = true; K.rope.add(rm);
    for (const k in K) { K[k].visible = false; this.scene.add(K[k]) }
  }
  hold() { // ustawia sprzęt w dłoniach po każdej klatce ruchu
    const k = this.A.P.kit; if (!k) return; const f = this.fig, G = this.kits[k], P = ['L', 'R'].map(s => { const i = f.ix['hand.' + s], R = f.rest[s], q = f.q[i]; return { p: f.w[i].clone().addScaledVector(R.hd.clone().applyQuaternion(q), .085).addScaledVector(R.palm.clone().applyQuaternion(q), .035).add(new V(0, .012, 0)), x: R.curl.clone().applyQuaternion(q) } });
    if (k === 'db') P.forEach((h, i) => { G.children[i].position.copy(h.p); G.children[i].quaternion.setFromUnitVectors(X, h.x) });
    else if (k === 'bb') { G.position.copy(P[0].p).add(P[1].p).multiplyScalar(.5); G.quaternion.setFromUnitVectors(X, P[0].p.clone().sub(P[1].p).normalize()) }
    else { // sznur: jeden obrót na skok, pod stopami dokładnie w najwyższym punkcie skoku
      const A = this.A, per = A.k[0][0] + A.k[1][0], ph = Math.PI + 2 * Math.PI * (this.time - A.k[0][0]) / per, dir = new V(0, Math.cos(ph), Math.sin(ph)), c = P[0].p.clone().add(P[1].p).multiplyScalar(.5), r = dir.y < 0 ? c.y - .03 : 1.12, L = [], n = 49;
      P.forEach((h, i) => { const s = i ? -1 : 1; G.children[i].position.copy(h.p); G.children[i].quaternion.setFromUnitVectors(X, new V(s, 0, 0).addScaledVector(dir, .35).normalize()); h.e = h.p.clone().add(new V(s * .07, 0, 0)) });
      const rr = dir.y < 0 ? r * -dir.y * -dir.y + 1.02 * (1 - dir.y * dir.y) : 1.02 + .1 * dir.y; for (let i = 0; i < n; i++) { const u = i / (n - 1), w = Math.pow(Math.sin(Math.PI * u), .62), bulge = Math.sin(2 * Math.PI * u) * .1; const p = P[0].e.clone().lerp(P[1].e, u); p.x += bulge; p.addScaledVector(dir, rr * w); p.y = Math.max(p.y, .018); L.push(p) }
      const a = this.rg.attributes.position, t = new V(), n1 = new V(), n2 = new V(); for (let i = 0; i < n; i++) { t.copy(L[Math.min(n - 1, i + 1)]).sub(L[Math.max(0, i - 1)]).normalize(); n1.set(0, 0, 1).addScaledVector(t, -t.z).normalize(); n2.crossVectors(t, n1); for (let j = 0; j < 6; j++) { const q = j * Math.PI / 3, x = Math.cos(q) * .009, y = Math.sin(q) * .009; a.setXYZ(i * 6 + j, L[i].x + n1.x * x + n2.x * y, L[i].y + n1.y * x + n2.y * y, L[i].z + n1.z * x + n2.z * y) } } a.needsUpdate = true; this.rg.computeVertexNormals();
    }
  }
  setSex(s) { if (this.fig) this.scene.remove(this.fig.mesh); this.fig = this.figs[s] ||= new Figure(s, this.uni); this.scene.add(this.fig.mesh) }
  setTheme(dark) {
    const sky = new T.Color(dark ? '#16243d' : '#a9dbe8'), lo = new T.Color(dark ? '#33405c' : '#f3efe2'); this.scene.fog = new T.Fog(lo, 45, 330);
    const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), G = g.createLinearGradient(0, 0, 0, 256); G.addColorStop(0, '#' + sky.getHexString()); G.addColorStop(.62, '#' + lo.getHexString()); g.fillStyle = G; g.fillRect(0, 0, 4, 256);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; this.scene.background = t; this.gm.color.set(dark ? '#8a3d2a' : '#c4573c'); this.far.forEach(m => { m.userData.c ||= m.color.clone(); m.color.copy(m.userData.c).multiplyScalar(dark ? .34 : .92) }); this.lamps.color.setScalar(dark ? 6 : 1.4); this.hemi.intensity = dark ? .9 : 1.7; this.sun.intensity = dark ? 2.8 : 3.4; this.rim.intensity = dark ? 3.2 : 1.6;
  }
  setMuscles(m) { const a = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m.includes(i) ? m.indexOf(i) ? .75 : 1 : 0); this.uni.uA.value.set(...a.slice(0, 4)); this.uni.uB.value.set(...a.slice(4)) }
  show(id, now) {
    if (id === this.id && !now) return; const A = build(id); this.prev = now || !this.cur ? null : { q: this.cur, t: 0 }; this.A = A; this.id = id; this.time = 0; this.half = false;
    for (const k in this.props) this.props[k].visible = k === A.P.prop; for (const k in this.kits) this.kits[k].visible = k === A.P.kit;
    // kadr: ramka obejmująca wszystkie klatki ruchu
    const b = new T.Box3(), f = this.fig; for (const [, q] of A.k) { f.pose(q); f.w.forEach(w => b.expandByPoint(w)) } b.expandByScalar(.09); b.min.y = Math.max(0, b.min.y - .04);
    if (A.P.prop === 'bar') { b.max.y = Math.max(b.max.y, 2.36) } if (A.P.prop === 'low') b.expandByPoint(new V(.78, 1.1, 0)).expandByPoint(new V(-.78, 1.1, 0)); if (A.P.prop === 'chair') b.expandByPoint(new V(0, .98, -.65));
    if (A.P.kit === 'rope') b.expandByPoint(new V(.6, 2.12, .3)).expandByPoint(new V(-.6, 0, -.3)); if (A.P.kit === 'bb') b.expandByVector(new V(.32, .02, 0));
    this.box = b; const s = b.getSize(new V()); this.lying = s.z > s.y * 1.05; this.az0 = this.lying ? 1.02 : .62; this.el0 = this.lying ? .3 : .13;
    this.mat.visible = !['low'].includes(A.P.prop); this.mat.position.z = this.lying ? (b.min.z + b.max.z) / 2 : 0; if (now) { this.fit(); this.az = this.taz; this.el = this.tel; this.ctr.copy(this.tc); this.dist = this.td }
  }
  fit() {
    // dopasuj kamerę do proporcji ekranu (9:16, 16:9 i każdych innych)
    let az = this.az0; const as = this.asp * (1 - this.lf) / (1 - this.lo); if (this.lying) az = as < .8 ? .5 : as < 1.2 ? .8 : 1.1;
    this.taz = az + this.uaz; this.tel = clamp(this.el0 + this.uel, -.02, 1.3); const c = this.tc = this.box.getCenter(new V()), b = this.box;
    const dir = new V(Math.sin(this.taz) * Math.cos(this.tel), Math.sin(this.tel), Math.cos(this.taz) * Math.cos(this.tel)), rt = new V(Math.cos(this.taz), 0, -Math.sin(this.taz)), up = new V().crossVectors(dir, rt), tv = Math.tan(this.cam.fov * rad / 2), th = tv * this.asp; let d = 0; const fh = .92 * (1 - this.lo), fw = .94 * (1 - this.lf);
    for (let i = 0; i < 8; i++) { const p = new V(i & 1 ? b.min.x : b.max.x, i & 2 ? b.min.y : b.max.y, i & 4 ? b.min.z : b.max.z).sub(c), z = p.dot(dir); d = Math.max(d, z + Math.abs(p.dot(rt)) / (th * fw), z + Math.abs(p.dot(up)) / (tv * fh)) }
    this.td = d * this.zoom;
  }
  size() {
    const e = this.c.parentElement, w = this.w = e.clientWidth, h = this.h = e.clientHeight; if (w < 2 || h < 2) return;
    const dpr = devicePixelRatio || 1, long = Math.max(w, h), max = this.r.capabilities.maxTextureSize;
    const target = this.quality === 'uhd' ? 3840 / long : this.quality === 'hd' ? Math.min(dpr, 1280 / long) : Math.min(dpr, 2.5) * this.scale;
    const pr = Math.min(target, 3840 / long, max / long), W = Math.max(2, Math.round(w * pr)), H = Math.max(2, Math.round(h * pr));
    this.asp = w / h; this.cam.aspect = this.asp; this.view();
    if (W !== this.W || H !== this.H) { this.W = W; this.H = H; this.r.setSize(W, H, false); this.rt.setSize(W, H); const sm = this.quality === 'uhd' ? 4096 : 2048; if (this.sun.shadow.mapSize.x !== sm) { this.sun.shadow.mapSize.set(sm, sm); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null } }
    this.fit(); this.onsize?.();
  }
  // część ekranu zasłonięta panelem: postać przesuwa się na wolne miejsce
  cover(lo, lf) { this.lo = lo; this.lf = lf; this.fit(); this.view() }
  view() { const w = this.w || 1, h = this.h || 1; this.cam.setViewOffset(w, h, -w * this.lf / 2, h * this.lo / 2, w, h) }
  setQuality(q) { this.quality = q; this.scale = 1; this.size() }
  tick(t) {
    const raw = Math.max(0, t - this.last), dt = Math.min(.15, raw / 1000); this.last = t; // do 0,15 s, żeby na wolnym telefonie ruch nie zwalniał
    if (this.quality === 'auto' && raw < 200) { this.ft += (raw - this.ft) * .05; this.fc = (this.fc || 0) + 1; if (this.fc > 90) { const s = this.scale; if (this.ft > 27) this.scale = Math.max(.45, s * .82); else if (this.ft < 14 && s < 1 && !this.dropped) this.scale = Math.min(1, s * 1.12); if (this.scale < s) this.dropped = true; if (s !== this.scale) this.size(); this.fc = 0 } }
    this.step(dt); this.render();
  }
  step(dt) {
    this.time += dt * this.speed * TEMPO; let q = sample(this.A, this.time, this.half);
    if (this.prev) { const u = (this.prev.t += dt) / .7; if (u >= 1) this.prev = null; else q = lerpPose(this.prev.q, q, u * u * (3 - 2 * u)) }
    this.cur = q; this.fig.pose(q); this.hold(); this.uni.uP.value = .05 + .05 * Math.sin(performance.now() / 380);
    this.fit(); const k = 1 - Math.exp(-dt * 5); this.az += (this.taz - this.az) * k; this.el += (this.tel - this.el) * k; this.dist += (this.td - this.dist) * k; this.ctr.lerp(this.tc, k);
  }
  render() {
    const c = this.ctr, d = this.dist; this.cam.position.set(c.x + d * Math.sin(this.az) * Math.cos(this.el), Math.max(.06, c.y + d * Math.sin(this.el)), c.z + d * Math.cos(this.az) * Math.cos(this.el)); this.cam.lookAt(c);
    this.r.setRenderTarget(this.rt); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); this.r.render(this.ps, this.pc);
  }
  drag() {
    const c = this.c, P = new Map(); let pd = 0;
    c.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); pd = 0 });
    c.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { this.uaz -= (e.clientX - p[0]) * .008; this.uel = clamp(this.uel + (e.clientY - p[1]) * .005, -.3, 1.1) } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) this.zoom = clamp(this.zoom * pd / d, .45, 1.6); pd = d } });
    for (const k of ['pointerup', 'pointercancel']) c.addEventListener(k, e => { P.delete(e.pointerId); pd = 0 });
    c.addEventListener('wheel', e => { e.preventDefault(); this.zoom = clamp(this.zoom * Math.exp(e.deltaY * .001), .45, 1.6) }, { passive: false }); c.addEventListener('dblclick', () => { this.uaz = this.uel = 0; this.zoom = 1 });
  }
}
