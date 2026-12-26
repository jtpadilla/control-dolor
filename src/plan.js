// Plan de recuperación por fases: qué toca cada día. Reglas en docs/specs/domain/plan-recuperacion.md.
(function (G) {
  const MOV = ['gato-vaca', 'libro-abierto', 'rotacion-toracica'];
  // A diario en todas las fases: la movilidad y el estiramiento de psoas
  const BASE = [...MOV, 'psoas'];
  const TRAC = ['traccion-lateral', 'traccion-axial'];
  const ESTAB = ['bird-dog', 'dead-bug', 'puente-miniband', 'plancha-lateral'];
  const FUERZA = ['remo-banda', 'ytw', 'superman'];
  const GLUTEO = ['puente-miniband', 'abduccion-lateral', 'monster-walk', 'almeja'];

  // Un único plan para espalda (T12) y cadera. daily: todos los días.
  // back y hip: los dos bloques de los días de fuerza, que se alternan.
  const F3 = { daily: [...BASE, 'marcha'], back: [...ESTAB, ...FUERZA], hip: [...GLUTEO, 'rdl-unipodal', 'plancha-lateral'] };
  const PHASES = {
    1: { name: 'Calmar y descargar', weeks: 'semanas 1–2', daily: [...MOV, 'extension-toalla', 'psoas', ...TRAC, 'deslizamiento-ciatico', 'lateral-pie'], back: [], hip: [], next: 'Menos molestia y más soltura, en la espalda y en la cadera.' },
    2: { name: 'Estabilizar', weeks: 'semanas 3–4', daily: [...BASE, ...TRAC], back: ESTAB, hip: GLUTEO, next: 'Técnica controlada y sin dolor.' },
    3: { name: 'Fortalecer', weeks: 'semanas 5–8', ...F3, next: 'Los ejercicios resultan fáciles. Entonces progresa con más repeticiones, una banda más dura o más segundos de plancha.' },
    m: { name: 'Mantenimiento', weeks: 'a partir de la semana 8', ...F3, next: null }
  };
  const ORDER = ['1', '2', '3', 'm'];
  // Zona de cada ejercicio: solo es una etiqueta, el plan es uno
  const Z_HIP = [...TRAC, 'deslizamiento-ciatico', 'abduccion-lateral', 'almeja', 'monster-walk', 'rdl-unipodal', 'marcha'];
  const Z_BOTH = ['puente-miniband', 'plancha-lateral', 'lateral-pie'];
  const zone = id => Z_BOTH.includes(id) ? 'Espalda y cadera' : Z_HIP.includes(id) ? 'Cadera' : 'Espalda';

  const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const DEF = { phase: '1', days: [0, 2, 4], log: [], worse: null, pause: null };

  // Estados guardados cuando había dos planes (back y hip): la fase única es la más baja de las dos
  function migrate(st) {
    if (!PHASES[st.phase]) {
      const b = ORDER.indexOf(String(st.back)), h = ORDER.indexOf(String(st.hip));
      st.phase = b < 0 ? DEF.phase : ORDER[h < 0 ? b : Math.min(b, h)];
    }
    delete st.back; delete st.hip;
    return st;
  }
  // d: 0 = lunes … 6 = domingo. wk: número de semana (weekIndex), para que la alternancia siga de una semana a otra.
  function dayPlan(st, d, wk = 0) {
    const ph = PHASES[st.phase] || PHASES[1], hasDays = ph.back.length > 0;
    const days = st.days.slice().sort((x, y) => x - y), idx = days.indexOf(d), n = wk * days.length + idx;
    // Los días de fuerza alternan los bloques: uno de espalda, el siguiente de cadera
    const turn = idx < 0 || !hasDays ? null : n % 2 === 0 ? 'back' : 'hip';
    let list = turn ? ph[turn].slice() : [];
    // Abducción de lado y almeja trabajan lo mismo (glúteo medio): una en cada día de cadera
    if (list.includes('abduccion-lateral') && list.includes('almeja'))
      list = list.filter(id => id !== (((n - 1) / 2) % 2 === 0 ? 'almeja' : 'abduccion-lateral'));
    return { daily: ph.daily, days: list, strengthDay: list.length > 0, turn, walk: true, hasDays };
  }
  // Resumen de lo que se hace todos los días, igual de lunes a domingo
  function dailySummary(st) {
    const p = PHASES[st.phase] ? st.phase : '1';
    return [p === '1' ? 'Movilidad y estiramientos' : 'Movilidad y psoas', p === '1' || p === '2' ? 'Descarga de cadera' : 'Marcha', 'Caminar 20–30 min'];
  }
  // Lo que se añade un día concreto (bloque de fuerza), o null si es solo lo diario
  function dayExtra(st, d, wk = 0) {
    const p = dayPlan(st, d, wk);
    if (!p.strengthDay) return null;
    return p.turn === 'hip' ? 'Fuerza de cadera' : (st.phase === '2' ? 'Estabilidad' : 'Estabilidad y fuerza') + ' de espalda';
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
      const prev = st.phase !== '1';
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

  const api = { PHASES, ORDER, DAYS, DEF, zone, migrate, dayPlan, dailySummary, dayExtra, weekIndex, weekOf, iso, dow, setLog, advice, pauseState };
  if (typeof module !== 'undefined') module.exports = api; else G.PLAN = api;
})(this);
