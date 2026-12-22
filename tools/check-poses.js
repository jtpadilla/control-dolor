// Alturas (y) y posiciones (z/x) de puntos clave en cada fase. Uso: node tools/check-poses.js
const THREE=require('three');const T=require('../src/rig.js');
const rig=T.build(THREE,null);const v=new THREE.Vector3();
const names=['head','t12','pelvis','handL','handR','elbL','elbR','kneeL','kneeR','heelL','heelR','toeL','toeR'];
for(const ex of T.EX){console.log('== '+ex.id);for(const k of ex.keys){T.apply(THREE,rig,k.p);T.settle(THREE,rig,ex.anchor,null,ex.ground);
 console.log(' '+k.lab.padEnd(26)+names.map(n=>{rig.J[n].getWorldPosition(v);return n+':'+v.y.toFixed(2)+'/'+v.z.toFixed(2)+'/'+v.x.toFixed(2)}).join(' '));}}
