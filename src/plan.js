// Plan de recuperación por fases: qué toca cada día. Reglas en docs/specs/domain/plan-recuperacion.md.
(function (G) {
  const MOV = ['gato-vaca', 'libro-abierto', 'rotacion-toracica'];
  const ESTAB = ['bird-dog', 'dead-bug', 'puente', 'plancha-lateral'];
  const FUERZA = ['remo-banda', 'ytw', 'superman', 'retraccion'];

  // Espalda (T12). daily: todos los días. days: solo los días de estabilidad y fuerza.
  const BACK = {
    1: { name: 'Calmar y recuperar movimiento', weeks: 'semanas 1–2', daily: [...MOV, 'psoas', 'nino-lateral'], days: [], walk: true, next: 'Menos molestia y más soltura.' },
    2: { name: 'Estabilizar', weeks: 'semanas 3–4', daily: MOV, days: ESTAB, next: 'Técnica controlada y sin dolor.' },
    3: { name: 'Fortalecer', weeks: 'semanas 5–8', daily: MOV, days: [...ESTAB, ...FUERZA], next: 'Los ejercicios resultan fáciles. Entonces progresa con más repeticiones, una banda más dura o más segundos de plancha.' },
    m: { name: 'Mantenimiento', weeks: 'a partir de la semana 8', daily: MOV, days: [...ESTAB, ...FUERZA], next: null }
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
  // Con la cadera activa se quita la flexión profunda de cadera y el puente sin goma (lo sustituye el de miniband).
  function merge(a, b, hip) {
    let ids = uniq([...a, ...b]);
    if (hip) ids = ids.filter(id => id !== 'nino-lateral' && id !== 'rodillas-pecho');
    if (ids.includes('puente-miniband')) ids = ids.filter(id => id !== 'puente');
    return ids;
  }
  // d: 0 = lunes … 6 = domingo
  function dayPlan(st, d) {
    const b = BACK[st.back] || BACK[1], h = HIP[st.hip] || null, on = st.days.includes(d);
    const days = merge(b.days, h ? h.days : [], h);
    return { daily: merge(b.daily, h ? h.daily : [], h), days: on ? days : [], strengthDay: on && days.length > 0, walk: !!b.walk, hasDays: days.length > 0 };
  }
  // Resumen de un día para la rejilla semanal
  function daySummary(st, d) {
    const b = BACK[st.back] || BACK[1], h = HIP[st.hip] || null, p = dayPlan(st, d), out = [];
    out.push(st.back === '1' ? 'Movilidad y estiramientos' : 'Movilidad');
    if (h) out.push(st.hip === '3' ? 'Marcha' : 'Descarga de cadera');
    const hipDays = h && h.days.length > 0;
    if (p.strengthDay) out.push(!b.days.length ? 'Fuerza de cadera' : (st.back === '2' && !hipDays ? 'Estabilidad' : 'Estabilidad y fuerza'));
    if (p.walk) out.push('Caminar 20–30 min');
    return out;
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

  const api = { BACK, HIP, DAYS, DEF, dayPlan, daySummary, weekOf, iso, dow, setLog, advice, pauseState };
  if (typeof module !== 'undefined') module.exports = api; else G.PLAN = api;
})(this);
