// Página del conductor (unidad.html): solo lectura. Los cálculos son los mismos de la app (unidad-calc.js).
(function () {
  var BASES = { minaya: 'https://yasbouqlmvvcikhjxpfj.supabase.co' };
  var q = new URLSearchParams(location.search);
  var FN = (BASES[q.get('b')] || 'https://hnzckyglkkgiogrucsgs.supabase.co') + '/functions/v1/unidad-publica';
  var t = q.get('t') || '';
  const P = window.PajorCalc;
  const $ = i => document.getElementById(i);
  const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = { verde: 'var(--vc)', ambar: 'var(--ac)', rojo: 'var(--rc)' };
  const fmt = P.fmt;
  const fecha = d => new Date(d).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' });
  const corta = d => new Date(d).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });
  const may = s => s.replace(/^./, x => x.toUpperCase());
  const dias = n => n + (Math.abs(n) === 1 ? ' día' : ' días');
  const pill = (e, x) => `<span class="pill ${e}">${esc(x)}</span>`;
  const anillo = (p, e, txt) => { const r = 27, L = 2 * Math.PI * r; return `<div class="anillo"><svg width="64" height="64" viewBox="0 0 64 64"><circle class="base" cx="32" cy="32" r="${r}"/><circle class="val" cx="32" cy="32" r="${r}" stroke="${C[e]}" stroke-dasharray="${L}" stroke-dashoffset="${L}" data-off="${L * (1 - p / 100)}"/></svg><span>${esc(txt)}</span></div>`; };
  const animar = el => requestAnimationFrame(() => requestAnimationFrame(() => { el.querySelectorAll('.anillo .val').forEach(c => c.style.strokeDashoffset = c.dataset.off); el.querySelectorAll('.rev .barra i').forEach(b => b.style.width = b.dataset.w); }));
  const CAT = { 'Motor/Bujías/Aceite': 'Motor', 'Suspensión/Dirección': 'Suspensión', 'Sistema Eléctrico': 'Eléctrico', 'Transmisión/Embrague': 'Transmisión', 'Sistema de gas (GNV/GLP)': 'Gas', 'Documentos/Carrocería/Auxilio': 'Carrocería', 'Frenos': 'Frenos', 'Llantas': 'Llantas' };

  let D = null, vista = 'resumen', cat = 'Todo';
  const abiertos = { revs: 4, paps: false, hist: 6 };

  function preparar(j) {
    const v = j.vehiculo, recs = j.registros || [];
    const a = P.analizar(v, recs);
    const toca = a.componentes.slice().sort((x, y) => x.urg - y.urg).map(c => {
      let p = 0;
      if (c.porTiempo && c.proxFecha && c.ultimaFecha) p = (Date.now() - new Date(c.ultimaFecha)) / (new Date(c.proxFecha) - new Date(c.ultimaFecha)) * 100;
      else if (c.frecuencia) p = (v.kmActual - c.ultimoKm) / c.frecuencia * 100;
      p = c.estado === 'rojo' ? 100 : Math.max(0, Math.min(100, Math.round(p || 0)));
      const cada = [c.frecuencia ? fmt(c.frecuencia) + ' km' : '', c.tiempo ? P.tiempoTxt(c.tiempo) : ''].filter(Boolean).join(' o ');
      const ult = [c.ultimoKm != null ? fmt(c.ultimoKm) + ' km' : '', c.ultimaFecha ? fecha(c.ultimaFecha) : ''].filter(Boolean).join(', ');
      return { n: c.nombre || c.key, d: (ult ? 'Último cambio: ' + ult : '') + (cada ? ' · cada ' + cada : ''), falta: may(P.compTxt(c)), p, e: c.estado };
    });
    const docs = a.docs.filter(d => !d.na).map(d => ({ n: d.nombre, ic: { soat: 'S', citv: 'RT', gas: 'G', cilindro: 'C' }[d.key] || 'D', e: d.estado, orden: d.dias == null ? -1e9 : d.dias,
      d: d.pendienteRT ? 'Primera revisión técnica: ' + d.primeraRT : d.fecha ? 'Vence el ' + fecha(d.fecha) : 'Sin fecha registrada',
      pill: d.pendienteRT ? (d.estado === 'ambar' ? 'Le toca este año' : 'Pendiente') : d.dias == null ? 'Sin dato' : d.dias < 0 ? 'Venció hace ' + dias(-d.dias) : d.dias === 0 ? 'Vence hoy' : 'Faltan ' + dias(d.dias) }));
    if (j.contrato && j.contrato.fin) {
      const h = new Date(); h.setHours(0, 0, 0, 0); const [y, m, d] = String(j.contrato.fin).split('-').map(Number); const n = Math.round((new Date(y, m - 1, d) - h) / 86400000);
      docs.push({ n: 'Tu contrato', ic: 'Co', e: n < 0 ? 'rojo' : n <= 15 ? 'ambar' : 'verde', orden: n, d: 'Vence el ' + fecha(new Date(y, m - 1, d)), pill: n < 0 ? 'Venció hace ' + dias(-n) : n === 0 ? 'Vence hoy' : 'Faltan ' + dias(n) });
    }
    docs.sort((x, y) => x.orden - y.orden);
    const revs = a.periodos.filter(p => p.conductor && P.norm(p.conductor) === P.norm(v.conductor)).reverse().map(p => ({ f: corta(p.hasta), km: p.kmFin, rec: p.km, dias: p.dias, lim: p.limite }));
    const paps = recs.filter(r => r.tipo === 'papeleta').sort((x, y) => new Date(y.fecha) - new Date(x.fecha)).map(r => {
      const pajor = r.reparto && r.reparto.modo === 'pajor';
      const pagada = !!r.pagoEntidad || r.estadoPapeleta === 'Pagada';
      const e = pajor || pagada ? 'verde' : r.estadoPapeleta === 'En descargo' ? 'ambar' : 'rojo';
      return { n: [r.entidad, r.descripcion].filter(Boolean).join(' · '), d: fecha(r.fecha) + (r.numero ? ' · N.º ' + r.numero : ''), e, monto: e === 'rojo' ? P.papParte(r) : 0,
        pill: pajor ? 'La asume Pajor' : pagada ? 'Pagada' : e === 'ambar' ? 'En descargo' : 'Pendiente ' + P.soles(P.papParte(r)) };
    });
    const hist = recs.filter(r => r.tipo === 'mantenimiento').sort((x, y) => new Date(y.fecha) - new Date(x.fecha)).map(r => ({ f: r.fecha, km: r.km, n: r.pieza || r.descripcion || 'Trabajo en la unidad', d: [r.posicion, r.pieza && P.norm(r.descripcion) !== P.norm(r.pieza) ? r.descripcion : ''].filter(Boolean).join(' · '), c: CAT[r.categoria] || 'Otros', suelto: !r.piezaKey }));
    return { v, a, toca, docs, revs, paps, hist, otros: hist.filter(h => h.suelto) };
  }

  function cardMant(x, i) { return `<div class="card mant anim" style="--i:${i}">${anillo(x.p, x.e, x.p + '%')}<div class="t"><b>${esc(x.n)}</b><small>${esc(x.d)}</small>${pill(x.e, x.falta)}</div></div>`; }
  const vacio = x => `<p class="nota">${x}</p>`;
  const cardTrabajo = (h, i) => { const d = new Date(h.f); return `<div class="card hist anim" style="--i:${i}"><div class="dia"><b>${d.getDate()}</b><small>${d.toLocaleDateString('es-PE', { month: 'short' }).replace('.', '')}</small></div><div class="t"><b>${esc(h.n)}</b><small>${esc([d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() : '', h.km != null ? fmt(h.km) + ' km' : '', h.c, h.d].filter(Boolean).join(' · '))}</small></div></div>`; };
  const R = {
    resumen: () => {
      const u = D.toca[0], d = D.docs[0], rv = D.revs[0], pp = D.paps.filter(p => p.e === 'rojo'), tot = pp.reduce((s, p) => s + p.monto, 0);
      const tarjetas = [
        ['mant', 'Lo más urgente', u ? u.n : 'Sin controles', u ? pill(u.e, u.falta) : ''],
        ['docs', 'Próximo vencimiento', d ? d.n : 'Sin documentos', d ? pill(d.e, d.pill) : ''],
        ['revs', 'Tu última revisión', rv ? rv.f + ' · ' + fmt(rv.rec) + ' km' : 'Aún sin revisiones', rv ? pill(rv.rec > rv.lim ? 'rojo' : 'verde', rv.rec > rv.lim ? 'Excedió ' + fmt(rv.rec - rv.lim) + ' km' : 'Dentro del límite') : ''],
        ['paps', 'Papeletas', pp.length ? pp.length + (pp.length > 1 ? ' pendientes' : ' pendiente') : 'Sin pendientes', pill(pp.length ? 'rojo' : 'verde', pp.length ? P.soles(tot) : 'Al día')],
      ];
      return `<h2>Lo importante de hoy</h2><p class="nota">Toca una tarjeta para ver el detalle.</p><div class="grid g2">${tarjetas.map(([k, s, b, p], i) => `<button class="card mini anim" style="--i:${i}" data-ir="${k}"><small>${s}</small><b>${esc(b)}</b>${p}</button>`).join('')}</div>
        ${D.toca.length ? `<h2>Mantenimiento en un vistazo</h2><div class="grid">${D.toca.slice(0, 3).map((x, i) => cardMant(x, i + 4)).join('')}</div>` : ''}
        ${D.otros.length ? `<h2>Último trabajo sin fecha de próximo cambio</h2><div class="grid">${cardTrabajo(D.otros[0], 7)}</div>` : ''}`;
    },
    mant: () => `<h2>Lo que le toca a tu unidad</h2><p class="nota">Lo que pase primero: los kilómetros o la fecha. El anillo muestra cuánto se ha usado desde el último cambio.</p><div class="grid">${D.toca.map(cardMant).join('') || vacio('Aún no hay controles registrados.')}</div>
      ${D.otros.length ? `<h2>Otros trabajos</h2><p class="nota">No tienen fecha de próximo cambio. Los más nuevos primero.</p><div class="grid">${D.otros.slice(0, 5).map(cardTrabajo).join('')}</div>${D.otros.length > 5 ? '<button class="mas" data-ir="hist">Ver todo en Historial</button>' : ''}` : ''}`,
    docs: () => `<h2>Documentos y contrato</h2><p class="nota">Ordenados por el que vence primero.</p><div class="grid">${D.docs.map((x, i) => `<div class="card fila anim" style="--i:${i}"><span class="ico ${x.e}">${x.ic}</span><div class="t"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></div>${pill(x.e, x.pill)}</div>`).join('') || vacio('Sin documentos registrados.')}</div>`,
    revs: () => {
      const max = Math.max(1, ...D.revs.map(r => Math.max(r.rec, r.lim)));
      return `<h2>Tus revisiones de kilometraje</h2><p class="nota">Límite: 200 km por día. La rayita marca tu límite de cada periodo.</p><div class="grid">${D.revs.slice(0, abiertos.revs).map((r, i) => { const ex = r.rec > r.lim;
        return `<div class="card rev anim" style="--i:${i}"><div class="fila"><div class="t"><b>${r.f} · ${fmt(r.rec)} km en ${dias(r.dias)}</b><small>KM ${fmt(r.km)} · límite ${fmt(r.lim)} km</small></div>${pill(ex ? 'rojo' : 'verde', ex ? 'Excedió ' + fmt(r.rec - r.lim) : 'Dentro')}</div><div class="barra"><i style="background:${ex ? C.rojo : C.verde}" data-w="${Math.max(0, r.rec) / max * 100}%"></i><u style="left:${r.lim / max * 100}%"></u></div></div>`; }).join('') || vacio('Aparecerán desde tu segunda revisión.')}</div>
        ${D.revs.length > abiertos.revs ? `<button class="mas" data-mas="revs">Ver más (${D.revs.length - abiertos.revs} anteriores)</button>` : ''}`;
    },
    paps: () => {
      const pen = D.paps.filter(p => p.e !== 'verde'), pag = D.paps.filter(p => p.e === 'verde');
      const fila = (x, i) => `<div class="card fila anim" style="--i:${i}"><span class="ico ${x.e}">P</span><div class="t"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></div>${pill(x.e, x.pill)}</div>`;
      return `<h2>Tus papeletas</h2><p class="nota">Primero las que faltan resolver.</p><div class="grid">${pen.map(fila).join('') || vacio('No tienes papeletas pendientes.')}</div>
        ${pag.length ? (abiertos.paps ? `<h2 style="font-size:17px">Resueltas</h2><div class="grid">${pag.map(fila).join('')}</div>` : `<button class="mas" data-mas="paps">Ver resueltas (${pag.length})</button>`) : ''}`;
    },
    hist: () => {
      const cats = ['Todo', ...new Set(D.hist.map(h => h.c))]; const lista = D.hist.filter(h => cat === 'Todo' || h.c === cat);
      let mes = '';
      const meses = lista.slice(0, abiertos.hist).map((h, i) => { const d = new Date(h.f); const m = may(d.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })).replace(' De ', ' de ');
        const cab = m !== mes ? `<div class="mes">${m}</div>` : ''; mes = m;
        return cab + `<div class="card hist anim" style="--i:${i};margin-bottom:8px"><div class="dia"><b>${d.getDate()}</b><small>${d.toLocaleDateString('es-PE', { month: 'short' }).replace('.', '')}</small></div><div class="t"><b>${esc(h.n)}</b><small>${esc([h.km != null ? fmt(h.km) + ' km' : '', h.c, h.d].filter(Boolean).join(' · '))}</small></div></div>`; }).join('');
      return `<h2>Historial mecánico de la unidad</h2><p class="nota">Todo lo que se le hizo, lo más nuevo arriba.</p>${D.hist.length ? `<div class="filtros" role="group" aria-label="Filtrar por tipo">${cats.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('')}</div>${meses}` : vacio('Aún no hay trabajos registrados.')}
        ${lista.length > abiertos.hist ? `<button class="mas" data-mas="hist">Ver más (${lista.length - abiertos.hist} anteriores)</button>` : ''}`;
    },
  };

  function cabecera() {
    const primero = String(D.v.conductor || '').trim().split(/\s+/)[0] || '';
    $('saludo').textContent = 'Hola, ' + may(primero.toLowerCase());
    $('placa').textContent = D.v.placa;
    const n = e => D.toca.filter(x => x.e === e).length, r = n('rojo'), am = n('ambar'), ve = n('verde');
    $('estado').innerHTML = D.toca.length ? `${anillo(Math.round(ve / D.toca.length * 100), r ? 'rojo' : am ? 'ambar' : 'verde', ve + '/' + D.toca.length)}<div><b>${r ? r + (r > 1 ? ' cosas vencidas' : ' cosa vencida') : 'Nada vencido'}</b><small>${am} por atender pronto · ${ve} al día</small></div>` : '';
    $('estado').hidden = !D.toca.length;
    animar($('estado'));
    $('chips').innerHTML = [[D.v.marca, D.v.modelo, D.v.anio].filter(Boolean).join(' '), D.a.ultima ? fmt(D.v.kmActual) + ' km · ' + corta(D.a.ultima.t) : fmt(D.v.kmActual) + ' km'].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join('');
  }
  function pintar() {
    const TABS = [['resumen', 'Resumen'], ['mant', 'Mantenimiento', D.toca.filter(x => x.e !== 'verde').length], ['docs', 'Documentos'], ['revs', 'Mis revisiones'], ['paps', 'Mis papeletas', D.paps.filter(p => p.e === 'rojo').length], ['hist', 'Historial']];
    $('tabs').innerHTML = TABS.map(([k, x, n]) => `<button role="tab" aria-selected="${k === vista}" data-ir="${k}">${x}${n ? `<span class="n">${n}</span>` : ''}</button>`).join('');
    TABS.forEach(([k]) => { const el = $('v-' + k); el.classList.toggle('on', k === vista); if (k === vista) { el.innerHTML = R[k](); animar(el); } });
  }
  document.addEventListener('click', e => {
    if (!D) return;
    const ir = e.target.closest('[data-ir]'), mas = e.target.closest('[data-mas]'), c = e.target.closest('[data-cat]');
    if (ir) { const enNav = !!ir.closest('nav'); vista = ir.dataset.ir; pintar(); if (enNav) document.querySelector(`nav [data-ir="${vista}"]`).scrollIntoView({ inline: 'center', block: 'nearest' }); else scrollTo({ top: document.querySelector('nav').offsetTop, behavior: 'smooth' }); }
    else if (mas) { const k = mas.dataset.mas; abiertos[k] = k === 'paps' ? true : abiertos[k] + (k === 'revs' ? 4 : 6); pintar(); }
    else if (c) { cat = c.dataset.cat; abiertos.hist = 6; pintar(); }
  });

  const mensaje = (x, otra) => { D = null; $('app').hidden = true; $('msg').hidden = false; $('msgtxt').textContent = x; $('reintentar').hidden = !otra; };
  let cargando = false, ultima = 0;
  async function cargar() {
    if (cargando) return; cargando = true;
    try {
      const r = await fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t }) });
      if (!r.ok) throw new Error('servidor');
      const j = await r.json();
      if (j.estado === 'vencido') return mensaje('Este enlace ya no está vigente. Si sigues manejando la unidad, pide uno nuevo en la oficina.');
      if (j.estado !== 'ok') return mensaje('Este enlace no es válido. Ábrelo tal como te llegó por WhatsApp, o pide uno nuevo en la oficina.');
      D = preparar(j); ultima = Date.now();
      $('msg').hidden = true; $('app').hidden = false; cabecera(); pintar();
    } catch (e) { if (!D) mensaje('No se pudo cargar. Revisa tu internet e intenta de nuevo.', true); }
    finally { cargando = false; }
  }
  $('reintentar').addEventListener('click', () => { mensaje('Cargando tu unidad…'); cargar(); });
  // al volver a la página después de un rato, se actualiza sola
  document.addEventListener('visibilitychange', () => { if (!document.hidden && D && Date.now() - ultima > 60000) cargar(); });

  // foto del conductor: se guarda solo en su celular (no se sube a ningún lado)
  const CLAVE = 'pajor_mi_foto';
  const ponerFoto = d => { $('fondo').classList.toggle('con-foto', !!d); $('fondo').style.backgroundImage = d ? `url(${d})` : ''; $('quitar').hidden = !d; $('ftxt').textContent = d ? 'Cambiar foto' : 'Poner mi foto'; };
  try { const g = localStorage.getItem(CLAVE); if (g && g.startsWith('data:image/')) ponerFoto(g); } catch (e) {}
  $('archivo').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const img = new Image(), u = URL.createObjectURL(f);
    img.onload = () => { const k = Math.min(1, 1000 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      const d = c.toDataURL('image/jpeg', .8); ponerFoto(d); try { localStorage.setItem(CLAVE, d); } catch (x) {} };
    img.src = u; e.target.value = ''; });
  $('quitar').addEventListener('click', () => { ponerFoto(''); try { localStorage.removeItem(CLAVE); } catch (e) {} });

  cargar();
})();
