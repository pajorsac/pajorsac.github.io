/* Arte del banner y adornos por fecha (24 dic 2026). Un solo archivo para la flota y para la página del conductor.
   Según el día de Lima pone html[data-fiesta] y tres variables: --arte (dibujo del banner), --tira (adorno bajo el encabezado) y el saludo.
   Todo es dibujo por código: no descarga imágenes. Si algo falla, la página queda como siempre. */
(function () {
  var ORO = '#e3b54a', CREMA = '#fff3cc';
  function azar(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function svg(w, h, c, pr) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" preserveAspectRatio="' + (pr || 'xMaxYMid slice') + '">' + c + '</svg>').replace(/'/g, '%27') + '")'; }
  function onda(y, a, f, k) { var p = ''; for (var x = 0; x <= 900; x += 30) p += (x ? 'L' : 'M') + x + ' ' + (y + a * Math.sin(x / f + k) + a * .55 * Math.sin(x / (f * .47) + k * 1.9)).toFixed(1); return p; }
  var ARTE = {
    caminos: function () { var c = ''; for (var i = 0; i < 9; i++) c += '<path d="M' + (250 + i * 34) + ' 230C' + (470 + i * 22) + ' ' + (190 - i * 6) + ' ' + (560 + i * 14) + ' ' + (60 - i * 9) + ' 930 ' + (20 + i * 25 - 60) + '" fill="none" stroke="' + (i === 4 ? CREMA : ORO) + '" stroke-width="' + [2, 9, 1.5, 16, 2, 11, 1.5, 6, 2][i] + '" opacity="' + [.5, .16, .5, .12, .6, .16, .5, .2, .4][i] + '"/>'; return c; },
    navidad: function () { var r = azar(7), c = ''; for (var i = 0; i < 34; i++) { var g = r(); c += '<circle cx="' + (180 + r() * 720).toFixed(0) + '" cy="' + (r() * 200).toFixed(0) + '" r="' + (g > .72 ? 12 + r() * 20 : 1 + r() * 2.4).toFixed(1) + '" fill="' + (i % 3 ? ORO : CREMA) + '" opacity="' + (g > .72 ? .13 : .75) + '"/>'; }
      c += '<g transform="translate(690 84)"><circle r="74" fill="' + ORO + '" opacity=".1"/><circle r="40" fill="' + ORO + '" opacity=".13"/>'; for (i = 0; i < 8; i++) { var L = i % 2 ? 30 : i === 4 ? 104 : 62; c += '<path d="M0 0L-5 -9L0 ' + -L + 'L5 -9Z" transform="rotate(' + i * 45 + ')" fill="' + CREMA + '" opacity="' + (i % 2 ? .5 : .85) + '"/>'; } return c + '</g>'; },
    anio: function () { var r = azar(19), c = ''; [[700, 78, 78, ORO], [520, 60, 50, CREMA], [868, 14, 44, CREMA], [390, 120, 38, ORO], [610, 160, 34, ORO]].forEach(function (f) { var n = 26; for (var i = 0; i < n; i++) { var a = i / n * 6.2832, l = f[2] * (.72 + r() * .28), x = Math.cos(a), y = Math.sin(a); c += '<path d="M' + (f[0] + x * f[2] * .25).toFixed(1) + ' ' + (f[1] + y * f[2] * .25).toFixed(1) + 'L' + (f[0] + x * l).toFixed(1) + ' ' + (f[1] + y * l).toFixed(1) + '" stroke="' + f[3] + '" stroke-width="1.4" stroke-linecap="round" opacity=".6"/><circle cx="' + (f[0] + x * (l + 5)).toFixed(1) + '" cy="' + (f[1] + y * (l + 5)).toFixed(1) + '" r="1.7" fill="' + f[3] + '" opacity=".85"/>'; } }); return c; },
    patrias: function () { var c = ''; [['#d91023', 26, .55], ['#fff', 62, .3], ['#d91023', 98, .55]].forEach(function (b) { c += '<path d="' + onda(b[1] + 30, 24, 150, .6) + '" fill="none" stroke="' + b[0] + '" stroke-width="32" opacity="' + b[2] + '"/>'; }); for (var i = 0; i < 5; i++) c += '<path d="' + onda(40 + i * 28, 24, 150, .6) + '" fill="none" stroke="#000" stroke-width="1" opacity=".25"/>'; return c; },
    madre: function () { var c = ''; [[700, 90, 1.25], [530, 140, .7], [850, 40, .75], [410, 60, .5]].forEach(function (f) { c += '<g transform="translate(' + f[0] + ' ' + f[1] + ') scale(' + f[2] + ')">'; for (var i = 0; i < 10; i++) c += '<ellipse cy="-36" rx="17" ry="36" transform="rotate(' + i * 36 + ')" fill="#f2a7b5" opacity=".2"/>'; for (i = 0; i < 6; i++) c += '<ellipse cy="-18" rx="10" ry="19" transform="rotate(' + i * 60 + ')" fill="' + CREMA + '" opacity=".28"/>'; c += '<circle r="6" fill="' + ORO + '" opacity=".9"/></g>'; }); return c; },
    padre: function () { var c = ''; [[700, 88, 1.3], [520, 145, .7], [860, 30, .7], [400, 55, .5]].forEach(function (f) { c += '<g transform="translate(' + f[0] + ' ' + f[1] + ') scale(' + f[2] + ')" fill="none" stroke="#7fb0e6"><circle r="58" stroke-width="9" opacity=".42"/><circle r="17" stroke-width="6" stroke="' + ORO + '" opacity=".7"/>'; [90, 210, 330].forEach(function (g) { c += '<path d="M18 0H53" stroke-width="10" transform="rotate(' + g + ')" opacity=".38"/>'; }); c += '</g>'; }); return c; },
    trabajo: function () { var c = ''; [[690, 92, 62, 12], [800, 40, 36, 9], [560, 148, 38, 9], [440, 50, 26, 8]].forEach(function (f) { c += '<g transform="translate(' + f[0] + ' ' + f[1] + ')" fill="none" stroke="' + ORO + '"><circle r="' + f[2] * .72 + '" stroke-width="' + f[2] * .24 + '" opacity=".34"/><circle r="' + f[2] * .3 + '" stroke-width="3" stroke="' + CREMA + '" opacity=".6"/>'; for (var i = 0; i < f[3]; i++) c += '<path d="M' + f[2] * .82 + ' 0H' + f[2] * 1.06 + '" stroke-width="' + f[2] * .24 + '" transform="rotate(' + i * 360 / f[3] + ')" opacity=".34"/>'; c += '</g>'; }); return c; },
    santa: function () { var c = '<circle cx="690" cy="205" r="120" fill="' + ORO + '" opacity=".12"/><circle cx="690" cy="205" r="78" fill="' + ORO + '" opacity=".2"/><circle cx="690" cy="205" r="46" fill="' + CREMA + '" opacity=".6"/>'; for (var i = 0; i < 15; i++) c += '<path d="M690 205L' + (690 + 420 * Math.cos((184 + i * 12.3) / 57.2958)).toFixed(0) + ' ' + (205 + 420 * Math.sin((184 + i * 12.3) / 57.2958)).toFixed(0) + '" stroke="' + (i % 2 ? CREMA : ORO) + '" stroke-width="' + (i % 2 ? 2 : 9) + '" opacity="' + (i % 2 ? .3 : .13) + '"/>'; return c; }
  };
  function guia(col) { var c = '<path d="M0 1Q60 15 120 1" fill="none" stroke="#8a6a1e" stroke-width="1.3"/>'; [[14, 4], [38, 7.4], [62, 8], [86, 7], [108, 3.6]].forEach(function (p, i) { c += '<path d="M' + p[0] + ' ' + (p[1] + 5) + 'm-2.7 -3.4h5.4c1.4 4.4 -.6 7.6 -2.7 8.4c-2.1 -.8 -4.1 -4 -2.7 -8.4z" fill="' + col[i % col.length] + '" stroke="#0003" stroke-width=".5"/>'; }); return c; }
  function banderin(col) { var c = '<path d="M0 1Q60 8 120 1" fill="none" stroke="#8a6a1e" stroke-width="1.3"/>'; for (var i = 0; i < 5; i++) { var x = 12 + i * 24, y = 1 + 7 * (1 - Math.pow((x - 60) / 60, 2)) / 2; c += '<path d="M' + (x - 8) + ' ' + y + 'h16l-8 12z" fill="' + col[i % 2] + '" stroke="#0004" stroke-width=".6"/>'; } return c; }
  function ramo() { var c = '<path d="M0 4Q60 12 120 4" fill="none" stroke="#7d8f4e" stroke-width="1.3"/>'; for (var i = 0; i < 8; i++) { var x = 8 + i * 15, y = 4 + 4 * (1 - Math.pow((x - 60) / 60, 2)); c += '<ellipse cx="' + (x + 5) + '" cy="' + (y + (i % 2 ? 4 : -2.5)).toFixed(1) + '" rx="6" ry="2.3" transform="rotate(' + (i % 2 ? 32 : -26) + ' ' + x + ' ' + y.toFixed(1) + ')" fill="' + (i % 2 ? '#8fa65a' : '#b5c77f') + '"/>'; } return c; }
  var FIESTAS = {
    navidad: { saludo: 'Feliz Navidad', tira: function () { return guia([ORO, '#c0392b', '#fff', '#2e8b57', ORO]); } },
    anio: { saludo: 'Feliz Año Nuevo', tira: function () { return guia([ORO, '#fff']); } },
    patrias: { saludo: 'Felices Fiestas Patrias', tira: function () { return banderin(['#d91023', '#fff']); } },
    madre: { saludo: 'Feliz Día de la Madre', tira: function () { return banderin(['#f2a7b5', '#fff']); } },
    padre: { saludo: 'Feliz Día del Padre', tira: function () { return banderin(['#7fb0e6', '#fff']); } },
    trabajo: { saludo: 'Feliz Día del Trabajo', tira: function () { return banderin([ORO, '#fff']); } },
    santa: { saludo: 'Bendecida Semana Santa', tira: function () { return ramo(); } }
  };
  function domingo(anio, mes, n) { var d = new Date(Date.UTC(anio, mes - 1, 1)); return 1 + (7 - d.getUTCDay()) % 7 + 7 * (n - 1); }
  // Domingo de Pascua (cada año cae en otra fecha), en días desde 1970
  function pascua(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1) / 864e5; }
  // iso = 'AAAA-MM-DD' (día de Lima) → qué fiesta toca, o ''
  function cual(iso) { var y = +iso.slice(0, 4), m = +iso.slice(5, 7), d = +iso.slice(8, 10);
    if (m === 12 && d >= 30 || m === 1 && d <= 2) return 'anio';
    if (m === 12 && d >= 10 && d <= 26) return 'navidad';
    if (m === 7 && d >= 15 && d <= 30) return 'patrias';
    if (m === 5) { var q = domingo(y, 5, 2); if (d >= q - 3 && d <= q) return 'madre'; }
    if (m === 4 && d === 30 || m === 5 && d === 1) return 'trabajo';
    if (m === 6) { var t = domingo(y, 6, 3); if (d >= t - 3 && d <= t) return 'padre'; }
    if (m === 3 || m === 4) { var falta = pascua(y) - Date.UTC(y, m - 1, d) / 864e5; if (falta >= 0 && falta <= 7) return 'santa'; } // de Domingo de Ramos a Domingo de Resurrección
    return ''; }
  function hoy() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  function poner(clave) { var h = document.documentElement, f = FIESTAS[clave], a = ARTE[f ? clave : 'caminos'];
    if (f) h.dataset.fiesta = clave; else delete h.dataset.fiesta;
    h.style.setProperty('--arte', a ? svg(900, 200, a()) : 'none'); h.style.setProperty('--tira', f ? svg(120, 22, f.tira(), 'none') : 'none'); h.style.setProperty('--saludo', f ? '"' + f.saludo + '"' : '""');
    window.dispatchEvent(new CustomEvent('pj-fiesta')); }
  window.PJ_FIESTA = { cual: cual, hoy: hoy, poner: poner, saludo: function () { var f = FIESTAS[document.documentElement.dataset.fiesta]; return f ? f.saludo : ''; } };
  try { poner(cual(hoy())); setInterval(function () { var c = cual(hoy()); if (!window.PJ_FIESTA.fija && (document.documentElement.dataset.fiesta || '') !== c) poner(c); }, 600000); } catch (e) {}
})();
