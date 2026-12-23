// GENERADO por srv/gen_unidad.js desde src/app.jsx. No editar a mano.
window.PajorCalc = (function () {
const Zap = 0, Droplet = 0, Wind = 0, Disc = 0, Settings2 = 0, Wrench = 0;
const DAY = 86400000;
const LIMITE_DIA = 200;
const pad = n => String(n).padStart(2, '0');
const dayKey = d => { const x = new Date(d); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
const monthKey = d => dayKey(d).slice(0, 7);
const startOfDay = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const fmt = n => Math.round(n).toLocaleString('es-PE');
const soles = n => 'S/ ' + (Number(n) || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const TIEMPO_U = { meses: ['mes', 'meses'], dias: ['día', 'días'] };
const tiempoTxt = t => t && t.n > 0 ? `${t.n} ${TIEMPO_U[t.u] ? TIEMPO_U[t.u][t.n === 1 ? 0 : 1] : t.u}` : '';
const sumarTiempo = (fecha, t) => { const f = new Date(fecha); return t.u === 'dias' ? new Date(f.getFullYear(), f.getMonth(), f.getDate() + t.n) : new Date(f.getFullYear(), f.getMonth() + t.n, f.getDate()); };
const diasTxt = n => `${n} ${n === 1 ? 'día' : 'días'}`;
const compTxt = c => c.porTiempo ? (c.diasT < 0 ? `vencido hace ${diasTxt(-c.diasT)}` : c.diasT === 0 ? 'vence hoy' : `faltan ${diasTxt(c.diasT)}`) : c.restante == null ? 'sin control' : c.restante < 0 ? `vencido ${fmt(-c.restante)} km` : `faltan ${fmt(c.restante)} km`;
const RT_REGLA = { particular: { anios: 4, meses: 12, txt: 'cada año' }, servicio: { anios: 3, meses: 6, txt: 'cada 6 meses' } };
const reglaRT = uso => RT_REGLA[uso === 'servicio' ? 'servicio' : 'particular'];
const primeraRT = v => { const a = Number(v && v.anio); return a > 1950 ? a + reglaRT(v.uso).anios : null; };
const esFechaISO = x => /^\d{4}-\d{2}-\d{2}$/.test(x || '');
const diasDesde = t => Math.round((startOfDay(Date.now()) - startOfDay(t)) / DAY);
const COMP_DEF = [
  { key: 'bujias', nombre: 'Bujías', frecuencia: 14000, icon: Zap },
  { key: 'aceite', nombre: 'Aceite / Filtros', frecuencia: 5000, icon: Droplet },
  { key: 'filtroAire', nombre: 'Filtro de aire', frecuencia: 10000, icon: Wind },
  { key: 'frenos', nombre: 'Pastillas de freno', frecuencia: 20000, icon: Disc },
  { key: 'alineacion', nombre: 'Alineación / Balanceo', frecuencia: 10000, icon: Settings2 },
];
const DOCS = [['soat', 'SOAT', 'SOAT'], ['citv', 'Revisión Técnica (CITV)', 'CITV'], ['gas', 'Revisión anual de gas', 'Gas anual'], ['cilindro', 'Certificación de cilindro', 'Cilindro']];
const KM_TIPOS = ['lectura', 'entrega', 'alta', 'ajuste'];
const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const lecturasDe = (placa, records) => records.filter(r => r.placa === placa && !r.anulado && KM_TIPOS.includes(r.tipo) && typeof r.km === 'number')
  .map(r => ({ t: new Date(r.fecha).getTime(), km: r.km, r })).sort((a, b) => a.t - b.t);
const esCorte = x => (x.r.tipo === 'lectura' && x.r.revision !== false) || x.r.tipo === 'alta' || x.r.tipo === 'entrega';
const corteTxt = x => !x ? 'revisión' : x.r.tipo === 'entrega' ? (x.r.modo === 'devolucion' ? 'devolución' : 'entrega') : x.r.tipo === 'alta' ? 'alta' : 'revisión';
const conductorDelTramo = q => q.r.tipo === 'entrega' ? (q.r.modo === 'devolucion' ? q.r.conductor : q.r.conductorAnterior) : q.r.conductor;
const RANK = { verde: 0, ambar: 1, rojo: 2 };
const r2p = x => Math.round(Number(x) * 100) / 100;
const papParteBase = r => { const m = Number(r.monto) || 0, rp = r.reparto; return rp && rp.modo === 'pajor' ? 0 : rp && rp.modo === 'compartida' ? Number(rp.conductor) || 0 : m; };
const papParte = r => { const p = papParteBase(r), pe = r.pagoEntidad, m = Number(r.monto) || 0; return pe && pe.ajustar && m > 0 ? r2p(p * Number(pe.monto) / m) : p; };
function analizar(v, records) {
  const now = Date.now();
  const hist = records.filter(r => r.placa === v.placa).sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
  const recs = hist.filter(r => !r.anulado);
  const lect = lecturasDe(v.placa, records);
  const ultima = lect.length ? lect[lect.length - 1] : null;
  const calDias = (a, b) => Math.round((startOfDay(b) - startOfDay(a)) / DAY);
  const revs = lect.filter(esCorte);
  const periodos = [];
  for (let i = 1; i < revs.length; i++) {
    const p = revs[i - 1], q = revs[i]; const dias = Math.max(1, calDias(p.t, q.t)); const km = q.km - p.km; const limite = dias * LIMITE_DIA;
    const fin = corteTxt(q); const porActa = fin === 'entrega' || fin === 'devolución'; const cond = conductorDelTramo(q) || '';
    periodos.push({ desde: p.t, hasta: q.t, dias, kmIni: p.km, kmFin: q.km, km, limite, exceso: km - limite, dow: new Date(q.t).getDay(), enDia: porActa || v.diaRevision == null || v.diaRevision === '' || new Date(q.t).getDay() === Number(v.diaRevision), conductor: cond, sinConductor: !cond, inicio: corteTxt(p), fin });
  }
  const ultimaRev = revs.length ? revs[revs.length - 1] : null;
  const ultimoPeriodo = periodos.length ? periodos[periodos.length - 1] : null;
  let enCurso = null;
  if (ultimaRev && ultima && ultima.t > ultimaRev.t && ultima.km >= ultimaRev.km) { const dias = Math.max(1, calDias(ultimaRev.t, ultima.t)); const km = ultima.km - ultimaRev.km; enCurso = { desde: ultimaRev.t, hasta: ultima.t, dias, km, limite: dias * LIMITE_DIA, exceso: km - dias * LIMITE_DIA }; }
  const diasDesdeRev = ultimaRev ? diasDesde(ultimaRev.t) : null;
  const tieneDia = v.diaRevision != null && v.diaRevision !== '';
  const tocaHoy = tieneDia && Number(v.diaRevision) === new Date(now).getDay() && diasDesdeRev !== 0;
  const revEstado = diasDesdeRev == null || diasDesdeRev > 7 ? 'rojo' : (tocaHoy || diasDesdeRev === 7) ? 'ambar' : 'verde';
  const kmEstado = ultimoPeriodo && ultimoPeriodo.exceso > 0 && ultimoPeriodo.fin !== 'entrega' && ultimoPeriodo.fin !== 'devolución' ? 'rojo' : enCurso && enCurso.exceso > 0 ? 'ambar' : 'verde';
  const baseProm = lect.filter(x => ultima && x.t <= ultima.t - 14 * DAY).pop() || lect[0];
  const promDia = ultima && baseProm && ultima.t > baseProm.t ? (ultima.km - baseProm.km) / Math.max(1, (ultima.t - baseProm.t) / DAY) : 0;
  const diasSinLectura = ultima ? diasDesde(ultima.t) : null;
  const hoy0 = startOfDay(now).getTime();
  const componentes = Object.entries(v.componentes || {}).map(([key, c]) => {
    const kmF = Number(c.frecuencia) || 0;
    const proximo = kmF ? c.ultimoKm + kmF : null;
    const restante = kmF ? proximo - v.kmActual : null;
    const estKm = restante == null ? null : restante < 0 ? 'rojo' : restante < Math.min(1000, kmF * 0.2) ? 'ambar' : 'verde';
    const dias = restante != null && restante >= 0 && promDia > 0 ? Math.floor(restante / promDia) : null;
    const t = c.tiempo && c.tiempo.n > 0 ? c.tiempo : null;
    const proxFecha = t && c.ultimaFecha ? sumarTiempo(c.ultimaFecha, t) : null;
    const diasT = proxFecha ? Math.round((startOfDay(proxFecha).getTime() - hoy0) / DAY) : null;
    const estT = diasT == null ? null : diasT < 0 ? 'rojo' : diasT <= 15 ? 'ambar' : 'verde';
    const diasKm = restante == null ? null : restante < 0 ? Math.floor(restante / Math.max(promDia, 1)) : dias != null ? dias : restante / LIMITE_DIA;
    const porTiempo = estT != null && (estKm == null || RANK[estT] > RANK[estKm] || (RANK[estT] === RANK[estKm] && diasT <= diasKm));
    const estado = estKm == null ? (estT || 'verde') : estT == null ? estKm : RANK[estT] > RANK[estKm] ? estT : estKm;
    const urg = Math.min(diasKm == null ? 1e9 : diasKm, diasT == null ? 1e9 : diasT);
    const def = COMP_DEF.find(d => d.key === key);
    return { key, ...c, frecuencia: kmF, tiempo: t, proximo, restante, estado, dias, proxFecha, diasT, porTiempo, urg, icon: def ? def.icon : Wrench };
  });
  const t0 = startOfDay(now).getTime();
  const docs = DOCS.map(([key, nombre, corto]) => {
    const f = v.docs && v.docs[key];
    const pr = key === 'citv' ? primeraRT(v) : null;
    if (pr && new Date(now).getFullYear() < pr && !esFechaISO(f)) return { key, nombre, corto, fecha: null, dias: null, na: true, auto: true, primeraRT: pr, estado: 'verde' };
    if (pr && (!f || f === 'NA')) {
      const anioHoy = new Date(now).getFullYear();
      return { key, nombre, corto, fecha: null, dias: null, primeraRT: pr, pendienteRT: true, estado: anioHoy === pr ? 'ambar' : 'rojo' };
    }
    if (f === 'NA') return { key, nombre, corto, fecha: null, dias: null, na: true, estado: 'verde' };
    if (!f) return { key, nombre, corto, fecha: null, dias: null, estado: 'rojo' };
    const [y, m, d] = f.split('-').map(Number);
    const dias = Math.round((new Date(y, m - 1, d).getTime() - t0) / DAY);
    return { key, nombre, corto, fecha: new Date(y, m - 1, d), dias, estado: dias < 0 ? 'rojo' : dias < 15 ? 'ambar' : 'verde' };
  });
  const cargas = recs.filter(r => r.tipo === 'combustible');
  const rend = [];
  cargas.forEach((c, i) => { if (i > 0 && c.galones > 0) { const r = (c.km - cargas[i - 1].km) / c.galones; if (r > 0) rend.push({ id: c.id, valor: r, fecha: c.fecha }); } });
  let alertaRend = null;
  if (rend.length >= 2) {
    const ult = rend[rend.length - 1]; const prev = rend.slice(-4, -1); const prom = prev.reduce((s, x) => s + x.valor, 0) / prev.length;
    const caida = (prom - ult.valor) / prom;
    if (caida > 0.15) alertaRend = { ultimo: ult.valor, promedio: prom, caida };
  }
  const costoDe = r => r.tipo === 'mantenimiento' ? (['registrado', 'aprobado'].includes(r.estado) ? Number(r.costo) || 0 : 0) : r.tipo === 'combustible' ? Number(r.soles) || 0 : r.tipo === 'papeleta' ? Number(r.monto) || 0 : 0;
  const gasto = { mant: 0, comb: 0, pap: 0, total: 0 };
  const meses = {};
  recs.forEach(r => {
    const c = costoDe(r); if (!c) return;
    const k = r.tipo === 'mantenimiento' ? 'mant' : r.tipo === 'combustible' ? 'comb' : 'pap';
    gasto[k] += c; gasto.total += c;
    const mk = monthKey(r.fecha); meses[mk] = meses[mk] || { mant: 0, comb: 0, pap: 0, total: 0 }; meses[mk][k] += c; meses[mk].total += c;
  });
  const pendientes = recs.filter(r => r.tipo === 'mantenimiento' && r.estado === 'pendiente');
  const peor = componentes.slice().sort((x, y) => x.urg - y.urg)[0] || null;
  const peorDoc = docs.slice().sort((x, y) => RANK[y.estado] - RANK[x.estado] || (x.na ? 1e9 : x.dias ?? -1e9) - (y.na ? 1e9 : y.dias ?? -1e9))[0];
  const estadoGeneral = ['rojo', 'ambar', 'verde'].find(e => [peor && peor.estado, peorDoc.estado, kmEstado, revEstado].includes(e));
  return { recs, hist, ultima, promDia, diasSinLectura, revs, periodos, ultimaRev, ultimoPeriodo, enCurso, diasDesdeRev, tocaHoy, revEstado, kmEstado, componentes, docs, rend, alertaRend, gasto, meses, pendientes, peor, peorDoc, estadoGeneral, costoDe };
}
return { analizar, compTxt, tiempoTxt, norm, fmt, soles, papParte };
})();
