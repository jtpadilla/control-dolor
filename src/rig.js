// Monigote articulado y ejercicios para la rutina T12.
// Convenciones (grados): el monigote mira a +z, su izquierda es +x, arriba +y.
// sp1/sp2/neck: [flexión, inclinación lateral a la izquierda, giro a la izquierda]
// sh: [flexión, abducción, abducción horizontal]; hip: [flexión, abducción, giro]
// el: flexión de codo; kn: flexión de rodilla; ft: flexión plantar
(function (G) {
  const D = Math.PI / 180;
  const L = { sp1: 0.24, sp2: 0.30, neck: 0.09, head: 0.095, shX: 0.17, shY: 0.27, ua: 0.29, fa: 0.28, hipX: 0.1, th: 0.43, sh: 0.43, foot: 0.13 };

  // Esqueleto y cuerpo. Sin mats (Node) solo se crea el esqueleto.
  function build(THREE, mats) {
    const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), DOWN = V(0, -1, 0);
    const root = new THREE.Object3D(); root.rotation.order = 'YXZ';
    const J = { root }, pts = [];
    function joint(name, parent, x, y, z, order) {
      const o = new THREE.Object3D(); o.position.set(x, y, z);
      if (order) o.rotation.order = order;
      parent.add(o); if (name) J[name] = o; return o;
    }
    // Punto de apoyo: r es el radio del cuerpo en ese sitio
    function point(name, parent, x, y, z, r) { const o = joint(name, parent, x, y, z); o.userData.r = r; pts.push([o, r]); return o; }
    function mesh(parent, geo, mat) { const m = new THREE.Mesh(geo, mat || mats.body); m.castShadow = true; parent.add(m); return m; }
    // Tramo desde el origen hacia dir: radio r0 en el origen y r1 en el extremo, con los dos extremos redondeados
    function limb(parent, len, dir, r0, r1, mat) {
      if (!mats) return;
      const g = new THREE.Group(); g.quaternion.setFromUnitVectors(UP, dir); parent.add(g);
      mesh(g, new THREE.CylinderGeometry(r1, r0, len, 18), mat).position.y = len / 2;
      mesh(g, new THREE.SphereGeometry(r0, 18, 12), mat);
      mesh(g, new THREE.SphereGeometry(r1, 18, 12), mat).position.y = len;
    }
    // Elipsoide de radios rx, ry, rz centrado en pos
    function blob(parent, rx, ry, rz, pos, mat) {
      if (!mats) return;
      const m = mesh(parent, new THREE.SphereGeometry(1, 24, 16), mat);
      m.scale.set(rx, ry, rz); if (pos) m.position.copy(pos); return m;
    }
    // Tronco: pelvis, abdomen (sp1) y tórax (sp2)
    point('pelvis', root, 0, 0, 0, 0.1); blob(root, 0.16, 0.1, 0.105, V(0, 0.02, 0));
    const sp1 = joint('sp1', root, 0, 0, 0); blob(sp1, 0.13, 0.16, 0.095, V(0, 0.13, 0));
    const sp2 = joint('sp2', sp1, 0, L.sp1, 0); point('t12', sp2, 0, 0, 0, 0.088); joint('scap', sp2, 0, 0.22, 0);
    point('chest', sp2, 0, 0.14, 0, 0.105);
    blob(sp2, 0.165, 0.18, 0.105, V(0, 0.14, 0)); blob(sp2, 0.185, 0.065, 0.085, V(0, 0.255, 0));
    // Marcador T12: cinturón amarillo, algo más ancho que la cintura
    if (mats) J.marker = blob(sp2, 0.118, 0.042, 0.088, null, mats.mark);
    const neck = joint('neck', sp2, 0, L.sp2, 0); limb(neck, L.neck + 0.02, UP, 0.046, 0.04);
    point('head', neck, 0, L.neck + L.head, 0, L.head);
    blob(neck, 0.085, 0.105, 0.095, V(0, L.neck + L.head, 0), mats && mats.head);
    blob(neck, 0.017, 0.024, 0.022, V(0, L.neck + L.head - 0.008, 0.094), mats && mats.joint);
    for (const s of ['L', 'R']) {
      const sx = s === 'L' ? 1 : -1;
      const sh = joint('sh' + s, sp2, sx * L.shX, L.shY, 0, 'YXZ'); point(null, sh, 0, 0, 0, 0.05); blob(sh, 0.05, 0.05, 0.05);
      limb(sh, L.ua, DOWN, 0.045, 0.036);
      const el = joint('el' + s, sh, 0, -L.ua, 0); point('elb' + s, el, 0, 0, 0, 0.036);
      limb(el, L.fa, DOWN, 0.035, 0.027);
      point('hand' + s, el, 0, -L.fa, 0, 0.045); blob(el, 0.034, 0.05, 0.024, V(0, -L.fa + 0.005, 0));
      const hip = joint('hip' + s, root, sx * L.hipX, 0, 0, 'YXZ'); point(null, hip, 0, 0, 0, 0.07);
      limb(hip, L.th, DOWN, 0.072, 0.05);
      blob(hip, 0.024, 0.03, 0.014, V(0, -L.th, 0.047), mats && mats.joint);
      const kn = joint('kn' + s, hip, 0, -L.th, 0); point('knee' + s, kn, 0, 0, 0, 0.05);
      limb(kn, L.sh, DOWN, 0.048, 0.034);
      const an = joint('an' + s, kn, 0, -L.sh, 0); point('heel' + s, an, 0, 0, 0, 0.04);
      blob(an, 0.04, 0.03, 0.105, V(0, -0.01, 0.065));
      point('toe' + s, an, 0, 0, L.foot, 0.03);
    }
    return { root, J, pts };
  }

  const DEF = { root: [0, 0, 0], sp1: [0, 0, 0], sp2: [0, 0, 0], neck: [0, 0, 0], shL: [0, 8, 0], shR: [0, 8, 0], elL: 6, elR: 6, hipL: [0, 3, 0], hipR: [0, 3, 0], knL: 0, knR: 0, ftL: 0, ftR: 0 };
  const P = (o = {}) => Object.assign({}, DEF, o);

  function apply(THREE, rig, p) {
    const J = rig.J, r = p.root;
    J.root.position.set(0, 0, 0);
    J.root.rotation.set(r[0] * D, r[1] * D, r[2] * D);
    for (const k of ['sp1', 'sp2', 'neck']) { const a = p[k]; J[k].rotation.set(a[0] * D, a[2] * D, -a[1] * D); }
    for (const s of ['L', 'R']) {
      const sx = s === 'L' ? 1 : -1, a = p['sh' + s], h = p['hip' + s];
      J['sh' + s].rotation.set(-a[0] * D, sx * a[2] * D, sx * a[1] * D);
      J['el' + s].rotation.set(-p['el' + s] * D, 0, 0);
      J['hip' + s].rotation.set(-h[0] * D, sx * h[2] * D, sx * h[1] * D);
      J['kn' + s].rotation.set(p['kn' + s] * D, 0, 0);
      J['an' + s].rotation.set(p['ft' + s] * D, 0, 0);
    }
    J.root.updateMatrixWorld(true);
    for (const s of ['L', 'R']) {
      if (!p['down' + s]) continue;
      const q = J.sp2.getWorldQuaternion(new THREE.Quaternion()).invert();
      const dir = new THREE.Vector3(0, -1, 0).applyQuaternion(q);
      J['sh' + s].quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
    }
    J.root.updateMatrixWorld(true);
  }

  // Apoya el monigote en el suelo y fija en horizontal el punto de anclaje.
  function settle(THREE, rig, anchor, at, ground) {
    const v = new THREE.Vector3(), w = new THREE.Vector3();
    let min = Infinity;
    for (const [o, r] of rig.pts) { o.getWorldPosition(v); min = Math.min(min, v.y - r); }
    if (ground) { min = Infinity; for (const g of ground) { const [n, r = rig.J[[].concat(g)[0]].userData.r || 0.05] = [].concat(g); rig.J[n].getWorldPosition(v); min = Math.min(min, v.y - r); } }
    const an = [].concat(anchor);
    v.set(0, 0, 0);
    for (const n of an) { rig.J[n].getWorldPosition(w); v.add(w); }
    v.multiplyScalar(1 / an.length);
    if (at) rig.J.root.position.set(at.x - v.x, -min, at.z - v.z);
    else rig.J.root.position.set(0, -min, 0);
    rig.J.root.updateMatrixWorld(true);
    return { x: v.x, z: v.z };
  }

  function lerpPose(a, b, t) {
    const o = {};
    for (const k in b) {
      const x = a[k], y = b[k];
      if (Array.isArray(y)) o[k] = y.map((v, i) => x[i] + (v - x[i]) * t);
      else if (typeof y === 'number') o[k] = x + (y - x) * t;
      else o[k] = y;
    }
    return o;
  }

  // Posturas base
  const Q = (o = {}) => P(Object.assign({ root: [74, 0, 0], hipL: [74, 2, 0], hipR: [74, 2, 0], knL: 90, knR: 90, ftL: 90, ftR: 90, shL: [74, 0, 0], shR: [74, 0, 0], elL: 0, elR: 0, neck: [25, 0, 0] }, o));
  const S = (o = {}) => P(Object.assign({ root: [-90, 0, 0], hipL: [43, 4, 0], hipR: [43, 4, 0], knL: 100, knR: 100, ftL: 33, ftR: 33, shL: [-6, 10, 0], shR: [-6, 10, 0], elL: 0, elR: 0 }, o));
  const PR = (o = {}) => P(Object.assign({ root: [90, 0, 0], ftL: 90, ftR: 90, hipL: [7, 4, 0], hipR: [7, 4, 0], knL: 7, knR: 7, shL: [6, 10, 0], shR: [6, 10, 0], elL: 0, elR: 0 }, o));
  const ST = (o = {}) => P(o);
  const SL = (o = {}) => P(Object.assign({ root: [0, 0, 90], hipL: [80, -22, 0], hipR: [80, 9, 0], knL: 90, knR: 90, ftL: -10, ftR: -10, shL: [90, 0, 0], shR: [90, 0, 0], elL: 0, elR: 0, neck: [0, -30, 0] }, o));
  const NAPE = { shL: [90, 0, 108], shR: [90, 0, 108], elL: 142, elR: 142 };

  const k = (p, t, h, lab) => ({ p, t, h, lab });

  const EX = [
    { id: 'gato-vaca', cat: 'Movilidad', name: 'Gato-vaca', dose: '10 repeticiones lentas', anchor: 'pelvis', view: [90, 12],
      steps: ['A cuatro patas, manos bajo los hombros y rodillas bajo las caderas.', 'Al soltar el aire, redondea la espalda hacia el techo y mete la barbilla.', 'Al coger aire, deja caer el abdomen y mira ligeramente al frente.'],
      keys: [k(Q(), 1, 0.3, 'Neutra'), k(Q({ sp1: [-18, 0, 0], sp2: [38, 0, 0], neck: [45, 0, 0], shL: [80, 0, 0], shR: [80, 0, 0] }), 2, 1, 'Gato: espalda redonda'), k(Q(), 1.5, 0.2, 'Neutra'), k(Q({ sp1: [14, 0, 0], sp2: [-28, 0, 0], neck: [-12, 0, 0], shL: [60, 0, 0], shR: [60, 0, 0] }), 2, 1, 'Vaca: pecho abierto')] },
    { id: 'libro-abierto', cat: 'Movilidad', name: 'Libro abierto', dose: '8 por lado', anchor: 'pelvis', view: [15, 50],
      steps: ['Túmbate de lado con caderas y rodillas a 90° y los brazos estirados al frente.', 'Abre el brazo de arriba hacia el otro lado, girando el pecho y siguiendo la mano con la mirada.', 'Las rodillas no se separan. Vuelve despacio.'],
      keys: [k(SL(), 1, 0.6, 'Brazos juntos'), k(SL({ sp1: [0, 0, 4], sp2: [0, 0, 18], neck: [0, -30, 10], shL: [90, 0, 70], shR: [90, 0, 22] }), 1.3, 0, 'Abriendo'), k(SL({ sp1: [0, 0, 8], sp2: [0, 0, 40], neck: [0, -30, 25], shL: [90, 0, 120], shR: [90, 0, 48] }), 1.3, 1.6, 'Pecho abierto'), k(SL({ sp1: [0, 0, 4], sp2: [0, 0, 18], neck: [0, -30, 10], shL: [90, 0, 70], shR: [90, 0, 22] }), 1.3, 0, 'Volviendo')] },
    { id: 'rotacion-toracica', cat: 'Movilidad', name: 'Rotación torácica a cuatro patas', dose: '8 por lado', anchor: 'pelvis', view: [145, 38],
      steps: ['A cuatro patas, lleva una mano a la nuca.', 'Baja el codo hacia la mano de apoyo.', 'Gira el pecho y apunta el codo al techo. El movimiento sale de la zona media de la espalda, no de la cadera.'],
      keys: [k(Q(Object.assign({}, NAPE, { shR: [70, 0, 0], elR: 0, downR: true, sp1: [8, 0, 0], sp2: [0, 0, -25], neck: [30, 0, -15] })), 1.6, 0.6, 'Codo abajo'), k(Q(Object.assign({}, NAPE, { shR: [70, 0, 0], elR: 0, downR: true, sp1: [-12, 0, 8], sp2: [0, 0, 36], neck: [30, 0, 25] })), 1.8, 1.2, 'Codo al techo')] },
    { id: 'inclinacion-pelvica', cat: 'Movilidad', name: 'Inclinación pélvica', dose: '10 repeticiones', anchor: 'heelL', view: [90, 14],
      steps: ['Boca arriba con las rodillas dobladas y los pies apoyados.', 'Aplana la zona lumbar contra el suelo basculando la pelvis.', 'Suelta y vuelve a la curva natural. Movimiento pequeño y sin empujar con las piernas.'],
      keys: [k(S({ root: [-94, 0, 0], sp1: [10, 0, 0], sp2: [-10, 0, 0], hipL: [40, 4, 0], hipR: [40, 4, 0], ftL: 36, ftR: 36 }), 1, 0.6, 'Curva natural'), k(S(), 1.4, 1.4, 'Lumbar aplanada')] },
    { id: 'extension-toalla', cat: 'Movilidad', name: 'Extensión torácica sobre toalla', dose: '1–2 minutos', anchor: 'pelvis', ground: ['pelvis', 'heelL', 'heelR'], view: [90, 12], prop: 'roller',
      steps: ['Coloca una toalla enrollada o un rodillo a la altura de las escápulas, nunca directamente bajo T12.', 'Manos en la nuca y codos abiertos.', 'Deja caer la parte alta de la espalda sobre el rodillo y vuelve. Respira tranquilo.'],
      keys: [k(S(Object.assign({}, NAPE, { root: [-76, 0, 0], hipL: [58, 4, 0], hipR: [58, 4, 0], ftL: 32, ftR: 32 })), 1, 0.6, 'Apoyado'), k(S(Object.assign({}, NAPE, { root: [-76, 0, 0], hipL: [58, 4, 0], hipR: [58, 4, 0], ftL: 32, ftR: 32, sp2: [-15, 0, 0], neck: [-4, 0, 0] })), 1.8, 1.6, 'Extensión sobre el rodillo')] },
    { id: 'deslizamiento-ciatico', cat: 'Movilidad', name: 'Deslizamiento del ciático (slider)', dose: '2 series de 12–15, solo si hay síntomas ciáticos', anchor: 'pelvis', ground: ['pelvis'], view: [60, 20],
      steps: ['Opcional: hazlo solo si notas hormigueo o tirantez por detrás del muslo. Boca arriba, sujeta con las manos el muslo por detrás, con la cadera a unos 60–70° de flexión, sin acercar la rodilla al pecho.', 'Estira suavemente la rodilla hacia arriba mientras apoyas la cabeza en la esterilla, con el tobillo relajado.', 'Dobla la rodilla mientras acercas la barbilla al pecho. Cuando un extremo del nervio se tensa, el otro se afloja.', 'Movimiento continuo y rítmico, sin mantener la posición final y sin dolor ni tirón. Si notas calambre detrás de la rodilla, reduce el recorrido a la mitad.'],
      keys: [k(slider(0), 1.4, 0.2, 'Rodilla doblada, barbilla al pecho'), k(slider(1), 1.4, 0.2, 'Rodilla estirada, cabeza apoyada')] },

    { id: 'nino-lateral', cat: 'Estiramientos', name: 'Postura del niño lateral', dose: '2 veces de 30 s por lado', warn: 'Cadera: esta postura lleva la cadera a flexión profunda. Si tienes molestias de cadera o notas pinzamiento en la ingle, sáltatela.', anchor: 'kneeL', view: [60, 62],
      steps: ['De rodillas, siéntate sobre los talones y estira los brazos al frente en el suelo.', 'Lleva las manos hacia un lado hasta notar el estiramiento en el costado contrario.', 'Mantén respirando y cambia de lado.'],
      keys: [k(nino(0), 1, 0.5, 'Centro'), k(nino(1), 2, 2.5, 'Manos a la izquierda'), k(nino(0), 1.6, 0.3, 'Centro'), k(nino(-1), 2, 2.5, 'Manos a la derecha')] },
    { id: 'lateral-pie', cat: 'Estiramientos', name: 'Inclinación lateral de pie', dose: '2 veces de 30 s por lado', anchor: 'heelL', view: [0, 10], noMat: true,
      steps: ['De pie, pies a la anchura de las caderas.', 'Sube un brazo por encima de la cabeza.', 'Inclínate hacia el lado contrario sin girar el tronco ni adelantar la cadera.'],
      keys: [k(ST(), 1, 0.5, 'De pie'), k(ST({ shL: [0, 165, 0], sp1: [0, -10, 0], sp2: [0, -22, 0], neck: [0, -8, 0], shR: [0, 16, 0], elR: 12 }), 2, 2.5, 'Hacia la derecha'), k(ST(), 1.6, 0.4, 'De pie'), k(ST({ shR: [0, 165, 0], sp1: [0, 10, 0], sp2: [0, 22, 0], neck: [0, 8, 0], shL: [0, 16, 0], elL: 12 }), 2, 2.5, 'Hacia la izquierda')] },
    { id: 'psoas', cat: 'Estiramientos', name: 'Estiramiento de psoas', dose: '2 veces de 30 s por lado', anchor: ['heelL', 'kneeR'], view: [90, 10],
      steps: ['Rodilla derecha en el suelo y pie izquierdo delante.', 'Mete un poco la pelvis y lleva el peso hacia delante hasta notar el estiramiento en la ingle derecha.', 'Sube el brazo derecho para intensificar. Cambia de pierna.'],
      keys: [k(ST({ hipL: [90, 0, 0], knL: 90, hipR: [-8, 0, 0], knR: 82, ftR: 90 }), 1, 0.6, 'Posición'), k(ST({ hipL: [85, 0, 0], knL: 122, ftL: -37, hipR: [-28, 0, 0], knR: 62, ftR: 90, shR: [172, 0, 0], elR: 0, sp2: [0, 6, 0] }), 2, 2.5, 'Peso adelante')] },
    { id: 'rodillas-pecho', cat: 'Estiramientos', name: 'Rodillas al pecho', dose: '2 veces de 30 s', warn: 'Cadera: acercar la rodilla al pecho es flexión profunda de cadera. Si tienes molestias de cadera o notas pinzamiento en la ingle, sáltatelo.', anchor: 'pelvis', view: [90, 14],
      steps: ['Boca arriba con las rodillas dobladas.', 'Abraza las rodillas y acércalas al pecho.', 'Mantén con la espalda relajada en el suelo.'],
      keys: [k(S(), 1, 0.6, 'Inicio'), k(S({ hipL: [118, 0, 0], hipR: [118, 0, 0], knL: 125, knR: 125, ftL: 20, ftR: 20, shL: [25, 4, 0], shR: [25, 4, 0], elL: 25, elR: 25, neck: [12, 0, 0] }), 1.8, 2.5, 'Rodillas al pecho')] },

    { id: 'traccion-lateral', cat: 'Descarga de cadera', name: 'Tracción lateral de cadera con banda', dose: '2 series de 45–60 s por pierna', anchor: 'kneeR', view: [35, 24], tether: { pt: 'hipR', dir: [-1, 0, 0], len: 0.8 },
      steps: ['Ancla una banda de tracción fuerte a un punto fijo bajo, a la altura de la cadera.', 'Ponte a cuatro patas, de costado respecto al anclaje, con las rodillas algo por detrás de las caderas.', 'Pasa la banda por la ingle de la pierna más cercana al anclaje, lo más arriba posible en el muslo, nunca a mitad del fémur.', 'Aléjate hasta notar una tracción lateral firme y constante. Mantén la cadera entre 60° y 80° de flexión, sin sentarte hacia los talones ni cruzar la pierna hacia dentro.', 'Quédate quieto y respira despacio. Si notas pinzamiento en la ingle, adelanta un poco el cuerpo; si no cede, para.'],
      keys: [k(Q({ hipL: [62, 4, 0], hipR: [62, 4, 0], knL: 77, knR: 77, sp2: [3, 0, 0] }), 2, 0.4, 'Tracción mantenida: suelta el aire'), k(Q({ hipL: [62, 4, 0], hipR: [62, 4, 0], knL: 77, knR: 77, sp2: [-3, 0, 0], neck: [22, 0, 0] }), 2, 0.4, 'Tracción mantenida: coge aire')] },
    { id: 'traccion-axial', cat: 'Descarga de cadera', name: 'Tracción axial boca arriba', dose: '2 series de 60 s por pierna', anchor: 'pelvis', view: [70, 16], tether: { pt: 'heelR', dir: 'leg', len: 0.7, key: 1 },
      steps: ['Ancla una banda larga a un punto firme frente a los pies y túmbate boca arriba.', 'Engancha la banda al tobillo, con tobillera acolchada si la tienes. Empieza por la cadera con más molestias.', 'Sube la pierna hasta una flexión de cadera cómoda, entre 30° y 60°, con la rodilla suelta y el muslo algo separado hacia fuera.', 'Deja que la banda tire de la pierna en su propia dirección. La pierna no trabaja: la goma hace el trabajo.', 'La pelvis sigue apoyada en el suelo. No cruces la pierna ni gires el pie hacia dentro. Si notas dolor en la ingle, baja un poco la pierna; si no cede, para.'],
      keys: [k(S({ hipR: [38, 10, 0], knR: 14, ftR: 20 }), 1.4, 0.4, 'Pierna suelta'), k(S({ hipR: [45, 10, 0], knR: 6, ftR: 20 }), 1.6, 3, 'Tracción en el eje de la pierna')] },

    { id: 'bird-dog', cat: 'Estabilidad', name: 'Bird-dog', dose: '3 series de 8 por lado', anchor: 'pelvis', view: [60, 18],
      steps: ['A cuatro patas con la espalda neutra.', 'Estira a la vez un brazo y la pierna contraria hasta la horizontal.', 'Sin que la cadera gire ni la espalda se hunda. Vuelve y alterna.'],
      keys: [k(Q(), 1, 0.4, 'Neutra'), k(Q({ shL: [160, 0, 0], hipR: [-20, 2, 0], knR: 0, ftR: 10 }), 1.5, 1.8, 'Brazo izq. + pierna dcha.'), k(Q(), 1.3, 0.4, 'Neutra'), k(Q({ shR: [160, 0, 0], hipL: [-20, 2, 0], knL: 0, ftL: 10 }), 1.5, 1.8, 'Brazo dcho. + pierna izq.')] },
    { id: 'dead-bug', cat: 'Estabilidad', name: 'Dead bug', dose: '3 series de 8 por lado', anchor: 'pelvis', view: [60, 22],
      steps: ['Boca arriba, brazos hacia el techo y caderas y rodillas a 90°.', 'Baja a la vez un brazo por detrás de la cabeza y estira la pierna contraria.', 'La zona lumbar sigue pegada al suelo. Vuelve y alterna.'],
      keys: [k(db(0), 1, 0.4, 'Mesa'), k(db(1), 1.6, 1.2, 'Brazo izq. + pierna dcha.'), k(db(0), 1.4, 0.4, 'Mesa'), k(db(-1), 1.6, 1.2, 'Brazo dcho. + pierna izq.')] },
    { id: 'puente-miniband', cat: 'Estabilidad', name: 'Puente de glúteo con miniband', dose: '3 series de 10–12, con 3 s arriba', anchor: 'heelL', view: [60, 20], loop: ['kneeL', 'kneeR'],
      steps: ['Coloca una miniband de resistencia media 3–5 cm por encima de las rodillas.', 'Boca arriba, rodillas dobladas y pies a la anchura de las caderas.', 'Separa las rodillas contra la goma y sube la pelvis hasta alinear rodillas, caderas y hombros.', 'Aprieta los glúteos 3 segundos arriba sin perder la tensión de la goma.', 'Baja despacio sin que las rodillas se junten. Si notas compresión lumbar, sube menos.'],
      keys: [k(S(), 1, 0.4, 'Abajo'), k(S({ hipL: [43, 12, 0], hipR: [43, 12, 0] }), 0.9, 0.3, 'Rodillas contra la goma'), k(S({ root: [-118, 0, 0], hipL: [-7, 12, 0], hipR: [-7, 12, 0], knL: 89, knR: 89, ftL: 26, ftR: 26, neck: [48, 0, 0], shL: [-28, 10, 0], shR: [-28, 10, 0] }), 1.6, 3, 'Arriba: 3 segundos'), k(S({ hipL: [43, 12, 0], hipR: [43, 12, 0] }), 1.8, 0.2, 'Baja sin juntar las rodillas')] },
    { id: 'plancha-lateral', cat: 'Estabilidad', name: 'Plancha lateral con rodillas', dose: '3 series de 20 s por lado', warn: 'Si el lumbar de un lado está cargado o acortado, haz la plancha solo apoyado sobre el lado contrario hasta consultarlo con el fisio.', anchor: 'kneeR', view: [10, 16],
      steps: ['De lado, apoyado en el antebrazo con el codo bajo el hombro y las rodillas dobladas.', 'Sube la cadera hasta que rodillas, cadera y hombros queden en línea.', 'Mantén sin dejar caer la cadera. Cambia de lado.'],
      keys: [k(spl(0), 1, 0.6, 'Cadera abajo'), k(spl(1), 1.6, 2.5, 'Cadera arriba')] },

    { id: 'remo-banda', cat: 'Fuerza', name: 'Remo con banda elástica', dose: '3 series de 12', anchor: 'heelL', view: [60, 14], noMat: true, prop: 'band',
      steps: ['De pie, con la banda anclada delante a la altura del pecho.', 'Tira llevando los codos atrás y juntando las escápulas.', 'Pecho alto y hombros lejos de las orejas. Vuelve controlando.'],
      keys: [k(ST({ hipL: [10, 3, 0], hipR: [10, 3, 0], knL: 15, knR: 15, ftL: -5, ftR: -5, shL: [85, 8, 0], shR: [85, 8, 0], elL: 0, elR: 0 }), 1.2, 0.3, 'Brazos estirados'), k(ST({ hipL: [10, 3, 0], hipR: [10, 3, 0], knL: 15, knR: 15, ftL: -5, ftR: -5, shL: [-25, 10, 0], shR: [-25, 10, 0], elL: 115, elR: 115, sp2: [-5, 0, 0] }), 1.2, 0.8, 'Codos atrás')] },
    { id: 'ytw', cat: 'Fuerza', name: 'Y-T-W boca abajo', dose: '2 series de 8 de cada letra', anchor: 'pelvis', view: [140, 36],
      steps: ['Boca abajo, frente apoyada y sin peso en las manos.', 'Despega los brazos del suelo formando una Y, luego una T y luego una W.', 'Junta las escápulas en cada subida. El cuello no se arquea.'],
      keys: [k(PR({ shL: [140, 0, 80], shR: [140, 0, 80] }), 1, 0.2, 'Y'), k(PR({ shL: [140, 0, 110], shR: [140, 0, 110], neck: [-4, 0, 0] }), 1, 1.2, 'Y arriba'), k(PR({ shL: [90, 0, 84], shR: [90, 0, 84] }), 1.2, 0.2, 'T'), k(PR({ shL: [90, 0, 110], shR: [90, 0, 110], neck: [-4, 0, 0] }), 1, 1.2, 'T arriba'), k(PR({ shL: [55, 0, 84], shR: [55, 0, 84], elL: 100, elR: 100 }), 1.2, 0.2, 'W'), k(PR({ shL: [55, 0, 110], shR: [55, 0, 110], elL: 100, elR: 100, neck: [-4, 0, 0] }), 1, 1.2, 'W arriba')] },
    { id: 'superman', cat: 'Fuerza', name: 'Superman suave', dose: '2 series de 8', anchor: 'pelvis', view: [90, 14],
      steps: ['Boca abajo con los brazos estirados por delante.', 'Despega un poco brazos, pecho y piernas a la vez.', 'Poca altura: busca alargar el cuerpo, no arquearlo. Baja despacio.'],
      keys: [k(PR({ shL: [170, 0, 78], shR: [170, 0, 78] }), 1, 0.6, 'Apoyado'), k(PR({ shL: [170, 0, 104], shR: [170, 0, 104], sp2: [-10, 0, 0], neck: [-4, 0, 0], hipL: [-10, 4, 0], hipR: [-10, 4, 0] }), 1.5, 1.5, 'Despegado')] },
    { id: 'abduccion-lateral', cat: 'Fuerza', name: 'Abducción de cadera tumbado de lado', dose: '3 series de 12–15 por lado', anchor: 'pelvis', view: [10, 22],
      steps: ['Túmbate de costado con la pierna que trabaja arriba, el cuerpo alineado y la cabeza sobre el brazo. La pierna de abajo, doblada para dar estabilidad.', 'Estira la pierna de arriba en línea con el tronco o un poco por detrás, con la punta del pie al frente.', 'Súbela unos 25–30 cm sin mover la pelvis ni girar el pie. Pausa de 1 segundo.', 'Baja despacio. La pierna no se adelanta y la pelvis no rueda hacia atrás. Si notas dolor en la ingle o en el lateral de la cadera, sube menos.'],
      keys: [k(lado(4), 1.2, 0.4, 'Pierna abajo'), k(lado(24), 1.4, 1, 'Pierna arriba: 1 segundo')] },
    { id: 'almeja', cat: 'Fuerza', name: 'Almeja con miniband', dose: '3 series de 12 lentas por lado', anchor: 'pelvis', view: [35, 28], loop: ['kneeL', 'kneeR'],
      steps: ['Miniband por encima de las rodillas. De costado, con las caderas a unos 45° de flexión y las rodillas a 90°.', 'Pies juntos y caderas apiladas, una justo encima de la otra.', 'Abre la rodilla de arriba hacia el techo sin separar los pies ni dejar que la pelvis ruede hacia atrás. Mantén 1–2 segundos.', 'Baja despacio. Mejor un recorrido corto y limpio. Si notas pinzamiento en la ingle, abre menos o flexiona menos las caderas.'],
      keys: [k(almeja(0), 1.2, 0.4, 'Rodillas juntas'), k(almeja(38), 1.5, 1.5, 'Rodilla al techo')] },
    { id: 'monster-walk', cat: 'Fuerza', name: 'Pasos laterales con miniband', dose: '3 series de 10–12 pasos por dirección', anchor: 'heelL', view: [20, 12], loop: ['kneeL', 'kneeR'], noMat: true,
      steps: ['Miniband sobre las rodillas, o en los tobillos para más dificultad.', 'Postura atlética: caderas y rodillas en ligera semiflexión, sin llegar a sentadilla, y el pecho erguido.', 'Da un paso lateral firme sin que la rodilla se meta hacia dentro.', 'Acerca la otra pierna controlando, sin cerrar más que la anchura de las caderas. La pelvis no sube ni baja.', 'Haz los pasos hacia un lado y vuelve en dirección contraria. Si notas dolor en la ingle, flexiona menos o usa una goma más blanda.'],
      keys: [k(monster(7), 1, 0.3, 'Postura atlética'), k(monster(19), 0.9, 0.5, 'Paso lateral'), k(monster(7), 1.1, 0.3, 'Junta sin cerrar del todo'), k(monster(19), 0.9, 0.5, 'Paso lateral')] },
    { id: 'rdl-unipodal', cat: 'Fuerza', name: 'Peso muerto rumano a una pierna, asistido', dose: '3 series de 8–10 por pierna', anchor: 'heelL', ground: ['heelL'], view: [90, 10], noMat: true,
      steps: ['De pie sobre una pierna, con la rodilla un poco doblada. Apoya una mano en la pared o en una silla para no depender del equilibrio.', 'Lleva la pierna libre atrás, en línea con el tronco, mientras te inclinas desde la cadera con la espalda neutra.', 'Baja solo hasta unos 70–80° de flexión de cadera, o menos si molesta la ingle. La pelvis sigue horizontal.', 'Vuelve apretando el glúteo de la pierna de apoyo. La rodilla de apoyo no se mete hacia dentro.'],
      keys: [k(rdl(0), 1.4, 0.5, 'De pie sobre una pierna'), k(rdl(1), 2, 1, 'Bisagra de cadera')] },

    { id: 'extension-pie', cat: 'Pausas en el trabajo', name: 'Extensión de pie con manos en la nuca', dose: '5 repeticiones cada 30–45 min', anchor: 'heelL', view: [60, 10], noMat: true,
      steps: ['Levántate de la silla con los pies a la anchura de las caderas.', 'Manos en la nuca y codos abiertos.', 'Lleva el pecho hacia arriba y un poco atrás, sin forzar la zona lumbar.'],
      keys: [k(ST(NAPE), 1, 0.5, 'De pie'), k(ST(Object.assign({}, NAPE, { sp1: [-5, 0, 0], sp2: [-18, 0, 0], neck: [-8, 0, 0] })), 1.6, 1.4, 'Extensión')] },
    { id: 'traslado-peso', cat: 'Pausas en el trabajo', name: 'Traslado de peso hacia la izquierda', dose: '5 repeticiones de 5 s, en cada pausa', anchor: 'heelL', view: [180, 10], noMat: true,
      steps: ['De pie, pies a la anchura de las caderas y el peso repartido entre los dos.', 'Desplaza la pelvis hacia la izquierda hasta notar el peso sobre el pie izquierdo. El pie derecho sigue apoyado, casi sin carga.', 'La pelvis sigue nivelada y el tronco vertical: no dejes caer la cadera derecha ni inclines el tronco. Aprieta suave el glúteo izquierdo.', 'Mantén 5 segundos respirando y vuelve al centro. No se repite hacia la derecha.'],
      keys: [k(ST(), 1.2, 0.8, 'Peso repartido'), k(ST({ hipL: [0, -3, 0], hipR: [0, 10, 0] }), 1.6, 3, 'Peso sobre el pie izquierdo')] },
    { id: 'retraccion', cat: 'Pausas en el trabajo', name: 'Retracción escapular sentado', dose: '15 repeticiones, 2–3 veces al día', anchor: 'heelL', view: [60, 12], noMat: true, prop: 'stool',
      steps: ['Sentado con la espalda alta y los codos doblados a 90°.', 'Lleva los codos atrás juntando las escápulas, sin subir los hombros.', 'Mantén 2 segundos y suelta.'],
      keys: [k(ST({ hipL: [90, 6, 0], hipR: [90, 6, 0], knL: 90, knR: 90, shL: [0, 8, 0], shR: [0, 8, 0], elL: 90, elR: 90 }), 1, 0.5, 'Relajado'), k(ST({ hipL: [90, 6, 0], hipR: [90, 6, 0], knL: 90, knR: 90, shL: [-22, 10, 0], shR: [-22, 10, 0], elL: 90, elR: 90, sp2: [-6, 0, 0], neck: [-4, 0, 0] }), 1.2, 1.6, 'Escápulas juntas')] },

    { id: 'marcha', cat: 'Marcha', name: 'Caminar con paso cómodo y pelvis nivelada', dose: '2 prácticas de 3–5 minutos', anchor: 'pelvis', view: [70, 10], noMat: true,
      steps: ['Camina con tu paso natural. La pierna de atrás se extiende con normalidad, sin alargar la zancada ni arquear la zona lumbar.', 'Cada pie por su raíl: pies separados a la anchura de las caderas, sin cruzarlos ni caminar «en cuerda floja».', 'La pelvis a la misma altura en cada apoyo, sin dejar caer el lado contrario ni inclinar el tronco.', 'Pisa con suavidad. Si aparece dolor en la ingle, acorta un poco el paso y haz pausas breves.'],
      keys: [k(paso(1, 0), 0.55, 0, 'Apoyo del pie izquierdo'), k(paso(1, 1), 0.55, 0, 'Pelvis nivelada'), k(paso(-1, 0), 0.55, 0, 'Apoyo del pie derecho'), k(paso(-1, 1), 0.55, 0, 'Pelvis nivelada')] },

    // Emergencia: estiramientos de glúteo para cuando se bloquea el lado derecho. Ángulos de la pierna cruzada calculados por cinemática inversa.
    { id: 'figura4-suelo', cat: 'Emergencia', name: 'Figura de 4 boca arriba', dose: '2 veces de 45 s en el lado derecho y 1 en el izquierdo', anchor: 'pelvis', view: [15, 50],
      steps: ['Boca arriba, con las rodillas dobladas y los pies apoyados. Se puede hacer en la cama.', 'Cruza el tobillo derecho sobre el muslo izquierdo, justo por encima de la rodilla.', 'Deja que la rodilla derecha se abra y se aleje de ti hasta notar tirantez en el glúteo derecho. Si llegas, empuja suave el muslo con la mano.', 'El pie izquierdo sigue apoyado: no tires de las piernas hacia el pecho. Mantén soltando el aire despacio.'],
      keys: [k(S({ hipR: [27, -83, 113], knR: 119, ftR: 20 }), 1.2, 1.2, 'Tobillo sobre el muslo'), k(S({ hipR: [10, -52, 121], knR: 119, ftR: 20 }), 1.8, 3, 'La rodilla se aleja')] },
    { id: 'rodilla-pecho', cat: 'Emergencia', name: 'Rodilla derecha al pecho', dose: '2 veces de 45 s en el lado derecho y 1 en el izquierdo', warn: 'Cadera: acercar la rodilla al pecho es flexión profunda de cadera. Si tienes molestias de cadera o notas pinzamiento en la ingle, sáltatelo.', anchor: 'pelvis', view: [70, 18],
      steps: ['Boca arriba, con las rodillas dobladas y los pies apoyados. Se puede hacer en la cama.', 'Sube la rodilla derecha y abrázala con las dos manos, por detrás del muslo o sobre la espinilla.', 'Acércala al pecho hasta notar el glúteo y la zona lumbar derecha. El pie izquierdo sigue apoyado.', 'Mantén con los hombros y la cabeza relajados, soltando el aire despacio.'],
      keys: [k(S(), 1, 0.6, 'Inicio'), k(S({ hipR: [120, 0, 0], knR: 128, ftR: 20, shL: [25, -4, 0], shR: [25, 4, 0], elL: 25, elR: 25, neck: [10, 0, 0] }), 1.8, 3, 'Rodilla al pecho')] },
    { id: 'pelota-gluteo', cat: 'Emergencia', name: 'Pelota bajo el glúteo', dose: '1–2 minutos en el lado derecho', anchor: 'pelvis', view: [-70, 24], prop: 'ball',
      steps: ['Boca arriba sobre una superficie firme, con las rodillas dobladas. Coloca una pelota de tenis bajo el glúteo derecho, en la parte carnosa, nunca sobre el hueso ni la columna.', 'Deja caer el peso sobre la pelota y busca el punto más tenso.', 'Quédate ahí y deja caer la rodilla derecha hacia fuera y vuelve, despacio, 5 o 6 veces.', 'Mueve la pelota un par de centímetros y repite. La molestia tiene que ser soportable; si notas calambre u hormigueo hacia la pierna, cambia de punto.'],
      keys: [k(S({ root: [-94, 0, 0], hipL: [34, 4, 0], hipR: [34, 4, 0], ftL: 30, ftR: 30, shL: [-10, 10, 0], shR: [-10, 10, 0] }), 1.2, 1, 'Peso sobre la pelota'), k(S({ root: [-94, 0, 0], hipL: [34, 4, 0], hipR: [38, 32, 0], ftL: 30, ftR: 30, shL: [-10, 10, 0], shR: [-10, 10, 0] }), 1.6, 1.2, 'Rodilla hacia fuera')] },
    { id: 'figura4-silla', cat: 'Emergencia', name: 'Figura de 4 sentado', dose: '2 veces de 45 s en el lado derecho y 1 en el izquierdo', anchor: 'heelL', view: [25, 32], noMat: true, prop: 'stool',
      steps: ['Sentado en el borde de una silla firme, con la espalda larga y el pie izquierdo bien apoyado.', 'Cruza el tobillo derecho sobre el muslo izquierdo y deja caer la rodilla derecha.', 'Inclina el tronco un poco hacia delante desde las caderas, con la espalda recta, hasta notar el glúteo derecho.', 'La inclinación es corta: no hace falta bajar el pecho hacia la pierna. Si pinza la ingle, incorpórate.'],
      keys: [k(ST({ hipL: [90, 6, 0], knL: 90, hipR: [-15, -85, 120], knR: 117, ftR: 20, shR: [0, 20, 0], elL: 30, elR: 30 }), 1.2, 1, 'Tobillo sobre el muslo'), k(ST({ root: [12, 0, 0], hipL: [102, 6, 0], knL: 90, hipR: [-25, -89, 116], knR: 117, ftR: 20, shR: [0, 20, 0], elL: 30, elR: 30, neck: [-8, 0, 0] }), 1.8, 3, 'Inclinación corta')] },
    { id: 'cadera-fuera-pie', cat: 'Emergencia', name: 'Cadera derecha hacia fuera, de pie', dose: '2 veces de 30 s, solo el lado derecho', anchor: 'heelL', view: [180, 10], noMat: true,
      steps: ['De pie, con una pared o una silla a tu izquierda para apoyar la mano.', 'Cruza la pierna derecha por detrás de la izquierda y apoya la punta del pie.', 'Empuja la cadera derecha hacia fuera, sube el brazo derecho e inclínate hacia la izquierda.', 'Notarás el estiramiento en el lateral de la cadera y en el costado derecho. No gires el tronco.'],
      keys: [k(ST({ hipR: [-8, -20, 0], ftR: 30 }), 1.2, 0.8, 'Pierna derecha cruzada por detrás'), k(ST({ hipL: [0, 9, 0], hipR: [-8, -23, 0], ftR: 38, sp1: [0, 8, 0], sp2: [0, 18, 0], neck: [0, 6, 0], shR: [0, 165, 0], shL: [0, 16, 0], elL: 12 }), 2, 3, 'Cadera derecha hacia fuera')] },
    { id: 'paloma', cat: 'Emergencia', name: 'Paloma', dose: '2 veces de 30 s, pierna derecha delante', warn: 'Cadera: la paloma lleva la cadera a flexión profunda con rotación externa y carga la rodilla. Si tienes molestias de cadera o de rodilla, o notas pinzamiento en la ingle, sáltatela.', anchor: 'pelvis', view: [35, 26],
      steps: ['Desde cuatro patas, adelanta la rodilla derecha hacia la mano derecha y cruza la espinilla por delante, con el pie hacia la izquierda.', 'Desliza la pierna izquierda hacia atrás, estirada, y baja la pelvis. Si el glúteo derecho no llega al suelo, pon un cojín debajo.', 'Con las manos apoyadas y la pelvis de frente, alarga la espalda.', 'Si quieres más, inclina el tronco hacia delante sobre los antebrazos. La rodilla derecha no debe doler.'],
      keys: [k(P({ root: [30, 0, 0], sp1: [-14, 0, 0], sp2: [-10, 0, 0], neck: [-6, 0, 0], hipR: [-6, -109, 106], knR: 116, ftR: 20, hipL: [-50, 2, 0], knL: 10, ftL: 90, shL: [0, 16, 0], shR: [0, 16, 0], elL: 0, elR: 0 }), 1.2, 1.2, 'Tronco erguido'), k(P({ root: [30, 0, 0], sp1: [6, 0, 0], sp2: [10, 0, 0], neck: [-14, 0, 0], hipR: [-6, -109, 106], knR: 116, ftR: 20, hipL: [-50, 2, 0], knL: 10, ftL: 90, shL: [20, 26, 0], shR: [20, 26, 0], elL: 60, elR: 60 }), 2, 3, 'Tronco hacia delante')] },
  ];

  function nino(side) {
    return P({ root: [80, 0, 0], sp1: [10, 15 * side, 0], sp2: [10, 22 * side, 0], neck: [20, 6 * side, 0], hipL: [140, 6, 0], hipR: [140, 6, 0], knL: 150, knR: 150, ftL: 90, ftR: 90, shL: [173, 0, 0], shR: [173, 0, 0], elL: 0, elR: 0 });
  }
  function db(side) {
    const o = { root: [-90, 0, 0], hipL: [90, 2, 0], hipR: [90, 2, 0], knL: 90, knR: 90, ftL: 60, ftR: 60, shL: [90, 6, 0], shR: [90, 6, 0], elL: 0, elR: 0 };
    if (side === 1) Object.assign(o, { shL: [170, 6, 0], hipR: [25, 2, 0], knR: 5, ftR: 30 });
    if (side === -1) Object.assign(o, { shR: [170, 6, 0], hipL: [25, 2, 0], knL: 5, ftL: 30 });
    return P(o);
  }
  function spl(up) {
    return P({ root: [0, 0, up ? 70 : 90], sp1: [0, up ? 0 : 25, 0], sp2: [0, up ? 0 : 22, 0], neck: [0, 6, 0], hipL: [0, 0, 0], hipR: [0, 0, 0], knL: 90, knR: 90, ftL: 20, ftR: 20, downR: true, elR: 90, shL: [0, 6, 0], elL: 20 });
  }

  function slider(ext) {
    return S({ hipR: [70, 4, 0], knR: ext ? 25 : 105, ftR: 20, shL: [24, -24, 0], shR: [24, -3, 0], elL: 0, elR: 0, neck: [ext ? 0 : 30, 0, 0] });
  }
  function lado(abd) {
    return P({ root: [0, 0, 90], neck: [0, -18, 0], shR: [176, 0, 0], elR: 0, shL: [10, 4, 0], elL: 25, hipR: [40, 9, 0], knR: 80, ftR: 10, hipL: [-4, abd, 0], knL: 0, ftL: 0 });
  }
  function almeja(open) {
    return P({ root: [0, 0, 90], neck: [0, -18, 0], shR: [176, 0, 0], elR: 0, shL: [10, 4, 0], elL: 25, hipR: [45, 9, 0], knR: 90, ftR: 0, hipL: [45, -22, open], knL: 90, ftL: 0 });
  }
  function monster(abd) {
    return P({ root: [10, 0, 0], sp2: [-4, 0, 0], hipL: [38, abd, 0], hipR: [38, abd, 0], knL: 36, knR: 36, ftL: -8, ftR: -8, shL: [35, 6, 0], shR: [35, 6, 0], elL: 95, elR: 95 });
  }
  function rdl(down) {
    const o = { downL: true, downR: true, elL: 4, elR: 4, hipL: [0, 3, 0], knL: 8, ftL: -8, hipR: [0, 3, 0], knR: 38, ftR: 12 };
    if (down) Object.assign(o, { root: [70, 0, 0], hipL: [70, 3, 0], knL: 14, ftL: -14, hipR: [-2, 3, 0], knR: 6, ftR: 40, neck: [-18, 0, 0] });
    return P(o);
  }
  // Marcha en el sitio: side 1 = pie izquierdo delante. mid = fase de apoyo medio, con la otra pierna en vuelo.
  function paso(side, mid) {
    const a = side === 1 ? 'L' : 'R', b = side === 1 ? 'R' : 'L', o = {};
    if (mid) Object.assign(o, { ['hip' + a]: [2, 3, 0], ['kn' + a]: 4, ['ft' + a]: -2, ['hip' + b]: [30, 3, 0], ['kn' + b]: 65, ['ft' + b]: -5, ['sh' + a]: [0, 8, 0], ['sh' + b]: [0, 8, 0] });
    else Object.assign(o, { ['hip' + a]: [22, 3, 0], ['kn' + a]: 4, ['ft' + a]: -12, ['hip' + b]: [-14, 3, 0], ['kn' + b]: 20, ['ft' + b]: 2, ['sh' + a]: [-18, 8, 0], ['sh' + b]: [20, 8, 0] });
    o.elL = 18; o.elR = 18;
    return P(o);
  }

  const api = { build, apply, settle, lerpPose, EX, L };
  if (typeof module !== 'undefined') module.exports = api; else G.T12 = api;
})(this);
