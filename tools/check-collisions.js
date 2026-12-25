// Cruces entre partes del cuerpo en cada fase: lista las que se meten más de 3 cm una en otra.
// Uso: node tools/check-collisions.js [id ...]. Aproxima el cuerpo con cápsulas y esferas.
const THREE = require('three'); const T = require('../src/rig.js');
const rig = T.build(THREE, null), J = rig.J, LIM = 0.03;
const W = n => J[n].getWorldPosition(new THREE.Vector3());
const up = (n, d) => J[n].localToWorld(new THREE.Vector3(0, d, 0));
// Partes: [nombre, punto a, punto b, radio]
function parts() {
  const o = [['pelvis', W('pelvis'), W('pelvis'), 0.1], ['abdomen', up('sp1', 0.13), up('sp1', 0.13), 0.095], ['tórax', up('sp2', 0.1), up('sp2', 0.2), 0.105], ['cabeza', W('head'), W('head'), 0.09]];
  for (const s of ['L', 'R']) {
    o.push(['muslo' + s, W('hip' + s), W('kn' + s), 0.058], ['pierna' + s, W('kn' + s), W('an' + s), 0.04], ['pie' + s, W('an' + s), W('toe' + s), 0.03]);
    o.push(['brazo' + s, W('sh' + s), W('el' + s), 0.04], ['antebrazo' + s, W('el' + s), W('hand' + s), 0.03], ['mano' + s, W('hand' + s), W('hand' + s), 0.035]);
  }
  return o;
}
// Partes vecinas o que se tocan de forma natural: no cuentan
const skip = new Set(['pelvis|abdomen', 'abdomen|tórax', 'tórax|cabeza', 'pelvis|tórax', 'musloL|musloR']);
for (const s of ['L', 'R']) for (const p of ['pelvis|muslo' + s, 'abdomen|muslo' + s, 'muslo' + s + '|pierna' + s, 'pierna' + s + '|pie' + s, 'tórax|brazo' + s, 'brazo' + s + '|antebrazo' + s, 'antebrazo' + s + '|mano' + s, 'brazo' + s + '|mano' + s, 'cabeza|brazo' + s]) skip.add(p);
// Distancia mínima entre dos segmentos
function segDist(p1, q1, p2, q2) {
  const d1 = q1.clone().sub(p1), d2 = q2.clone().sub(p2), r = p1.clone().sub(p2), a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r);
  let s = 0, t = 0;
  if (a > 1e-9 && e > 1e-9) { const b = d1.dot(d2), c = d1.dot(r), den = a * e - b * b; s = den > 1e-9 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); } }
  else if (a > 1e-9) s = Math.min(1, Math.max(0, -d1.dot(r) / a));
  else if (e > 1e-9) t = Math.min(1, Math.max(0, f / e));
  return p1.clone().addScaledVector(d1, s).distanceTo(p2.clone().addScaledVector(d2, t));
}
const ids = process.argv.slice(2);
for (const ex of T.EX) {
  if (ids.length && !ids.includes(ex.id)) continue;
  for (const k of ex.keys) {
    T.apply(THREE, rig, k.p); T.settle(THREE, rig, ex.anchor, null, ex.ground);
    const ps = parts(), hits = [];
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      if (skip.has(ps[i][0] + '|' + ps[j][0])) continue;
      const pen = ps[i][3] + ps[j][3] - segDist(ps[i][1], ps[i][2], ps[j][1], ps[j][2]);
      if (pen > LIM) hits.push(`${ps[i][0]}×${ps[j][0]} ${(pen * 100).toFixed(0)} cm`);
    }
    if (hits.length) console.log(`${ex.id} · ${k.lab}: ${hits.join(', ')}`);
  }
}
