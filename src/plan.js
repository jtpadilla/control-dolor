// Plan de recuperación por fases: qué toca cada día. Reglas en docs/specs/domain/plan-recuperacion.md.
(function (G) {
  const MOV = ['gato-vaca', 'libro-abierto', 'rotacion-toracica'];
  // A diario en todas las fases: la movilidad y los dos estiramientos (psoas y costado)
  const BASE = [...MOV, 'psoas', 'lateral-pie'];
  const TRAC = ['traccion-lateral', 'traccion-axial'];
  const ESTAB = ['bird-dog', 'dead-bug', 'puente-miniband', 'plancha-lateral'];
  const FUERZA = ['remo-banda', 'ytw', 'superman'];
  const GLUTEO = ['puente-miniband', 'abduccion-lateral', 'monster-walk', 'almeja'];

  // Un único plan para espalda (T12) y cadera. daily: todos los días.
  // back y hip: los dos bloques de los días de bloque. Cada día se elige si toca bloque y cuál.
  const F3 = { daily: [...BASE, 'marcha'], back: [...ESTAB, ...FUERZA], hip: [...GLUTEO, 'rdl-unipodal', 'plancha-lateral'] };
  const PHASES = {
    1: { name: 'Calmar y descargar', weeks: 'semanas 1–2', daily: [...MOV, 'extension-toalla', 'psoas', 'lateral-pie', ...TRAC, 'deslizamiento-ciatico'], back: [], hip: [], next: 'Menos molestia y más soltura, en la espalda y en la cadera.' },
    2: { name: 'Estabilizar', weeks: 'semanas 3–4', daily: [...BASE, ...TRAC], back: ESTAB, hip: GLUTEO, next: 'Técnica controlada y sin dolor.' },
    3: { name: 'Fortalecer', weeks: 'semanas 5–8', ...F3, next: 'Los ejercicios resultan fáciles. Entonces progresa con más repeticiones, una banda más dura o más segundos de plancha.' },
    m: { name: 'Mantenimiento', weeks: 'a partir de la semana 8', ...F3, next: null }
  };
  const ORDER = ['1', '2', '3', 'm'];
  // Zona de cada ejercicio: solo es una etiqueta, el plan es uno
  const Z_HIP = [...TRAC, 'deslizamiento-ciatico', 'abduccion-lateral', 'almeja', 'monster-walk', 'rdl-unipodal', 'marcha'];
  const Z_BOTH = ['puente-miniband', 'plancha-lateral', 'lateral-pie'];
  // Ejercicios que propone alguna fase: solo esos tienen zona
  const inPlan = id => ORDER.some(k => ['daily', 'back', 'hip'].some(g => PHASES[k][g].includes(id)));
  const zone = id => Z_BOTH.includes(id) ? 'Espalda y cadera' : Z_HIP.includes(id) ? 'Cadera' : 'Espalda';

  const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  // blocks: los días en los que se ha elegido bloque, [{ date: 'AAAA-MM-DD', turn: 'back' | 'hip' }], por fecha
  const DEF = { phase: '3', blocks: [], log: [], worse: null, pause: null };
  const LABEL = { back: 'Bloque de espalda', hip: 'Bloque de cadera' };

  // Estados guardados cuando había dos planes (back y hip): la fase única es la más baja de las dos
  function migrate(st) {
    if (!PHASES[st.phase]) {
      const b = ORDER.indexOf(String(st.back)), h = ORDER.indexOf(String(st.hip));
      st.phase = b < 0 ? DEF.phase : ORDER[h < 0 ? b : Math.min(b, h)];
    }
    // days: de cuando los días de bloque eran días fijos de la semana
    delete st.back; delete st.hip; delete st.days;
    if (!Array.isArray(st.blocks)) st.blocks = [];
    st.blocks = st.blocks.filter(e => e && typeof e.date === 'string' && LABEL[e.turn]);
    return st;
  }
  // Bloque elegido para una fecha (AAAA-MM-DD): 'back', 'hip' o null si es solo lo diario
  function turnOf(st, date) {
    const e = st.blocks.find(x => x.date === date);
    return e ? e.turn : null;
  }
  // Elige el bloque de una fecha; turn null lo quita. Se guardan los 60 últimos.
  function setBlock(st, date, turn) {
    const l = st.blocks.filter(e => e.date !== date);
    if (LABEL[turn]) l.push({ date, turn });
    l.sort((a, b) => a.date < b.date ? -1 : 1);
    st.blocks = l.slice(-60);
  }
  // Último bloque anterior a una fecha, o null
  function lastBlock(st, date) {
    const l = st.blocks.filter(e => e.date < date);
    return l.length ? l[l.length - 1] : null;
  }
  // Los bloques se alternan: toca el contrario del último (el de espalda si no hay ninguno)
  function nextTurn(st, date) {
    const l = lastBlock(st, date);
    return l && l.turn === 'back' ? 'hip' : 'back';
  }
  // Qué toca en una fecha (AAAA-MM-DD), según el bloque elegido para ese día
  function dayPlan(st, date) {
    const ph = PHASES[st.phase] || PHASES[3], hasDays = ph.back.length > 0;
    const turn = hasDays ? turnOf(st, date) : null;
    let list = turn ? ph[turn].slice() : [];
    // Abducción de lado y almeja trabajan lo mismo (glúteo medio): una en cada día de cadera
    if (list.includes('abduccion-lateral') && list.includes('almeja')) {
      const n = st.blocks.filter(e => e.turn === 'hip' && e.date < date).length;
      list = list.filter(id => id !== (n % 2 === 0 ? 'almeja' : 'abduccion-lateral'));
    }
    return { daily: ph.daily, days: list, strengthDay: list.length > 0, turn, label: turn ? LABEL[turn] : null, walk: true, hasDays };
  }
  // Resumen de lo que se hace todos los días, igual de lunes a domingo
  function dailySummary(st) {
    const p = PHASES[st.phase] ? st.phase : '3';
    return ['Movilidad y estiramientos', p === '1' || p === '2' ? 'Descarga de cadera' : 'Marcha', 'Caminar 20–30 min'];
  }
  // Las siete fechas (AAAA-MM-DD) de la semana de una fecha, de lunes a domingo
  function weekDates(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return DAYS.map(() => { const s = iso(d); d.setDate(d.getDate() + 1); return s; });
  }
  // Días enteros entre dos fechas AAAA-MM-DD
  function daysBetween(a, b) {
    const t = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
    return Math.round((t(b) - t(a)) / 864e5);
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

  const api = { PHASES, ORDER, DAYS, DEF, LABEL, zone, inPlan, migrate, turnOf, setBlock, lastBlock, nextTurn, dayPlan, dailySummary, weekDates, daysBetween, weekOf, iso, dow, setLog, advice, pauseState };
  if (typeof module !== 'undefined') module.exports = api; else G.PLAN = api;
})(this);
