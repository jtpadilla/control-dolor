// Plan de recuperación por fases: qué toca cada día. Reglas en docs/specs/domain/plan-recuperacion.md.
(function (G) {
  const MOV = ['gato-vaca', 'libro-abierto', 'rotacion-toracica'];
  // A diario en todas las fases: la movilidad y el estiramiento de psoas
  const BASE = [...MOV, 'psoas'];
  const ESTAB = ['bird-dog', 'dead-bug', 'puente-miniband', 'plancha-lateral'];
  const FUERZA = ['remo-banda', 'ytw', 'superman'];

  // Espalda (T12). daily: todos los días. days: solo los días de estabilidad y fuerza.
  const BACK = {
    1: { name: 'Calmar y recuperar movimiento', weeks: 'semanas 1–2', daily: [...MOV, 'extension-toalla', 'psoas', 'nino-lateral'], days: [], walk: true, next: 'Menos molestia y más soltura.' },
    2: { name: 'Estabilizar', weeks: 'semanas 3–4', daily: BASE, days: ESTAB, walk: true, next: 'Técnica controlada y sin dolor.' },
    3: { name: 'Fortalecer', weeks: 'semanas 5–8', daily: BASE, days: [...ESTAB, ...FUERZA], walk: true, next: 'Los ejercicios resultan fáciles. Entonces progresa con más repeticiones, una banda más dura o más segundos de plancha.' },
    m: { name: 'Mantenimiento', weeks: 'a partir de la semana 8', daily: BASE, days: [...ESTAB, ...FUERZA], walk: true, next: null }
  };
  // Cadera. 0 = sin rutina de cadera.
  const HIP = {
    0: null,
    1: { name: 'Descarga y alivio', daily: ['traccion-lateral', 'traccion-axial', 'deslizamiento-ciatico', 'lateral-pie'], days: [] },
    2: { name: 'Estabilizadores', daily: ['traccion-lateral', 'traccion-axial'], days: ['puente-miniband', 'abduccion-lateral', 'monster-walk', 'almeja'] },
    3: { name: 'Integración funcional', daily: ['marcha'], days: ['puente-miniband', 'abduccion-lateral', 'monster-walk', 'almeja', 'rdl-unipodal', 'plancha-lateral'] }
  };
  const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const DEF = { back: '1', hip: '0', days: [0, 2, 4], log: [], worse: null, pause: null };

  const uniq = a => [...new Set(a)];
  // Con la cadera activa se quita la flexión profunda de cadera.
  function merge(a, b, hip) {
    let ids = uniq([...a, ...b]);
    if (hip) ids = ids.filter(id => id !== 'nino-lateral' && id !== 'rodillas-pecho');
    return ids;
  }
  // d: 0 = lunes … 6 = domingo. wk: número de semana (weekIndex), para que la alternancia siga de una semana a otra.
  function dayPlan(st, d, wk = 0) {
    const b = BACK[st.back] || BACK[1], h = HIP[st.hip] || null, hipDays = h ? h.days : [];
    const days = st.days.slice().sort((x, y) => x - y), idx = days.indexOf(d), on = idx >= 0;
    // Con espalda y cadera a la vez se alternan los días de fuerza: uno de espalda, el siguiente de cadera
    const both = b.days.length > 0 && hipDays.length > 0, n = wk * days.length + idx;
    const turn = !on ? null : !both ? 'all' : n % 2 === 0 ? 'back' : 'hip';
    let list = on ? merge(turn === 'hip' ? [] : b.days, turn === 'back' ? [] : hipDays, h) : [];
    // Abducción de lado y almeja trabajan lo mismo (glúteo medio): una en cada día de cadera
    if (list.includes('abduccion-lateral') && list.includes('almeja')) {
      const t = both ? (n - 1) / 2 : n;
      list = list.filter(id => id !== (t % 2 === 0 ? 'almeja' : 'abduccion-lateral'));
    }
    return { daily: merge(b.daily, h ? h.daily : [], h), days: list, strengthDay: list.length > 0, turn, walk: !!b.walk, hasDays: b.days.length + hipDays.length > 0 };
  }
  // Resumen de lo que se hace todos los días, igual de lunes a domingo
  function dailySummary(st) {
    const b = BACK[st.back] || BACK[1], h = HIP[st.hip] || null, out = [];
    out.push(st.back === '1' ? 'Movilidad y estiramientos' : 'Movilidad y psoas');
    if (h) out.push(st.hip === '3' ? 'Marcha' : 'Descarga de cadera');
    if (b.walk) out.push('Caminar 20–30 min');
    return out;
  }
  // Lo que se añade un día concreto (estabilidad y fuerza), o null si es solo lo diario
  function dayExtra(st, d, wk = 0) {
    const b = BACK[st.back] || BACK[1], p = dayPlan(st, d, wk);
    if (!p.strengthDay) return null;
    const estab = st.back === '2' ? 'Estabilidad' : 'Estabilidad y fuerza';
    return p.turn === 'back' ? estab + ' de espalda' : p.turn === 'hip' || !b.days.length ? 'Fuerza de cadera' : estab;
  }
  // Número de semana correlativo (cambia cada lunes, hora local)
  function weekIndex(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 6048e5);
  }
  // Lunes de la semana de una fecha, como AAAA-MM-DD (hora local)
  function weekOf(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return iso(d);
  }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dow(date) { return (date.getDay() + 6) % 7; }
  function setLog(st, week, v) {
    const log = st.log.filter(e => e.week !== week);
    if (v !== null) log.push({ week, v });
    log.sort((a, b) => a.week < b.week ? -1 : 1);
    st.log = log.slice(-26);
  }
  // Avisos según las reglas de dominio
  function advice(st, today) {
    const out = [];
    if (st.worse === iso(today)) {
      const prev = st.back !== '1' || (st.hip !== '0' && st.hip !== '1');
      out.push(prev ? 'Hoy estás peor que ayer: vuelve a la fase anterior unos días.' : 'Hoy estás peor que ayer: reduce el recorrido y las repeticiones unos días. Si no cede, consulta con un fisio.');
    }
    const l = st.log;
    if (l.length >= 4 && l[l.length - 1].v > 0 && l[l.length - 1].v >= l[l.length - 4].v)
      out.push('Llevas 3–4 semanas sin mejoría: pide una valoración presencial con un fisio.');
    return out;
  }
  // Micropausas: minutos desde la última pausa y estado
  function pauseState(st, now) {
    if (!st.pause) return { min: null, due: false, late: false };
    const min = Math.floor((now - st.pause) / 60000);
    return { min, due: min >= 30, late: min >= 45 };
  }

  const api = { BACK, HIP, DAYS, DEF, dayPlan, dailySummary, dayExtra, weekIndex, weekOf, iso, dow, setLog, advice, pauseState };
  if (typeof module !== 'undefined') module.exports = api; else G.PLAN = api;
})(this);
