// GENERADO por srv/generar.py desde src/app.jsx: el servidor arma el contrato y el checklist con el mismo código de la página. No editar a mano.
(function (deps) {
const { jsPDF, FUENTES, LOGO_SRV, BAJAR } = deps;
const window = { jspdf: { jsPDF } };
const TZ = "America/Lima";
const fmt = n => Math.round(n).toLocaleString("es-PE");
const fCorta = d => new Date(d).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric", timeZone: TZ });
const fLarga = d => new Date(d).toLocaleString("es-PE", { weekday: "short", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ });
async function prepararPdf() { return FUENTES; }
const logoPng = async () => LOGO_SRV;
function dimsDe(u8) {
  if (u8[0] === 0x89 && u8[1] === 0x50) return [(u8[16] << 24 | u8[17] << 16 | u8[18] << 8 | u8[19]) >>> 0, (u8[20] << 24 | u8[21] << 16 | u8[22] << 8 | u8[23]) >>> 0];
  let i = 2; while (i < u8.length) { if (u8[i] !== 0xFF) { i++; continue; } const m = u8[i + 1]; const len = u8[i + 2] << 8 | u8[i + 3];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return [u8[i + 7] << 8 | u8[i + 8], u8[i + 5] << 8 | u8[i + 6]]; i += 2 + len; }
  return [4, 3];
}
function b64(u8) { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
async function bajarDoc(path) { try { const u8 = await BAJAR(path); if (!u8) return null; const png = u8[0] === 0x89; return { url: `data:image/${png ? "png" : "jpeg"};base64,${b64(u8)}`, dim: dimsDe(u8) }; } catch (e) { return null; } }
const C = (cx, cy, r) => ['circle', { cx, cy, r }];
const F = { km: '#,##0" km"', num: '#,##0', sol: '"S/ "#,##0.00', fecha: 'dd/mm/yyyy', fh: 'dd/mm/yyyy hh:mm', pct: '0%' };
const DOMINIO_USR = '@usuarios.pajorsac.invalid';
const aUsuario = e => { const t = String(e || ''); return t.endsWith(DOMINIO_USR) ? t.slice(0, -DOMINIO_USR.length) : t; };
const CK_SECCIONES = [
  { s: 'Documentos', items: [['tarjeta', 'Tarjeta de propiedad'], ['soat', 'SOAT'], ['citv', 'Revisión técnica'], ['certgas', 'Certificación de gas'], ['lunas', 'Permiso de lunas polarizadas']] },
  { s: 'Seguridad y sistemas', items: [['gps', 'GPS funcionando bien'], ['cortacorriente', 'Cortacorriente'], ['trabagas', 'Trabagas'], ['extintor', 'Extintor'], ['luces', 'Luces (faros, direccionales y freno)'], ['claxon', 'Claxon'], ['tablero', 'Tablero sin luces de alerta'], ['cinturones', 'Cinturones de seguridad'], ['aire', 'Aire acondicionado'], ['camara', 'Cámara de retroceso'], ['bateria', 'Batería']] },
  { s: 'Herramientas y emergencia', items: [['llanta_rep', 'Llanta de repuesto'], ['gata', 'Gata'], ['palanca', 'Palanca'], ['llave_ruedas', 'Llave de ruedas'], ['triangulo', 'Triángulo'], ['botiquin', 'Botiquín'], ['linterna', 'Linterna'], ['cable', 'Cable para pasar corriente'], ['tacos', 'Tacos de seguridad'], ['pie_remolque', 'Pie de remolque']] },
  { s: 'Interior', items: [['radio', 'Radio'], ['parlantes', 'Parlantes'], ['piso_del', 'Piso delantero'], ['piso_post', 'Piso posterior'], ['tapasol', 'Tapasol'], ['forro_timon', 'Forro de timón'], ['espejo_retro', 'Espejo retrovisor'], ['asientos', 'Asientos y tapiz']] },
  { s: 'Exterior', items: [['espejos_lat', 'Espejos laterales'], ['parabrisas', 'Parabrisas y lunas'], ['plumillas', 'Plumillas'], ['antena', 'Antena'], ['emblema', 'Emblema de marca'], ['aros', 'Aros'], ['llantas', 'Llantas (4) en buen estado'], ['portaplaca', 'Portaplaca'], ['tapa_motor', 'Tapa de motor'], ['parrilla', 'Parrilla de techo']] },
  { s: 'Carrocería', carro: true, items: [['c_frente', 'Parte delantera'], ['c_post', 'Parte posterior'], ['c_izq', 'Lado izquierdo'], ['c_der', 'Lado derecho'], ['c_techo', 'Techo']] },
];
const CK_ITEMS = CK_SECCIONES.flatMap(s => s.items.map(([k, l]) => ({ k, l, s: s.s, carro: !!s.carro })));
const nivelTxt = n => ({ E: 'Vacío', F: 'Lleno' }[n] || n);
const puntosTxt = n => ({ E: '0 puntos (vacío)', '1/4': '1 punto', '1/2': '2 puntos', '3/4': '3 puntos', F: '4 puntos (lleno)' }[n] || n);
const sinTildes = t => String(t == null ? '' : t);
async function pdfChecklist(r, v) {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const ck = r.checklist || {}; const W = 210, M = 12; let y = 0;
  const logo = await logoPng();
  const dev = r.modo === 'devolucion';
  // cabecera negra con logo
  doc.setFillColor(12, 12, 12); doc.rect(0, 0, W, 34, 'F'); doc.setFillColor(201, 150, 43); doc.rect(0, 34, W, 1.2, 'F');
  if (logo) { const h = 28, w = h * logo.w / logo.h; doc.addImage(logo.data, 'PNG', M, 3, w, h); }
  doc.setTextColor(236, 195, 94); doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text(dev ? 'CHECK LIST DE DEVOLUCIÓN' : 'CHECK LIST DE ENTREGA', 62, 13);
  doc.setTextColor(255); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text('PAJOR S.A.C. · Lima Express', 62, 19); doc.text('WhatsApp +51 940 868 547 · +51 963 876 688', 62, 24);
  doc.setFillColor(255); doc.roundedRect(W - M - 40, 8, 40, 16, 2, 2, 'F'); doc.setFillColor(30, 58, 138); doc.rect(W - M - 40, 8, 40, 3, 'F');
  doc.setTextColor(0); doc.setFont('helvetica', 'bold'); doc.setFontSize(17); doc.text(r.placa, W - M - 20, 21, { align: 'center' });
  y = 42;
  // datos
  const dato = (l, val, x, w) => { doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(110); doc.text(l.toUpperCase(), x, y); doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(0); doc.text(doc.splitTextToSize(sinTildes(val) || '—', w - 2)[0], x, y + 5); };
  const cw = (W - 2 * M) / 4;
  dato('Conductor', r.modo === 'devolucion' ? r.conductor : r.entregaA, M, cw * 2); dato('Responsable Pajor', ck.responsableNombre || aUsuario(ck.responsable), M + cw * 2, cw); dato('Fecha y hora', fLarga(r.fecha), M + cw * 3, cw); y += 12;
  dato('Vehículo', `${v.marca || ''} ${v.modelo || ''} ${v.anio || ''}`.trim(), M, cw); dato('Kilometraje', fmt(r.km) + ' km', M + cw, cw); dato('Gasolina', nivelTxt(ck.gasolina || r.combustibleNivel), M + cw * 2, cw); dato('Gas', ck.gas ? (ck.gas.tipo === 'no' ? 'No tiene' : `${ck.gas.tipo} · ${puntosTxt(ck.gas.nivel)}`) : '—', M + cw * 3, cw); y += 12;
  dato('Llaves', ck.llaves != null ? String(ck.llaves) : '—', M, cw); dato('Estado general', r.estadoFisico, M + cw, cw); dato(r.contrato ? 'Contrato' : 'Contrato', r.contrato || (r.sinContrato ? 'Sin contrato en la app' : '—'), M + cw * 2, cw * 2); y += 10;
  doc.setDrawColor(220); doc.line(M, y, W - M, y); y += 5;
  // ítems en dos columnas
  const COL = { ok: [5, 150, 105], obs: [217, 119, 6], falta: [220, 38, 38], na: [100, 116, 139] };
  const TXT = { ok: 'BIEN', obs: 'OBSERVADO', falta: 'FALTA', na: 'NO APLICA' };
  const colW = (W - 2 * M - 6) / 2; const x0 = [M, M + colW + 6]; let col = 0; const yIni = y; const yCol = [y, y];
  const fila = (txt, est, carro) => {
    const x = x0[col]; let yy = yCol[col];
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(30); doc.text(txt, x, yy);
    const t = carro ? (est === 'ok' ? 'SIN DAÑOS' : est === 'obs' ? 'DAÑO' : '—') : (TXT[est] || '—'); const c = COL[est] || [150, 150, 150];
    doc.setFillColor(...c); doc.roundedRect(x + colW - 24, yy - 3.2, 24, 4.4, 1, 1, 'F'); doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.text(t, x + colW - 12, yy, { align: 'center' });
    yCol[col] += 5.4;
  };
  const titulo = s => { const x = x0[col]; doc.setTextColor(168, 122, 28); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.text(s.toUpperCase(), x, yCol[col]); yCol[col] += 5; };
  // reparto: secciones alternando a la columna más corta
  CK_SECCIONES.forEach(sec => { col = yCol[0] <= yCol[1] ? 0 : 1; titulo(sec.s); sec.items.forEach(([k, l]) => fila(l, (ck.items || {})[k], !!sec.carro)); yCol[col] += 2; });
  y = Math.max(yCol[0], yCol[1]) + 2;
  const salto = h => { if (y + h > 285) { doc.addPage(); y = 15; } };
  // observaciones
  const obs = CK_ITEMS.filter(it => (ck.items || {})[it.k] === 'obs' || (ck.items || {})[it.k] === 'falta');
  if (obs.length || r.nota) {
    salto(12); doc.setTextColor(168, 122, 28); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.text('OBSERVACIONES', M, y); y += 5;
    doc.setTextColor(30); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    obs.forEach(it => { const l = doc.splitTextToSize(`• ${it.l}: ${TXT[ck.items[it.k]].toLowerCase()}${(ck.notas || {})[it.k] ? ' — ' + ck.notas[it.k] : ''}`, W - 2 * M); salto(l.length * 4); doc.text(l, M, y); y += l.length * 4; });
    if (r.nota) { const l = doc.splitTextToSize('Generales: ' + r.nota, W - 2 * M); salto(l.length * 4); doc.text(l, M, y); y += l.length * 4; }
    y += 2;
  }
  if (dev && ck.diferencias) {
    salto(12); doc.setTextColor(185, 28, 28); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.text(ck.diferencias.length ? `DIFERENCIAS CON LA ENTREGA (${ck.diferencias.length})` : 'SIN DIFERENCIAS CON LA ENTREGA', M, y); y += 5;
    doc.setTextColor(30); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    ck.diferencias.forEach(d => { const l = doc.splitTextToSize(`• ${d.l}: ${TXT[d.antes] || d.antes} -> ${TXT[d.ahora] || d.ahora}${d.nota ? ' — ' + d.nota : ''}`, W - 2 * M); salto(l.length * 4); doc.text(l, M, y); y += l.length * 4; });
    y += 2;
  }
  // fotos de lo observado
  const fotos = Object.entries(ck.fotos || {});
  if (fotos.length) {
    salto(10); doc.setTextColor(168, 122, 28); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.text('FOTOS', M, y); y += 3;
    let x = M; const fw = 44, fh = 33;
    fotos.forEach(([k, src]) => { if (x + fw > W - M) { x = M; y += fh + 8; } salto(fh + 8); try { doc.addImage(src, 'JPEG', x, y, fw, fh); } catch (e) {} doc.setFontSize(7); doc.setTextColor(60); doc.setFont('helvetica', 'normal'); const it = CK_ITEMS.find(i => i.k === k); doc.text(doc.splitTextToSize(it ? it.l : k, fw)[0], x, y + fh + 3.5); x += fw + 4; });
    y += fh + 8;
  }
  // firmas
  salto(40); y += 4;
  const firmaBox = (img, nombre, rol, x) => { firmaEn(doc, img, x + 4, y, 72, 23); doc.setDrawColor(120); doc.line(x, y + 24, x + 80, y + 24); doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor(0); doc.text(sinTildes(nombre) || '—', x + 40, y + 28.5, { align: 'center' }); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(100); doc.text(rol, x + 40, y + 32.5, { align: 'center' }); };
  firmaBox(r.firma, dev ? r.conductor : r.entregaA, dev ? 'Conductor que devuelve' : 'Conductor que recibe', M + 4);
  firmaBox(ck.firmaResp, ck.responsableNombre || aUsuario(ck.responsable), 'Responsable Pajor', W - M - 84);
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(7); doc.setTextColor(120); doc.text(`${dev ? 'Devolución' : 'Entrega'} ${r.placa} · ${fLarga(r.fecha)} · registro ${r.id} · Hoja ${i} de ${n}`, W / 2, 292, { align: 'center' }); }
  return doc.output('arraybuffer');
}
const firmanteArr = a => a.tipo === 'persona' ? a.nombre : [a.rep, a.cargo].filter(Boolean).join(' · ') || a.nombre;
const DOC_TXT = { dni: 'D.N.I', ce: 'Carné de Extranjería', cpp: 'Carné de Permiso Temporal de Permanencia (CPP)', pas: 'Pasaporte' };
const DOC_CORTO = { dni: 'DNI', ce: 'CE', cpp: 'CPP', pas: 'Pasaporte' };
const tipoDocDe = c => (c && DOC_TXT[c.tipoDoc]) ? c.tipoDoc : 'dni';
const docEtiqueta = c => `${DOC_CORTO[tipoDocDe(c)]} ${c.dni}`;
const PDF_C = { MT: 25.8, MB: 26.7, ML: 30.0, MR: 30.1, HOJAS: 4 };
const ESTILO_CONTRATO = 'A';
const AJUSTES_CONTRATO = ESTILO_CONTRATO === 'A'
  ? [[11, 10, 1.08], [11, 8, 1.0], [10.5, 10, 1.0], [10.5, 8, 1.0], [10, 10, 1.0], [10, 8, 1.0], [10, 6, 1.0], [9.5, 6, 1.0]]
  : [[11, 12, 1.08], [11, 12, 1.0], [11, 10, 1.0], [10.5, 12, 1.08], [10.5, 10, 1.0], [10, 10, 1.0], [10, 6, 1.0]];
const PT = 0.352778; // mm por punto
function nuevoDoc(fuentes) {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  fuentes.forEach(([w, b64]) => { doc.addFileToVFS(`Carlito-${w}.ttf`, b64); doc.addFont(`Carlito-${w}.ttf`, 'Carlito', w === 'Bold' ? 'bold' : 'normal'); });
  doc.setFont('Carlito', 'normal'); return doc;
}
function armarContrato(fuentes, ct, size, despues, inter) {
  const doc = nuevoDoc(fuentes);
  const W = 210, H = 297, { MT, MB, ML, MR } = PDF_C, AN = W - ML - MR, BOT = H - MB;
  const lh = size * 1.22 * inter * PT, sp = despues * PT;
  const s = ct.datos, fa = ct.firma_arrendador || {}, fc = ct.firma_arrendatario || {};
  let y = MT + size * PT * 0.9; // primera línea base
  const nueva = () => { doc.addPage(); y = MT + size * PT * 0.9; };
  // texto → palabras con negrita
  const runs = (txt, todoNegrita) => {
    const out = []; String(txt).split(/(EL ARRENDADOR|EL ARRENDATARIO)/).forEach((tr, i) => { if (!tr) return; const b = todoNegrita || i % 2 === 1; tr.split(/(\s+)/).forEach(w => { if (w && !/^\s+$/.test(w)) out.push({ w, b }); }); });
    return out;
  };
  const ancho = (w, b) => { doc.setFont('Carlito', b ? 'bold' : 'normal'); doc.setFontSize(size); return doc.getTextWidth(w); };
  const lineas = palabras => {
    const esp = ancho(' ', false), res = []; let cur = [], cw = 0;
    palabras.forEach(p => { const pw = ancho(p.w, p.b); if (cur.length && cw + esp + pw > AN) { res.push(cur); cur = [p]; cw = pw; } else { cw += (cur.length ? esp : 0) + pw; cur.push(p); } });
    if (cur.length) res.push(cur); return res;
  };
  const dibujar = (ln, justificar) => {
    const anchos = ln.map(p => ancho(p.w, p.b)), total = anchos.reduce((a, b) => a + b, 0);
    const gap = justificar && ln.length > 1 ? (AN - total) / (ln.length - 1) : ancho(' ', false);
    let x = ML; ln.forEach((p, i) => { doc.setFont('Carlito', p.b ? 'bold' : 'normal'); doc.text(p.w, x, y); x += anchos[i] + gap; });
  };
  const parrafo = (palabras, minPrimero = 1) => {
    const ls = lineas(palabras);
    if (y + lh * (Math.min(minPrimero, ls.length) - 1) > BOT) nueva();
    ls.forEach((ln, i) => { if (y > BOT) nueva(); dibujar(ln, i < ls.length - 1); y += lh; });
    y += sp;
  };
  doc.setFontSize(size);
  const partes = String(ct.texto).split('\n\n'), titulo = partes[0], cuerpo = partes.slice(1, -1), cierre = partes[partes.length - 1];
  // título centrado y subrayado
  doc.setFont('Carlito', 'bold'); doc.setFontSize(size + 1); const tw = doc.getTextWidth(titulo);
  doc.text(titulo, W / 2, y, { align: 'center' }); doc.setLineWidth(0.25); doc.line(W / 2 - tw / 2, y + 0.8, W / 2 + tw / 2, y + 0.8); doc.setFontSize(size);
  y += lh + sp * 1.4;
  cuerpo.forEach(p => {
    const m = p.match(/^([A-ZÉÍÓÚ ]+)\n([\s\S]*)$/);
    if (m && ESTILO_CONTRATO === 'B') parrafo([...runs(m[1] + '.–', true), ...runs(m[2])], 2);
    else if (m) {
      if (y + lh * 2 > BOT) nueva(); // el título nunca queda solo al pie
      dibujar(runs(m[1], true), false); y += lh; parrafo(runs(m[2]));
    } else parrafo(runs(p), 2);
  });
  // cierre + firmas siempre juntos
  const altoFirmas = 48;
  const lc = lineas(runs(cierre)); if (y + lc.length * lh + altoFirmas > BOT + 2) nueva();
  lc.forEach((ln, i) => { dibujar(ln, i < lc.length - 1); y += lh; });
  y += 5;
  const col = [ML, W / 2 + 4], cw = AN / 2 - 4;
  // firmas en su proporción real (sin estirar), centradas y apoyadas sobre la línea; alto máximo equilibrado
  const hF = 24;
  firmaEn(doc, fa.img, col[0] + 3, y, cw - 6, hF);
  firmaEn(doc, fc.img, col[1], y, cw - 22, hF); firmaEn(doc, fc.huella, col[1] + cw - 19, y + 1, 17, hF - 1);
  y += hF + 2; doc.setLineWidth(0.3); doc.line(col[0], y, col[0] + cw, y); doc.line(col[1], y, col[1] + cw, y); y += 4;
  doc.setFont('Carlito', 'bold'); doc.setFontSize(9); doc.text('EL ARRENDADOR', col[0] + cw / 2, y, { align: 'center' }); doc.text('EL ARRENDATARIO', col[1] + cw / 2, y, { align: 'center' }); y += 3.8;
  doc.setFont('Carlito', 'normal'); doc.setFontSize(8);
  const izq = s.arr.tipo === 'persona' ? [s.arr.nombre, 'DNI ' + s.arr.doc] : [s.arr.nombre + ' · RUC ' + s.arr.doc, 'Firma: ' + (fa.nombre || firmanteArr(s.arr))];
  const der = [String(s.c.nombre).toUpperCase() + ' · ' + docEtiqueta(s.c), 'Huella: índice derecho'];
  izq.forEach((t, i) => doc.text(doc.splitTextToSize(t, cw)[0], col[0] + cw / 2, y + i * 3.4, { align: 'center' }));
  der.forEach((t, i) => doc.text(doc.splitTextToSize(t, cw)[0], col[1] + cw / 2, y + i * 3.4, { align: 'center' }));
  return doc;
}
function firmaEn(doc, data, x, y, w, h) {
  if (!data) return;
  try {
    const fmt = String(data).startsWith('data:image/png') ? 'PNG' : 'JPEG';
    const p = doc.getImageProperties(data), k = Math.min(w / p.width, h / p.height), ww = p.width * k, hh = p.height * k;
    doc.addImage(data, fmt, x + (w - ww) / 2, y + h - hh, ww, hh);
  } catch (e) {}
}
function encajar(doc, im, x, y, w, h) { const [w0, h0] = im.dim, k = Math.min(w / w0, h / h0), ww = w0 * k, hh = h0 * k; try { doc.addImage(im.url, 'JPEG', x + (w - ww) / 2, y + (h - hh) / 2, ww, hh); } catch (e) {} return [x + (w - ww) / 2, y + (h - hh) / 2, ww, hh]; }
async function anexosDocs(doc, ct) {
  const d = (ct.datos && ct.datos.docs) || {}, c = ct.datos.c, W = 210, { MT, ML, MR } = PDF_C, AN = W - ML - MR;
  const encabezado = (t, sub) => { doc.setFont('Carlito', 'bold'); doc.setFontSize(13); doc.setTextColor(0); doc.text(t, ML, MT + 4); doc.setFont('Carlito', 'normal'); doc.setFontSize(10); doc.text(sub, ML, MT + 10); };
  const dosCaras = async (a, b, titulo, sub) => {
    const ia = await bajarDoc(a), ib = await bajarDoc(b); if (!ia && !ib) return;
    doc.addPage(); encabezado(titulo, sub); const caja = (297 - MT - 26.7 - 30) / 2;
    [[ia, 'Anverso'], [ib, 'Reverso']].forEach(([im, l], i) => { if (!im) return; const y0 = MT + 16 + i * (caja + 12); const [, yy, , hh] = encajar(doc, im, ML, y0, AN, caja); doc.setFontSize(9); doc.text(l, W / 2, yy + hh + 4.5, { align: 'center' }); });
  };
  const hojaEntera = async (p, titulo) => {
    const im = await bajarDoc(p); if (!im) return;
    doc.addPage(); doc.setFont('Carlito', 'normal'); doc.setFontSize(8); doc.setTextColor(110); doc.text(titulo, 12, 9); doc.setTextColor(0);
    encajar(doc, im, 12, 12, W - 24, 297 - 26);
  };
  const sub = `${String(c.nombre).toUpperCase()} · ${docEtiqueta(c)} · Contrato ${ct.codigo}`; const docM = tipoDocDe(c) === 'dni' ? 'DNI' : DOC_CORTO[tipoDocDe(c)].toUpperCase();
  if (Array.isArray(d.juntas) && d.juntas.length) { for (let i = 0; i < d.juntas.length; i++) await hojaEntera(d.juntas[i], `ANEXOS 1 Y 2: ${docM} Y LICENCIA DE CONDUCIR (hoja ${i + 1} de ${d.juntas.length}) · ${sub}`); return; }
  if (d.dniHoja) await hojaEntera(d.dniHoja, `ANEXO 1: ${docM} DEL ARRENDATARIO · ${sub}`); else if (d.dniA || d.dniR) await dosCaras(d.dniA, d.dniR, `ANEXO 1: ${docM} DEL ARRENDATARIO`, sub);
  if (d.licHoja) await hojaEntera(d.licHoja, `ANEXO 2: LICENCIA DE CONDUCIR (ELECTRÓNICA) · ${sub}`); else if (d.licA || d.licR) await dosCaras(d.licA, d.licR, 'ANEXO 2: LICENCIA DE CONDUCIR', sub);
}
function constanciaPdf(doc, ct) {
  const s = ct.datos, fa = ct.firma_arrendador || {}, fc = ct.firma_arrendatario || {}, W = 210, { MT, ML, MR } = PDF_C, AN = W - ML - MR;
  const fh = iso => iso ? new Date(iso).toLocaleString('es-PE', { dateStyle: 'long', timeStyle: 'medium', timeZone: 'America/Lima' }) : '—';
  const filas = [
    ['Código del contrato', ct.codigo + (ct.renueva ? ` (renueva ${ct.renueva})` : '')], ['Vehículo', `${s.u.placa} · ${s.u.marca} ${s.u.modelo} ${s.u.anio}`], ['Vigencia', `${fCorta(ct.inicio + 'T12:00')} al ${fCorta(ct.fin + 'T12:00')}`],
    ['Firmó por el arrendador', `${fa.nombre || '—'} · ${fh(fa.fecha)}${fa.guardada ? ` · firma guardada el ${fCorta(fa.guardada.fecha)}, aplicada por ${fa.email || '—'}` : ''}`],
    ['Contrato mostrado al arrendatario', fh(fc.abierto)], [`${DOC_CORTO[tipoDocDe(s.c)]} escrito al firmar`, `${fc.dni || '—'} (coincide con el contrato)`],
    ['Aceptación', `Marcó: "${fc.texto_acepta || ''}"`], ...(fc.texto_huella ? [['Autorización de huella', `Marcó: "${fc.texto_huella}"`]] : []),
    ['Huella dactilar', fc.huella ? (fc.huella_modo === 'lector' ? 'Capturada con lector biométrico' : 'Fotografía de la huella entintada') : '—'], ...(fc.firma_celular ? [['Aceptó el arrendatario', `${fh(fc.fecha)} · ${fc.lugar || 'de forma presencial'} (leyó el contrato, confirmó su DNI y marcó la aceptación)`], ['Firmó el arrendatario', /^Firma escaneada/.test(fc.firma_celular.ua || '') ? `${fh(fc.firma_celular.fecha)} · firma escaneada (firmada en papel) subida en el checklist de entrega de la unidad; no se dibujó en pantalla (registro ${fc.firma_celular.registro || '—'}, subida por ${fc.firma_celular.por || '—'})` : `${fh(fc.firma_celular.fecha)} · de forma presencial, en un celular, al final del checklist de entrega de la unidad (registro ${fc.firma_celular.registro || '—'}, registrado por ${fc.firma_celular.por || '—'})`]] : [['Firmó el arrendatario', `${fh(fc.fecha)} · ${fc.lugar || 'de forma presencial'}`], ...(fc.firma_subida ? [['Firma del arrendatario', `Firma escaneada (firmada en papel) subida a la app por ${fc.firma_subida.por || '—'} el ${fh(fc.firma_subida.fecha)}; no se dibujó en pantalla`]] : [])]),
    ['Dispositivos', `Arrendador: ${fa.ua || '—'} | Arrendatario: ${fc.ua || '—'}${fc.firma_celular && fc.firma_celular.ua ? ` | Firma en celular: ${fc.firma_celular.ua}` : ''}`],
    ...[['arrendador', fa.correccion], ['arrendatario', fc.correccion]].filter(([, x]) => x).map(([q, x]) => [`Corrección de la firma del ${q}`, `${fh(x.fecha)} · ${x.motivo || ''}${x.por ? ` Autorizada por ${x.por}.` : ''}`]), ['Registrado en la app por', ct.creado_por || '—'], ['Huella digital del texto (SHA-256)', ct.hash || '—'],
  ];
  doc.addPage(); let y = MT + 4, fs = 9.5;
  doc.setFont('Carlito', 'bold'); doc.setFontSize(14); doc.text('CONSTANCIA ELECTRÓNICA DE FIRMA', ML, y); y += 6;
  doc.setFont('Carlito', 'normal'); doc.setFontSize(fs); const intro = doc.splitTextToSize('Forma parte integrante del contrato. Registra cuándo y cómo firmó cada parte. La huella digital (SHA-256) se calculó sobre el texto completo del contrato: si se cambia una sola letra, el código ya no coincide.', AN);
  doc.text(intro, ML, y); y += intro.length * 4 + 4; const kW = 50, rl = fs * 0.45;
  filas.forEach(([k, val]) => {
    doc.setFont(k.startsWith('Huella digital') ? 'courier' : 'Carlito', 'normal'); doc.setFontSize(k.startsWith('Huella digital') ? 8 : fs); const ls = doc.splitTextToSize(String(val), AN - kW);
    doc.setDrawColor(220); doc.line(ML, y - rl, W - MR, y - rl);
    doc.setFont('Carlito', 'bold'); doc.setFontSize(fs); doc.text(doc.splitTextToSize(k, kW - 3), ML, y);
    doc.setFont(k.startsWith('Huella digital') ? 'courier' : 'Carlito', 'normal'); doc.setFontSize(k.startsWith('Huella digital') ? 8 : fs); doc.text(ls, ML + kW, y);
    y += Math.max(ls.length, doc.splitTextToSize(k, kW - 3).length) * rl + 2.4;
  });
}
function pieContrato(doc, ct, hojasContrato) {
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i); doc.setFont('Carlito', 'normal'); doc.setFontSize(7.5); doc.setTextColor(120);
    const et = i <= hojasContrato ? `contrato · hoja ${i} de ${hojasContrato}` : i === n ? 'constancia de firma' : 'anexo';
    doc.text(`Contrato ${ct.codigo} · ${et}`, 105, 297 - 12.7, { align: 'center' }); doc.setTextColor(0);
  }
  return doc;
}
async function pdfContrato(ct) {
  const fuentes = await prepararPdf();
  let doc = null, hojas = 0;
  for (const [size, despues, inter] of AJUSTES_CONTRATO) { const d = armarContrato(fuentes, ct, size, despues, inter); hojas = d.getNumberOfPages(); doc = d; if (hojas <= PDF_C.HOJAS) break; }
  await anexosDocs(doc, ct);
  constanciaPdf(doc, ct);
  return pieContrato(doc, ct, hojas).output('arraybuffer');
}
return { pdfContrato, pdfChecklist };
})
