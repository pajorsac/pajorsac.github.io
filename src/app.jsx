{
const { useState, useEffect, useMemo, useRef } = React;
const ico = els => ({ className = 'w-5 h-5', style }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
    {els.map((e, i) => typeof e === 'string' ? <path key={i} d={e} /> : React.createElement(e[0], { key: i, ...e[1] }))}
  </svg>
);
const C = (cx, cy, r) => ['circle', { cx, cy, r }];
const R = (x, y, width, height, rx = 2) => ['rect', { x, y, width, height, rx }];
const PenLine = ico(['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z']);
const Moon = ico(['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z']);
const Fingerprint = ico(['M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4', 'M14 13.12c0 2.38 0 6.38-1 8.88', 'M17.29 21.02c.12-.6.43-2.3.5-3.02', 'M2 12a10 10 0 0 1 18-6', 'M2 16h.01', 'M21.8 16c.2-2 .131-5.354 0-6', 'M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2', 'M8.65 22c.21-.66.45-1.32.57-2', 'M9 6.8a6 6 0 0 1 9 5.2v2']);
const Ban = ico([C(12, 12, 10), 'M4.9 4.9l14.2 14.2']);
const Undo = ico(['M9 14L4 9l5-5', 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11']);
const HardDrive = ico(['M22 12H2', 'M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z', 'M6 16h.01', 'M10 16h.01']);
const Lock = ico([R(3, 11, 18, 11), 'M7 11V7a5 5 0 0 1 10 0v4']);
const WifiOff = ico(['M2 2l20 20', 'M8.5 16.5a5 5 0 0 1 7 0', 'M2 8.82a15 15 0 0 1 4.17-2.65', 'M10.66 5c4.01-.36 8.14.9 11.34 3.76', 'M16.85 11.25a10 10 0 0 1 2.22 1.68', 'M5 13a10 10 0 0 1 5.24-2.76', 'M12 20h.01']);
const Car = ico(['M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2', C(7, 17, 2), 'M9 17h6', C(17, 17, 2)]);
const LogOut = ico(['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'M16 17l5-5-5-5', 'M21 12H9']);
const AlertTriangle = ico(['M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01']);
const AlertOctagon = ico(['M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z', 'M12 8v4', 'M12 16h.01']);
const CheckCircle2 = ico([C(12, 12, 10), 'm9 12 2 2 4-4']);
const Gauge = ico(['m12 14 4-4', 'M3.34 19a10 10 0 1 1 17.32 0']);
const Wrench = ico(['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z']);
const Fuel = ico(['M3 22h12', 'M4 9h10', 'M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18', 'M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5']);
const Camera = ico(['M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z', C(12, 13, 3)]);
const Send = ico(['m22 2-7 20-4-9-9-4Z', 'M22 2 11 13']);
const X = ico(['M18 6 6 18', 'm6 6 12 12']);
const ChevronRight = ico(['m9 18 6-6-6-6']);
const ChevronLeft = ico(['m15 18-6-6 6-6']);
const Download = ico(['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3']);
const Smartphone = ico([R(5, 2, 14, 20, 2), 'M12 18h.01']);
const Maximize = ico(['M8 3H5a2 2 0 0 0-2 2v3', 'M21 8V5a2 2 0 0 0-2-2h-3', 'M3 16v3a2 2 0 0 0 2 2h3', 'M16 21h3a2 2 0 0 0 2-2v-3']);
const Copy = ico([R(9, 9, 13, 13), 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1']);
const Plus = ico(['M5 12h14', 'M12 5v14']);
const MessageCircle = ico(['M7.9 20A9 9 0 1 0 4 16.1L2 22Z']);
const History = ico(['M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5', 'M12 7v5l4 2']);
const Droplet = ico(['M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z']);
const Disc = ico([C(12, 12, 10), C(12, 12, 3), 'M12 2v4', 'M12 18v4']);
const Wind = ico(['M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2', 'M9.6 4.6A2 2 0 1 1 11 8H2', 'M12.6 19.4A2 2 0 1 0 14 16H2']);
const Zap = ico(['M13 2 3 14h9l-1 8 10-12h-9l1-8z']);
const Settings2 = ico(['M20 7h-9', 'M14 17H5', C(17, 17, 3), C(7, 7, 3)]);
const ExternalLink = ico(['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6']);
const RefreshCw = ico(['M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16', 'M8 16H3v5']);
const Upload = ico(['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12']);
const TrendingDown = ico(['m22 17-8.5-8.5-5 5L2 7', 'M16 17h6v-6']);
const Receipt = ico(['M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z', 'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8', 'M12 17.5v-11']);
const ArrowLeftRight = ico(['M8 3 4 7l4 4', 'M4 7h16', 'm16 21 4-4-4-4', 'M20 17H4']);
const FileText = ico(['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M10 9H8', 'M16 13H8', 'M16 17H8']);
const Check = ico(['M20 6 9 17l-5-5']);
const Trash2 = ico(['M3 6h18', 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6', 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2', 'M10 11v6', 'M14 11v6']);
const Delete = ico(['M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z', 'm18 9-6 6', 'm12 9 6 6']);
const ListChecks = ico(['m3 17 2 2 4-4', 'm3 7 2 2 4-4', 'M13 6h8', 'M13 12h8', 'M13 18h8']);
const BarChart3 = ico(['M3 3v18h18', 'M18 17V9', 'M13 17V5', 'M8 17v-3']);
const Search = ico([C(11, 11, 8), 'm21 21-4.3-4.3']);
const CalendarCheck = ico([R(3, 4, 18, 18), 'M16 2v4', 'M8 2v4', 'M3 10h18', 'm9 16 2 2 4-4']);
const FileSpreadsheet = ico(['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M8 13h2', 'M14 13h2', 'M8 17h2', 'M14 17h2']);
const ShieldAlert = ico(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10', 'M12 8v4', 'M12 16h.01']);
const ShieldCheck = ico(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10', 'm9 12 2 2 4-4']);
const ClipboardCheck = ico([R(8, 2, 8, 4, 1), 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'm9 14 2 2 4-4']);
const Flame = ico(['M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z']);
const Cylinder = ico([['ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }], 'M3 5v14a9 3 0 0 0 18 0V5']);
const CircleDot = ico([C(12, 12, 10), C(12, 12, 4)]);
const Cog = ico([C(12, 12, 3), 'M12 2v3', 'M12 19v3', 'M2 12h3', 'M19 12h3', 'm4.9 4.9 2.1 2.1', 'm17 17 2.1 2.1', 'm4.9 19.1 2.1-2.1', 'm17 7 2.1-2.1']);
const Users = ico(['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', C(9, 7, 4), 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75']);
const Key = ico(['m21 2-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78Zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4']);
const Landmark = ico(['M3 22h18', 'M6 18v-7', 'M10 18v-7', 'M14 18v-7', 'M18 18v-7', 'M12 2l8 5H4Z', 'M4 18h16']);
const Shield = ico(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10']);
const BookOpen = ico(['M12 7v14', 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z']);
const Banknote = ico([['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }], ['circle', { cx: 12, cy: 12, r: 2 }], 'M6 12h.01', 'M18 12h.01']); // Cobranzas
const Wallet = ico(['M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1', 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4']);
const ESTADO_ICON = { verde: CheckCircle2, ambar: AlertTriangle, rojo: AlertOctagon };
const EstadoIcon = ({ estado, className = 'w-5 h-5' }) => { const I = ESTADO_ICON[estado] || CheckCircle2; return <I className={`${className} ${COLORS[estado] ? COLORS[estado].icon : ''}`} />; };

const LOGO = '__LOGO__';

/* ---------- utilidades ---------- */
const DAY = 86400000;
const LIMITE_DIA = 200;
const DIAS_SEM = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
/* ---------- bases de datos por gerencia (totalmente separadas: cada una con sus vehículos, registros, contratos y usuarios) ---------- */
const BASES = {
  oscar: { nombre: 'Sr. Oscar', url: 'https://hnzckyglkkgiogrucsgs.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuemNreWdsa2tnaW9ncnVjc2dzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDU2ODgsImV4cCI6MjExMTI4MTY4OH0.AhkqBVcjjyjI6wYhDKpqO_9i3xw63bSrt-n4y94RAX4', sfx: '' },
  minaya: { nombre: 'Sr. Minaya', url: 'https://yasbouqlmvvcikhjxpfj.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlhc2JvdXFsbXZ2Y2lraGp4cGZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MTcyNTEsImV4cCI6MjExMjQ5MzI1MX0.MKxlWBHHpRB8MrlpXn7WQzDVkzVUg4Qx5GeFwrfUqjA', sfx: '_minaya' },
};
const BASE_ID = (() => { try { const b = localStorage.getItem('pajor_base'); return BASES[b] ? b : 'oscar'; } catch (e) { return 'oscar'; } })();
const BASE = BASES[BASE_ID];
const cambiarBase = id => { if (!BASES[id] || id === BASE_ID) return; try { localStorage.setItem('pajor_base', id); sessionStorage.clear(); } catch (e) {} location.reload(); };
const STORE_KEY = 'pajor_flota_v3' + BASE.sfx;
const pad = n => String(n).padStart(2, '0');
const dayKey = d => { const x = new Date(d); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
const monthKey = d => dayKey(d).slice(0, 7);
const startOfDay = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const fmt = n => Math.round(n).toLocaleString('es-PE');
const soles = n => 'S/ ' + (Number(n) || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const hhmm = d => new Date(d).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });
const fCorta = d => new Date(d).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
const fDM = d => new Date(d).toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit' });
const fLarga = d => new Date(d).toLocaleString('es-PE', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
const mesNombre = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }); };
const toLocalInput = d => { const x = new Date(d); return dayKey(x) + 'T' + pad(x.getHours()) + ':' + pad(x.getMinutes()); };
const uid = () => 'PJ-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
const telDigits = tel => { const d = String(tel || '').replace(/\D/g, ''); return d.length === 9 && d[0] === '9' && !String(tel).trim().startsWith('+') ? '51' + d : d; };
const waLink = (tel, text) => 'https://wa.me/' + telDigits(tel) + '?text=' + encodeURIComponent(text);
/* Códigos de país: Perú primero y luego las comunidades extranjeras más grandes en el Perú (Migraciones/INEI) */
const PAISES = [
  { iso: 'PE', code: '+51', nombre: 'Perú', len: [9, 9] },
  { iso: 'VE', code: '+58', nombre: 'Venezuela', len: [10, 10] },
  { iso: 'CO', code: '+57', nombre: 'Colombia', len: [10, 10] },
  { iso: 'EC', code: '+593', nombre: 'Ecuador', len: [9, 9] },
  { iso: 'CL', code: '+56', nombre: 'Chile', len: [9, 9] },
  { iso: 'BO', code: '+591', nombre: 'Bolivia', len: [8, 8] },
  { iso: 'AR', code: '+54', nombre: 'Argentina', len: [10, 11] },
];
const partirTel = tel => {
  const s = String(tel || '').trim(); const dig = s.replace(/\D/g, '');
  if (!dig) return { code: '+51', num: '' };
  const conCodigo = s.startsWith('+') || dig.length > 9;
  if (conCodigo) { const p = PAISES.slice().sort((a, b) => b.code.length - a.code.length).find(p => dig.startsWith(p.code.slice(1))); if (p) return { code: p.code, num: dig.slice(p.code.length - 1) }; if (s.startsWith('+')) { const m = s.match(/^\+(\d{1,4})\s*(.*)$/); if (m) return { code: '+' + m[1], num: m[2].replace(/\D/g, '') }; } }
  return { code: '+51', num: dig };
};
const agrupar = d => { const g = d.match(/\d{1,3}/g) || []; if (g.length > 1 && g[g.length - 1].length === 1) { const u = g.pop(); g[g.length - 1] += u; } return g.join(' '); };
const unirTel = (code, num) => num ? `${code} ${agrupar(num)}` : '';
const telError = tel => { if (!tel) return ''; const { code, num } = partirTel(tel); const p = PAISES.find(x => x.code === code); if (code === '+51' && !/^9\d{8}$/.test(num)) return 'El celular peruano debe tener 9 dígitos y empezar con 9.'; if (p && (num.length < p.len[0] || num.length > p.len[1])) return `Un celular de ${p.nombre} debe tener ${p.len[0] === p.len[1] ? p.len[0] : p.len[0] + ' a ' + p.len[1]} dígitos.`; if (!p && (num.length < 6 || num.length > 13)) return 'Revise el número de celular.'; return ''; };
/* Revisión técnica (MTC): particular = primera al 4.º año de fabricación y luego anual; servicio (taxi, carga, etc.) = al 3.er año y luego cada 6 meses */
const TIEMPO_U = { meses: ['mes', 'meses'], dias: ['día', 'días'] };
const tiempoTxt = t => t && t.n > 0 ? `${t.n} ${TIEMPO_U[t.u] ? TIEMPO_U[t.u][t.n === 1 ? 0 : 1] : t.u}` : '';
const sumarTiempo = (fecha, t) => { const f = new Date(fecha); return t.u === 'dias' ? new Date(f.getFullYear(), f.getMonth(), f.getDate() + t.n) : new Date(f.getFullYear(), f.getMonth() + t.n, f.getDate()); };
const diasTxt = n => `${n} ${n === 1 ? 'día' : 'días'}`;
/* Texto corto de lo que falta para un mantenimiento: por km o por tiempo, lo que ocurra primero */
const compTxt = c => c.porTiempo ? (c.diasT < 0 ? `vencido hace ${diasTxt(-c.diasT)}` : c.diasT === 0 ? 'vence hoy' : `faltan ${diasTxt(c.diasT)}`) : c.restante == null ? 'sin control' : c.restante < 0 ? `vencido ${fmt(-c.restante)} km` : `faltan ${fmt(c.restante)} km`;
const RT_REGLA = { particular: { anios: 4, meses: 12, txt: 'cada año' }, servicio: { anios: 3, meses: 6, txt: 'cada 6 meses' } };
const reglaRT = uso => RT_REGLA[uso === 'servicio' ? 'servicio' : 'particular'];
const rtNoAplica = (anio, uso) => { const pr = primeraRT({ anio, uso }); return pr && new Date().getFullYear() < pr ? pr : null; };
const primeraRT = v => { const a = Number(v && v.anio); return a > 1950 ? a + reglaRT(v.uso).anios : null; };
/* 17 dic 2026: la casilla "No aplica" de la revisión técnica se marca sola si aún no le toca, pero se puede desmarcar (unidad que ya la pasó antes).
   Con la fecha en que pasó la revisión, el vencimiento se calcula según el uso: servicio +6 meses, particular +1 año (se puede cambiar a mano). */
const esFechaISO = x => /^\d{4}-\d{2}-\d{2}$/.test(x || '');
const venceRT = (paso, uso) => { if (!esFechaISO(paso)) return ''; const [y, m, d] = paso.split('-').map(Number); const ult = new Date(y, m - 1 + reglaRT(uso).meses + 1, 0).getDate(); return fechaISO(new Date(y, m - 1 + reglaRT(uso).meses, Math.min(d, ult))); };
/* 17 dic 2026 (Jefferson): la cláusula 17 dice el monto que de verdad queda en depósito al firmar (lo que trae de su contrato anterior + lo que entrega hoy),
   no el total acordado. Lo que falta para el total lo cobra Cobranzas como "Garantía por completar". Vacío en "entrega hoy" = entrega todo. */
const garImpresa = c => { const tot = Number(c.garantia) || 0; if (c.garEntrega == null || c.garEntrega === '') return tot; const usa = c.garAnt ? Math.min(Number(c.garAnt.monto) || 0, tot) : 0; return Math.min(tot, usa + (Number(c.garEntrega) || 0)); };
const citvFinal = f => rtNoAplica(f.anio, f.uso) && !f.rtManual ? 'NA' : f.citv;
function CampoRT({ f, setF, etiqueta }) {
  const pr = primeraRT({ anio: f.anio, uso: f.uso }); const auto = !!rtNoAplica(f.anio, f.uso);
  const na = auto ? !f.rtManual : f.citv === 'NA';
  const regla = reglaRT(f.uso);
  useEffect(() => { if (f.rtPaso) { const nv = venceRT(f.rtPaso, f.uso); if (nv !== f.citv) setF(x => ({ ...x, citv: nv })); } }, [f.uso]); // eslint-disable-line
  const marcar = on => setF(x => auto ? { ...x, rtManual: !on, citv: on ? '' : (x.citv === 'NA' ? '' : x.citv), rtPaso: on ? '' : x.rtPaso } : { ...x, citv: on ? 'NA' : '', rtPaso: '' });
  return <div className="sm:col-span-2 rounded-xl border border-slate-200 p-3 space-y-2" aria-label="Revisión técnica">
    <div className="flex items-center justify-between gap-2 flex-wrap"><span className="text-sm font-semibold text-slate-700">{etiqueta}</span>
      <label className="shrink-0 text-xs font-semibold text-slate-600 inline-flex items-center gap-1 min-h-[44px]"><input type="checkbox" className="w-5 h-5" checked={na} onChange={e => marcar(e.target.checked)} />No aplica</label></div>
    {pr && <p className="text-xs text-slate-600">{auto ? (na ? `Se marcó sola: su primera revisión técnica es en ${pr}. Si ya la pasó, desmarque «No aplica» y registre la fecha.` : `Según el año, la primera sería en ${pr}, pero se registra porque ya la pasó.`) : `Primera revisión técnica: ${pr}; luego ${regla.txt}.`}</p>}
    {!na && <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <Field label="Pasó la revisión el (opcional)" hint={`Calcula el vencimiento: ${f.uso === 'servicio' ? '6 meses después (servicio)' : '1 año después (particular)'}.`}><input type="date" value={f.rtPaso || ''} onChange={e => { const paso = e.target.value; setF(x => ({ ...x, rtPaso: paso, ...(paso ? { citv: venceRT(paso, x.uso) } : {}) })); }} className={inputCls} /></Field>
      <Field label="Vence" hint={f.rtPaso ? 'Calculado. Si el certificado dice otra fecha, cámbiela.' : undefined}><input type="date" value={f.citv === 'NA' ? '' : (f.citv || '')} onChange={e => setF(x => ({ ...x, citv: e.target.value }))} className={inputCls} /></Field>
    </div>}
  </div>;
}
const normPlaca = s => { let p = (s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (p.length === 6) p = p.slice(0, 3) + '-' + p.slice(3); return p; };
const diasDesde = t => Math.round((startOfDay(Date.now()) - startOfDay(t)) / DAY);

const COMP_DEF = [
  { key: 'bujias', nombre: 'Bujías', frecuencia: 14000, icon: Zap },
  { key: 'aceite', nombre: 'Aceite / Filtros', frecuencia: 5000, icon: Droplet },
  { key: 'filtroAire', nombre: 'Filtro de aire', frecuencia: 10000, icon: Wind },
  { key: 'frenos', nombre: 'Pastillas de freno', frecuencia: 20000, icon: Disc },
  { key: 'alineacion', nombre: 'Alineación / Balanceo', frecuencia: 10000, icon: Settings2 },
];
const DOC_ICON = { soat: ShieldCheck, citv: ClipboardCheck, gas: Flame, cilindro: Cylinder };
const CAT_ICON = { 'Motor/Bujías/Aceite': Droplet, 'Frenos': Disc, 'Llantas': CircleDot, 'Suspensión/Dirección': Settings2, 'Sistema Eléctrico': Zap, 'Transmisión/Embrague': Cog, 'Sistema de gas (GNV/GLP)': Flame, 'Documentos/Carrocería/Auxilio': FileText };
const DOCS = [['soat', 'SOAT', 'SOAT'], ['citv', 'Revisión Técnica (CITV)', 'CITV'], ['gas', 'Revisión anual de gas', 'Gas anual'], ['cilindro', 'Certificación de cilindro', 'Cilindro']];
const CATEGORIAS = {
  'Motor/Bujías/Aceite': [['bujias', 'Bujías'], ['aceite', 'Aceite / Filtros'], ['filtroAire', 'Filtro de aire'], ['refrigerante', 'Refrigerante'], ['correa', 'Correa de distribución'], ['otro', 'Otro']],
  'Frenos': [['frenos', 'Pastillas de freno'], ['discos', 'Discos de freno'], ['liquidoFrenos', 'Líquido de frenos'], ['otro', 'Otro']],
  'Llantas': [['llanta', 'Cambio de llanta'], ['rotacion', 'Rotación'], ['parche', 'Parchado / reparación'], ['otro', 'Otro']],
  'Suspensión/Dirección': [['alineacion', 'Alineación / Balanceo'], ['amortiguadores', 'Amortiguadores'], ['terminales', 'Terminales / rótulas'], ['otro', 'Otro']],
  'Sistema Eléctrico': [['bateria', 'Batería'], ['luces', 'Luces / focos'], ['alternador', 'Alternador'], ['otro', 'Otro']],
  'Transmisión/Embrague': [['embrague', 'Kit de embrague'], ['aceiteCaja', 'Aceite de caja'], ['otro', 'Otro']],
  'Sistema de gas (GNV/GLP)': [['gasMant', 'Mantenimiento del kit de gas'], ['gasFiltro', 'Filtro de gas'], ['otro', 'Otro']],
  'Documentos/Carrocería/Auxilio': [['soat', 'Renovación SOAT'], ['citv', 'Revisión Técnica (CITV)'], ['gas', 'Revisión anual de gas'], ['cilindro', 'Certificación de cilindro'], ['planchado', 'Planchado / pintura'], ['auxilio', 'Auxilio mecánico / grúa'], ['otro', 'Otro']],
};
const DOC_KEYS = DOCS.map(d => d[0]);
const POSICIONES = ['DI', 'DD', 'PI', 'PD', 'Repuesto'];
const KM_TIPOS = ['lectura', 'entrega', 'alta', 'ajuste'];
const ENTIDADES = ['SAT', 'SUTRAN', 'ATU', 'Callao', 'Otra'];
/* Páginas para consultar papeletas por placa (atajo en la ficha del vehículo) */
const CONSULTA_PAPELETAS = [['SAT', 'https://www.sat.gob.pe/VirtualSAT/principal.aspx?mysession=sSIlC1iasJ47y0awAXIpIRepxwL4%2b4E3ZhcUtjZWe8w%3d'], ['ATU', 'https://pasarela.atu.gob.pe/#'], ['SUTRAN', 'https://www.sutran.gob.pe/consultas/record-de-infracciones/record-de-infracciones/'], ['Callao', 'https://pagopapeletascallao.pe/']];
// Copia en el mismo instante del clic: al pasar a otra pestaña, la copia normal (que tarda un momento) podría quedar a medias
function copiarYa(texto) {
  const antes = document.activeElement; const t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; let ok = false;
  try { document.body.appendChild(t); t.select(); t.setSelectionRange(0, texto.length); ok = document.execCommand('copy'); } catch (e) { /* se intenta de la otra forma */ }
  t.remove(); try { if (antes && antes.focus) antes.focus({ preventScroll: true }); } catch (e) { /* nada */ }
  return ok ? Promise.resolve(true) : copiar(texto);
}
// 23 dic: si la página de esa entidad ya se abrió desde aquí, se muestra esa misma pestaña (sin recargarla) en vez de abrir otra.
// El navegador solo deja reconocer las pestañas que abrió esta página, no las que la persona abrió a mano.
const VENTANAS_CONSULTA = {};
function abrirConsulta(e, n, url) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return; // quien pide pestaña nueva a propósito, la obtiene
  let w = VENTANAS_CONSULTA[n];
  try {
    if (!w || w.closed) { w = window.open('', 'pajor_consulta_' + n); if (!w) return; // bloqueado: sigue el enlace normal
      let nueva = false; try { nueva = w.location.href === 'about:blank'; } catch (x) { /* ya está en la página de la entidad */ } if (nueva) w.location.href = url; VENTANAS_CONSULTA[n] = w; }
    w.focus(); e.preventDefault();
  } catch (x) { /* sigue el enlace normal */ }
}
const ENTIDAD_INFO = { SAT: 'Lima (municipal)', SUTRAN: 'Carreteras', ATU: 'Transporte urbano', Callao: 'Municipalidad del Callao', Otra: 'Otra entidad' };
const papPendiente = r => r.tipo === 'papeleta' && !r.anulado && (r.estadoPapeleta === 'Pendiente de pago' || r.estadoPapeleta === 'En descargo');
const TIPO_LABEL = { lectura: 'Revisión / lectura de KM', mantenimiento: 'Mantenimiento', combustible: 'Combustible', papeleta: 'Papeleta', incidente: 'Incidente', entrega: 'Entrega de la unidad', alta: 'Alta de vehículo', ajuste: 'Ajuste de datos', asignacion: 'Periodo de conductor' };
const COLORS = {
  verde: { icon: 'text-emerald-600', card: 'border-emerald-300 bg-emerald-50', dot: 'bg-emerald-500', text: 'text-emerald-800', chip: 'bg-emerald-600 text-white', soft: 'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200', label: 'Óptimo' },
  ambar: { icon: 'text-amber-600', card: 'border-amber-300 bg-amber-50', dot: 'bg-amber-500', text: 'text-amber-900', chip: 'bg-amber-500 text-slate-950', soft: 'bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-300', label: 'Próximo' },
  rojo: { icon: 'text-red-600', card: 'border-red-300 bg-red-50', dot: 'bg-red-600', text: 'text-red-800', chip: 'bg-red-600 text-white', soft: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-200', label: 'Vencido' },
};
const RANK = { verde: 0, ambar: 1, rojo: 2 };

/* ---------- datos de prueba ---------- */
function buildSeed() {
  const now = Date.now();
  const t0 = startOfDay(now).getTime();
  const at = (dAgo, h, m) => new Date(t0 - dAgo * DAY + (h * 60 + m) * 60000).toISOString();
  const inDays = n => dayKey(t0 + n * DAY);
  const comps = arr => Object.fromEntries(COMP_DEF.map((c, i) => [c.key, { nombre: c.nombre, frecuencia: c.frecuencia, ultimoKm: arr[i][0], ultimaFecha: at(arr[i][1], 9, 0) }]));
  const vehicles = [
    { placa: 'ABC-123', marca: 'Toyota', modelo: 'Yaris', anio: 2021, conductor: 'Carlos Mendoza', telefono: '', diaRevision: 4, kmActual: 53400,
      docs: { soat: inDays(10), citv: inDays(118), gas: inDays(45), cilindro: inDays(610) },
      componentes: comps([[40000, 75], [50000, 19], [45000, 48], [40000, 75], [46000, 42]]) },
    { placa: 'PJR-456', marca: 'Hyundai', modelo: 'Accent', anio: 2022, conductor: 'Luis Quispe', telefono: '', diaRevision: 4, kmActual: 68900,
      docs: { soat: inDays(205), citv: inDays(64), gas: inDays(6), cilindro: inDays(900) },
      componentes: comps([[60000, 46], [63700, 26], [60000, 46], [50000, 95], [62000, 36]]) },
    { placa: 'XYZ-789', marca: 'Kia', modelo: 'Soluto', anio: 2023, conductor: 'Jorge Ramírez', telefono: '', diaRevision: 4, kmActual: 31200,
      docs: { soat: inDays(240), citv: inDays(330), gas: inDays(150), cilindro: inDays(1200) },
      componentes: comps([[20000, 95], [30000, 8], [25000, 55], [20000, 95], [25000, 55]]) },
  ];
  const records = [];
  let n = 0;
  const lect = (placa, conductor, dAgo, km, revision, nota = '') => records.push({ id: 'S' + (n++) + placa, tipo: 'lectura', placa, conductor, km, fecha: at(dAgo, revision ? 9 : 19, 10 + (n % 40)), revision, nota, foto: null });
  const serie = (placa, conductor, kmDia7, semanales, diarios, hoy, mover = {}) => {
    let km = kmDia7; const prev = [];
    semanales.forEach((d, i) => { km -= d; prev.push([7 * (i + 2), km]); });
    prev.reverse();
    prev.forEach(([d, k], i) => { const nd = mover[d]; const sig = prev[i + 1] ? prev[i + 1][1] : kmDia7; const kk = nd != null ? Math.round(k + (sig - k) * (d - nd) / 7) : k; lect(placa, conductor, nd ?? d, kk, true, nd != null ? 'Vino fuera de su día' : ''); });
    diarios.forEach((k, i) => lect(placa, conductor, 7 - i, k, i === 0, i === 0 ? '' : 'Reportado por WhatsApp'));
    if (hoy) lect(placa, conductor, 0, hoy, true);
  };
  serie('ABC-123', 'Carlos Mendoza', 52150, [1180, 1240, 1150, 1300, 1210, 1260, 1190], [52150, 52360, 52565, 52775, 52985, 53190, 53400], null, { 28: 26 });
  serie('PJR-456', 'Luis Quispe', 67380, [1350, 1420, 1380, 1460, 1290, 1330, 1300], [67380, 67600, 67815, 68030, 68250, 68465, 68680], 68900);
  serie('XYZ-789', 'Jorge Ramírez', 30400, [820, 760, 790, 810, 780, 800, 770], [30400, 30535, 30665, 30800, 30935, 31065, 31200]);
  const fuel = (placa, conductor, dAgo, km, galones, s, grifo) => records.push({ id: 'S' + (n++) + 'C', tipo: 'combustible', placa, conductor, fecha: at(dAgo, 18, 10), km, galones, soles: s, grifo });
  fuel('ABC-123', 'Carlos Mendoza', 9, 51980, 14.5, 236.0, 'Grifo Primax Av. Javier Prado');
  fuel('ABC-123', 'Carlos Mendoza', 5, 52640, 14.6, 237.5, 'Grifo Repsol La Molina');
  fuel('ABC-123', 'Carlos Mendoza', 1, 53300, 14.4, 234.0, 'Grifo Primax Av. Javier Prado');
  fuel('PJR-456', 'Luis Quispe', 9, 67000, 15.2, 247.0, 'Grifo Pecsa Los Olivos');
  fuel('PJR-456', 'Luis Quispe', 5, 67700, 16.0, 260.0, 'Grifo Pecsa Los Olivos');
  fuel('PJR-456', 'Luis Quispe', 1, 68500, 22.0, 357.5, 'Grifo Repsol Panamericana Norte');
  fuel('XYZ-789', 'Jorge Ramírez', 7, 30450, 10.5, 170.5, 'Grifo Primax Surco');
  fuel('XYZ-789', 'Jorge Ramírez', 2, 31000, 11.8, 192.0, 'Grifo Primax Surco');
  const mant = (placa, conductor, dAgo, km, pieza, piezaKey, costo, taller, extra = {}) => records.push({ id: 'S' + (n++) + 'M', tipo: 'mantenimiento', placa, conductor, fecha: at(dAgo, 11, 0), km, categoria: extra.categoria || 'Motor/Bujías/Aceite', pieza, piezaKey, posicion: extra.posicion || '', costo, taller, estado: extra.estado || 'registrado', descripcion: extra.descripcion || '', frecuencia: extra.frecuencia || null, foto: null });
  mant('ABC-123', 'Carlos Mendoza', 75, 40000, 'Bujías', 'bujias', 160, 'Taller Mecánico San Martín', { frecuencia: 14000 });
  mant('ABC-123', 'Carlos Mendoza', 42, 46000, 'Alineación / Balanceo', 'alineacion', 90, 'Llantera El Rápido', { categoria: 'Suspensión/Dirección', frecuencia: 10000 });
  mant('ABC-123', 'Carlos Mendoza', 38, 46500, 'Aceite / Filtros', 'aceite', 180, 'Lubricentro Javier Prado', { frecuencia: 5000 });
  mant('ABC-123', 'Carlos Mendoza', 19, 50000, 'Aceite / Filtros', 'aceite', 185, 'Lubricentro Javier Prado', { frecuencia: 5000 });
  mant('ABC-123', 'Carlos Mendoza', 12, 51200, 'Cambio de llanta', 'llanta', 290, 'Llantera El Rápido', { categoria: 'Llantas', posicion: 'DI' });
  mant('PJR-456', 'Luis Quispe', 46, 60000, 'Bujías', 'bujias', 170, 'Taller Hyundai Norte', { frecuencia: 14000 });
  mant('PJR-456', 'Luis Quispe', 26, 63700, 'Aceite / Filtros', 'aceite', 175, 'Lubricentro Los Olivos', { frecuencia: 5000 });
  mant('PJR-456', 'Luis Quispe', 15, 65400, 'Mantenimiento del kit de gas', 'gasMant', 140, 'Taller GNV Comas', { categoria: 'Sistema de gas (GNV/GLP)' });
  mant('XYZ-789', 'Jorge Ramírez', 8, 30000, 'Aceite / Filtros', 'aceite', 170, 'Lubricentro Surco', { frecuencia: 5000 });
  records.push({ id: 'S' + (n++) + 'P', tipo: 'mantenimiento', placa: 'PJR-456', conductor: 'Luis Quispe', fecha: at(0, 7, 5), km: 68900, categoria: 'Motor/Bujías/Aceite', pieza: 'Aceite / Filtros', piezaKey: 'aceite', costo: 215, taller: 'Lubricentro Los Olivos', estado: 'pendiente', descripcion: 'Presupuesto: aceite 10W-30 sintético + filtro de aceite y filtro de aire', frecuencia: 5000, foto: null });
  records.push({ id: 'S' + (n++) + 'Q', tipo: 'papeleta', placa: 'PJR-456', conductor: 'Luis Quispe', fecha: at(3, 15, 20), monto: 220, descripcion: 'Estacionar en zona prohibida – Av. Túpac Amaru', estadoPapeleta: 'Pendiente de pago' });
  return { vehicles, records, seededAt: new Date(now).toISOString() };
}

function loadDB() {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return buildSeed();
}

/* ---------- cálculos ---------- */
const lecturasDe = (placa, records) => records.filter(r => r.placa === placa && !r.anulado && KM_TIPOS.includes(r.tipo) && typeof r.km === 'number')
  .map(r => ({ t: new Date(r.fecha).getTime(), km: r.km, r })).sort((a, b) => a.t - b.t);
function kmAt(lect, t) {
  if (!lect.length) return null;
  if (t <= lect[0].t) return lect[0].km;
  for (let i = 1; i < lect.length; i++) if (t <= lect[i].t) { const a = lect[i - 1], b = lect[i]; return b.t === a.t ? b.km : a.km + (b.km - a.km) * (t - a.t) / (b.t - a.t); }
  return lect[lect.length - 1].km;
}
// Cortes del periodo de KM: revisión, alta, entrega y devolución (las lecturas sueltas y ajustes no cortan; el mantenimiento nunca cuenta).
// La entrega cierra el tramo del conductor anterior y es el punto de partida de la 1.ª revisión del nuevo.
const esCorte = x => (x.r.tipo === 'lectura' && x.r.revision !== false) || x.r.tipo === 'alta' || x.r.tipo === 'entrega';
const corteTxt = x => !x ? 'revisión' : x.r.tipo === 'entrega' ? (x.r.modo === 'devolucion' ? 'devolución' : 'entrega') : x.r.tipo === 'alta' ? 'alta' : 'revisión';
const corteUltTxt = x => corteTxt(x) === 'revisión' ? 'la última revisión' : corteTxt(x) === 'alta' ? 'el alta' : 'la ' + corteTxt(x);
// Quién manejaba en el tramo que termina en este corte
const conductorDelTramo = q => q.r.tipo === 'entrega' ? (q.r.modo === 'devolucion' ? q.r.conductor : q.r.conductorAnterior) : q.r.conductor;
const ultimaRevAntes = (placa, records, t) => lecturasDe(placa, records).filter(x => x.t <= t && esCorte(x)).pop() || null;
// Recorrido y límite del periodo para una revisión (mismas reglas que analizar: días calendario × LIMITE_DIA, desde la última revisión)
function InfoLimite({ placa, records, t, km, chico }) {
  const ur = ultimaRevAntes(placa, records, t);
  const cls = chico ? 'text-xs' : 'text-sm';
  if (!ur) return <p className={`${cls} text-slate-600 mt-1`}>Primera revisión registrada: desde aquí empieza a contar el límite.</p>;
  const dias = Math.max(1, Math.round((startOfDay(t) - startOfDay(ur.t)) / DAY)); const lim = dias * LIMITE_DIA; const rec = km - ur.km; const dif = rec - lim;
  return (
    <p className={`${cls} mt-1 ${dif > 0 ? 'text-red-700' : 'text-slate-700'}`}>Desde {corteUltTxt(ur)} ({fmt(ur.km)} km, {fCorta(ur.t)}): <b>{fmt(rec)} km</b> en {dias} {dias === 1 ? 'día' : 'días'} · límite {fmt(lim)} km ({LIMITE_DIA} por día) · {dif > 0 ? <b>excede por {fmt(dif)} km</b> : <b className="text-emerald-700">dentro del límite (sobran {fmt(-dif)} km)</b>}</p>
  );
}
function validarLectura(placa, records, t, km) {
  const lect = lecturasDe(placa, records);
  const prev = lect.filter(x => x.t <= t).pop();
  const next = lect.find(x => x.t > t);
  if (isNaN(km) || km <= 0) return { error: 'Ingrese un KM válido.' };
  if (t > Date.now() + 5 * 60000) return { error: 'La fecha no puede ser futura.' };
  if (prev && km < prev.km) return { error: `Menor a la lectura del ${fCorta(prev.t)} (${fmt(prev.km)} km).` };
  if (next && km > next.km) return { error: `Mayor a la lectura posterior del ${fCorta(next.t)} (${fmt(next.km)} km).` };
  let aviso = null;
  if (prev) { const dias = Math.max(1, (t - prev.t) / DAY); const porDia = (km - prev.km) / dias; if (porDia > 500) aviso = `${fmt(km - prev.km)} km en ${dias < 1.5 ? '1 día' : Math.round(dias) + ' días'} (más de 500 km/día)`; }
  return { error: null, aviso, prev };
}

/* ---------- actas de entrega y devolución ---------- */
// Contrato firmado con un conductor nuevo cuya entrega física aún no tiene acta.
function actaPendienteDe(v, records) {
  const mios = records.filter(r => r.placa === v.placa && !r.anulado);
  const m = mios.filter(r => r.tipo === 'ajuste' && r.actaPendiente).sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).pop();
  if (!m || !v.conductor || norm(m.actaPendiente.conductor) !== norm(v.conductor)) return null;
  if (mios.some(r => r.tipo === 'entrega' && r.modo !== 'devolucion' && r.contrato === m.actaPendiente.contrato)) return null;
  return m.actaPendiente;
}
// Última acta de entrega a esta persona (para comparar al recibir la unidad).
const ultimaEntregaA = (placa, records, nombre) => records.filter(r => r.placa === placa && !r.anulado && r.tipo === 'entrega' && r.modo !== 'devolucion' && norm(r.entregaA) === norm(nombre)).sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).pop() || null;

/* ---------- vigencia de conductores (quién manejaba cada unidad) ---------- */
const DIA_MS = 86400000;
const iniDia = iso => new Date(iso + 'T00:00:00-05:00').getTime(); // hora de Lima
const finDia = iso => iniDia(iso) + DIA_MS - 1;
const diaLima = t => new Date(t - 5 * 3600000).toISOString().slice(0, 10);
// Une contratos (renovaciones sin hueco = un solo periodo), periodos manuales y la hora de las actas.
function lineaConductores(placa, periodos, records, conductorActual) {
  const recs = records.filter(r => r.placa === placa && !r.anulado);
  const segs = [];
  (periodos || []).filter(p => p.placa === placa).map(p => ({ persona: p.persona, conductor: p.conductor, desde: iniDia(p.inicio), hasta: finDia(p.terminado_fecha || p.fin), contratos: [p.codigo], fuente: 'contrato', sinCerrar: p.estado === 'firmado' ? finDia(p.fin) : null }))
    .sort((a, b) => a.desde - b.desde).forEach(sg => {
      const prev = segs[segs.length - 1];
      if (prev && (prev.persona === sg.persona || norm(prev.conductor) === norm(sg.conductor)) && sg.desde <= prev.hasta + DIA_MS + 1) { if (sg.hasta >= prev.hasta) prev.sinCerrar = sg.sinCerrar; prev.hasta = Math.max(prev.hasta, sg.hasta); prev.contratos.push(...sg.contratos); }
      else segs.push(sg);
    });
  recs.filter(r => r.tipo === 'asignacion' && r.desde).forEach(r => {
    const sg = { persona: 'n:' + norm(r.conductor), conductor: r.conductor, desde: iniDia(r.desde), hasta: r.hasta ? finDia(r.hasta) : null, contratos: [], fuente: 'manual', nota: r.nota, id: r.id, recIds: [r.id], ...(r.garantia != null ? { garantia: r.garantia } : {}) };
    const mismo = segs.find(x => norm(x.conductor) === norm(sg.conductor) && sg.desde <= x.hasta + DIA_MS + 1 && (sg.hasta == null || sg.hasta >= x.desde - DIA_MS - 1));
    if (mismo) { mismo.desde = Math.min(mismo.desde, sg.desde); if (sg.hasta != null) mismo.hasta = Math.max(mismo.hasta, sg.hasta); mismo.manual = true; mismo.recIds = [...(mismo.recIds || []), r.id]; if (r.garantia != null && mismo.garantia == null) mismo.garantia = r.garantia; } else segs.push(sg);
  });
  segs.sort((a, b) => a.desde - b.desde);
  // las actas fijan la hora exacta del cambio
  const actas = recs.filter(r => r.tipo === 'entrega').map(r => ({ r, t: new Date(r.fecha).getTime() }));
  segs.forEach(sg => {
    const ent = actas.filter(a => a.r.modo !== 'devolucion' && norm(a.r.entregaA) === norm(sg.conductor) && Math.abs(a.t - sg.desde) <= 3 * DIA_MS).sort((a, b) => a.t - b.t)[0];
    if (ent) { sg.desde = ent.t; sg.horaIni = true; sg.actaIni = ent.r; }
  });
  // 23 dic: contrato vencido que nadie cerró y la misma persona sigue con la unidad (es el conductor actual o lo renovaron después): su periodo sigue contando
  segs.forEach((sg, i) => {
    if (sg.sinCerrar == null || sg.hasta !== sg.sinCerrar || sg.hasta >= Date.now()) return;
    const sig = segs.slice(i + 1).find(x => x.desde > sg.desde); const sigMismo = sig && (sig.persona === sg.persona || norm(sig.conductor) === norm(sg.conductor));
    const esActual = !!conductorActual && norm(conductorActual) === norm(sg.conductor);
    if (sig ? !(sig.desde > sg.hasta && (sigMismo || (esActual && sig.desde > Date.now()))) : !esActual) return;
    sg.vencio = sg.hasta; sg.hasta = sig ? sig.desde - 1 : Infinity; sg.abierto = true;
  });
  // periodo sin fecha de fin: llega hasta que empieza el siguiente (ese día queda en duda si no hay acta con hora)
  segs.forEach((sg, i) => { if (sg.hasta == null) { const sig = segs.slice(i + 1).find(x => x.desde > sg.desde); sg.hasta = !sig ? Infinity : sig.horaIni ? sig.desde - 1 : finDia(diaLima(sig.desde)); if (sig && sig.horaIni) sg.horaFin = true; sg.abierto = true; } });
  segs.forEach(sg => {
    const dev = actas.filter(a => a.r.modo === 'devolucion' && norm(a.r.conductor) === norm(sg.conductor) && a.t >= sg.desde && a.t <= (sg.hasta === Infinity ? Date.now() : sg.hasta) + 3 * DIA_MS).sort((a, b) => a.t - b.t)[0];
    if (dev) { sg.hasta = dev.t; sg.horaFin = true; sg.actaFin = dev.r; }
  });
  return segs;
}
// ¿Quién manejaba en el instante t? estado: seguro | dudoso (día de cambio sin hora) | sin (nadie asignado)
function responsableEn(segs, t, records, placa) {
  const dia = diaLima(t);
  const tocan = segs.filter(s => diaLima(s.desde) <= dia && (s.hasta === Infinity || diaLima(s.hasta) >= dia));
  const dentro = segs.filter(s => t >= s.desde && t <= s.hasta);
  const sinHora = tocan.filter(s => (diaLima(s.desde) === dia && !s.horaIni) || (s.hasta !== Infinity && diaLima(s.hasta) === dia && !s.horaFin));
  const mant = (records || []).find(r => r.placa === placa && !r.anulado && r.tipo === 'mantenimiento' && diaLima(new Date(r.fecha).getTime()) === dia) || null;
  const personas = [...new Map(tocan.map(s => [norm(s.conductor), s])).values()];
  if (dentro.length === 1 && !(personas.length > 1 && sinHora.length)) return { estado: 'seguro', seg: dentro[0], candidatos: personas, mant };
  if (personas.length > 1 || (dentro.length === 0 && personas.length)) return { estado: 'dudoso', seg: null, candidatos: personas, mant };
  const antes = segs.filter(s => s.hasta < t).pop() || null, despues = segs.find(s => s.desde > t) || null;
  return { estado: 'sin', seg: null, candidatos: [antes, despues].filter(Boolean), mant };
}
const segTxt = sg => `${fCorta(sg.desde)}${sg.horaIni ? ' ' + hhmm(sg.desde) : ''} → ${sg.hasta === Infinity ? 'a la fecha' : fCorta(sg.hasta) + (sg.horaFin ? ' ' + hhmm(sg.hasta) : '')}`;
const segBase = sg => sg.contratos.length ? 'contrato ' + sg.contratos.join(' + ') + (sg.vencio ? ` (venció el ${fCorta(sg.vencio)})` : '') : 'periodo registrado a mano';
// Vigencia de conductores (17 dic 2026): por periodo, días, garantía (del contrato o del periodo a mano) y papeletas, como el Excel de vigencia
const segDias = sg => Math.max(1, Math.round((iniDia(diaLima(Math.min(sg.hasta, Date.now()))) - iniDia(diaLima(sg.desde))) / DIA_MS) + 1); // días manejados hasta hoy
function vigenciaDe(placa, db, contratos) {
  const segs = lineaConductores(placa, db.periodos, db.records, (db.vehicles.find(x => x.placa === placa) || {}).conductor);
  const paps = db.records.filter(r => r.placa === placa && !r.anulado && r.tipo === 'papeleta');
  return segs.map(sg => {
    const ct = (contratos || []).filter(c => c.placa === placa && sg.contratos.includes(c.codigo)).sort((x, y) => String(x.inicio).localeCompare(String(y.inicio))).pop() || null;
    const c = ct && ct.datos && ct.datos.c;
    const gar = c && c.garantia != null ? { acordada: Number(c.garantia) || 0, entregada: garImpresa(c), fuente: 'contrato ' + ct.codigo } : sg.garantia != null ? { acordada: Number(sg.garantia) || 0, entregada: Number(sg.garantia) || 0, fuente: 'periodo registrado a mano' } : null;
    const pp = paps.filter(r => { const t = new Date(r.fecha).getTime(); return norm(r.conductor) === norm(sg.conductor) && t >= sg.desde && t <= sg.hasta; });
    const pend = pp.filter(r => r.estadoPapeleta === 'Pendiente de pago');
    return { sg, ct, gar, pp, pend, dias: segDias(sg) };
  });
}
const garTxt = g => !g ? 'Sin dato de garantía' : g.entregada < g.acordada ? `${soles(g.acordada)} acordada · ${soles(g.entregada)} entregada` : soles(g.acordada);

/* ---------- anular registros (solo Gerencia) ---------- */
const mantAplicado = r => r.tipo === 'mantenimiento' && !r.anulado && r.estado !== 'pendiente' && r.estado !== 'rechazado';
const conPlan = r => !!(r.piezaKey && (r.frecuencia || (r.tiempo && r.tiempo.n > 0)));
const compDe = r => ({ nombre: r.pieza, frecuencia: r.frecuencia || 0, ...(r.tiempo && r.tiempo.n > 0 ? { tiempo: r.tiempo } : {}), ultimoKm: r.km, ultimaFecha: r.fecha });
const mismaFecha = (a, b) => !!a && !!b && new Date(a).getTime() === new Date(b).getTime();
const docNombre = k => (DOCS.find(d => d[0] === k) || [k, k])[1];
const fotoPrevia = (v, rec) => ({ ...(conPlan(rec) ? { comp: (v.componentes && v.componentes[rec.piezaKey]) || null } : {}), ...(rec.docKey && rec.docFecha ? { doc: (v.docs && v.docs[rec.docKey]) || null } : {}) });
// Qué cambia en el vehículo si se anula `rec`. origen null = no sabemos el estado anterior (hay que preguntar).
function planAnular(v, records, rec) {
  const resto = records.filter(r => r.placa === v.placa && r.id !== rec.id && !r.anulado);
  const anulados = records.filter(r => r.placa === v.placa && r.id !== rec.id && r.anulado);
  const porFecha = (x, y) => new Date(x.fecha) - new Date(y.fecha);
  const pv = rec.previo || {};
  const out = { comp: null, doc: null, kmActual: v.kmActual };
  const resolver = (campo, inicial, esDe, deReg, prev) => {
    // si el estado guardado venía de otro registro que también se anuló, retroceder un paso más
    let val = inicial;
    for (let i = 0; i < 10 && val; i++) {
      const an = anulados.find(r => esDe(r, val)); if (!an) break;
      if (an.previo && campo in an.previo) val = an.previo[campo]; else return prev ? { valor: deReg(prev), origen: 'registro' } : { valor: undefined, origen: null };
    }
    return { valor: val, origen: 'previo' };
  };
  if (mantAplicado({ ...rec, anulado: null }) && conPlan(rec)) {
    const c = v.componentes && v.componentes[rec.piezaKey];
    if (c && mismaFecha(c.ultimaFecha, rec.fecha) && Number(c.ultimoKm) === rec.km) {
      const prev = resto.filter(r => mantAplicado(r) && r.piezaKey === rec.piezaKey && conPlan(r)).sort(porFecha).pop();
      const r0 = 'comp' in pv ? resolver('comp', pv.comp, (r, val) => r.piezaKey === rec.piezaKey && mismaFecha(r.fecha, val.ultimaFecha) && r.km === Number(val.ultimoKm), compDe, prev)
        : prev ? { valor: compDe(prev), origen: 'registro' } : { valor: undefined, origen: null };
      out.comp = { key: rec.piezaKey, nombre: rec.pieza, actual: c, ...r0 };
    }
  }
  if (mantAplicado({ ...rec, anulado: null }) && rec.docKey && rec.docFecha && v.docs && v.docs[rec.docKey] === rec.docFecha) {
    const prev = resto.filter(r => mantAplicado(r) && r.docKey === rec.docKey && r.docFecha).sort(porFecha).pop();
    const r0 = 'doc' in pv ? resolver('doc', pv.doc, (r, val) => r.docKey === rec.docKey && r.docFecha === val, r => r.docFecha, prev)
      : prev ? { valor: prev.docFecha, origen: 'registro' } : { valor: undefined, origen: null };
    out.doc = { key: rec.docKey, nombre: docNombre(rec.docKey), actual: rec.docFecha, ...r0 };
  }
  if (typeof rec.km === 'number' && rec.km >= v.kmActual) {
    const kms = resto.filter(r => typeof r.km === 'number').map(r => r.km);
    if (kms.length) out.kmActual = Math.min(v.kmActual, Math.max(...kms));
  }
  return out;
}
// elec.comp / elec.doc: solo se usan cuando el plan no sabe el estado anterior: 'dejar' | null (quitar) | valor nuevo
function aplicarPlan(v, plan, elec = {}) {
  const nv = { ...v, componentes: { ...(v.componentes || {}) }, docs: { ...(v.docs || {}) } };
  const poner = (obj, key, val) => { if (val === 'dejar' || val === undefined) return; if (val === null) delete obj[key]; else obj[key] = val; };
  if (plan.comp) poner(nv.componentes, plan.comp.key, plan.comp.origen ? plan.comp.valor : elec.comp);
  if (plan.doc) poner(nv.docs, plan.doc.key, plan.doc.origen ? plan.doc.valor : elec.doc);
  nv.kmActual = Math.max(plan.kmActual, elec.nuevo && typeof elec.nuevo.km === 'number' ? elec.nuevo.km : 0);
  return nv;
}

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

function compressImage(file, max = 520) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.6)); }; img.onerror = rej; img.src = fr.result; };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}
// Foto o PDF escaneado → imagen JPEG (de un PDF se toma la primera hoja)
async function archivoAImagen(file, max, png = false) {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '')) {
    await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; const pg = await pdf.getPage(1);
    const v0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: max / Math.max(v0.width, v0.height) });
    const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await pg.render({ canvasContext: ctx, viewport: vp }).promise; return png ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.82);
  }
  return compressImage(file, max);
}
// Varias hojas: cada página de un PDF (hasta `tope`) o cada foto se vuelve una imagen
async function archivoAImagenes(file, max, tope) {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '')) {
    await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; const out = [];
    for (let i = 1; i <= Math.min(pdf.numPages, tope); i++) {
      const pg = await pdf.getPage(i); const v0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: max / Math.max(v0.width, v0.height) });
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: ctx, viewport: vp }).promise; out.push(c.toDataURL('image/jpeg', 0.82));
    }
    return { hojas: out, total: pdf.numPages };
  }
  return { hojas: [await compressImage(file, max)], total: 1 };
}
async function copiar(texto) { try { await navigator.clipboard.writeText(texto); return true; } catch (e) { return false; } }
const csvCell = v => { const s = v == null ? '' : String(v); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const toCSV = rows => '﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
let downloadsNS = null;
try { if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { downloadsNS = d; }).catch(() => {}); } catch (e) {}
// Papeletas (17 dic 2026, paso 4b): reparto entre conductor y Pajor, y pago a la entidad (estado "Pagada" solo con su registro)
const r2p = x => Math.round(Number(x) * 100) / 100;
const papParteBase = r => { const m = Number(r.monto) || 0, rp = r.reparto; return rp && rp.modo === 'pajor' ? 0 : rp && rp.modo === 'compartida' ? Number(rp.conductor) || 0 : m; };
const papParte = r => { const p = papParteBase(r), pe = r.pagoEntidad, m = Number(r.monto) || 0; return pe && pe.ajustar && m > 0 ? r2p(p * Number(pe.monto) / m) : p; };
const papRepTxt = r => { const rp = r.reparto; if (!rp) return ''; if (rp.modo === 'pajor') return 'la asume Pajor'; if (rp.modo === 'compartida') return `conductor ${soles(Number(rp.conductor))} · Pajor ${soles(r2p((Number(r.monto) || 0) - Number(rp.conductor)))}`; return ''; };
const papPagoTxt = r => { const pe = r.pagoEntidad; if (!pe) return ''; return `pagada a la entidad el ${fCorta(pe.fecha + 'T12:00')}: ${soles(pe.monto)} por ${pe.quien === 'pajor' ? 'Pajor' : (r.conductor || 'el responsable') + ' (directo)'}${pe.op ? ' · op. ' + pe.op : ''}${pe.ajustar && papParteBase(r) > 0 ? ` · parte del conductor ajustada a ${soles(papParte(r))}` : ''}`; };
function detalle(r) {
  if (r.tipo === 'lectura') return `${r.revision !== false ? 'Revisión' : 'Lectura'} · ${fmt(r.km)} km${r.rv && rvTexto(r.rv) ? ' · ' + rvTexto(r.rv) : ''}${r.nota ? ' · ' + r.nota : ''}`;
  if (r.tipo === 'mantenimiento') return `${r.pieza}${r.posicion ? ' (' + r.posicion + ')' : ''} · ${r.costoTipo === 'sin' ? 'sin costo / no especificado' : soles(r.costo)}${r.costoTipo === 'sin' ? '' : r.costoTipo === 'ambos' ? ` (repuesto ${soles(r.costoProducto || 0)} + servicio ${soles(r.costoServicio || 0)})` : r.costoTipo ? ' · ' + costoTipoTxt(r).toLowerCase() : ''} · ${r.taller || 'Sin taller'} · ${fmt(r.km)} km`;
  if (r.tipo === 'combustible') return `${r.galones} gal · ${soles(r.soles)} · ${fmt(r.km)} km${r.grifo ? ' · ' + r.grifo : ''}`;
  if (r.tipo === 'papeleta') return `${r.entidad ? r.entidad + ' · ' : ''}${r.numero ? 'N.º ' + r.numero + ' · ' : ''}${soles(r.monto)} · ${r.descripcion} · ${r.estadoPapeleta}${r.responsable ? ' · responsable: ' + r.responsable.nombre + (r.responsable.tipo === 'mecanico' ? ' (mecánico)' : '') : ''}${papRepTxt(r) ? ' · ' + papRepTxt(r) : ''}${papPagoTxt(r) ? ' · ' + papPagoTxt(r) : ''}`;
  if (r.tipo === 'incidente') return `${r.tipoIncidente} · ${r.descripcion}`;
  if (r.tipo === 'entrega') return `${r.modo === 'devolucion' ? `${r.conductor} devolvió la unidad` : `${r.conductorAnterior ? r.conductorAnterior + ' → ' : ''}${r.entregaA}`}${r.contrato ? ' · contrato ' + r.contrato : ''}${r.sinContrato ? ' · sin contrato en la app: ' + r.sinContrato : ''} · ${fmt(r.km)} km · Tanque ${r.combustibleNivel} · ${r.estadoFisico}${r.nota ? ' · ' + r.nota : ''}`;
  if (r.tipo === 'alta') return `Alta con ${fmt(r.km)} km`;
  if (r.tipo === 'asignacion') return `${r.conductor} · desde ${fCorta(r.desde + 'T12:00')}${r.hasta ? ' hasta ' + fCorta(r.hasta + 'T12:00') : ' (sin fecha de fin)'}${r.garantia != null ? ' · garantía ' + soles(r.garantia) : ''}${r.nota ? ' · ' + r.nota : ''}`;
  if (r.tipo === 'ajuste') return r.descripcion;
  return '';
}

/* ---------- exportación Excel ---------- */
const csvHistorial = db => toCSV([['Fecha', 'Hora', 'Placa', 'Conductor', 'Tipo', 'Categoria', 'Pieza', 'KM', 'Detalle', 'Costo S/', 'Estado'],
  ...db.records.slice().sort((a, b) => a.placa.localeCompare(b.placa) || new Date(a.fecha) - new Date(b.fecha)).map(r => [dayKey(r.fecha), hhmm(r.fecha), r.placa, r.conductor || '', TIPO_LABEL[r.tipo], r.categoria || '', r.pieza || '', r.km ?? '', detalle(r),
    r.anulado ? '' : r.tipo === 'mantenimiento' ? r.costo : r.tipo === 'combustible' ? r.soles : r.tipo === 'papeleta' ? r.monto : '', r.anulado ? 'ANULADO: ' + (r.anulado.motivo || '') : r.estado || r.estadoPapeleta || ''])]);
let excelP = null;
const cargarExcelJS = () => excelP || (excelP = new Promise((res, rej) => {
  if (window.ExcelJS) return res(window.ExcelJS);
  const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
  sc.onload = () => window.ExcelJS ? res(window.ExcelJS) : rej(new Error('ExcelJS')); sc.onerror = () => { excelP = null; rej(new Error('red')); };
  document.head.appendChild(sc);
}));
const logoPNG = () => new Promise(res => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 168; c.height = Math.round(168 * img.height / img.width); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res({ url: c.toDataURL('image/png'), r: img.height / img.width }); }; img.onerror = () => res(null); img.src = LOGO; });
const xd = d => { const x = new Date(d); return new Date(x.getTime() - x.getTimezoneOffset() * 60000); };
const xdia = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const XC = { negro: 'FF000000', oro: 'FFE3B54A', gris: 'FFF4F4F5', borde: 'FFD4D4D8', verde: ['FFDCFCE7', 'FF166534'], ambar: ['FFFEF3C7', 'FF92400E'], rojo: ['FFFEE2E2', 'FF991B1B'] };
const F = { km: '#,##0" km"', num: '#,##0', sol: '"S/ "#,##0.00', fecha: 'dd/mm/yyyy', fh: 'dd/mm/yyyy hh:mm', pct: '0%' };
const ESTADO_TXT = { verde: 'Al día', ambar: 'Atención', rojo: 'Crítico' };

/* ---------- quién no vino a su revisión (24 dic 2026) ----------
   Sale quien tenía revisión en su día, ese día ya pasó y todavía no la pasa. Al registrar su revisión sale solo de la lista.
   Si vino hasta 3 días antes de su día, esa revisión vale para ese día. No cuenta si el día cayó en feriado, si la unidad está sin conductor o parada. */
const FERIADOS_FIJOS = { '01-01': 'Año Nuevo', '05-01': 'Día del Trabajo', '06-07': 'Día de la Bandera', '06-29': 'San Pedro y San Pablo', '07-23': 'Día de la Fuerza Aérea', '07-28': 'Fiestas Patrias', '07-29': 'Fiestas Patrias', '08-06': 'Batalla de Junín', '08-30': 'Santa Rosa de Lima', '10-08': 'Combate de Angamos', '11-01': 'Todos los Santos', '12-08': 'Inmaculada Concepción', '12-09': 'Batalla de Ayacucho', '12-25': 'Navidad' };
const domingoPascua = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return `${y}-${pad(Math.floor(n / 31))}-${pad(n % 31 + 1)}`; };
const feriadoDe = dia => { const p = domingoPascua(Number(dia.slice(0, 4))); return FERIADOS_FIJOS[dia.slice(5)] || (dia === addDias(p, -3) ? 'Jueves Santo' : dia === addDias(p, -2) ? 'Viernes Santo' : null); };
function noVinieron(data, contratos, ahora = Date.now()) {
  const hoy = dayKey(ahora), dow = new Date(ahora).getDay(); const faltan = [], feriado = [], sinDia = [];
  data.forEach(({ v, a }) => {
    if (!String(v.conductor || '').trim() || paradaDe(v.placa, contratos).some(p => p.abierta)) return;
    if (v.diaRevision == null || v.diaRevision === '') { sinDia.push(v); return; }
    const toco = addDias(hoy, -((dow - Number(v.diaRevision) + 6) % 7 + 1)); // la última vez que le tocó, sin contar hoy
    const ult = a.ultimaRev ? dayKey(a.ultimaRev.t) : null; const perdidas = [], libres = [];
    for (let d = toco, i = 0; i < 60 && !(ult && ult >= addDias(d, -3)); d = addDias(d, -7), i++) { (feriadoDe(d) ? libres : perdidas).push(d); if (!ult) break; }
    const f = { v, ult, dias: ult ? diasEntre(ult, hoy) : null, veces: perdidas.length };
    if (perdidas.length) faltan.push({ ...f, toco: perdidas[0] }); else if (libres.length) feriado.push({ ...f, toco: libres[0], motivo: feriadoDe(libres[0]) });
  });
  const ord = (x, y) => (y.dias ?? 1e9) - (x.dias ?? 1e9) || x.v.placa.localeCompare(y.v.placa);
  return { faltan: faltan.sort(ord), feriado: feriado.sort(ord), sinDia };
}
const fDiaSem = dia => `${DIAS_SEM[new Date(dia + 'T12:00').getDay()].toLowerCase()} ${fCorta(dia + 'T12:00')}`;

// solo: nombres de las hojas que se quieren (sin él, sale el reporte completo)
async function crearExcel(db, data, contratos, solo) {
  const ExcelJS = await cargarExcelJS();
  const wb = new ExcelJS.Workbook(); wb.creator = 'Pajor SAC'; wb.created = new Date();
  const aparte = new ExcelJS.Workbook(); const destino = nombre => !solo || solo.includes(nombre) ? wb : aparte; // las hojas no pedidas se arman aparte y no se guardan
  const png = await logoPNG(); const logoId = png ? [wb, aparte].map(w => w.addImage({ base64: png.url, extension: 'png' }))[0] : null;
  const borde = { style: 'thin', color: { argb: XC.borde } };
  const pintar = (cell, estado) => { const c = XC[estado]; if (!c) return; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: c[0] } }; cell.font = { bold: true, color: { argb: c[1] } }; };
  const hoja = (nombre, titulo, nota, cols, filas, totales) => {
    const ws = destino(nombre).addWorksheet(nombre, { views: [{ state: 'frozen', ySplit: 4, xSplit: cols[0].fija ? 1 : 0 }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
    ws.columns = cols.map(c => ({ width: c.w || 14 }));
    const n = cols.length;
    ws.mergeCells(1, 1, 1, n); ws.mergeCells(2, 1, 2, n);
    const t = ws.getCell(1, 1); t.value = 'PAJOR SAC  ·  ' + titulo; t.font = { bold: true, size: 16, color: { argb: XC.oro } }; t.alignment = { vertical: 'middle', indent: logoId != null ? 7 : 1 };
    for (let i = 1; i <= n; i++) ws.getCell(1, i).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } };
    ws.getRow(1).height = 40;
    const s2 = ws.getCell(2, 1); s2.value = `Generado el ${fLarga(Date.now())}${nota ? '  ·  ' + nota : ''}`; s2.font = { italic: true, size: 10, color: { argb: 'FF52525B' } };
    ws.getRow(3).height = 6;
    if (logoId != null) ws.addImage(logoId, { tl: { col: 0.1, row: 0.1 }, ext: { width: 64, height: Math.round(64 * png.r) } });
    const hr = ws.getRow(4); hr.height = 32;
    cols.forEach((c, i) => { const cell = hr.getCell(i + 1); cell.value = c.h; cell.font = { bold: true, color: { argb: XC.oro } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; cell.alignment = { vertical: 'middle', horizontal: c.num ? 'right' : 'left', wrapText: true }; cell.border = { bottom: { style: 'medium', color: { argb: XC.oro } } }; });
    filas.forEach((f, ri) => {
      const row = ws.getRow(5 + ri); row.height = 20;
      cols.forEach((c, ci) => {
        const cell = row.getCell(ci + 1); const val = f.v[ci];
        cell.value = val == null ? null : val;
        if (c.fmt) cell.numFmt = c.fmt;
        cell.alignment = { vertical: 'middle', horizontal: c.num ? 'right' : 'left', wrapText: !!c.wrap };
        cell.border = { bottom: borde };
        if (ri % 2 === 1) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.gris } };
        if (ci === 0 && c.fija) cell.font = { bold: true };
      });
      Object.entries(f.p || {}).forEach(([ci, est]) => pintar(row.getCell(Number(ci) + 1), est));
    });
    if (filas.length) ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4 + filas.length, column: n } };
    if (totales && filas.length) {
      const r = ws.getRow(5 + filas.length); r.height = 22;
      r.getCell(1).value = 'TOTAL (filas visibles)';
      totales.forEach(ci => { const L = ws.getColumn(ci + 1).letter; r.getCell(ci + 1).value = { formula: `SUBTOTAL(9,${L}5:${L}${4 + filas.length})` }; r.getCell(ci + 1).numFmt = cols[ci].fmt; });
      for (let i = 1; i <= n; i++) { const cell = r.getCell(i); cell.font = { bold: true, color: { argb: XC.oro } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; }
    }
    return ws;
  };
  const COLS_HIST = [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Fecha', w: 16, fmt: F.fh }, { h: 'Tipo', w: 20 }, { h: 'Conductor', w: 20 }, { h: 'KM', w: 11, num: 1, fmt: F.num }, { h: 'Categoría', w: 20 }, { h: 'Pieza / concepto', w: 24 }, { h: 'Posición', w: 9 }, { h: 'Taller / grifo', w: 22 }, { h: 'Tipo de costo', w: 16 }, { h: 'Producto / repuesto', w: 13, num: 1, fmt: F.sol }, { h: 'Servicio', w: 13, num: 1, fmt: F.sol }, { h: 'Costo total', w: 13, num: 1, fmt: F.sol }, { h: 'Estado', w: 14 }, { h: 'Detalle', w: 50, wrap: 1 }, { h: 'Registrado por', w: 26 },
  ];
  const filaHist = r => ({ v: [r.placa, xd(r.fecha), r.tipo === 'lectura' ? (r.revision !== false ? 'Revisión' : 'Lectura de KM') : TIPO_LABEL[r.tipo], r.conductor || '', typeof r.km === 'number' ? r.km : null, r.categoria || '', r.pieza || (r.tipo === 'papeleta' ? 'Papeleta' : r.tipo === 'incidente' ? r.tipoIncidente : r.tipo === 'combustible' ? 'Combustible' : ''), r.posicion || '', r.taller || r.grifo || '',
    r.tipo === 'mantenimiento' ? costoTipoTxt(r) : '', r.anulado || r.tipo !== 'mantenimiento' ? null : r.costoProducto ?? null, r.anulado || r.tipo !== 'mantenimiento' ? null : r.costoServicio ?? null,
    r.anulado ? null : r.tipo === 'mantenimiento' ? r.costo : r.tipo === 'combustible' ? r.soles : r.tipo === 'papeleta' ? r.monto : null, r.anulado ? 'ANULADO' : r.tipo === 'mantenimiento' ? ({ registrado: 'Registrado', pendiente: 'Pendiente', aprobado: 'Aprobado', rechazado: 'Rechazado' }[r.estado]) : r.estadoPapeleta || '', r.tipo === 'mantenimiento' ? [r.docFecha ? `Nuevo vencimiento: ${fCorta(r.docFecha + 'T12:00')}` : '', r.tiempo && r.tiempo.n ? `Frecuencia: ${[r.frecuencia ? fmt(r.frecuencia) + ' km' : '', tiempoTxt(r.tiempo)].filter(Boolean).join(' o ')}` : '', r.descripcion || ''].filter(Boolean).join(' · ') : r.nota || r.descripcion || (r.tipo === 'entrega' ? detalle(r) : ''), aUsuario(r.registradoPor || '')].map((x, i) => i === 14 && r.anulado ? `ANULADO por ${aUsuario(r.anulado.por)} el ${fCorta(r.anulado.en)}: ${r.anulado.motivo}${x ? ' · ' + x : ''}` : x),
    p: r.anulado ? { 13: 'rojo' } : r.tipo === 'mantenimiento' && r.estado === 'pendiente' ? { 13: 'ambar' } : r.tipo === 'mantenimiento' && r.estado === 'rechazado' ? { 13: 'rojo' } : r.tipo === 'papeleta' && r.estadoPapeleta === 'Pendiente de pago' ? { 13: 'rojo' } : {} });
  const mes = monthKey(Date.now());
  const orden = data.slice().sort((x, y) => x.v.placa.localeCompare(y.v.placa));

  // Consulta por placa (24 dic 2026): se elige la placa y salen su conductor, sus documentos y cada trabajo hecho. Los datos van en una hoja oculta.
  if (destino('Consulta por placa') === wb) {
    const cq = wb.addWorksheet('Consulta por placa', { pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
    const dq = wb.addWorksheet('Datos de consulta', { state: 'hidden' }); const DQ = "'Datos de consulta'!";
    const datosQ = {}; let nT = 0; const poner = (k, vals) => { datosQ[k] = vals; dq.addRow([k, ...vals.map(x => x == null ? '' : x)]); };
    orden.forEach(({ v, a }) => {
      const sg = vigenciaDe(v.placa, db, contratos).map(f => f.sg).filter(x => Date.now() >= x.desde && Date.now() <= x.hasta).pop();
      poner(v.placa + '|G', [v.conductor || 'Sin conductor', v.telefono || '', v.conductor && sg && norm(sg.conductor) === norm(v.conductor) ? xd(startOfDay(sg.desde)) : v.conductor ? 'Sin dato' : '', `${v.marca} ${v.modelo} ${v.anio}`.trim(), v.kmActual, a.ultimaRev ? xd(startOfDay(a.ultimaRev.t)) : 'Sin revisiones', v.diaRevision !== '' && v.diaRevision != null ? DIAS_SEM[v.diaRevision] : 'Sin día asignado']);
      a.docs.forEach((d, i) => poner(`${v.placa}|D${i + 1}`, [d.nombre, d.na ? '' : xdia(v.docs && esFechaISO(v.docs[d.key]) ? v.docs[d.key] : null), d.na ? '' : d.dias, d.na ? 'No aplica' : d.pendienteRT ? 'Primera RT ' + d.primeraRT : d.dias == null ? 'Sin fecha' : d.dias < 0 ? 'Vencido' : d.estado === 'ambar' ? 'Por vencer' : 'Vigente']));
      const hechos = a.recs.filter(mantAplicado); const tr = hechos.map(r => ({ t: new Date(r.fecha).getTime(), f: [`${r.docKey ? 'Renovación: ' : ''}${r.pieza || r.descripcion || 'Otro'}${r.posicion ? ' (' + r.posicion + ')' : ''}`, xd(startOfDay(r.fecha)), typeof r.km === 'number' ? r.km : null, r.taller || '', r.costoTipo === 'sin' ? null : Number(r.costo) || 0, r.pieza && r.descripcion !== r.pieza ? r.descripcion || '' : ''] }));
      a.componentes.filter(c => c.ultimaFecha && !hechos.some(r => r.piezaKey === c.key)).forEach(c => tr.push({ t: new Date(c.ultimaFecha).getTime(), f: [c.nombre, xd(startOfDay(c.ultimaFecha)), Number(c.ultimoKm) || null, '', null, 'Dato inicial de la unidad'] }));
      tr.sort((x, y) => y.t - x.t).forEach((x, i) => poner(`${v.placa}|T${i + 1}`, x.f)); nT = Math.max(nT, tr.length);
    });
    orden.forEach(({ v }, i) => { dq.getCell(i + 1, 10).value = v.placa; });
    cq.columns = [30, 24, 15, 22, 15, 50].map(width => ({ width }));
    cq.mergeCells('A1:F1'); cq.mergeCells('A2:F2'); for (let i = 1; i <= 6; i++) cq.getCell(1, i).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } };
    const tq = cq.getCell('A1'); tq.value = 'PAJOR SAC  ·  Consulta por placa'; tq.font = { name: 'Calibri', bold: true, size: 16, color: { argb: XC.oro } }; tq.alignment = { vertical: 'middle', horizontal: 'left', indent: logoId != null ? 7 : 1 }; cq.getRow(1).height = 40;
    if (logoId != null) cq.addImage(logoId, { tl: { col: 0.1, row: 0.1 }, ext: { width: 64, height: Math.round(64 * png.r) } });
    cq.getCell('A2').value = `Elija la placa en el recuadro amarillo y todo lo de abajo cambia solo  ·  Datos al ${fLarga(Date.now())}`; cq.getCell('A2').font = { name: 'Calibri', italic: true, size: 10, color: { argb: 'FF52525B' } };
    const p0 = orden.length ? orden[0].v.placa : ''; const pl = cq.getCell('B4'); cq.getCell('A4').value = 'Placa'; cq.getCell('A4').font = { name: 'Calibri', bold: true, size: 14 }; cq.getRow(4).height = 28;
    pl.value = p0; pl.font = { name: 'Calibri', bold: true, size: 16 }; pl.alignment = { horizontal: 'center', vertical: 'middle' }; pl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2B3' } }; pl.border = { top: borde, bottom: borde, left: borde, right: borde };
    if (orden.length) pl.dataValidation = { type: 'list', allowBlank: false, formulae: [`${DQ}$J$1:$J$${orden.length}`], showErrorMessage: true, errorTitle: 'Placa', error: 'Elija una placa de la lista.' };
    const busca = (cell, k, col, fmt, num) => { const ix = `INDEX(${DQ}$${'BCDEFGH'[col]}:$${'BCDEFGH'[col]},MATCH($B$4&"|${k}",${DQ}$A:$A,0))`; const res = (datosQ[p0 + '|' + k] || [])[col]; cell.value = { formula: `IFERROR(IF(${ix}="","",${ix}),"")`, result: res == null ? '' : res }; if (fmt) cell.numFmt = fmt; cell.border = { bottom: borde }; cell.alignment = { vertical: 'middle', horizontal: num ? 'right' : 'left', wrapText: !num }; };
    const seccion = (f, txt) => { const c = cq.getCell(f, 1); c.value = txt; c.font = { name: 'Calibri', bold: true, size: 12, color: { argb: 'FF92400E' } }; };
    const cabeza = (f, hs) => hs.forEach((h, i) => { const c = cq.getCell(f, i + 1); c.value = h; c.font = { name: 'Calibri', bold: true, color: { argb: XC.oro } }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; if (['Días restantes', 'KM', 'Costo'].includes(h)) c.alignment = { horizontal: 'right' }; });
    seccion(6, '¿Quién la conduce actualmente?');
    [['Conductor actual'], ['Celular'], ['Maneja desde', F.fecha], ['Vehículo'], ['KM actual', F.km], ['Última revisión', F.fecha], ['Día de revisión']].forEach(([h, fmt], i) => { const c = cq.getCell(7 + i, 1); c.value = h; c.border = { bottom: borde }; busca(cq.getCell(7 + i, 2), 'G', i, fmt); if (!i) cq.getCell(7, 2).font = { name: 'Calibri', bold: true }; });
    seccion(15, '¿Cuándo vencen sus documentos?'); cabeza(16, ['Documento', 'Vence', 'Días restantes', 'Estado']);
    DOCS.forEach((_, i) => [null, F.fecha, F.num, null].forEach((fmt, j) => busca(cq.getCell(17 + i, j + 1), 'D' + (i + 1), j, fmt, j === 2)));
    [['Vencido', 'rojo'], ['Sin fecha', 'rojo'], ['Por vencer', 'ambar'], ['Vigente', 'verde']].forEach(([txt, e], i) => cq.addConditionalFormatting({ ref: 'D17:D20', rules: [{ type: 'expression', priority: i + 1, formulae: [`$D17="${txt}"`], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: XC[e][0] } }, font: { bold: true, color: { argb: XC[e][1] } } } }] }));
    seccion(22, '¿Cuándo se le hizo cada trabajo? (lo más nuevo arriba)'); cabeza(23, ['Trabajo', 'Fecha', 'KM', 'Taller', 'Costo', 'Detalle']);
    for (let n = 1; n <= nT; n++) [null, F.fecha, F.num, null, F.sol, null].forEach((fmt, j) => busca(cq.getCell(23 + n, j + 1), 'T' + n, j, fmt, j === 2 || j === 4));
  }

  const g = hoja('Guía', 'Cómo leer este reporte', 'Cada hoja tiene filtros en los títulos: use la flecha de cada columna para ordenar o filtrar', [
    { h: 'Hoja', w: 26, fija: 1 }, { h: 'Qué encontrará', w: 100, wrap: 1 },
  ], [
    ['Consulta por placa', 'Elija una placa y vea quién la conduce, cuándo vencen sus documentos y cuándo se le hizo cada trabajo.'],
    ['No vinieron a revisión', 'Conductores que tenían revisión en su día, ese día ya pasó y todavía no la pasan. Quien viene sale de la lista. Si su día cayó en feriado no cuenta como falta y sale marcado como feriado.'],
    ['Últimos trabajos', 'Lo registrado en los últimos 30 días, lo más nuevo arriba: mantenimientos, papeletas, incidentes, entregas y ajustes. Las revisiones de KM y el combustible tienen su propia hoja.'],
    ['Resumen', 'Una fila por vehículo: estado general, conductor, KM actual, última revisión, si excedió el límite de kilometraje, la pieza y el documento más urgentes, y el gasto del mes y total.'],
    ['Revisiones y límite', 'Cada periodo entre dos revisiones: días transcurridos, kilómetros recorridos, límite permitido (200 km por día) y la diferencia. Sirve para cobrar el exceso de kilometraje.'],
    ['Revisión del conductor', 'Cada revisión presencial: nivel de gasolina y gas, monto de combustible (informativo), papeletas, limpieza interior y exterior y observaciones. Filtre por conductor, año o mes para evaluar en el tiempo. Debajo, los avisos de cada conductor (carro sucio, gasolina baja, exceso de KM o incidentes seguidos).'],
    ['Mantenimiento', 'Cada pieza de cada vehículo: frecuencia por km y/o por tiempo, último cambio, cuándo toca el próximo y cuánto falta. Ordenado de lo más urgente a lo menos urgente. Al final de cada placa salen también las piezas cambiadas que no tienen frecuencia (último cambio, sin aviso de próximo).'],
    ['Documentos', 'SOAT, revisión técnica, revisión anual de gas y certificación de cilindro de cada unidad, ordenados por fecha de vencimiento. No se listan los que no aplican.'],
    ['Vigencia de conductores', 'Quién manejó cada unidad y cuándo: placa, conductor, desde, hasta, días, garantía (acordada y entregada) y papeletas de ese periodo. Sale de los contratos, los periodos registrados a mano y las actas de entrega y devolución.'],
    ['Gasto mensual', 'Lo gastado por placa y por mes: mantenimiento, combustible y papeletas. La última fila suma solo las filas visibles, así que puede filtrar por mes o por placa.'],
    ['Combustible', 'Cada carga de combustible con galones, monto, precio por galón y rendimiento (km por galón).'],
    ['Historial', 'Todo lo registrado en la app, en orden por placa y fecha, con quién lo registró.'],
    ['Colores', ''], ['Verde', 'Al día / óptimo.'], ['Ámbar', 'Atención: por vencer (menos de 15 días o menos de 1,000 km), revisión que toca hoy o kilometraje cerca del límite.'], ['Rojo', 'Crítico: vencido, sin fecha, revisión atrasada o exceso de kilometraje.'],
  ].map(([a, b]) => ({ v: [a, b], p: a === 'Verde' ? { 0: 'verde' } : a === 'Ámbar' ? { 0: 'ambar' } : a === 'Rojo' ? { 0: 'rojo' } : {} })));
  g.getCell(17, 1).font = { bold: true, size: 12 };
  for (let r = 5; r <= 16; r++) g.getRow(r).height = 34;
  const nv = noVinieron(data, contratos);
  hoja('No vinieron a revisión', 'No vinieron a su revisión', `${nv.faltan.length} por venir · su día ya pasó y todavía no pasan revisión${nv.sinDia.length ? ` · sin día de revisión asignado: ${nv.sinDia.map(v => v.placa).join(', ')}` : ''}`, [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Vehículo', w: 20 }, { h: 'Conductor', w: 34 }, { h: 'Celular', w: 16 }, { h: 'Su día', w: 12 }, { h: 'Le tocaba el', w: 13, fmt: F.fecha }, { h: 'Última revisión', w: 13, fmt: F.fecha }, { h: 'Días sin revisión', w: 11, num: 1 }, { h: 'Veces que no vino', w: 11, num: 1 }, { h: 'Situación', w: 24 },
  ], [...nv.faltan, ...nv.feriado].map(f => ({ v: [f.v.placa, `${f.v.marca} ${f.v.modelo}`, f.v.conductor, f.v.telefono || '', DIAS_SEM[f.v.diaRevision], xdia(f.toco), xdia(f.ult), f.dias, f.veces, f.motivo ? 'Feriado: ' + f.motivo : f.ult ? 'No vino' : 'Nunca pasó revisión'], p: { 9: f.motivo ? null : f.veces > 1 || !f.ult ? 'rojo' : 'ambar' } })));
  // Últimos trabajos (11 dic 2026): lo más reciente arriba, para ver a tiempo lo que se registra
  const desde30 = startOfDay(Date.now() - 30 * DAY).getTime();
  hoja('Últimos trabajos', 'Últimos trabajos registrados (30 días)', 'Lo más nuevo arriba · Revisiones de KM y combustible están en sus propias hojas', COLS_HIST,
    db.records.filter(r => r.tipo !== 'lectura' && r.tipo !== 'combustible' && new Date(r.fecha).getTime() >= desde30).sort((a, b) => new Date(b.fecha) - new Date(a.fecha) || a.placa.localeCompare(b.placa)).map(filaHist), [10, 11, 12]);
  hoja('Resumen', 'Resumen de flota', `${data.length} unidades · Límite: ${LIMITE_DIA} km × días entre revisiones`, [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Vehículo', w: 22 }, { h: 'Conductor', w: 20 }, { h: 'Celular', w: 16 }, { h: 'Propietario', w: 18 }, { h: 'Tarjeta de propiedad', w: 18 }, { h: 'Estado general', w: 13 }, { h: 'KM actual', w: 13, num: 1, fmt: F.km },
    { h: 'Día de revisión', w: 12 }, { h: 'Última revisión', w: 13, fmt: F.fecha }, { h: 'Días desde revisión', w: 11, num: 1 }, { h: 'Estado revisión', w: 13 },
    { h: 'Último periodo (días)', w: 11, num: 1 }, { h: 'Recorrido último periodo', w: 14, num: 1, fmt: F.km }, { h: 'Límite del periodo', w: 13, num: 1, fmt: F.km }, { h: 'Diferencia', w: 12, num: 1, fmt: '+#,##0" km";-#,##0" km";0' }, { h: 'Estado kilometraje', w: 13 },
    { h: 'Pieza más urgente', w: 20 }, { h: 'Situación de la pieza', w: 22 }, { h: 'Documento más próximo', w: 22 }, { h: 'Días para vencer', w: 11, num: 1 },
    { h: 'Gasto del mes', w: 14, num: 1, fmt: F.sol }, { h: 'Gasto total', w: 14, num: 1, fmt: F.sol },
  ], orden.map(({ v, a }) => { const up = a.ultimoPeriodo; return {
    v: [v.placa, `${v.marca} ${v.modelo} ${v.anio}`.trim(), v.conductor, v.telefono || '', v.propietario || '', v.tarjeta || '', ESTADO_TXT[a.estadoGeneral], v.kmActual, v.diaRevision !== '' && v.diaRevision != null ? DIAS_SEM[v.diaRevision] : '', a.ultimaRev ? xd(startOfDay(a.ultimaRev.t)) : null, a.diasDesdeRev, a.tocaHoy ? 'Le toca hoy' : ESTADO_TXT[a.revEstado],
      up ? up.dias : null, up ? up.km : null, up ? up.limite : null, up ? up.exceso : null, up ? (up.exceso > 0 ? 'Excedió' : 'Dentro') : '',
      a.peor ? a.peor.nombre : '', a.peor ? compTxt(a.peor).replace(/^./, x => x.toUpperCase()) : '', a.peorDoc && !a.peorDoc.na ? a.peorDoc.nombre : '', a.peorDoc && !a.peorDoc.na ? a.peorDoc.dias : null, (a.meses[mes] || {}).total || 0, a.gasto.total],
    p: { 0: a.estadoGeneral, 6: a.estadoGeneral, 11: a.revEstado, 16: up ? (up.exceso > 0 ? 'rojo' : 'verde') : null, 18: a.peor && a.peor.estado, 20: a.peorDoc && !a.peorDoc.na && a.peorDoc.estado } }; }), [21, 22]);

  const per = [];
  orden.forEach(({ v, a }) => a.periodos.forEach(p => per.push({ v, p })));
  const wsR = hoja('Revisiones y límite', 'Revisiones y límite de kilometraje', `Límite = ${LIMITE_DIA} km × días transcurridos entre revisiones (la entrega y la devolución de la unidad también cierran el periodo)`, [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Conductor', w: 20 }, { h: 'Día contrato', w: 11 }, { h: 'Revisión anterior', w: 13, fmt: F.fecha }, { h: 'Revisión', w: 13, fmt: F.fecha }, { h: 'Día que vino', w: 11 }, { h: '¿En su día?', w: 9 },
    { h: 'Días', w: 7, num: 1 }, { h: 'KM anterior', w: 12, num: 1, fmt: F.num }, { h: 'KM revisión', w: 12, num: 1, fmt: F.num }, { h: 'Recorrido', w: 12, num: 1, fmt: F.km }, { h: 'Límite', w: 12, num: 1, fmt: F.km }, { h: 'Diferencia', w: 12, num: 1, fmt: '+#,##0" km";-#,##0" km";0' }, { h: 'Promedio diario', w: 11, num: 1, fmt: '#,##0" km/d"' }, { h: 'Resultado', w: 11 },
  ], per.map(({ v, p }) => ({ v: [v.placa, p.sinConductor && p.fin ? 'Sin conductor' : p.conductor || v.conductor, v.diaRevision !== '' && v.diaRevision != null ? DIAS_SEM[v.diaRevision] : '', xd(startOfDay(p.desde)), xd(startOfDay(p.hasta)), DIAS_SEM[p.dow], p.fin === 'entrega' ? 'Entrega' : p.fin === 'devolución' ? 'Devolución' : p.enDia ? 'Sí' : 'No', p.dias, p.kmIni, p.kmFin, p.km, p.limite, p.exceso, p.km / p.dias, p.exceso > 0 ? 'Excedió' : 'Dentro'],
    p: { 6: p.enDia ? null : 'ambar', 12: p.exceso > 0 ? 'rojo' : 'verde', 14: p.exceso > 0 ? 'rojo' : 'verde' } })));
  per.forEach((_, i) => { const r = 5 + i; wsR.getCell(r, 11).value = { formula: `J${r}-I${r}`, result: per[i].p.km }; wsR.getCell(r, 12).value = { formula: `H${r}*${LIMITE_DIA}`, result: per[i].p.limite }; wsR.getCell(r, 13).value = { formula: `K${r}-L${r}`, result: per[i].p.exceso }; });
  // Revisión del conductor (14 dic 2026): datos de cada revisión presencial, para evaluar al conductor en el tiempo
  const revsC = [];
  orden.forEach(({ v, a }) => a.recs.filter(r => r.tipo === 'lectura' && r.revision !== false).forEach(r => revsC.push({ v, r })));
  revsC.sort((x, y) => new Date(y.r.fecha) - new Date(x.r.fecha) || x.v.placa.localeCompare(y.v.placa));
  const tonoL = k => k === 'sucio' ? 'rojo' : k === 'regular' ? 'ambar' : k === 'limpio' ? 'verde' : null;
  const wsC = hoja('Revisión del conductor', 'Revisión del conductor', 'Una fila por revisión presencial, lo más nuevo arriba · vacío = no se anotó', [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Conductor', w: 24 }, { h: 'Año', w: 8, num: 1 }, { h: 'Mes', w: 14 }, { h: 'Fecha', w: 16, fmt: F.fh }, { h: 'KM', w: 11, num: 1, fmt: F.num }, { h: 'Gasolina', w: 10 }, { h: 'Gas (puntos)', w: 10, num: 1 }, { h: 'Monto combustible', w: 13, num: 1, fmt: F.sol }, { h: 'Papeletas', w: 16 }, { h: 'Limpieza interior', w: 12 }, { h: 'Limpieza exterior', w: 12 }, { h: 'Observaciones', w: 44, wrap: 1 }, { h: 'Registrado por', w: 16 },
  ], revsC.map(({ v, r }) => { const rv = r.rv || {}; const d = new Date(r.fecha); return { v: [v.placa, r.conductor || '', d.getFullYear(), `${String(d.getMonth() + 1).padStart(2, '0')} - ${MESES_C[d.getMonth()]}`, xd(r.fecha), r.km, rv.gasolina != null ? NIV_GASOLINA[rv.gasolina] : null, rv.gas != null ? rv.gas : null, rv.montoComb != null ? rv.montoComb : null, rv.papeletas ? (rv.papeletas === 'tiene' ? 'Tiene papeletas' : 'Sin papeletas') : null, rv.limpInt ? limpTxt(rv.limpInt) : null, rv.limpExt ? limpTxt(rv.limpExt) : null, r.nota || '', aUsuario(r.registradoPor || '')],
    p: { 6: rv.gasolina != null && rv.gasolina <= 1 ? 'ambar' : null, 9: rv.papeletas === 'tiene' ? 'rojo' : rv.papeletas === 'sin' ? 'verde' : null, 10: tonoL(rv.limpInt), 11: tonoL(rv.limpExt) } }; }), [8]);
  const avs = orden.flatMap(({ v, a }) => avisosConductor(v, a).map(x => [v.placa, v.conductor, x.txt]));
  if (avs.length) {
    let r0 = 5 + revsC.length + 2; wsC.getCell(r0, 1).value = 'AVISOS DE CONDUCTORES (conductor actual de cada unidad)'; wsC.getCell(r0, 1).font = { bold: true, size: 12, color: { argb: 'FF92400E' } };
    avs.forEach((x, i) => { const row = wsC.getRow(r0 + 1 + i); row.getCell(1).value = x[0]; row.getCell(2).value = x[1]; wsC.mergeCells(r0 + 1 + i, 3, r0 + 1 + i, 13); row.getCell(3).value = x[2]; for (let c = 1; c <= 3; c++) { row.getCell(c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.ambar[0] } }; row.getCell(c).font = { bold: c === 3, color: { argb: XC.ambar[1] } }; } });
  }

  const comp = [];
  orden.forEach(({ v, a }) => {
    a.componentes.slice().sort((x, y) => x.urg - y.urg).forEach(c => comp.push({ v, c }));
    // piezas cambiadas sin frecuencia (11 dic 2026): su último cambio, para que ninguna pieza registrada quede fuera
    const ult = {};
    a.recs.filter(r => r.tipo === 'mantenimiento' && (r.estado === 'registrado' || r.estado === 'aprobado') && !r.docKey && !a.componentes.some(c => c.key === r.piezaKey))
      .forEach(r => { ult[r.piezaKey && r.piezaKey !== 'otro' ? r.piezaKey : 'otro:' + norm(r.pieza || r.descripcion || 'otro')] = r; });
    Object.values(ult).sort((x, y) => new Date(y.fecha) - new Date(x.fecha)).forEach(r => comp.push({ v, c: { sinFrec: true, nombre: r.pieza || r.descripcion || 'Otro', ultimoKm: typeof r.km === 'number' ? r.km : null, ultimaFecha: r.fecha, estado: null } }));
  });
  hoja('Mantenimiento', 'Estado de mantenimiento por pieza', 'Verde: óptimo · Ámbar: menos de 1,000 km o 15 días · Rojo: vencido · Vence por KM o por tiempo, lo que ocurra primero · "Sin frecuencia": pieza cambiada sin aviso de próximo cambio', [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Vehículo', w: 20 }, { h: 'Pieza', w: 22 }, { h: 'Frecuencia', w: 12, num: 1, fmt: F.km }, { h: 'Último cambio (KM)', w: 13, num: 1, fmt: F.num }, { h: 'Fecha último cambio', w: 13, fmt: F.fecha },
    { h: 'Próximo cambio (KM)', w: 13, num: 1, fmt: F.num }, { h: 'KM actual', w: 12, num: 1, fmt: F.num }, { h: 'KM restantes', w: 12, num: 1, fmt: '#,##0;[Red]-#,##0' }, { h: 'Días estimados', w: 10, num: 1 }, { h: 'O cada (tiempo)', w: 13 }, { h: 'Vence por tiempo', w: 13, fmt: F.fecha }, { h: 'Días restantes (tiempo)', w: 12, num: 1 }, { h: 'Estado', w: 11 },
  ], comp.map(({ v, c }) => ({ v: [v.placa, `${v.marca} ${v.modelo}`, c.nombre, c.frecuencia || null, c.ultimoKm, c.ultimaFecha ? xd(startOfDay(c.ultimaFecha)) : null, c.proximo, v.kmActual, c.restante, c.dias, tiempoTxt(c.tiempo), c.proxFecha ? xd(startOfDay(c.proxFecha)) : null, c.diasT, c.sinFrec ? 'Sin frecuencia' : c.estado === 'rojo' ? 'Vencido' : c.estado === 'ambar' ? 'Próximo' : 'Óptimo'], p: c.sinFrec ? {} : { 8: c.porTiempo ? null : c.estado, 12: c.porTiempo ? c.estado : null, 13: c.estado } })));

  const docs = [];
  orden.forEach(({ v, a }) => a.docs.filter(d => !d.na).forEach(d => docs.push({ v, d })));
  hoja('Documentos', 'Vencimiento de documentos', 'Ámbar: vence en menos de 15 días · Rojo: vencido o sin fecha · No se listan los documentos que no aplican', [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Vehículo', w: 20 }, { h: 'Documento', w: 26 }, { h: 'Vence', w: 13, fmt: F.fecha }, { h: 'Días restantes', w: 11, num: 1 }, { h: 'Estado', w: 14 },
  ], docs.sort((x, y) => (x.d.dias ?? -1e9) - (y.d.dias ?? -1e9)).map(({ v, d }) => ({ v: [v.placa, `${v.marca} ${v.modelo}`, d.nombre, d.na ? null : xdia(v.docs && v.docs[d.key]), d.dias, d.pendienteRT ? 'Primera RT ' + d.primeraRT : d.na ? 'No aplica' : d.dias == null ? 'Sin fecha' : d.dias < 0 ? 'Vencido' : d.dias === 0 ? 'Vence hoy' : d.estado === 'ambar' ? 'Por vencer' : 'Vigente'], p: { 4: d.estado, 5: d.estado } })));

  // Vigencia de conductores (17 dic 2026): como el Excel de vigencia de antes de la app
  const vig = [];
  orden.forEach(({ v }) => vigenciaDe(v.placa, db, contratos).forEach(f => vig.push({ v, f })));
  hoja('Vigencia de conductores', 'Vigencia de conductores', 'Una fila por periodo, por placa y fecha · garantía según el contrato (o el periodo registrado a mano) · vacío = sin dato', [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Conductor', w: 30 }, { h: 'Desde', w: 13, fmt: F.fecha }, { h: 'Hasta', w: 13, fmt: F.fecha }, { h: 'Estado', w: 15 }, { h: 'Días', w: 8, num: 1 }, { h: 'Garantía acordada', w: 13, num: 1, fmt: F.sol }, { h: 'Garantía entregada', w: 13, num: 1, fmt: F.sol }, { h: 'Origen', w: 34, wrap: 1 }, { h: 'Papeletas', w: 10, num: 1 }, { h: 'Papeletas pendientes', w: 11, num: 1 }, { h: 'Monto pendiente', w: 13, num: 1, fmt: F.sol },
  ], vig.map(({ v, f }) => { const { sg, gar, pp, pend } = f; const sigue = Date.now() >= sg.desde && Date.now() <= sg.hasta; return { v: [v.placa, sg.conductor, xd(startOfDay(sg.desde)), sg.hasta === Infinity ? null : xd(startOfDay(sg.hasta)), sigue ? (sg.vencio ? 'Maneja ahora (contrato vencido)' : 'Maneja ahora') : 'Terminó', f.dias, gar ? gar.acordada : null, gar ? gar.entregada : null, segBase(sg) + (sg.manual && sg.contratos.length ? ' + periodo a mano' : ''), pp.length, pend.length, pend.reduce((a, r) => a + (Number(r.monto) || 0), 0)],
    p: { 4: sigue ? 'verde' : null, 7: gar && gar.entregada < gar.acordada ? 'ambar' : null, 10: pend.length ? 'rojo' : null } }; }), [11]);

  const gm = [];
  orden.forEach(({ v, a }) => Object.keys(a.meses).sort().forEach(k => gm.push({ v, k, m: a.meses[k] })));
  hoja('Gasto mensual', 'Gasto por placa y mes', 'Mantenimientos aprobados o registrados, combustible y papeletas', [
    { h: 'Mes', w: 16 }, { h: 'Placa', w: 11 }, { h: 'Vehículo', w: 20 }, { h: 'Mantenimiento', w: 15, num: 1, fmt: F.sol }, { h: 'Combustible', w: 15, num: 1, fmt: F.sol }, { h: 'Papeletas', w: 13, num: 1, fmt: F.sol }, { h: 'Total', w: 15, num: 1, fmt: F.sol },
  ], gm.sort((x, y) => y.k.localeCompare(x.k) || x.v.placa.localeCompare(y.v.placa)).map(({ v, k, m }) => ({ v: [mesNombre(k).replace(/^./, c => c.toUpperCase()), v.placa, `${v.marca} ${v.modelo}`, m.mant, m.comb, m.pap, m.total] })), [3, 4, 5, 6]);

  const cargas = [];
  orden.forEach(({ v, a }) => { const cs = a.recs.filter(r => r.tipo === 'combustible'); cs.forEach((c, i) => { const rend = i > 0 && c.galones > 0 ? (c.km - cs[i - 1].km) / c.galones : null; cargas.push({ v, c, rend }); }); });
  hoja('Combustible', 'Cargas de combustible y rendimiento', 'Rendimiento calculado de tanque lleno a tanque lleno', [
    { h: 'Placa', w: 11, fija: 1 }, { h: 'Fecha', w: 16, fmt: F.fh }, { h: 'Conductor', w: 20 }, { h: 'KM', w: 12, num: 1, fmt: F.num }, { h: 'Galones', w: 10, num: 1, fmt: '0.00' }, { h: 'Monto', w: 13, num: 1, fmt: F.sol }, { h: 'S/ por galón', w: 12, num: 1, fmt: F.sol }, { h: 'Rendimiento', w: 13, num: 1, fmt: '0.0" km/gal"' }, { h: 'Grifo', w: 28 },
  ], cargas.map(({ v, c, rend }) => ({ v: [v.placa, xd(c.fecha), c.conductor, c.km, c.galones, c.soles, c.galones ? c.soles / c.galones : null, rend, c.grifo || ''] })), [5]);

  hoja('Historial', 'Historial completo de registros', 'Ordenado por placa y fecha · use los filtros de cada columna', COLS_HIST, db.records.slice().sort((a, b) => a.placa.localeCompare(b.placa) || new Date(a.fecha) - new Date(b.fecha)).map(filaHist), [10, 11, 12]);

  return await wb.xlsx.writeBuffer();
}

/* ---------- nube (Supabase) ---------- */
const SB_URL = BASE.url;
const SB_KEY = BASE.key;
const sb = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pajor-auth' + (BASE.sfx ? '-' + BASE_ID : '') } }) : null;
const DOMINIO_USR = '@usuarios.pajorsac.invalid';
const aEmailUsr = v => { const t = String(v || '').trim().toLowerCase(); return t.includes('@') ? t : t + DOMINIO_USR; };
const aUsuario = e => { const t = String(e || ''); return t.endsWith(DOMINIO_USR) ? t.slice(0, -DOMINIO_USR.length) : t; };
const USR_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;
const CACHE_KEY = 'pajor_cache_v1' + BASE.sfx, OUTBOX_KEY = 'pajor_outbox_v1' + BASE.sfx, ACCESO_KEY = 'pajor_acceso_v1' + BASE.sfx;
const cacheGet = k => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } };
const cacheSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const cacheDel = k => { try { localStorage.removeItem(k); } catch (e) {} };

const vToDb = v => ({ placa: v.placa, color: v.color || '', propietario: v.propietario || '', tarjeta_propiedad: v.tarjeta || '', marca: v.marca || '', modelo: v.modelo || '', anio: v.anio ? Number(v.anio) : null, conductor: v.conductor || '', telefono: v.telefono || '', dia_revision: v.diaRevision === '' || v.diaRevision == null ? null : Number(v.diaRevision), km_actual: Math.round(v.kmActual || 0), docs: v.docs || {}, componentes: v.componentes || {}, foto: v.foto || '', fotos: v.fotos || {}, ficha: v.ficha || {}, uso: v.uso === 'servicio' ? 'servicio' : 'particular', activo: true });
const vFromDb = r => ({ placa: r.placa, color: r.color || '', propietario: r.propietario || '', tarjeta: r.tarjeta_propiedad || '', marca: r.marca || '', modelo: r.modelo || '', anio: r.anio || '', conductor: r.conductor || '', telefono: r.telefono || '', diaRevision: r.dia_revision == null ? '' : r.dia_revision, kmActual: r.km_actual || 0, docs: r.docs || {}, componentes: r.componentes || {}, foto: r.foto || '', fotos: r.fotos || {}, ficha: r.ficha || {}, uso: r.uso || 'particular' });
// 15 dic 2026: si el registro se hizo otro día que el del trabajo, se muestran las dos fechas
const regTxt = r => r.registradoEn && dayKey(r.registradoEn) !== dayKey(r.fecha) ? ` · registrado el ${fCorta(r.registradoEn)} ${new Date(r.registradoEn).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}` : '';
const rToDb = r => { const { id, placa, tipo, fecha, km, conductor, registradoPor, registradoEn, ...datos } = r; return { id, placa, tipo, fecha, km: typeof km === 'number' ? Math.round(km) : null, conductor: conductor || null, datos }; };
const rFromDb = r => ({ ...(r.datos || {}), id: r.id, placa: r.placa, tipo: r.tipo, fecha: r.fecha, ...(r.km != null ? { km: r.km } : {}), conductor: r.conductor || '', registradoPor: r.registrado_por || '', ...(r.created_at ? { registradoEn: r.created_at } : {}) });

let outbox = cacheGet(OUTBOX_KEY) || [];
let flushing = false; let onFlushed = null; let onSyncError = null;
const syncListeners = new Set();
const notifySync = () => syncListeners.forEach(f => f({ pend: outbox.length, flushing }));
const saveOutbox = () => { cacheSet(OUTBOX_KEY, outbox); notifySync(); };
const esErrorRed = e => !e || /fetch|network|timeout|load failed|offline/i.test(String(e.message || e));
function encolar(ops) {
  if (!ops.length) return;
  ops.forEach(op => {
    const i = outbox.findIndex(o => o.k === op.k);
    if (i >= 0) { const prevT = outbox[i].t; outbox[i] = prevT === 'rnew' && op.t === 'rupd' ? { ...op, t: 'rnew' } : op; } else outbox.push(op);
  });
  saveOutbox(); flush();
}
async function flush() {
  if (flushing || !sb || !navigator.onLine || !outbox.length) return;
  flushing = true; notifySync();
  try {
    while (outbox.length) {
      const op = outbox[0]; let res;
      try {
        if (op.t === 'v') res = await sb.from('vehiculos').upsert(op.row);
        else if (op.t === 'vdel') res = await sb.from('vehiculos').update({ activo: false }).eq('placa', op.placa);
        else if (op.t === 'rnew') { res = await sb.from('registros').insert(op.row); if (res.error && res.error.code === '23505') res = { error: null }; }
        else {
          const { id, ...rest } = op.row;
          // si la copia local no tiene la foto/firma (caché aligerado), no borrarla en el servidor
          // campos que la copia local no tiene (foto aligerada, video o PDF puestos por el servidor) se conservan
          if (rest.datos) {
            const cur = await sb.from('registros').select('datos').eq('id', id).maybeSingle();
            if (cur.error) throw cur.error;
            const od = (cur.data && cur.data.datos) || {}; rest.datos = { ...od, ...rest.datos };
            ['foto', 'firma'].forEach(k => { if (rest.datos[k] == null && od[k]) rest.datos[k] = od[k]; });
            ['video', 'pdfDrive', 'videoPendiente', 'pdfLock', 'pdfError'].forEach(k => { if (od[k] && !rest.datos[k]) rest.datos[k] = od[k]; });
          }
          res = await sb.from('registros').update(rest).eq('id', id);
        }
      } catch (e) { res = { error: e }; }
      if (res.error) {
        if (esErrorRed(res.error)) break;
        if (onSyncError) onSyncError(op, res.error);
      }
      outbox.shift(); saveOutbox();
    }
  } finally { flushing = false; notifySync(); if (!outbox.length && onFlushed) onFlushed(); }
}
function diffOps(p, n) {
  const ops = []; const pv = new Map(p.vehicles.map(v => [v.placa, v])); const nv = new Set();
  n.vehicles.forEach(v => { nv.add(v.placa); if (pv.get(v.placa) !== v) ops.push({ k: 'v:' + v.placa, t: 'v', row: vToDb(v) }); });
  p.vehicles.forEach(v => { if (!nv.has(v.placa)) ops.push({ k: 'v:' + v.placa, t: 'vdel', placa: v.placa }); });
  const pr = new Map(p.records.map(r => [r.id, r]));
  n.records.forEach(r => { const o = pr.get(r.id); if (o !== r) ops.push({ k: 'r:' + r.id, t: o ? 'rupd' : 'rnew', row: rToDb(r) }); });
  return ops;
}
function aplicarPendientes(d) {
  let vehicles = d.vehicles.slice(), records = d.records.slice();
  outbox.forEach(op => {
    if (op.t === 'v') { const v = vFromDb(op.row); const i = vehicles.findIndex(x => x.placa === v.placa); if (i >= 0) vehicles[i] = v; else vehicles.push(v); }
    else if (op.t === 'vdel') vehicles = vehicles.filter(x => x.placa !== op.placa);
    else { const r = rFromDb({ ...op.row, registrado_por: '' }); const i = records.findIndex(x => x.id === r.id); if (i >= 0) records[i] = { ...r, registradoPor: records[i].registradoPor }; else records.push(r); }
  });
  return { ...d, vehicles, records };
}
async function cargarTodo() {
  const vs = await sb.from('vehiculos').select('*').eq('activo', true).order('placa');
  if (vs.error) throw vs.error;
  let recs = [];
  for (let from = 0; ; from += 1000) {
    const r = await sb.from('registros').select('*').order('fecha').range(from, from + 999);
    if (r.error) throw r.error;
    recs = recs.concat(r.data); if (r.data.length < 1000) break;
  }
  let periodos = [];
  try { const pr = await sb.rpc('periodos_contratos'); if (!pr.error && pr.data) periodos = pr.data; } catch (e) {}
  return { vehicles: vs.data.map(vFromDb), records: recs.map(rFromDb), periodos };
}
function useSync() {
  const [s, setS] = useState({ pend: outbox.length, flushing });
  useEffect(() => { syncListeners.add(setS); return () => syncListeners.delete(setS); }, []);
  return s;
}
function guardarArchivo(nombre, data, mime) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function invocarUsuarios(body) {
  const { data, error } = await sb.functions.invoke('usuarios', { body });
  if (error) { let msg = error.message; try { const j = await error.context.json(); msg = j.error || msg; } catch (e) {} throw new Error(msg); }
  if (data && data.error) throw new Error(data.error);
  return data;
}

/* ---------- piezas de interfaz ---------- */
const Btn = ({ className = '', variant = 'primary', ...p }) => {
  const v = { primary: 'bg-[#e3b54a] text-black hover:bg-[#ecc35e]', ghost: 'bg-white text-slate-900 border-2 border-slate-300 hover:bg-slate-50', green: 'bg-emerald-600 text-white hover:bg-emerald-700', dark: 'bg-black text-[#ecc35e] hover:bg-zinc-900', red: 'bg-red-700 text-white hover:bg-red-800' }[variant];
  return <button {...p} className={`min-h-[52px] px-4 rounded-xl font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-40 active:scale-[.98] transition ${v} ${className}`} />;
};
// Lápiz = "se puede editar" (23 dic 2026). El nombre sale al pasar el mouse y lo leen los lectores de pantalla.
const BtnLapiz = ({ nombre, oscuro, className = '', ...p }) => <button type="button" {...p} title={nombre} aria-label={nombre} className={`min-h-[44px] min-w-[44px] shrink-0 rounded-lg inline-flex items-center justify-center active:scale-[.98] transition ${oscuro ? 'bg-black text-[#ecc35e] hover:bg-zinc-900' : 'bg-white border-2 border-slate-300 text-[#a87a1c] hover:border-slate-500'} ${className}`}><PenLine className="w-5 h-5" /></button>;
const Field = ({ label, children, hint }) => (
  <label className="block"><span className="block text-sm font-semibold text-slate-700 mb-1">{label}</span>{children}{hint && <span className="block text-xs text-slate-500 mt-1">{hint}</span>}</label>
);
const inputCls = 'w-full min-h-[52px] px-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#c9962b]';
const FechaField = ({ value, onChange, label = 'Fecha y hora del registro' }) => (
  <Field label={label} hint="Por defecto ahora. Cámbiela si registra algo de días anteriores.">
    <input type="datetime-local" value={value} max={toLocalInput(Date.now())} onChange={e => onChange(e.target.value)} className={inputCls} />
  </Field>
);
const Plate = ({ placa, big }) => <span className={`placa ${big ? 'placa-g' : ''}`}>{placa}</span>;
const Pill = ({ estado, children }) => { const I = ESTADO_ICON[estado]; return <span className={`nowrap inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${COLORS[estado].soft}`}><I className="w-3.5 h-3.5" />{children || COLORS[estado].label}</span>; };
const haceTxt = d => d == null ? 'nunca' : d === 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`;
const lecturaTxt = a => a.diasSinLectura == null ? 'Sin lecturas' : a.diasSinLectura === 0 ? 'Hoy ' + hhmm(a.ultima.t) : a.diasSinLectura === 1 ? 'Ayer' : `Hace ${a.diasSinLectura} días`;
const revTxt = a => a.diasDesdeRev == null ? 'Sin revisiones' : a.tocaHoy ? `Le toca hoy · última ${haceTxt(a.diasDesdeRev)}` : a.diasDesdeRev > 7 ? `Atrasada · última ${haceTxt(a.diasDesdeRev)}` : `Última ${haceTxt(a.diasDesdeRev)}`;
const periodoTxt = a => a.enCurso ? `${fmt(a.enCurso.km)} / ${fmt(a.enCurso.limite)} km en\u00a0${a.enCurso.dias}\u00a0d (en curso)` : a.ultimoPeriodo ? `${fmt(a.ultimoPeriodo.km)} / ${fmt(a.ultimoPeriodo.limite)} km en\u00a0${a.ultimoPeriodo.dias}\u00a0d` : 'Sin periodos';
const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* Evita que una placa (ABC-123) se parta en dos renglones dentro de un título */
const sinCortarPlaca = t => typeof t !== 'string' ? t : t.split(/([A-Z0-9]{3}-[0-9]{3})/).map((x, i) => i % 2 ? <span key={i} className="nowrap">{x}</span> : x);
// Formularios: Enter pasa a la siguiente casilla (como Tab). No actúa en cuadros de varias líneas ni donde la casilla ya usa Enter.
const NO_AVANZA = /^(checkbox|radio|file|button|submit|reset|range|color)$/;
function avanzarConEnter(e) {
  if (e.key !== 'Enter' || e.defaultPrevented || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing) return;
  const t = e.target; if (!(t.tagName === 'INPUT' && !NO_AVANZA.test(t.type)) && t.tagName !== 'SELECT') return;
  const lista = [...e.currentTarget.querySelectorAll('input, select, textarea')].filter(x => !x.disabled && !x.readOnly && x.type !== 'hidden' && !NO_AVANZA.test(x.type) && x.offsetParent !== null && x.tabIndex >= 0);
  const i = lista.indexOf(t); e.preventDefault();
  const sig = i >= 0 ? lista[i + 1] : null;
  if (sig) { sig.focus(); if (sig.select && sig.tagName === 'INPUT' && /^(text|search|tel|number|email|)$/.test(sig.type)) { try { sig.select(); } catch (x) {} } } else t.blur();
}

function Sheet({ title, onClose, children, icon: Icon, ancho }) {
  const pressFuera = useRef(false); // se cierra solo si se presiona Y se suelta fuera del recuadro (no al seleccionar texto y soltar afuera)
  const cierreRef = useRef(onClose); cierreRef.current = onClose; // Esc usa siempre el onClose actual (no el del primer dibujo)
  useEffect(() => { const k = e => e.key === 'Escape' && cierreRef.current(); window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; }; }, []);
  // Celular con teclado abierto: la ventana se ajusta a lo que se ve (si no, queda parte debajo del teclado y el desliz "pelea" entre la pantalla y la ventana)
  const [vv, setVv] = useState(null);
  useEffect(() => { const w = window.visualViewport; if (!w) return; const f = () => setVv(window.innerWidth < 640 && w.height < window.innerHeight - 80 ? { top: w.offsetTop, height: w.height } : null); w.addEventListener('resize', f); w.addEventListener('scroll', f); return () => { w.removeEventListener('resize', f); w.removeEventListener('scroll', f); }; }, []);
  return (
    <div className="fixed inset-0 z-40 bg-black/70 flex items-end sm:items-center justify-center overscroll-none" style={vv ? { top: vv.top, height: vv.height, bottom: 'auto' } : undefined} onPointerDown={e => { pressFuera.current = e.target === e.currentTarget; }} onClick={e => { if (e.target === e.currentTarget && pressFuera.current) onClose(); pressFuera.current = false; }}>
      <div className={`sheet bg-white w-full ${ancho ? 'sm:max-w-4xl' : 'sm:max-w-xl'} max-h-[100dvh] sm:max-h-[92vh] overflow-y-auto overscroll-contain sm:rounded-2xl rounded-t-2xl`} style={vv ? { maxHeight: vv.height } : undefined} onKeyDown={avanzarConEnter}>
        <div className="sticky top-0 bg-white z-10 flex items-center gap-3 px-4 py-3 border-b border-slate-200">
          {Icon && <Icon className="w-6 h-6 text-[#a87a1c]" />}
          <h2 className="font-display font-extrabold text-lg flex-1 min-w-0">{sinCortarPlaca(title)}</h2>
          <button onClick={onClose} aria-label="Cerrar" className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-4 space-y-4">{children}</div>
      </div>
    </div>
  );
}

const ES_WINDOWS = /Windows/i.test(navigator.userAgent || '');
function cargarLectorHuella() {
  if (window.PajorHuella) return Promise.resolve(window.PajorHuella);
  if (!window.__pjHuella) window.__pjHuella = new Promise((ok, mal) => { const s = document.createElement('script'); s.src = 'vendor/dp/huella.js?v=1'; s.onload = () => ok(window.PajorHuella); s.onerror = () => { window.__pjHuella = null; mal(new Error('No se pudo cargar el lector')); }; document.head.appendChild(s); });
  return window.__pjHuella;
}
function LectorHuella({ onCaptura }) {
  const [activo, setActivo] = useState(false); const [est, setEst] = useState(null); const ses = useRef(null);
  const parar = () => { if (ses.current) { ses.current.detener(); ses.current = null; } setActivo(false); setEst(null); };
  useEffect(() => () => { if (ses.current) ses.current.detener(); }, []);
  if (!ES_WINDOWS) return null;
  const empezar = async () => {
    setActivo(true); setEst({ e: 'cargando', t: 'Preparando el lector…' });
    try {
      const H = await cargarLectorHuella();
      ses.current = await H.capturar({ onEstado: (e, t) => setEst({ e, t }), onCaptura: r => { onCaptura(r.jpeg); setEst({ e: 'listo', t: '✓ Huella capturada. Revise que se vea nítida.' }); if (ses.current) { ses.current.detener(); ses.current = null; } setActivo(false); } });
    } catch (e) { setEst({ e: 'error', t: 'No se pudo cargar el lector. Revise la conexión a internet.' }); setActivo(false); }
  };
  const color = !est ? '' : est.e === 'listo' ? 'text-emerald-700' : ['sin-programa', 'sin-lector', 'error', 'calidad'].includes(est.e) ? 'text-red-700' : 'text-slate-700';
  return (
    <div className="rounded-xl border-2 border-[#c9962b] bg-[#fbf6e9] p-3 space-y-2">
      <p className="text-sm font-semibold">Huella dactilar (índice derecho)</p>
      {!activo ? <button type="button" onClick={empezar} className="w-full min-h-[48px] rounded-lg bg-black text-[#ecc35e] font-bold inline-flex items-center justify-center gap-2"><Fingerprint className="w-5 h-5" />Leer huella con el lector</button>
        : <div className="flex items-center gap-3"><span className="relative flex w-4 h-4"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c9962b] opacity-75"></span><span className="relative inline-flex rounded-full w-4 h-4 bg-[#c9962b]"></span></span><p className="flex-1 text-sm font-semibold">{est && est.t}</p><button type="button" onClick={parar} className="min-h-[40px] px-3 rounded-lg border-2 border-slate-300 bg-white text-sm font-semibold">Cancelar</button></div>}
      {!activo && est && est.e !== 'cargando' && <p className={`text-sm font-semibold ${color}`}>{est.t}</p>}
      {!activo && est && est.e === 'sin-programa' && <p className="text-xs text-slate-600">Falta instalar el programa de HID en esta computadora. Abra <a href="prueba-huella.html" target="_blank" rel="noopener" className="underline font-semibold">la prueba del lector</a> para instalarlo.</p>}
    </div>
  );
}
function PhotoInput({ value, onChange, label = 'Foto' }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <span className="block text-sm font-semibold text-slate-700 mb-1">{label}</span>
      {value ? (
        <div className="flex items-center gap-3">
          <img src={value} alt="Foto adjunta" className="w-24 h-24 object-cover rounded-xl border-2 border-slate-300" />
          <Btn variant="ghost" type="button" onClick={() => onChange(null)}><Trash2 className="w-5 h-5" />Quitar</Btn>
        </div>
      ) : (
        <label className="min-h-[52px] rounded-xl border-2 border-dashed border-slate-400 flex items-center justify-center gap-2 font-semibold text-slate-700 cursor-pointer bg-slate-50">
          <Camera className="w-5 h-5" />{busy ? 'Procesando…' : 'Tomar o subir foto'}
          <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={async e => { const f = e.target.files && e.target.files[0]; if (!f) return; setBusy(true); try { onChange(await compressImage(f)); } catch (err) {} setBusy(false); }} />
        </label>
      )}
    </div>
  );
}

/* ---------- Firma en pantalla completa (celular): todo el espacio para firmar con el dedo ---------- */
// Recorta la firma a su tamaño real (sin espacio vacío alrededor), para que en el PDF se vea grande y en su proporción
function recortarFirma(c) {
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (d[(y * w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null;
  const m = Math.round(Math.max(x1 - x0, y1 - y0) * 0.06) + 6; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(w, x1 + m); y1 = Math.min(h, y1 + m);
  const bw = x1 - x0, bh = y1 - y0, k = Math.min(1, 1000 / bw, 500 / bh); const o = document.createElement('canvas'); o.width = Math.round(bw * k); o.height = Math.round(bh * k);
  o.getContext('2d').drawImage(c, x0, y0, bw, bh, 0, 0, o.width, o.height); return o.toDataURL('image/png');
}
// Dibuja una firma guardada dentro del recuadro sin estirarla
function dibujarContenida(ctx, src, W, H) { const im = new Image(); im.onload = () => { const k = Math.min(W * 0.92 / im.width, H * 0.85 / im.height); const w = im.width * k, h = im.height * k; ctx.clearRect(0, 0, W, H); ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); }; im.src = src; }
function FirmaPantalla({ titulo, texto, onListo, onCancelar }) {
  const ref = useRef(null); const st = useRef({ dib: false, mov: 0, pts: [] }); const [vacio, setVacio] = useState(true); const [vertical, setVertical] = useState(window.innerHeight > window.innerWidth);
  const preparar = (conservar) => {
    const c = ref.current; if (!c) return; const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
    let copia = null; if (conservar && st.current.mov) { copia = document.createElement('canvas'); copia.width = c.width; copia.height = c.height; copia.getContext('2d').drawImage(c, 0, 0); }
    c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#111'; x.lineWidth = Math.max(3, Math.min(r.width, r.height * 2) / 210);
    if (copia) { const k = Math.min(c.width / copia.width, c.height / copia.height); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(copia, 0, 0, copia.width * k, copia.height * k); x.restore(); }
  };
  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    try { if (matchMedia('(pointer: coarse)').matches && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
    preparar(false);
    const rs = () => { setVertical(window.innerHeight > window.innerWidth); setTimeout(() => preparar(true), 120); };
    window.addEventListener('resize', rs);
    return () => { window.removeEventListener('resize', rs); document.body.style.overflow = prev; try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {} };
  }, []);
  const pos = e => { const b = ref.current.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const down = e => { e.preventDefault(); try { ref.current.setPointerCapture(e.pointerId); } catch (_) {} st.current.dib = true; st.current.pts = [pos(e)]; const x = ref.current.getContext('2d'); const [a, b] = st.current.pts[0]; x.beginPath(); x.arc(a, b, x.lineWidth / 2, 0, Math.PI * 2); x.fillStyle = '#111'; x.fill(); };
  const move = e => { if (!st.current.dib) return; const x = ref.current.getContext('2d'); const p = pos(e), q = st.current.pts; q.push(p); if (q.length < 3) return;
    const [a, b, c2] = q.slice(-3); x.beginPath(); x.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); x.quadraticCurveTo(b[0], b[1], (b[0] + c2[0]) / 2, (b[1] + c2[1]) / 2); x.stroke(); st.current.mov++; };
  const up = () => { if (!st.current.dib) return; st.current.dib = false; if (st.current.mov > 3) setVacio(false); };
  const borrar = () => { const c = ref.current; c.getContext('2d').clearRect(0, 0, c.width, c.height); st.current.mov = 0; setVacio(true); };
  const listo = () => { const img = recortarFirma(ref.current); if (img) onListo(img); };
  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col" style={{ touchAction: 'none' }} role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="bg-black text-white px-4 py-2 flex items-center gap-3 border-b-2 border-[#c9962b]">
        <div className="flex-1 min-w-0"><p className="font-display font-extrabold truncate">{titulo}</p>{vertical && <p className="text-xs text-[#ecc35e]">Consejo: gire el celular para tener más espacio</p>}</div>
        <button type="button" onClick={borrar} className="min-h-[44px] px-3 rounded-lg border-2 border-zinc-600 font-semibold text-sm">Borrar</button>
      </div>
      <div className="papel relative flex-1 m-2 rounded-xl border-2 border-slate-300 bg-white">
        <canvas ref={ref} className="absolute inset-0 w-full h-full rounded-xl" style={{ touchAction: 'none' }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} />
        <span className="absolute left-[8%] right-[8%] bottom-[22%] border-b-2 border-dashed border-slate-300 pointer-events-none" />
        {vacio && <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-slate-400 text-lg font-medium px-6 text-center">Firme aquí, igual que en su DNI</span>}
      </div>
      {texto && <p className="text-xs text-slate-600 italic px-4">“{texto}”</p>}
      <div className="grid grid-cols-2 gap-2 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <button type="button" onClick={onCancelar} className="min-h-[52px] rounded-xl border-2 border-slate-300 font-semibold">Cancelar</button>
        <button type="button" onClick={listo} disabled={vacio} className="min-h-[52px] rounded-xl bg-black text-[#ecc35e] font-bold disabled:opacity-40">Listo, usar esta firma</button>
      </div>
    </div>
  );
}
/* Fila que se desliza de lado; muestra un difuminado en el lado donde hay más.
   "foco" = la opción elegida: solo cuando cambia se acerca para que se vea entera (nunca al deslizar). */
function Deslizable({ className = '', fondo = '#f2f2f0', foco, children, ...rest }) {
  const ref = useRef(null); const [lados, setLados] = useState([false, false]);
  const medir = () => { const e = ref.current; if (!e) return; const izq = e.scrollLeft > 4, der = e.scrollLeft + e.clientWidth < e.scrollWidth - 4; setLados(p => p[0] === izq && p[1] === der ? p : [izq, der]); };
  useEffect(() => { medir(); window.addEventListener('resize', medir); return () => window.removeEventListener('resize', medir); }, []);
  useEffect(() => { medir(); });
  useEffect(() => {
    const e = ref.current; if (!e || foco == null || e.scrollWidth <= e.clientWidth) return;
    const sel = e.querySelector('[aria-selected="true"],[aria-pressed="true"]'); if (!sel) return;
    const a = sel.offsetLeft - e.offsetLeft, b = a + sel.offsetWidth;
    if (a < e.scrollLeft + 8) e.scrollTo({ left: Math.max(0, a - 24), behavior: 'smooth' });
    else if (b > e.scrollLeft + e.clientWidth - 8) e.scrollTo({ left: b - e.clientWidth + 24, behavior: 'smooth' });
  }, [foco]);
  const sombra = lado => <div aria-hidden="true" className={`sombra-fin pointer-events-none absolute inset-y-0 ${lado} w-10`} style={{ '--fondo': fondo, '--fondo-osc': fondo === '#ffffff' ? '#1c1c1a' : '#121211', background: `linear-gradient(to ${lado === 'right-0' ? 'right' : 'left'}, transparent, var(--fin))` }} />;
  return <div className="relative"><div ref={ref} onScroll={medir} className={'overflow-x-auto overscroll-x-contain ' + className} {...rest}>{children}</div>{lados[0] && sombra('left-0')}{lados[1] && sombra('right-0')}</div>;
}
/* Verdadero cuando la página bajó más de "px" (para mostrar barras compactas en celular) */
function useBajo(px) {
  const [b, setB] = useState(false);
  useEffect(() => { const f = () => setB(window.scrollY > px); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, [px]);
  return b;
}
const esTactil = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };

function SignaturePad({ onChange, texto, label = 'Firma (opcional)', valor = null }) {
  const ref = useRef(null); const st = useRef({ drawing: false, moved: 0, ctx: null });
  const [has, setHas] = useState(!!valor); const [grande, setGrande] = useState(false);
  const setup = () => {
    const c = ref.current; if (!c) return; const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111'; st.current.ctx = ctx;
  };
  const mostrar = src => { const r = ref.current.getBoundingClientRect(); dibujarContenida(st.current.ctx, src, r.width, r.height); };
  useEffect(() => { setup(); if (valor && ref.current) mostrar(valor); }, []);
  const pos = e => { const r = ref.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const down = e => { e.preventDefault(); if (e.pointerType === 'touch') { setGrande(true); return; } try { ref.current.setPointerCapture(e.pointerId); } catch (x) {} st.current.drawing = true; const [x, y] = pos(e); st.current.ctx.beginPath(); st.current.ctx.moveTo(x, y); };
  const move = e => { if (!st.current.drawing) return; const [x, y] = pos(e); st.current.ctx.lineTo(x, y); st.current.ctx.stroke(); st.current.moved++; };
  const up = () => { if (!st.current.drawing) return; st.current.drawing = false; if (st.current.moved > 4) { setHas(true); onChange(recortarFirma(ref.current) || ref.current.toDataURL('image/png')); } };
  const clear = () => { setup(); st.current.moved = 0; setHas(false); onChange(null); };
  return (
    <div>
      <div className="flex items-center justify-between mb-1"><span className="text-sm font-semibold text-slate-700">{label}</span>{has && <button type="button" onClick={clear} className="text-sm font-semibold text-[#a87a1c] min-h-[44px] px-2">Borrar firma</button>}</div>
      <div className="papel relative rounded-xl border-2 border-slate-400 bg-white">
        <canvas ref={ref} className="sig w-full h-36 block rounded-xl" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} />
        {!has && <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-slate-400 font-medium">{esTactil() ? 'Toque aquí para firmar en pantalla completa' : 'Firme aquí con el dedo o el mouse'}</span>}
        <button type="button" onClick={() => setGrande(true)} aria-label="Firmar en pantalla completa" title="Firmar en pantalla completa" className="absolute top-1 right-1 w-10 h-10 rounded-lg bg-white/90 border border-slate-300 inline-flex items-center justify-center text-slate-700"><Maximize className="w-5 h-5" /></button>
      </div>
      {texto && <p className="text-xs text-slate-600 mt-2 italic">“{texto}”</p>}
      {grande && <FirmaPantalla titulo={label} texto={texto} onCancelar={() => setGrande(false)} onListo={img => { setGrande(false); setup(); st.current.moved = 0; mostrar(img); setHas(true); onChange(img); }} />}
    </div>
  );
}

/* Corregir una placa mal escrita: se lleva todo su historial. No se permite si la unidad tiene contratos (el contrato lleva esa placa). */
function CorregirPlacaBox({ v, onYes, onNo }) {
  const [placa, setPlaca] = useState(''); const [motivo, setMotivo] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const { pend } = useSync();
  const si = async () => {
    setErr(''); const nueva = normPlaca(placa);
    if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(nueva)) return setErr('Escriba la placa correcta (6 letras o números, por ejemplo ABC-123).');
    if (nueva === v.placa) return setErr('Es la misma placa.');
    if (motivo.trim().length < 3) return setErr('Escriba el motivo de la corrección.');
    if (!navigator.onLine || !sb) return setErr('Necesita internet para corregir la placa.');
    if (pend) return setErr(`Hay ${pend} cambio(s) sin enviar. Espere a que se envíen y vuelva a intentarlo.`);
    setBusy(true);
    try {
      const [vs, cs] = await Promise.all([sb.from('vehiculos').select('placa,activo,ficha'), sb.from('contratos').select('codigo').eq('placa', v.placa)]);
      if (vs.error || cs.error) throw new Error('consulta');
      const dup = buscarDuplicado(vs.data, { placa: nueva }); if (dup) { setBusy(false); return setErr(`${nueva}: ${dup}`); }
      if ((cs.data || []).length) { setBusy(false); return setErr(`${v.placa} tiene contratos (${cs.data[0].codigo}). La placa de un vehículo con contrato no se cambia desde aquí: pídalo a Gerencia.`); }
      await onYes(nueva, motivo.trim());
    } catch (e) { setBusy(false); setErr('No se pudo corregir la placa. Revise su conexión e intente de nuevo.'); }
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div role="alertdialog" aria-label={`Corregir placa ${v.placa}`} className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 sheet max-h-[92dvh] overflow-y-auto">
        <h3 className="font-display font-extrabold text-lg">Corregir placa {v.placa}</h3>
        <p className="text-slate-700 text-sm">Úselo solo si la placa se escribió mal. La unidad se queda con todo: historial, fotos, documentos y semáforo. En el historial queda anotado el cambio.</p>
        <label className="block text-sm font-semibold text-slate-700">Placa correcta<input value={placa} onChange={e => setPlaca(e.target.value.toUpperCase())} className={inputCls + ' mt-1 uppercase'} placeholder="ABC-123" autoCapitalize="characters" /></label>
        <label className="block text-sm font-semibold text-slate-700">Motivo<input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls + ' mt-1'} placeholder="Ej.: se escribió 588 en vez de 558" /></label>
        {err && <p className="text-sm text-red-700 font-semibold">{err}</p>}
        <div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={onNo}>No, cancelar</Btn><Btn onClick={si} disabled={busy}>{busy ? 'Revisando…' : 'Sí, corregir'}</Btn></div>
      </div>
    </div>
  );
}

/* Retirar un vehículo: motivo obligatorio (queda en su historial). Lista de retirados: en espera hasta ver qué muestra Cobranzas. No se puede con un contrato vigente. */
const MOTIVOS_RETIRO = ['Venta', 'Pérdida total o siniestro', 'Robo', 'Devuelta al dueño', 'Otro'];
function RetirarBox({ v, onYes, onNo }) {
  const [motivo, setMotivo] = useState(''); const [otro, setOtro] = useState(''); const [nota, setNota] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const si = async () => {
    setErr('');
    if (!motivo) return setErr('Elija el motivo del retiro.');
    if (motivo === 'Otro' && otro.trim().length < 3) return setErr('Escriba el motivo del retiro.');
    if (!navigator.onLine || !sb) return setErr('Necesita internet para retirar una unidad (se revisa que no tenga un contrato vigente).');
    setBusy(true);
    let r; try { r = await sb.from('contratos').select('codigo,estado').eq('placa', v.placa).eq('estado', 'firmado'); } catch (e) { r = { error: e }; }
    setBusy(false);
    if (r.error) return setErr('No se pudo revisar los contratos. Intente de nuevo con internet.');
    if ((r.data || []).length) return setErr(`${v.placa} tiene un contrato vigente (${r.data[0].codigo}). Primero termine el contrato en la pestaña Contrato.`);
    onYes({ motivo: motivo === 'Otro' ? otro.trim() : motivo, nota: nota.trim() });
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div role="alertdialog" aria-label={`Retirar ${v.placa}`} className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 sheet max-h-[92dvh] overflow-y-auto">
        <div className="flex items-center gap-2 text-amber-700"><AlertTriangle className="w-6 h-6" /><h3 className="font-display font-extrabold text-lg">Retirar {v.placa}</h3></div>
        <p className="text-slate-700 text-sm">La unidad dejará de aparecer en los paneles. Su historial se conserva (también en el reporte Excel) y el motivo queda anotado. Ojo: una placa retirada ya no se puede volver a agregar.</p>
        <label className="block text-sm font-semibold text-slate-700">Motivo del retiro<select value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls + ' mt-1'}><option value="">Elija…</option>{MOTIVOS_RETIRO.map(m => <option key={m} value={m}>{m}</option>)}</select></label>
        {motivo === 'Otro' && <label className="block text-sm font-semibold text-slate-700">¿Cuál?<input value={otro} onChange={e => setOtro(e.target.value)} className={inputCls + ' mt-1'} placeholder="Escriba el motivo" /></label>}
        <label className="block text-sm font-semibold text-slate-700">Detalle (opcional)<input value={nota} onChange={e => setNota(e.target.value)} className={inputCls + ' mt-1'} placeholder="Ej.: vendida al Sr. …, fecha de entrega …" /></label>
        {err && <p className="text-sm text-red-700 font-semibold">{err}</p>}
        <div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={onNo}>No, cancelar</Btn><Btn onClick={si} disabled={busy}>{busy ? 'Revisando…' : 'Sí, retirar'}</Btn></div>
      </div>
    </div>
  );
}

function ConfirmBox({ title, text, onYes, onNo, yes = 'Sí, confirmar', no = 'Corregir' }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 sheet">
        <div className="flex items-center gap-2 text-amber-700"><AlertTriangle className="w-6 h-6" /><h3 className="font-display font-extrabold text-lg">{title}</h3></div>
        <div className="text-slate-700">{text}</div>
        <div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={onNo}>{no}</Btn><Btn onClick={onYes}>{yes}</Btn></div>
      </div>
    </div>
  );
}

function OfflineBadge({ online, corto }) {
  const { pend, flushing: env } = useSync();
  if (corto && online && !pend && !env) return <span role="img" aria-label="Sincronizado" title="Sincronizado" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10"><CheckCircle2 className="w-5 h-5 text-emerald-400" /></span>;
  if (!online) return <span className="nowrap inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950"><WifiOff className="w-3.5 h-3.5" />Sin señal{pend ? ` · ${pend} por enviar` : ' · guardando local'}</span>;
  if (pend || env) return <span className="nowrap inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-[#ecc35e]"><RefreshCw className="w-3.5 h-3.5 animate-spin" />Enviando {pend || ''}…</span>;
  return <span className="nowrap inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-zinc-300"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />Sincronizado</span>;
}

/* ---------- acceso ---------- */
const UserIc = ico([C(12, 8, 4), 'M4 21c0-4 4-6 8-6s8 2 8 6']);
const EyeIc = ico(['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z', C(12, 12, 3)]);
const EyeOffIc = ico(['M3 3l18 18', 'M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4', 'M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.8 9.8 0 0 0 5.4-1.6', 'M9.9 9.9a3 3 0 0 0 4.2 4.2']);
/* auto insignia de cada flota (pantalla de ingreso) */
const AUTO_BASE = { oscar: '/img/login/oscar.webp', minaya: '/img/login/minaya.webp' };
function SelectorBase({ elegido = BASE_ID, elegir = cambiarBase }) {
  return (
    <div role="group" aria-label="¿De quién son los vehículos?" className="grid grid-cols-2 gap-2.5 sm:gap-3">
      {Object.entries(BASES).map(([id, b]) => {
        const sel = id === elegido;
        return <button key={id} type="button" onClick={() => elegir(id)} aria-pressed={sel} className={`login-auto relative text-white flex flex-col items-center text-center w-full px-2 pt-2.5 pb-2 sm:px-3 sm:pt-3 sm:pb-2.5`}>
          {AUTO_BASE[id] && <img src={AUTO_BASE[id]} alt="" className="login-mini h-[50px] sm:h-[60px] w-auto max-w-full object-contain" />}
          <span className="block font-semibold leading-tight mt-1 nowrap text-[15px] sm:text-base">{b.nombre}</span>
          <span className={`absolute top-2 right-2 w-5 h-5 rounded-full grid place-items-center ${sel ? 'bg-[#ecc35e] text-black' : 'border-2 border-white/30'}`}>{sel && <Check className="w-3.5 h-3.5" />}</span>
        </button>;
      })}
    </div>
  );
}

function Login({ online }) {
  const [usr, setUsr] = useState(''); const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState(null); const [ver, setVer] = useState(false);
  const [elegido, setElegido] = useState(BASE_ID);
  // cambia el auto con un fundido y luego recarga en la base elegida (cada flota es una base aparte)
  const elegir = id => { if (id === elegido) return; setElegido(id); setTimeout(() => cambiarBase(id), 380); };
  const traducir = m => /invalid login/i.test(m) ? 'Usuario o contraseña incorrectos.' : /email not confirmed/i.test(m) ? 'Esta cuenta aún no está activada. Pida ayuda a la administración.' : /fetch|network/i.test(m) ? 'Sin conexión. Para ingresar por primera vez necesita internet.' : m;
  const submit = async e => {
    e.preventDefault(); setMsg(null);
    if (elegido !== BASE_ID) return;
    if (!sb) return setMsg({ t: 'err', m: 'No se pudo cargar el sistema. Revise su conexión y recargue.' });
    const u = usr.trim().toLowerCase();
    if (!u.includes('@') && !USR_RE.test(u)) return setMsg({ t: 'err', m: 'Escriba su usuario (sin espacios ni tildes).' });
    if (!pass) return setMsg({ t: 'err', m: 'Escriba su contraseña.' });
    setBusy(true);
    try { const { error } = await sb.auth.signInWithPassword({ email: aEmailUsr(u), password: pass }); if (error) throw error; }
    catch (err) { setMsg({ t: 'err', m: traducir(String(err.message || err)) }); }
    setBusy(false);
  };
  const campo = 'flex items-center gap-3 min-h-[52px] px-4 border border-white/15 bg-black/50 text-zinc-400 focus-within:border-[#c9962b]';
  const inp = 'flex-1 min-w-0 bg-transparent outline-none text-white placeholder:text-zinc-400 min-h-[50px]';
  const escenario = <div className="login-escenario" aria-hidden="true"><div className="login-piso" /><div className="login-sombra" />
    {Object.keys(BASES).filter(id => AUTO_BASE[id]).map(id => <img key={id} src={AUTO_BASE[id]} alt="" className={`login-carro ${id === elegido ? 'ver' : ''}`} />)}</div>;
  const titulo = <><h1 className="login-tit font-extrabold leading-none text-[30px] lg:text-[34px] nowrap"><span className="chrome">Control de </span><span className="text-[#ecc35e]">flota</span></h1>
    <p className="text-zinc-400 text-[11px] tracking-[.2em] mt-2 nowrap">PAJOR SAC · SISTEMA INTERNO</p></>;
  return (
    <div className="login text-white">
      <div className="login-cielo" /><div className="login-velo" />
      <div className="login-auto-grande">{escenario}</div>
      <div className="absolute right-4 top-4 lg:right-8 lg:top-6 z-10"><OfflineBadge online={online} /></div>
      <div className="login-col">
        <div className="login-marca">
          <img src={LOGO} alt="Pajor – Dios guía el camino, nosotros el volante" className="login-logo drop-shadow-[0_8px_30px_rgba(0,0,0,.6)]" />
          <span className="hidden lg:block w-px h-16 bg-[#ecc35e]/60" />
          <div>{titulo}</div>
        </div>
        <div className="login-auto-cel">{escenario}</div>
        <div className="mt-5 lg:mt-8">
          <p className="font-semibold text-white text-base lg:text-lg leading-tight">¿De quién son los vehículos?</p>
          <p className="text-zinc-400 text-sm">Elige la flota con la que vas a trabajar.</p>
        </div>
        <div className="mt-3"><SelectorBase elegido={elegido} elegir={elegir} /></div>
        <form onSubmit={submit} className="space-y-3 mt-5 lg:mt-6">
          <label className={campo}><UserIc className="w-5 h-5 shrink-0" /><span className="sr-only">Usuario</span><input autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={usr} onChange={e => setUsr(e.target.value)} className={inp} placeholder="Usuario" /></label>
          <label className={campo}><Lock className="w-5 h-5 shrink-0" /><span className="sr-only">Contraseña</span><input type={ver ? 'text' : 'password'} autoComplete="current-password" value={pass} onChange={e => setPass(e.target.value)} className={inp} placeholder="Contraseña" />
            <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Ocultar contraseña' : 'Ver contraseña'} className="text-zinc-300 min-h-[44px] min-w-[44px] grid place-items-center -mr-2">{ver ? <EyeOffIc className="w-5 h-5" /> : <EyeIc className="w-5 h-5" />}</button></label>
          {msg && <p className={`text-sm font-semibold px-3 py-2 ${msg.t === 'err' ? 'bg-red-500/15 text-red-300' : 'bg-emerald-500/15 text-emerald-300'}`}>{msg.m}</p>}
          <button type="submit" disabled={busy || elegido !== BASE_ID} className="w-full min-h-[52px] font-bold uppercase tracking-wider bg-gradient-to-b from-[#ecc35e] to-[#b8862a] text-black shadow-[0_8px_24px_rgba(236,195,94,.25)] disabled:opacity-60">{busy ? 'Un momento…' : 'Ingresar →'}</button>
        </form>
        <p className="text-center mt-4 text-sm"><span className="inline-flex items-center gap-1.5 text-white font-semibold"><ShieldCheck className="w-4 h-4 text-[#ecc35e]" />¿Necesitas acceso?</span><span className="block text-zinc-400 text-xs mt-0.5">Pídelo a la administración.</span></p>
      </div>
    </div>
  );
}

function NoAutorizado({ email }) {
  return (
    <div className="hero min-h-[100dvh] text-white px-5 pt-16 text-center">
      <img src={LOGO} alt="Pajor" className="w-48 mx-auto" />
      <h1 className="font-display font-extrabold text-2xl mt-6">Acceso no autorizado</h1>
      <p className="text-zinc-300 mt-2 max-w-sm mx-auto">El usuario <b>{aUsuario(email)}</b> no está habilitado en la base del {BASE.nombre}. Pida a la administración que lo revise.</p>
      <button onClick={() => sb.auth.signOut()} className="mt-6 min-h-[48px] px-5 rounded-xl bg-white/10 font-semibold">Salir</button>
      <div className="max-w-xs mx-auto mt-6"><SelectorBase /></div>
    </div>
  );
}

function CambiarClave({ onClose, toast }) {
  const [p1, setP1] = useState(''); const [p2, setP2] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (p1.length < 8) return setErr('Mínimo 8 caracteres.'); if (p1 !== p2) return setErr('Las contraseñas no coinciden.');
    setBusy(true); const { error } = await sb.auth.updateUser({ password: p1 }); setBusy(false);
    if (error) return setErr(/fetch|network/i.test(error.message) ? 'Necesita internet para cambiar la contraseña.' : error.message);
    toast('Contraseña actualizada'); onClose();
  };
  return (
    <Sheet title="Cambiar mi contraseña" onClose={onClose} icon={Lock}>
      <Field label="Nueva contraseña"><input type="password" autoComplete="new-password" value={p1} onChange={e => setP1(e.target.value)} className={inputCls} /></Field>
      <Field label="Repita la contraseña"><input type="password" autoComplete="new-password" value={p2} onChange={e => setP2(e.target.value)} className={inputCls} /></Field>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full" onClick={submit} disabled={busy}><Check className="w-5 h-5" />{busy ? 'Guardando…' : 'Guardar'}</Btn>
    </Sheet>
  );
}

/* ---------- Medidor de espacio (solo Gerencia) ---------- */
const LIMITE_BD = 500 * 1048576, LIMITE_ARCH = 1024 * 1048576; // Plan gratuito de Supabase
const tamTxt = b => b >= 1073741824 ? (b / 1073741824).toFixed(2).replace('.', ',') + ' GB' : b >= 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
function BarraUso({ titulo, usado, limite, detalle }) {
  const pct = Math.min(100, usado / limite * 100);
  const col = pct >= 90 ? 'bg-red-600' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-600';
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2"><p className="font-semibold">{titulo}</p><p className="text-sm"><b>{tamTxt(usado)}</b> <span className="text-slate-500">de {tamTxt(limite)}</span></p></div>
      <div className="h-3 rounded-full bg-slate-200 overflow-hidden mt-1" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label={titulo}><div className={`h-full ${col}`} style={{ width: `${Math.max(pct, 1)}%` }} /></div>
      <p className="text-xs text-slate-600 mt-1">{pct < 1 ? 'Menos del 1 %' : `${Math.round(pct)} %`} usado{detalle ? ` · ${detalle}` : ''}</p>
    </div>
  );
}
function EspacioUso({ online }) {
  const [u, setU] = useState(null); const [err, setErr] = useState('');
  const cargar = async () => { setErr(''); const { data, error } = await sb.rpc('uso_espacio'); if (error) setErr('No se pudo consultar el espacio.'); else setU(data); };
  useEffect(() => { if (online) cargar(); }, [online]);
  const bk = (u && u.buckets) || {}; const fotos = bk.vehiculos || { n: 0, bytes: 0 }; const ctr = bk.contratos || { n: 0, bytes: 0 };
  const arch = Object.values(bk).reduce((a, x) => a + Number(x.bytes || 0), 0);
  const peor = u ? Math.max(u.db / LIMITE_BD, arch / LIMITE_ARCH) * 100 : 0;
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-4">
      <div className="flex items-center justify-between gap-2"><h2 className="font-display font-extrabold text-lg flex items-center gap-2"><HardDrive className="w-5 h-5 text-[#a87a1c]" />Espacio usado</h2>{u && <button onClick={cargar} className="min-h-[44px] px-2 text-sm font-semibold underline">Actualizar</button>}</div>
      {!online && !u && <p className="text-sm text-slate-600">Necesita conexión a internet para consultar el espacio.</p>}
      {err && <p className="text-sm text-red-700 font-semibold">{err}</p>}
      {online && !u && !err && <p className="text-sm text-slate-500">Consultando…</p>}
      {u && <>
        <BarraUso titulo="Base de datos" usado={Number(u.db)} limite={LIMITE_BD} detalle={Number.isFinite(Number(u.datos)) && u.datos != null ? `sus registros ocupan ${tamTxt(Number(u.datos))}; el resto es espacio fijo del sistema` : 'incluye el espacio fijo del sistema'} />
        <BarraUso titulo="Archivos" usado={arch} limite={LIMITE_ARCH} detalle={`${fotos.n} foto${fotos.n === 1 ? '' : 's'} (${tamTxt(Number(fotos.bytes))}) · ${ctr.n} archivo${ctr.n === 1 ? '' : 's'} de contratos (${tamTxt(Number(ctr.bytes))})`} />
        {peor >= 90 ? <p className="text-sm rounded-lg bg-red-50 border border-red-200 text-red-800 p-2 font-semibold">El espacio está casi lleno. Conviene pasar a un plan de pago de Supabase antes de seguir subiendo fotos o contratos.</p>
          : peor >= 70 ? <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 text-amber-900 p-2 font-semibold">Ya se usó más del 70 %. Es momento de planificar: pasar a un plan de pago o archivar fotos antiguas (nunca contratos).</p>
          : <p className="text-sm text-slate-600">Todo en orden. Le avisaremos aquí cuando se pase del 70 %.</p>}
        <p className="text-xs text-slate-500">Límites del plan gratuito de Supabase.{u.fecha && !isNaN(new Date(u.fecha)) ? ` Consultado ${new Date(u.fecha).toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' })}.` : ''}</p>
      </>}
    </section>
  );
}

function Usuarios({ acceso, toast }) {
  const [lista, setLista] = useState(null); const [form, setForm] = useState(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [quitar, setQuitar] = useState(null);
  const cargar = async () => { const { data, error } = await sb.from('usuarios_autorizados').select('*').order('rol').order('email'); if (!error) setLista(data); };
  useEffect(() => { cargar(); }, []);
  const genClave = () => { const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; const r = new Uint32Array(10); crypto.getRandomValues(r); r.forEach(x => s += c[x % c.length]); return s; };
  const sugerir = nombre => norm(nombre).trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.').replace(/[^a-z0-9._-]/g, '').slice(0, 30);
  const enviar = async () => {
    setErr('');
    const usuario = (form.usuario || '').trim().toLowerCase();
    if (!usuario.includes('@') && !USR_RE.test(usuario)) return setErr('Usuario inválido: de 3 a 30 letras minúsculas, números, punto, guion o guion bajo. Sin espacios ni tildes.');
    if (form.accion === 'renombrar' && !USR_RE.test((form.nuevo || '').trim().toLowerCase())) return setErr('Nuevo usuario inválido: de 3 a 30 letras minúsculas, números, punto, guion o guion bajo.');
    if ((form.accion === 'crear' || form.accion === 'clave') && (form.password || '').length < 8) return setErr('La contraseña debe tener al menos 8 caracteres.');
    setBusy(true);
    try {
      const r = await invocarUsuarios({ ...form, usuario, nuevo: (form.nuevo || '').trim().toLowerCase() });
      if (form.accion === 'renombrar' && r && r.propio) { toast('Usuario cambiado. Ingrese de nuevo con: ' + form.nuevo.trim().toLowerCase()); setTimeout(() => sb.auth.signOut(), 1500); }
      else toast(form.accion === 'crear' ? 'Usuario listo: ' + usuario : form.accion === 'renombrar' ? 'Usuario cambiado' : 'Contraseña actualizada');
      if (form.accion === 'renombrar') setForm(null); else setForm({ ...form, hecho: true });
      cargar();
    } catch (e) { setErr(/fetch|network/i.test(e.message) ? 'Necesita internet para esta acción.' : e.message); }
    setBusy(false);
  };
  const textoAcceso = f => `Acceso Pajor SAC · Control de flota · vehículos del ${BASE.nombre}\n${location.origin}\n(Al entrar, elija "${BASE.nombre}")\nUsuario: ${(f.usuario || '').trim().toLowerCase()}\nContraseña temporal: ${f.password}\nPuede cambiarla en el menú, opción "Cambiar mi contraseña".`;
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2"><h2 className="font-display font-extrabold text-lg flex items-center gap-2"><Users className="w-5 h-5 text-[#a87a1c]" />Usuarios con acceso</h2><button onClick={() => { setErr(''); setForm({ accion: 'crear', usuario: '', nombre: '', rol: 'gerencia', password: genClave() }); }} className="min-h-[44px] px-3 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><Plus className="w-4 h-4" />Agregar</button></div>
      {!lista ? <p className="text-sm text-slate-500">Cargando…</p> : (
        <div className="divide-y">
          {lista.map(u => { const usr = aUsuario(u.email); const esCorreo = usr.includes('@'); return (
            <div key={u.email} className="py-2 flex flex-wrap items-center gap-2">
              <div className="basis-full sm:basis-0 sm:flex-1 min-w-0 sm:min-w-[170px]"><p className="font-semibold">{u.nombre || usr}</p><p className="text-xs text-slate-500 break-all">Usuario: <b>{usr}</b>{u.email === acceso.email ? ' (usted)' : ''}</p>{esCorreo && <p className="text-xs text-amber-700">Entra con correo. Puede cambiarlo a un usuario simple.</p>}</div>
              <button onClick={() => { setErr(''); setForm({ accion: 'clave', usuario: u.email, nombre: u.nombre, password: genClave() }); }} className="min-h-[40px] px-2 rounded-lg bg-slate-100 text-xs font-semibold">Nueva contraseña</button>
              <button onClick={() => { setErr(''); setForm({ accion: 'renombrar', usuario: u.email, nombre: u.nombre, nuevo: esCorreo ? sugerir(u.nombre || usr.split('@')[0]) : usr }); }} className="min-h-[40px] px-2 rounded-lg bg-slate-100 text-xs font-semibold">Cambiar usuario</button>
              {u.email !== acceso.email && <button onClick={() => setQuitar(u.email)} className="min-h-[40px] px-2 rounded-lg text-red-700 text-xs font-semibold">Quitar</button>}
            </div>); })}
        </div>
      )}
      <p className="text-xs text-slate-500">Cada persona entra con su propio usuario y contraseña (no se comparte); no se necesita correo. Todos tienen acceso completo y el historial muestra quién hizo cada cambio. </p>
      {form && (
        <Sheet title={form.accion === 'crear' ? 'Agregar usuario' : form.accion === 'renombrar' ? 'Cambiar nombre de usuario' : 'Nueva contraseña'} onClose={() => setForm(null)} icon={Users}>
          {form.hecho ? <>
            <p className="text-emerald-800 font-semibold bg-emerald-50 rounded-lg p-3">Listo. Envíe estos datos a la persona por WhatsApp u otro medio privado:</p>
            <pre className="bg-slate-100 rounded-lg p-3 text-sm whitespace-pre-wrap">{textoAcceso({ ...form, usuario: aUsuario(form.usuario.includes('@') ? form.usuario : aEmailUsr(form.usuario)) })}</pre>
            <div className="grid grid-cols-2 gap-2">
              <Btn variant="ghost" onClick={async () => toast((await copiar(textoAcceso({ ...form, usuario: aUsuario(aEmailUsr(form.usuario)) }))) ? 'Datos copiados' : 'No se pudo copiar')}><Copy className="w-5 h-5" />Copiar</Btn>
              <a href={waLink('', textoAcceso({ ...form, usuario: aUsuario(aEmailUsr(form.usuario)) }))} target="_blank" rel="noopener" className="min-h-[52px] rounded-xl bg-[#1fa855] text-white font-semibold inline-flex items-center justify-center gap-2"><MessageCircle className="w-5 h-5" />WhatsApp</a>
            </div>
            <Btn className="w-full" onClick={() => setForm(null)}>Cerrar</Btn>
          </> : <>
            {form.accion === 'crear' && <>
              <Field label="Nombre completo"><input value={form.nombre} onChange={e => { const n = e.target.value; setForm(f => ({ ...f, nombre: n, usuario: f.tocado ? f.usuario : sugerir(n) })); }} className={inputCls} placeholder="Ej. Oscar Pajuelo" /></Field>
              <Field label="Usuario" hint="Con este nombre ingresará. Solo minúsculas, números, punto o guion, sin espacios ni tildes."><input value={form.usuario} autoCapitalize="none" onChange={e => setForm({ ...form, usuario: e.target.value.toLowerCase().replace(/\s/g, ''), tocado: true })} className={inputCls + ' font-mono'} placeholder="oscar" /></Field>
            </>}
            {form.accion !== 'crear' && <p className="text-sm text-slate-700">Usuario actual: <b className="break-all">{aUsuario(form.usuario)}</b>{form.nombre ? ' · ' + form.nombre : ''}</p>}
            {form.accion === 'renombrar' && <Field label="Nuevo usuario" hint={form.usuario === acceso.email ? 'Es su propia cuenta: al guardar se cerrará la sesión y deberá ingresar con el nuevo usuario y su misma contraseña.' : 'La contraseña no cambia.'}><input value={form.nuevo} autoCapitalize="none" onChange={e => setForm({ ...form, nuevo: e.target.value.toLowerCase().replace(/\s/g, '') })} className={inputCls + ' font-mono'} /></Field>}
            {(form.accion === 'crear' || form.accion === 'clave') && <Field label="Contraseña temporal" hint="La persona podrá cambiarla luego desde su menú."><input value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className={inputCls + ' font-mono'} /></Field>}
            {err && <p className="text-red-700 font-semibold">{err}</p>}
            <Btn className="w-full" onClick={enviar} disabled={busy}><Check className="w-5 h-5" />{busy ? 'Guardando…' : 'Guardar'}</Btn>
          </>}
        </Sheet>
      )}
      {quitar && <ConfirmBox title="Quitar acceso" text={`${aUsuario(quitar)} ya no podrá ingresar al sistema. Sus registros se conservan.`} yes="Quitar" onNo={() => setQuitar(null)} onYes={async () => { const e = quitar; setQuitar(null); try { await invocarUsuarios({ accion: 'quitar', usuario: e }); toast('Acceso quitado'); cargar(); } catch (x) { toast(x.message); } }} />}
    </section>
  );
}

/* ---------- panel principal ---------- */
function Buscador({ data, onOpen, q, setQ, autoFocus }) {
  const [open, setOpen] = useState(false); const [idx, setIdx] = useState(0);
  const n = norm(q).trim();
  const sug = !n ? [] : data.map(({ v, a }) => {
    const campos = [[v.placa, 'Placa'], [v.conductor, 'Conductor'], [`${v.marca} ${v.modelo} ${v.anio}`, 'Vehículo'], [v.propietario || '', 'Propietario']];
    const hit = campos.find(([t]) => norm(t).replace(/-/g, '').includes(n.replace(/-/g, '')));
    if (!hit) return null;
    const score = norm(hit[0]).replace(/-/g, '').startsWith(n.replace(/-/g, '')) ? 0 : 1;
    return { v, a, campo: hit[1], score };
  }).filter(Boolean).sort((x, y) => x.score - y.score || x.v.placa.localeCompare(y.v.placa)).slice(0, 6);
  const elegir = s => { setOpen(false); onOpen(s.v.placa); };
  const marcar = (txt) => { const t = String(txt); const i = norm(t).indexOf(n); if (!n || i < 0) return t; return <>{t.slice(0, i)}<mark className="bg-[#fbe7a8] text-black rounded px-0.5">{t.slice(i, i + n.length)}</mark>{t.slice(i + n.length)}</>; };
  return (
    <div className="relative">
      <div className="relative">
        <Search className="w-5 h-5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input value={q} onChange={e => { setQ(e.target.value); setOpen(true); setIdx(0); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (open && sug.length) setOpen(false); else if (q) setQ(''); else if (!autoFocus) e.target.blur(); else e.target.dispatchEvent(new CustomEvent('pj-cerrar', { bubbles: true })); return; } if (!sug.length) return; if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((idx + 1) % sug.length); } if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((idx - 1 + sug.length) % sug.length); } if (e.key === 'Enter') { e.preventDefault(); elegir(sug[idx]); } }}
          autoFocus={autoFocus} data-buscador="vehiculos" autoComplete="off"
          placeholder="Placa, conductor o modelo…" aria-label="Buscar vehículo" role="combobox" aria-expanded={open && sug.length > 0} className={inputCls + ' pl-10 pr-10'} />
        {q ? <button onClick={() => setQ('')} aria-label="Limpiar búsqueda" className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center"><X className="w-5 h-5 text-slate-500" /></button>
          : <kbd className="kh absolute right-3 top-1/2 -translate-y-1/2" title="Atajo: / o Ctrl + K (pulse ? para ver todos los atajos)">/</kbd>}
      </div>
      {open && sug.length > 0 && (
        <ul role="listbox" className="absolute z-30 left-0 right-0 mt-1 bg-white rounded-xl border-2 border-black shadow-xl overflow-hidden">
          {sug.map((s, i) => (
            <li key={s.v.placa} role="option" aria-selected={i === idx}>
              <button onMouseDown={e => e.preventDefault()} onClick={() => elegir(s)} onMouseEnter={() => setIdx(i)} className={`w-full text-left px-3 py-2 flex items-center gap-3 min-h-[56px] ${i === idx ? 'bg-[#fbf3df]' : ''}`}>
                <EstadoIcon estado={s.a.estadoGeneral} className="w-5 h-5 shrink-0" />
                <span className="font-display font-extrabold tracking-wider nowrap">{marcar(s.v.placa)}</span>
                <span className="flex-1 text-sm text-slate-700 truncate">{marcar(s.v.conductor)} · {marcar(`${s.v.marca} ${s.v.modelo}`)}</span>
                <span className="text-[11px] text-slate-500">{s.campo}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Gastos de mantenimiento por unidad (14 dic 2026) ---------- */
// Solo mantenimiento aprobado/registrado (los presupuestos pendientes se muestran aparte, sin sumar). Periodo: mes, mes pasado, mes elegido o todo.
const mesPrevio = mk => { const [y, m] = mk.split('-').map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const mesTxt = mk => { const [y, m] = mk.split('-').map(Number); return `${MESES_C[m - 1]} ${y}`; };
const gastoDetalle = r => { const p = (r.pieza || '').trim(), d = (r.descripcion || '').trim(); const base = p + (r.posicion ? ` (${r.posicion})` : ''); return d && norm(d) !== norm(p) ? (base ? `${base}: ${d.startsWith(p) ? d.slice(p.length).replace(/^[\s\n:·-]+/, '') || d : d}` : d) : base || 'Sin detalle'; };
const gastosDeUnidad = (a, mk) => {
  const en = r => !mk || monthKey(r.fecha) === mk;
  const m = a.recs.filter(r => r.tipo === 'mantenimiento' && en(r));
  const items = m.filter(r => ['registrado', 'aprobado'].includes(r.estado)).sort((x, y) => new Date(y.fecha) - new Date(x.fecha));
  const pend = m.filter(r => r.estado === 'pendiente');
  const total = items.reduce((s, r) => s + (Number(r.costo) || 0), 0);
  const cats = {}; items.forEach(r => { const c = r.categoria || 'Sin categoría'; (cats[c] = cats[c] || { items: [], total: 0 }).items.push(r); cats[c].total += Number(r.costo) || 0; });
  return { items, pend, total, cats: Object.entries(cats).sort((x, y) => y[1].total - x[1].total) };
};
async function crearExcelGastos(filas, periodoTxt, conAnterior) {
  const ExcelJS = await cargarExcelJS();
  const wb = new ExcelJS.Workbook(); wb.creator = 'Pajor SAC'; wb.created = new Date();
  const borde = { style: 'thin', color: { argb: XC.borde } };
  const hoja = (nombre, titulo, cols, rows, totCols, nota) => {
    const ws = wb.addWorksheet(nombre, { views: [{ state: 'frozen', ySplit: 4 }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
    ws.columns = cols.map(c => ({ width: c.w || 14 })); const n = cols.length;
    ws.mergeCells(1, 1, 1, n); ws.mergeCells(2, 1, 2, n);
    const t = ws.getCell(1, 1); t.value = 'PAJOR SAC  ·  ' + titulo; t.font = { bold: true, size: 15, color: { argb: XC.oro } }; t.alignment = { vertical: 'middle', indent: 1 };
    for (let i = 1; i <= n; i++) ws.getCell(1, i).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } };
    ws.getRow(1).height = 34;
    const s2 = ws.getCell(2, 1); s2.value = `${nota || 'Periodo: ' + periodoTxt}  ·  Solo mantenimiento (registrado o aprobado; los presupuestos por aprobar no suman)  ·  Generado el ${fLarga(Date.now())}`; s2.font = { italic: true, size: 10, color: { argb: 'FF52525B' } };
    ws.getRow(3).height = 6;
    const hr = ws.getRow(4); hr.height = 30;
    cols.forEach((c, i) => { const cell = hr.getCell(i + 1); cell.value = c.h; cell.font = { bold: true, color: { argb: XC.oro } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true }; });
    rows.forEach((v, ri) => { const row = ws.getRow(5 + ri); cols.forEach((c, ci) => { const cell = row.getCell(ci + 1); cell.value = v[ci] == null ? null : v[ci]; if (c.fmt) cell.numFmt = c.fmt; cell.alignment = { vertical: 'top', horizontal: c.num ? 'right' : 'left', wrapText: !!c.wrap }; cell.border = { bottom: borde }; if (ri % 2 === 1) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.gris } }; }); });
    if (rows.length) ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4 + rows.length, column: n } };
    const r = ws.getRow(5 + rows.length); r.getCell(1).value = rows.length ? 'TOTAL (filas visibles)' : 'Sin registros en este periodo';
    if (rows.length) totCols.forEach(ci => { const L = ws.getColumn(ci + 1).letter; r.getCell(ci + 1).value = { formula: `SUBTOTAL(9,${L}5:${L}${4 + rows.length})` }; r.getCell(ci + 1).numFmt = F.sol; });
    for (let i = 1; i <= n; i++) { const cell = r.getCell(i); cell.font = { bold: true, color: { argb: XC.oro } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; }
    return ws;
  };
  // 1) Detalle: TODO el historial, con Año y Mes para filtrar por fechas; producto y servicio por separado (vacío si no aplica)
  const prodDe = r => ['producto', 'ambos'].includes(r.costoTipo) ? Number(r.costoProducto) || 0 : null;
  const servDe = r => ['servicio', 'ambos'].includes(r.costoTipo) ? Number(r.costoServicio) || 0 : null;
  const mesCol = f => { const d = new Date(f); return `${String(d.getMonth() + 1).padStart(2, '0')} - ${MESES_C[d.getMonth()]}`; };
  const hist = filas.flatMap(({ v, h }) => h.items.map(r => ({ v, r }))).sort((x, y) => new Date(y.r.fecha) - new Date(x.r.fecha) || x.v.placa.localeCompare(y.v.placa));
  const dws = hoja('Detalle', 'Detalle de cada gasto de mantenimiento (todo el historial)', [{ h: 'Placa', w: 11 }, { h: 'Vehículo', w: 18 }, { h: 'Conductor en ese momento', w: 24 }, { h: 'Año', w: 8, num: 1 }, { h: 'Mes', w: 14 }, { h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Categoría', w: 20 }, { h: 'Qué se hizo', w: 44, wrap: 1 }, { h: 'Taller', w: 18 }, { h: 'KM', w: 10, num: 1, fmt: F.num }, { h: 'Tipo de costo', w: 18 }, { h: 'Producto / repuesto', w: 14, num: 1, fmt: F.sol }, { h: 'Servicio (mano de obra)', w: 14, num: 1, fmt: F.sol }, { h: 'Costo total', w: 14, num: 1, fmt: F.sol }, { h: 'Registrado por', w: 16 }],
    hist.map(({ v, r }) => [v.placa, `${v.marca || ''} ${v.modelo || ''}`.trim(), r.conductor || '', new Date(r.fecha).getFullYear(), mesCol(r.fecha), xd(r.fecha), r.categoria || 'Sin categoría', gastoDetalle(r), r.taller || '', typeof r.km === 'number' ? r.km : null, costoTipoTxt(r), prodDe(r), servDe(r), Number(r.costo) || 0, aUsuario(r.registradoPor || '')]), [11, 12, 13]);
  dws.getCell(2, 1).value = `Todo el historial de mantenimiento (registrado o aprobado)  ·  Use las flechas de Año, Mes, Fecha, Placa o Categoría para filtrar  ·  Producto y servicio vacíos = no aplica o registro antiguo sin desglose  ·  Generado el ${fLarga(Date.now())}`;
  const pend = filas.flatMap(({ v, h }) => h.pend.map(r => [v.placa, xd(r.fecha), r.categoria || '', gastoDetalle(r), r.taller || '', Number(r.costo) || 0]));
  if (pend.length) hoja('Por aprobar', 'Presupuestos por aprobar (no suman)', [{ h: 'Placa', w: 11 }, { h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Categoría', w: 20 }, { h: 'Qué se hará', w: 44, wrap: 1 }, { h: 'Taller', w: 18 }, { h: 'Monto', w: 14, num: 1, fmt: F.sol }], pend, [5], 'Todos los presupuestos pendientes');
  return wb.xlsx.writeBuffer();
}
function GastosTab({ db, data, onOpen, toast }) {
  const hoy = monthKey(Date.now());
  const [per, setPer] = useState('mes'); const [mesSel, setMesSel] = useState(mesPrevio(mesPrevio(hoy))); const [q, setQ] = useState(''); const [abierta, setAbierta] = useState(null); const [busy, setBusy] = useState('');
  const mk = per === 'mes' ? hoy : per === 'ant' ? mesPrevio(hoy) : per === 'elegir' ? mesSel : null;
  const periodoTxt = mk ? mesTxt(mk) : 'Todo el historial';
  const filas = useMemo(() => data.map(({ v, a }) => { const g = gastosDeUnidad(a, mk); return { v, a, g, h: mk ? gastosDeUnidad(a, null) : g, ant: mk ? gastosDeUnidad(a, mesPrevio(mk)).total : null }; }), [data, mk]);
  const total = filas.reduce((s, f) => s + f.g.total, 0), totalAnt = mk ? filas.reduce((s, f) => s + f.ant, 0) : null;
  const conGasto = filas.filter(f => f.g.items.length || f.g.pend.length).sort((x, y) => y.g.total - x.g.total || x.v.placa.localeCompare(y.v.placa));
  const vis = conGasto.filter(f => coincideUnidad(f.v, q));
  const sinGasto = filas.length - conGasto.length;
  const maxG = Math.max(1, ...conGasto.map(f => f.g.total));
  const descargar = async (lista, quien) => {
    if (busy) return; setBusy(quien);
    try { const buf = await crearExcelGastos(lista, periodoTxt, !!mk); const nombre = `Pajor_Gastos_${lista.length === 1 ? lista[0].v.placa + '_' : ''}historial_${dayKey(Date.now())}.xlsx`;
      if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); toast('Excel descargado');
    } catch (e) { toast('No se pudo generar el Excel. Revise su conexión.'); } finally { setBusy(''); }
  };
  const dif = (a, b) => { if (b == null) return null; const d = a - b; return d === 0 ? 'igual que el mes anterior' : `${d > 0 ? '+' : '−'}${soles(Math.abs(d))} vs. mes anterior (${soles(b)})`; };
  const PER = [['mes', 'Este mes'], ['ant', 'Mes pasado'], ['elegir', 'Elegir mes'], ['todo', 'Todo']];
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-2 flex-wrap"><h2 className="font-display font-extrabold text-xl flex items-center gap-2"><Wallet className="w-6 h-6 text-[#a87a1c]" />Gasto de mantenimiento por unidad</h2>
        <button onClick={() => descargar(filas.filter(f => f.h.items.length || f.h.pend.length), 'todas')} disabled={!!busy || !filas.some(f => f.h.items.length || f.h.pend.length)} className="min-h-[44px] px-3 rounded-xl bg-white border-2 border-slate-300 text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50"><FileSpreadsheet className="w-5 h-5 text-emerald-700" />{busy === 'todas' ? 'Generando…' : 'Excel de todas las unidades (todo el historial)'}</button></div>
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-3 space-y-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Periodo">
          {PER.map(([k, l]) => <button key={k} onClick={() => { setPer(k); setAbierta(null); }} aria-pressed={per === k} className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold border-2 ${per === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300 text-slate-700'}`}>{l}</button>)}
          {per === 'elegir' && <input type="month" aria-label="Mes" value={mesSel} max={hoy} onChange={e => e.target.value && setMesSel(e.target.value)} className={inputCls + ' !w-auto'} />}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1"><p className="text-sm text-slate-600">Total {mk ? 'de ' : ''}<b className={mk ? "capitalize" : ""}>{periodoTxt}</b>: <b className="font-display font-extrabold text-xl text-black nowrap">{soles(total)}</b></p>{mk && <p className="text-sm text-slate-600">{dif(total, totalAnt)}</p>}</div>
        <div className="max-w-xl"><FiltroUnidades nombre="gastos" q={q} setQ={setQ} vehiculos={conGasto.map(f => f.v)} /></div>
      </div>
      {conGasto.length === 0 && <p className="text-slate-500 bg-white rounded-xl p-4 border text-center">No hay gastos de mantenimiento en {periodoTxt}.</p>}
      {conGasto.length > 0 && vis.length === 0 && <p className="text-slate-500 bg-white rounded-xl p-4 border text-center">Ninguna unidad con gastos coincide con la búsqueda.</p>}
      <div className="space-y-2">
        {vis.map(({ v, g, h, ant }) => { const open = abierta === v.placa || (vis.length === 1 && abierta !== '-' + v.placa); const pendT = g.pend.reduce((s, r) => s + (Number(r.costo) || 0), 0); return (
          <div key={v.placa} className={`bg-white rounded-2xl border-2 min-w-0 overflow-hidden ${open ? 'border-black' : 'border-slate-200'}`}>
            <button onClick={() => setAbierta(open ? '-' + v.placa : v.placa)} aria-expanded={open} className="w-full text-left p-3">
              <div className="flex justify-between gap-2 items-baseline"><span className="font-bold min-w-0 break-words">{v.placa} <span className="font-normal text-slate-600 text-sm">{v.marca} {v.modelo}{v.conductor ? ' · ' + v.conductor : ''}</span></span><span className="font-display font-extrabold nowrap text-lg shrink-0">{soles(g.total)}</span></div>
              <div className="h-3 rounded-full bg-slate-100 overflow-hidden mt-1"><div className="h-full bg-[#c9962b]" style={{ width: (g.total / maxG * 100) + '%' }} /></div>
              <p className="text-xs text-slate-600 mt-1">{g.items.length} {g.items.length === 1 ? 'trabajo' : 'trabajos'}{g.cats.length ? ' · ' + g.cats.slice(0, 3).map(([c, x]) => `${c} ${soles(x.total)}`).join(' · ') + (g.cats.length > 3 ? ' · …' : '') : ''}{mk ? ' · ' + dif(g.total, ant) : ''}{g.pend.length ? ` · por aprobar ${soles(pendT)} (no suma)` : ''}</p>
              <p className="text-xs font-semibold text-[#a87a1c] mt-1">{open ? 'Ocultar detalle ▲' : 'Ver detalle ▼'}</p>
            </button>
            {open && <div className="border-t-2 border-slate-100 p-3 space-y-3">
              {g.cats.map(([c, x]) => <div key={c}>
                <div className="flex justify-between gap-2 bg-slate-100 rounded-lg px-2 py-1"><p className="font-bold text-sm min-w-0 break-words">{c} <span className="font-normal text-slate-600">({x.items.length})</span></p><p className="font-bold text-sm nowrap shrink-0">{soles(x.total)}</p></div>
                <ul className="divide-y divide-slate-100">{x.items.map(r => <li key={r.id} className="py-2 flex gap-3 justify-between text-sm">
                  <div className="min-w-0 break-words"><p className="font-semibold whitespace-pre-line">{gastoDetalle(r)}</p><p className="text-xs text-slate-600">{fCorta(r.fecha)}{r.taller ? ' · ' + r.taller : ''}{typeof r.km === 'number' ? ' · ' + fmt(r.km) + ' km' : ''} · {r.costoTipo === 'ambos' ? `producto ${soles(r.costoProducto)} + servicio ${soles(r.costoServicio)}` : costoTipoTxt(r)}{r.registradoPor ? ' · registró ' + aUsuario(r.registradoPor) : ''}{regTxt(r)}</p></div>
                  <p className="font-bold nowrap shrink-0">{soles(r.costo)}</p></li>)}</ul>
              </div>)}
              {g.items.length === 0 && <p className="text-sm text-slate-500">Sin gastos registrados en este periodo.</p>}
              {g.pend.length > 0 && <div className="rounded-xl bg-amber-50 border border-amber-300 p-2"><p className="text-sm font-bold text-amber-900">Por aprobar (no suma al total)</p>{g.pend.map(r => <p key={r.id} className="text-sm text-amber-900 flex justify-between gap-2"><span>{fCorta(r.fecha)} · {gastoDetalle(r)}{r.taller ? ' · ' + r.taller : ''}</span><b className="nowrap">{soles(r.costo)}</b></p>)}</div>}
              <div className="flex flex-wrap gap-2">
                <button onClick={() => descargar([{ v, g, h, ant }], v.placa)} disabled={!!busy} className="min-h-[44px] px-3 rounded-xl bg-black text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-50"><FileSpreadsheet className="w-5 h-5 text-[#e3b54a]" />{busy === v.placa ? 'Generando…' : `Excel de ${v.placa} (todo su historial)`}</button>
                <button onClick={() => onOpen(v.placa, 'gastos')} className="min-h-[44px] px-3 rounded-xl bg-white border-2 border-slate-300 text-sm font-semibold">Abrir ficha</button>
              </div>
            </div>}
          </div>); })}
      </div>
      {sinGasto > 0 && <p className="text-xs text-slate-500 text-center">{sinGasto} {sinGasto === 1 ? 'unidad' : 'unidades'} sin gastos de mantenimiento en {periodoTxt}.</p>}
    </section>
  );
}
/* Buscador con sugerencias que filtra una lista por unidad (Gastos, Presupuestos) */
function FiltroUnidades({ vehiculos, q, setQ, nombre, placeholder }) {
  const [open, setOpen] = useState(false); const [idx, setIdx] = useState(0);
  const n = norm(q).replace(/[-\s]/g, '').trim();
  const sug = !n ? [] : vehiculos.map(v => { const pl = norm(v.placa).replace(/-/g, ''); const otros = [v.conductor, `${v.marca || ''} ${v.modelo || ''}`, v.propietario].map(t => norm(t || '').replace(/\s/g, '')); const p = pl.startsWith(n) ? 0 : pl.includes(n) ? 1 : otros.some(t => t.includes(n)) ? 2 : -1; return { v, p }; })
    .filter(x => x.p >= 0).sort((x, y) => x.p - y.p || x.v.placa.localeCompare(y.v.placa)).slice(0, 6).map(x => x.v);
  const elegir = v => { setQ(v.placa); setOpen(false); };
  return (
    <div className="relative">
      <div className="relative"><Search className="w-5 h-5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input value={q} data-buscador={nombre} autoComplete="off" role="combobox" aria-expanded={open && sug.length > 0} aria-label={'Buscar en ' + nombre} placeholder={placeholder || 'Buscar placa, conductor o modelo…'} className={inputCls + ' pl-10 pr-10'}
          onChange={e => { setQ(e.target.value); setOpen(true); setIdx(0); }} onFocus={() => setOpen(true)} onBlur={e => { const el = e.target; setTimeout(() => { if (document.activeElement !== el) setOpen(false); }, 150); }}
          onKeyDown={e => { const k = sug.length; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (open && k && norm(q).replace(/-/g, '') !== norm(sug[0].placa).replace(/-/g, '')) setOpen(false); else if (q) setQ(''); else e.target.blur(); return; } if (!k) return; if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setIdx((idx + 1) % k); } if (e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); setIdx((idx - 1 + k) % k); } if (e.key === 'Enter') { e.preventDefault(); elegir(sug[Math.min(idx, k - 1)]); } }} />
        {q ? <button type="button" onClick={() => setQ('')} aria-label="Limpiar búsqueda" className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center"><X className="w-5 h-5 text-slate-500" /></button> : <kbd className="kh absolute right-3 top-1/2 -translate-y-1/2" title="Atajo: / o Ctrl + K">/</kbd>}
      </div>
      {open && sug.length > 0 && !(sug.length === 1 && sug[0].placa === q) && <ul role="listbox" className="absolute z-30 left-0 right-0 mt-1 bg-white rounded-xl border-2 border-black shadow-xl overflow-hidden">
        {sug.map((v, i) => <li key={v.placa} role="option" aria-selected={i === idx}><button type="button" onMouseDown={e => e.preventDefault()} onMouseEnter={() => setIdx(i)} onClick={() => elegir(v)} className={`w-full text-left px-3 py-2 min-h-[48px] flex items-center gap-2 border-b border-slate-100 ${i === idx ? 'bg-[#fbf3df]' : ''}`}><Plate placa={v.placa} /><span className="text-sm truncate"><b className="font-semibold">{v.conductor || 'Sin conductor'}</b><span className="text-slate-600 ml-3">{`${v.marca || ''} ${v.modelo || ''}`.trim()}</span></span></button></li>)}
      </ul>}
    </div>
  );
}
const coincideUnidad = (v, q) => { const n = norm(q).replace(/[-\s]/g, '').trim(); return !n || [v.placa, v.conductor, v.propietario, `${v.marca} ${v.modelo}`].some(t => norm(t || '').replace(/[-\s]/g, '').includes(n)); };
const TABS_PANEL = [['inicio', 'Inicio', ShieldAlert], ['vehiculos', 'Vehículos', Car], ['conductores', 'Conductores', Users], ['cobranzas', 'Cobranzas', Banknote], ['presupuestos', 'Presupuestos', FileText], ['gastos', 'Gastos', Wallet], ['mas', 'Más', Settings2]];
/* Una sola página: Conductores y Cobranzas son pestañas del menú; adentro usan el módulo de cobranzas, sin menú propio. */
const COB_SUB = [['cobranza', 'Planilla', ListChecks], ['deudores', 'Deudores', AlertTriangle], ['pagos', 'Pagos', Landmark], ['panel', 'Reportes', BarChart3]];
const COB_EXTRA = { ajustes: 'Ajustes de Cobranzas', guia: 'Guía de Cobranzas' };

/* ---------- Cobranzas (paso 4a, 16 dic 2026) ----------
   El módulo vive en /cobranzas.html y se abre dentro de esta pestaña. Esta página le pasa lo que lee de la base (contratos y vehículos)
   en window.__COB_BASE, y guarda lo que el módulo cambie: cada pago, deuda, cuenta y línea del historial es una fila propia de la tabla
   "cobranzas" (dos personas a la vez no se pisan; la base no deja borrar pagos ni cuentas). Lo guardado aparte de los contratos firmados
   (día libre, nacimiento, celular nuevo y renta nueva: filas ctr:) se une aquí a cada contrato; esas filas no se le pasan al módulo.
   Mientras se prueba (hasta el inicio oficial), solo la ve Jefferson y solo en la base del Sr. Oscar. */
const cobVisible = email => BASE_ID === 'oscar' && /^jefferson@/i.test(email || '');
async function leerTodo(q) { const out = []; for (let i = 0; ; i += 1000) { const { data, error } = await q().range(i, i + 999); if (error) throw error; out.push(...(data || [])); if (!data || data.length < 1000) return out; } }
/* ---------- Kardex del almacén (paso 1, 28 dic 2026) ----------
   El almacén es del Sr. Minaya: vive solo en su base (tablas kardex_*). Paso 1: productos y conteo inicial. Paso 2: compras y devoluciones al proveedor (KdxCompra). Paso 3: salidas (KdxSalida), que crean solas el mantenimiento del auto. Paso 4: avisos y reportes (KdxReportes). Paso 5: conteo mensual (KdxConteo).
   El conteo se guarda solo con la función kardex_contar de la base: corregirlo pide motivo y el anterior queda anulado, no borrado.
   Mientras se prueba, solo lo ve Jefferson. */
const kdxVisible = email => BASE_ID === 'minaya' && /^jefferson@/i.test(email || '');
const KDX_MEDIDAS = ['unidad', 'galón', 'litro', 'balde', 'lata', 'botella', 'juego', 'par', 'metro', 'kilo'];
const kdxNum = (t, d = 3) => { const s = String(t == null ? '' : t).trim().replace(',', '.'); return /^\d+(\.\d+)?$/.test(s) && (s.split('.')[1] || '').length <= d ? Number(s) : null; };
const kdxCant = (n, m) => `${Number(n).toLocaleString('es-PE', { maximumFractionDigits: 3 })} ${!m || Number(n) === 1 ? m || '' : m === 'galón' ? 'galones' : /[aeiou]$/.test(m) ? m + 's' : m + 'es'}`.trim();
const kdxError = e => { const m = String((e && e.message) || ''); return /fetch|network|Load failed/i.test(m) ? 'Sin conexión: no se guardó. Vuelva a intentar cuando tenga señal.' : /duplicate|23505/.test(m + (e && e.code)) ? 'Ese código ya se usó. Vuelva a intentar.' : m || 'No se pudo guardar.'; };
// Productos parecidos aunque haya errores de tipeo (28 dic 2026): solo avisa, nunca impide crear. Los números (medidas, modelos) deben coincidir.
const kdxPalabras = t => norm(t).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(w => w && !['de', 'del', 'la', 'el', 'para', 'con', 'y'].includes(w));
const kdxLetras = (a, b, max) => { // letras distintas entre dos palabras (cambiar dos seguidas cuenta como una); corta al pasar de max
  if (Math.abs(a.length - b.length) > max) return max + 1; let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (p2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); } p2 = p; p = c; }
  return p[b.length];
};
const kdxPalabraIgual = (a, b) => { if (a === b) return 1; if (/\d/.test(a) || /\d/.test(b)) return a.length > 2 && b.length > 2 && (a.includes(b) || b.includes(a)) ? .9 : 0; const c = Math.min(a.length, b.length); if (c >= 3 && (b.startsWith(a) || (a.startsWith(b) && b.length >= a.length * .7))) return .9; return c >= 4 && kdxLetras(a, b, c >= 7 ? 2 : 1) <= (c >= 7 ? 2 : 1) ? .8 : 0; };
function kdxParecidos(texto, prods, n = 5) {
  const q = kdxPalabras(texto); if (q.join('').length < 3) return []; // hace falta la mitad de las palabras
  return prods.map(p => { const w = kdxPalabras(`${p.nombre} ${p.marca || ''} ${p.codigo}`); const pesos = q.map(a => Math.max(0, ...w.map(b => kdxPalabraIgual(a, b)))); return { p, nota: pesos.reduce((s, x) => s + x, 0) / q.length + (pesos[0] ? .05 : 0) - Math.max(0, w.length - q.length) * .002 }; })
    .filter(x => x.nota >= .5).sort((a, b) => b.nota - a.nota || (b.p.activo - a.p.activo) || a.p.codigo.localeCompare(b.p.codigo)).slice(0, n).map(x => x.p);
}
const KDX_COLS = 'codigo,nombre,categoria,marca,proveedor,medida,minimo,maximo,costo_ref,costo_ref_fecha,nota,activo';
function Kardex({ toast, db }) {
  const [prods, setProds] = useState(null); const [ini, setIni] = useState({}); const [err, setErr] = useState('');
  const [q, setQ] = useState(''); const [cat, setCat] = useState(''); const [fil, setFil] = useState('todos'); const [tope, setTope] = useState(60); const [abierto, setAbierto] = useState(null);
  const [saldos, setSaldos] = useState({}); const [compras, setCompras] = useState([]); const [vista, setVista] = useState('productos'); const [comprar, setComprar] = useState(null); const [verC, setVerC] = useState(null);
  const [salidas, setSalidas] = useState([]); const [sacar, setSacar] = useState(null); const [verS, setVerS] = useState(null); const [envio, setEnvio] = useState(''); const [rep, setRep] = useState('comprar'); const [cierres, setCierres] = useState([]); const [verM, setVerM] = useState(null); const [repProd, setRepProd] = useState(''); const [conteos, setConteos] = useState([]); const [ajustes, setAjustes] = useState([]); const [verK, setVerK] = useState(null); const intento = useRef('');
  const leer = async () => {
    try {
      const [p, m, s, c, sa, ci, co, aj] = await Promise.all([leerTodo(() => sb.from('kardex_productos').select(KDX_COLS).order('codigo')), leerTodo(() => sb.from('kardex_movimientos').select('id,codigo,cantidad,costo,fecha,por,datos').eq('tipo', 'inicial').is('anulado', null).order('codigo')),
        leerTodo(() => sb.from('kardex_saldos').select('*').order('codigo')), leerTodo(() => sb.from('kardex_compras').select('*').order('n', { ascending: false })), leerTodo(() => sb.from('kardex_salidas').select('*').order('n', { ascending: false })), leerTodo(() => sb.from('kardex_cierres').select('*').order('n', { ascending: false })),
        leerTodo(() => sb.from('kardex_conteos').select('*').order('n', { ascending: false })), leerTodo(() => sb.from('kardex_movimientos').select('id,n,orden,codigo,cantidad,costo,valor,fecha,creado,datos,conteo').eq('tipo', 'ajuste').is('anulado', null).order('n'))]);
      setConteos(co); setAjustes(aj); setCierres(ci); setSalidas(sa); setSaldos(Object.fromEntries(s.map(x => [x.codigo, x]))); setCompras(c);
      setIni(Object.fromEntries(m.map(x => [x.codigo, x]))); setProds(p); setErr('');
    } catch (e) { setErr(kdxError(e)); }
  };
  useEffect(() => { leer(); }, []);
  // Autos del Sr. Oscar: su mantenimiento se envía a su base apenas se guarda; si no hay señal, se reintenta al volver a entrar
  const porEnviar = useMemo(() => salidas.filter(kdxPorEnviar), [salidas]);
  const enviar = async fuerza => {
    const k = porEnviar.map(x => x.id + x.version).join(); if (!k || (!fuerza && intento.current === k)) return; intento.current = k; setEnvio('enviando');
    try { const { res } = await kdxTaller({ accion: 'enviar', ids: porEnviar.map(x => x.id) }); setEnvio((res.find(x => !x.ok) || {}).error || ''); } catch (e) { setEnvio(kdxError(e).replace('no se guardó', 'no se envió')); }
    try { setSalidas(await leerTodo(() => sb.from('kardex_salidas').select('*').order('n', { ascending: false }))); } catch (e) {}
  };
  useEffect(() => { enviar(); }, [porEnviar]);
  useEffect(() => { setTope(60); }, [q, cat, fil]);
  const act = useMemo(() => (prods || []).filter(p => p.activo), [prods]); const porComprar = useMemo(() => kdxPorComprar(prods || [], ini, saldos).length, [prods, ini, saldos]);
  const cats = useMemo(() => [...new Set((prods || []).map(p => p.categoria))].sort((a, b) => a.localeCompare(b, 'es')), [prods]);
  if (err && !prods) return <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"><p className="font-semibold text-red-800">{err}</p><Btn variant="ghost" onClick={leer}>Volver a intentar</Btn></section>;
  if (!prods) return <p className="text-slate-600">Cargando el almacén…</p>;
  const FIL = [['todos', 'Todos', () => true], ['falta', 'Por contar', p => !ini[p.codigo]], ['listo', 'Contados', p => !!ini[p.codigo]], ['medida', 'Falta medida', p => !p.medida], ...(fil === 'nota' || act.some(p => p.nota) ? [['nota', 'Por revisar', p => !!p.nota]] : [])];
  const pal = norm(q).split(/\s+/).filter(Boolean); const base = fil === 'retirados' ? prods.filter(p => !p.activo) : act.filter(FIL.find(f => f[0] === fil)[2]);
  const lista = base.filter(p => (!cat || p.categoria === cat) && (!pal.length || pal.every(w => norm(`${p.codigo} ${p.nombre} ${p.marca || ''} ${p.proveedor || ''}`).includes(w))));
  const quizas = !lista.length && pal.length ? kdxParecidos(q, prods) : []; const cont = act.filter(p => ini[p.codigo]); const valor = act.reduce((s, p) => s + Number((saldos[p.codigo] || {}).valor || 0), 0); const compra = verC && compras.find(c => c.id === verC); const ret = prods.length - act.length;
  const enCurso = kdxAbierto(conteos), toca = kdxTocaContar(conteos, ini);
  const sel = abierto && !['nuevo', 'lote'].includes(abierto) ? prods.find(p => p.codigo === abierto) : null;
  return (
    <div data-t="kardex" className="space-y-4">
      <div className="flex items-center justify-between gap-2"><h2 className="font-display font-extrabold text-xl flex items-center gap-2"><HardDrive className="w-6 h-6 text-[#a87a1c]" />Kardex del almacén</h2>
        {vista === 'salidas' ? <button onClick={() => setSacar('nueva')} data-t="kdx-sacar" className="min-h-[44px] px-3 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1 shrink-0"><Plus className="w-4 h-4" />Salida</button> : vista === 'reportes' || vista === 'conteo' ? null : vista === 'compras' ? <button onClick={() => setComprar('nueva')} data-t="kdx-comprar" className="min-h-[44px] px-3 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1 shrink-0"><Plus className="w-4 h-4" />Compra</button> : <div className="flex gap-2 shrink-0"><button onClick={() => setAbierto('lote')} aria-label="Cargar inventario desde Excel" title="Cargar inventario desde Excel" className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white border border-slate-300 hover:border-slate-500 font-semibold text-sm inline-flex items-center justify-center gap-1"><FileSpreadsheet className="w-5 h-5 text-slate-600" /><span className="hidden sm:inline">Cargar Excel</span></button>
          <button onClick={() => setAbierto('nuevo')} className="min-h-[44px] px-3 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><Plus className="w-4 h-4" />Agregar</button></div>}</div>
      <p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900">En prueba. Ya se registran productos, conteo inicial, compras y salidas, y hay reportes y conteo mensual.</p>
      {porEnviar.length > 0 && envio !== 'enviando' && <div data-t="kdx-porenviar" className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900 flex items-center justify-between gap-3"><p>{porEnviar.length === 1 ? '1 salida todavía no llega' : `${porEnviar.length} salidas todavía no llegan`} a la base del Sr. Oscar. El almacén sí está al día.{envio ? ` ${envio}` : ''}</p><button onClick={() => enviar(true)} className="min-h-[44px] underline font-semibold shrink-0">Reintentar</button></div>}
      {vista !== 'reportes' && porComprar > 0 && <button data-t="kdx-aviso" onClick={() => { setRep('comprar'); setVista('reportes'); }} className="w-full text-left min-h-[48px] text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900 flex items-center justify-between gap-3"><span><b>{fmt(porComprar)}</b> {porComprar === 1 ? 'producto llegó' : 'productos llegaron'} a su mínimo.</span><span className="underline font-semibold shrink-0">Ver lista de compra</span></button>}
      {vista !== 'conteo' && (enCurso || toca) && <button data-t="kdx-toca" onClick={() => setVista('conteo')} className="w-full text-left min-h-[48px] text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900 flex items-center justify-between gap-3"><span>{enCurso ? <>Conteo en curso: <b>{fmt(Object.values(enCurso.items).filter(kdxMovido).length)}</b> de {fmt(Object.keys(enCurso.items).length)}.</> : toca}</span><span className="underline font-semibold shrink-0">{enCurso ? 'Seguir' : 'Ir a contar'}</span></button>}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-2">{[['productos', 'Productos'], ['compras', 'Compras'], ['salidas', 'Salidas'], ['reportes', 'Reportes'], ['conteo', 'Conteo']].map(([k, l]) => <button key={k} data-t={'kdx-v-' + k} aria-pressed={vista === k} onClick={() => setVista(k)} className={`min-h-[48px] px-1 text-sm sm:text-base rounded-xl font-semibold border-2 ${vista === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
      {vista === 'compras' && <KdxCompras compras={compras} onAbrir={setVerC} onNueva={() => setComprar('nueva')} />}
      {vista === 'salidas' && <KdxSalidas salidas={salidas} onAbrir={setVerS} onNueva={() => setSacar('nueva')} />}
      {vista === 'reportes' && <KdxReportes db={db} cierres={cierres} onCierre={setVerM} prods={prods} ini={ini} saldos={saldos} compras={compras} salidas={salidas} toast={toast} ver={rep} setVer={setRep} prod={repProd} setProd={setRepProd} onProducto={setAbierto} onCompra={setVerC} onSalida={setVerS} />}
      {vista === 'conteo' && <KdxConteos conteos={conteos} prods={prods} ini={ini} saldos={saldos} salidas={salidas} ajustes={ajustes} toast={toast} onAbrir={setVerK} onListo={leer} />}
      {vista === 'productos' && <>
      <section className="grid grid-cols-3 gap-2" data-t="kdx-resumen">
        {[['Productos', fmt(act.length)], ['Contados', `${fmt(cont.length)} de ${fmt(act.length)}`], ['Valor del almacén', soles(valor)]].map(([t, v]) => <div key={t} className="bg-white rounded-2xl border border-slate-200 p-3"><p className="text-xs text-slate-600">{t}</p><p className="font-bold text-base sm:text-xl break-words">{v}</p></div>)}
      </section>
      <div className="grid sm:grid-cols-[1fr_260px] gap-2">
        <input value={q} onChange={e => setQ(e.target.value)} className={inputCls} placeholder="Buscar por código, nombre o marca" aria-label="Buscar producto" type="search" data-buscador />
        <select value={cat} onChange={e => setCat(e.target.value)} className={inputCls} aria-label="Categoría"><option value="">Todas las categorías</option>{cats.map(c => <option key={c} value={c}>{c}</option>)}</select>
      </div>
      <Deslizable foco={fil} className="flex gap-2 py-1">
        {[...FIL, ...(ret ? [['retirados', 'Retirados']] : [])].map(([k, l, f]) => <button key={k} data-t={'kdx-f-' + k} aria-pressed={fil === k} onClick={() => setFil(k)} className={`shrink-0 min-h-[44px] px-4 rounded-full font-semibold text-sm border-2 ${fil === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l} <span className="opacity-80">{k === 'retirados' ? ret : act.filter(f).length}</span></button>)}
      </Deslizable>
      <ul className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200" data-t="kdx-lista">
        {lista.slice(0, tope).map(p => { const c = ini[p.codigo]; return <li key={p.codigo}><button onClick={() => setAbierto(p.codigo)} data-cod={p.codigo} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50">
          <span className="flex-1 min-w-0"><span className="block font-semibold break-words">{p.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{p.codigo}</span>{p.marca && <span>{p.marca}</span>}<span>{p.categoria}</span></span></span>
          <span className="shrink-0 text-right text-sm">{c ? <b>{kdxCant((saldos[p.codigo] || c).saldo ?? c.cantidad, p.medida)}</b> : <span className="text-slate-600">{p.medida ? 'Sin contar' : 'Falta medida'}</span>}</span><ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button></li>; })}
        {!lista.length && <li className="p-5 text-slate-600">No hay productos con ese filtro.</li>}
        {!lista.length && quizas.length > 0 && <li className="p-3 sm:px-4 text-sm" data-t="kdx-quizas"><p className="text-slate-600">Quizás busca:</p>{quizas.map(p => <button key={p.codigo} onClick={() => setAbierto(p.codigo)} className="block w-full text-left min-h-[44px] underline font-semibold">{p.codigo} {p.nombre}{p.marca ? `, ${p.marca}` : ''}</button>)}</li>}
      </ul>
      {lista.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 120)}>Ver más ({lista.length - tope} restantes)</Btn>}
      </>}
      {compra && !comprar && <KdxVerCompra key={compra.id} c={compra} compras={compras} prods={prods} toast={toast} onClose={() => setVerC(null)} onListo={leer} onAbrir={setVerC} onCorregir={setComprar} />}
      {comprar && <KdxCompra prods={prods} cats={cats} ini={ini} saldos={saldos} compras={compras} corrige={comprar === 'nueva' ? null : comprar} toast={toast} onClose={id => { setComprar(null); if (id) setVerC(comprar === 'nueva' ? null : id); }} onListo={leer} onProducto={r => setProds(l => [...l, r].sort((a, b) => a.codigo.localeCompare(b.codigo)))} />}
      {verM && <KdxCierre key={verM.id || verM.mes} c={verM} cierres={cierres} toast={toast} onClose={() => setVerM(null)} onListo={leer} onSalida={setVerS} />}
      {verS && !sacar && salidas.some(x => x.id === verS) && <KdxVerSalida key={verS} cierres={cierres} c={salidas.find(x => x.id === verS)} salidas={salidas} prods={prods} toast={toast} onClose={() => setVerS(null)} onListo={leer} onAbrir={setVerS} onCorregir={setSacar} />}
      {verK && conteos.some(x => x.id === verK) && <KdxConteo key={verK} c={conteos.find(x => x.id === verK)} prods={prods} ini={ini} saldos={saldos} ajustes={ajustes} toast={toast} onClose={() => setVerK(null)} onListo={leer} />}
      {sacar && <KdxSalida ajustes={ajustes} prods={prods} ini={ini} saldos={saldos} salidas={salidas} db={db} corrige={sacar === 'nueva' ? null : sacar} toast={toast} onClose={id => { setSacar(null); if (id) setVerS(sacar === 'nueva' ? null : id); }} onListo={leer} />}
      {abierto === 'lote' && <KdxLote prods={prods} ini={ini} toast={toast} onClose={() => setAbierto(null)} onListo={leer} />}
      {abierto && (sel || abierto === 'nuevo') && <KdxProducto key={abierto} p={sel} onMovs={() => { setRepProd(sel.codigo); setRep('producto'); setVista('reportes'); setAbierto(null); }} cuenta={sel && ini[sel.codigo]} saldo={sel && saldos[sel.codigo]} prods={prods} cats={cats} toast={toast} onClose={() => setAbierto(null)} onUsar={x => setAbierto(x.codigo)}
        onCuenta={m => { if (ajustes.some(x => x.codigo === m.codigo)) { leer(); return; } const a = ini[m.codigo], s = saldos[m.codigo] || { codigo: m.codigo, saldo: 0, valor: 0 }; const v = x => x ? Number(x.cantidad) * Number(x.costo) : 0; setSaldos({ ...saldos, [m.codigo]: { ...s, saldo: Number(s.saldo) - Number(a ? a.cantidad : 0) + Number(m.cantidad), valor: Number(s.valor) - v(a) + v(m) } }); setIni(x => ({ ...x, [m.codigo]: m })); }} onProducto={r => { setProds(l => l.some(x => x.codigo === r.codigo) ? l.map(x => x.codigo === r.codigo ? r : x) : [...l, r].sort((a, b) => a.codigo.localeCompare(b.codigo))); if (!sel) setAbierto(r.codigo); }} />}
    </div>
  );
}
/* Inventario físico en Excel: se baja la hoja con los productos por contar, se llena y se sube. Sirve cualquier hoja con columnas Código y Cantidad. */
const kdxUn4 = n => Math.round(n * 1e4) / 1e4;
async function kdxPlantilla(lista) {
  const ExcelJS = await cargarExcelJS(); const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Inventario', { views: [{ state: 'frozen', ySplit: 1 }] });
  ws.columns = [['CÓDIGO', 10], ['NOMBRE', 52], ['MARCA', 16], ['MEDIDA', 12], ['CANTIDAD', 12], ['COSTO UNITARIO', 16], ['COSTO TOTAL', 14], ['ÚLTIMA COMPRA (REFERENCIA)', 28]].map(([header, width]) => ({ header, width }));
  ws.getRow(1).font = { bold: true }; lista.forEach(p => ws.addRow([p.codigo, p.nombre, p.marca || '', p.medida || '', null, null, null, p.costo_ref == null ? null : Number(p.costo_ref)])); ws.autoFilter = 'A1:H1';
  return wb.xlsx.writeBuffer();
}
async function kdxLeerExcel(archivo, prods, ini) {
  const ExcelJS = await cargarExcelJS(); const wb = new ExcelJS.Workbook(); try { await wb.xlsx.load(await archivo.arrayBuffer()); } catch (e) { throw new Error('No se pudo leer el archivo. Debe ser un Excel (.xlsx).'); }
  const val = c => { let x = c.value; if (x && typeof x === 'object') x = x.richText ? x.richText.map(t => t.text).join('') : 'result' in x ? x.result : x.text != null ? x.text : null; if (x && typeof x === 'object') return ''; return x == null ? '' : typeof x === 'string' ? x.trim() : x; };
  const num = (x, d) => typeof x === 'number' ? (x >= 0 && isFinite(x) ? x : null) : kdxNum(x, d); const limpio = x => norm(x).replace(/[^a-z]+/g, ' ').trim();
  const QUE = { codigo: /^codigo$/, cantidad: /^(cantidad|conteo|stock)$/, unit: /^costo (unit|unitario)( s)?$/, total: /^costo total( s)?$/, medida: /^medida$/ };
  let hoja = null, col = null, desde = 0;
  wb.eachSheet(ws => { for (let r = 1; !hoja && r <= Math.min(10, ws.rowCount); r++) { const c = {}; ws.getRow(r).eachCell((x, i) => { const t = limpio(val(x)); Object.keys(QUE).forEach(k => { if (!c[k] && QUE[k].test(t)) c[k] = i; }); }); if (c.codigo && c.cantidad) { hoja = ws; col = c; desde = r + 1; } } });
  if (!hoja) throw new Error('No encontré las columnas Código y Cantidad en el Excel.');
  const porCod = Object.fromEntries(prods.map(p => [p.codigo, p])); const veces = {}; const filas = [];
  for (let r = desde; r <= hoja.rowCount; r++) { const f = hoja.getRow(r), de = k => col[k] ? val(f.getCell(col[k])) : ''; const codigo = String(de('codigo')).toUpperCase().replace(/\s+/g, ''); if (!codigo || de('cantidad') === '') continue; veces[codigo] = (veces[codigo] || 0) + 1; filas.push({ r, codigo, cantidad: de('cantidad'), unit: de('unit'), total: de('total'), medida: norm(de('medida')) }); }
  const bien = [], mal = []; let yaContados = 0;
  filas.forEach(f => {
    const p = porCod[f.codigo], no = m => mal.push(`Fila ${f.r}, ${f.codigo}: ${m}`);
    if (!p) return no('ese código no existe'); if (!p.activo) return no('está retirado' + (p.nota ? `. ${p.nota}` : '')); if (veces[f.codigo] > 1) return no('está repetido en el Excel'); if (ini[f.codigo]) { yaContados++; return; }
    const n = num(f.cantidad, 3); if (n == null || n > 1e5) return no('la cantidad no es válida');
    const u = f.unit === '' ? null : num(f.unit, 4), t = f.total === '' ? null : num(f.total, 4); if ((f.unit !== '' && u == null) || (f.total !== '' && t == null)) return no('el costo no es válido');
    if (u != null && t != null && Math.abs(u * n - t) > Math.max(.05, t * .01)) return no('el costo unitario y el total no coinciden');
    let costo = u != null ? u : t != null && n > 0 ? t / n : null, ref = false; if (costo == null && p.costo_ref != null) { costo = Number(p.costo_ref); ref = true; } if (costo == null && n === 0) costo = 0;
    if (costo == null) return no('falta el costo'); const med = p.medida || KDX_MEDIDAS.find(m => norm(m) === f.medida); if (!med) return no('falta la medida (galón, litro, unidad…)');
    bien.push({ codigo: f.codigo, nombre: p.nombre, cantidad: Math.round(n * 1000) / 1000, costo: kdxUn4(costo), medida: med, ref });
  });
  return { hoja: hoja.name, bien, mal, yaContados };
}
function KdxLote({ prods, ini, toast, onClose, onListo }) {
  const [r, setR] = useState(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false);
  const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(/^(ExcelJS|red)$/.test(e && e.message) ? 'No se pudo abrir el lector de Excel. Revise su conexión.' : kdxError(e)); } ocupado.current = false; setBusy(false); };
  const faltan = prods.filter(p => p.activo && !ini[p.codigo]);
  const bajar = () => uno(async () => { const buf = await kdxPlantilla(faltan); const nombre = `Pajor_Inventario_${dayKey(Date.now())}.xlsx`; if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); });
  const subir = e => { const a = e.target.files[0]; e.target.value = ''; if (a) { setR(null); uno(async () => setR(await kdxLeerExcel(a, prods, ini))); } };
  const guardar = () => uno(async () => { const { data, error } = await sb.rpc('kardex_contar_lote', { p_filas: r.bien.map(({ codigo, cantidad, costo, medida }) => ({ codigo, cantidad, costo, medida })) }); if (error) throw error; toast(`Conteo guardado: ${data} productos`); await onListo(); onClose(); });
  const valor = r ? r.bien.reduce((s, f) => s + f.cantidad * f.costo, 0) : 0; const ref = r ? r.bien.filter(f => f.ref).length : 0;
  return (
    <Sheet title="Cargar inventario desde Excel" icon={FileSpreadsheet} onClose={onClose}>
      <div data-t="kdx-lote" className="space-y-4">
        <div className="space-y-2"><p className="text-sm text-slate-700">Baje la hoja con los {fmt(faltan.length)} productos por contar, escriba la cantidad y súbala. El costo puede ser unitario o total. Si lo deja vacío, se usa el de la última compra. Las filas sin cantidad no se cargan.</p>
          <Btn variant="ghost" className="w-full" disabled={busy || !faltan.length} onClick={bajar}><Download className="w-5 h-5" />Bajar hoja de conteo</Btn>
          <label className={`min-h-[52px] px-4 rounded-xl font-semibold flex items-center justify-center gap-2 bg-black text-[#ecc35e] cursor-pointer ${busy ? 'opacity-40' : ''}`}><Upload className="w-5 h-5" />{busy ? 'Espere…' : 'Subir Excel lleno'}<input type="file" accept=".xlsx" className="sr-only" disabled={busy} onChange={subir} data-t="kdx-archivo" /></label></div>
        {r && <div className="space-y-3" data-t="kdx-previa">
          <p className="font-bold">{r.bien.length ? `${fmt(r.bien.length)} ${r.bien.length === 1 ? 'producto listo' : 'productos listos'}, ${soles(valor)}` : 'No hay productos para cargar'}</p>
          {ref > 0 && <p className="text-sm text-slate-700">{fmt(ref)} sin costo en el Excel: se usará el de su última compra.</p>}
          {r.yaContados > 0 && <p className="text-sm text-slate-700">{fmt(r.yaContados)} ya estaban contados y no cambian. Se corrigen uno por uno, con motivo.</p>}
          {r.mal.length > 0 && <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-sm text-amber-900"><p className="font-bold">{fmt(r.mal.length)} {r.mal.length === 1 ? 'fila no se cargará' : 'filas no se cargarán'}</p><ul className="mt-1 max-h-48 overflow-y-auto space-y-1">{r.mal.map((m, i) => <li key={i}>{m}</li>)}</ul></div>}
          {r.bien.length > 0 && <ul className="text-sm divide-y divide-slate-200 max-h-60 overflow-y-auto">{r.bien.map(f => <li key={f.codigo} className="py-2 flex justify-between gap-3"><span className="min-w-0 break-words">{f.codigo} {f.nombre}</span><span className="shrink-0 text-right"><b>{kdxCant(f.cantidad, f.medida)}</b><span className="block text-xs text-slate-600">{soles(f.costo)} c/u</span></span></li>)}</ul>}
          {r.bien.length > 0 && <Btn className="w-full" disabled={busy} onClick={guardar}>{busy ? 'Guardando…' : `Guardar ${fmt(r.bien.length)} ${r.bien.length === 1 ? 'producto' : 'productos'}`}</Btn>}
        </div>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
      </div>
    </Sheet>
  );
}
/* Kardex, paso 2 (28 dic 2026): compras y devoluciones al proveedor. Se guardan solo con funciones de la base (kardex_compra_guardar, kardex_compra_anular, kardex_devolver):
   corregir anula la anterior y guarda la nueva; nada se borra. El costo del almacén es promedio: valor / saldo. */
const KDX_DOC = { factura: 'Factura', boleta: 'Boleta', guia: 'Guía', sin: 'Sin documento' };
const KDX_BORRADOR = 'kdx_borrador_compra';
const kdxDoc = c => c.doc_tipo === 'sin' ? 'Sin documento' : `${KDX_DOC[c.doc_tipo]} ${c.doc_num || ''}`.trim();
const kdxClave = t => String(t || '').toUpperCase().replace(/\s+/g, '').replace(/\//g, '-').replace(/(^|-)0+(\d)/g, '$1$2');
const kdxUid = () => { const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128; const h = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-'); };
const kdxDia = f => fCorta(f + 'T12:00');
// Una línea de compra: se escribe el costo unitario o el total y el otro se calcula (tot = null cuando manda el unitario)
const kdxLinea = x => {
  const n = kdxNum(x.cant), t = x.tot == null ? null : kdxNum(x.tot, 2), u = x.tot == null ? kdxNum(x.costo, 4) : n > 0 && t != null ? kdxUn4(t / n) : null;
  const total = x.tot != null ? t : n != null && u != null ? Math.round(n * u * 100) / 100 : null;
  return { n, u, total, uTxt: x.tot == null ? x.costo : u == null ? '' : String(u), tTxt: x.tot != null ? x.tot : total == null ? '' : String(total) };
};
async function kdxVerArchivo(path, toast) {
  const w = window.open('', '_blank'); const { data, error } = await sb.storage.from('kardex').createSignedUrl(path, 600);
  if (error || !data) { if (w) w.close(); toast('No se pudo abrir el archivo'); return; }
  if (w) w.location.href = data.signedUrl; else window.location.href = data.signedUrl;
}
// Buscador de productos para compras y salidas: si no encuentra lo escrito, ofrece los parecidos y, si no es ninguno, crear uno nuevo
function KdxBuscar({ prods, etiqueta, onElegir, onNuevo, dato }) {
  const [q, setQ] = useState(''); const pal = norm(q).split(/\s+/).filter(Boolean); const hall = pal.length ? prods.filter(p => pal.every(w => norm(`${p.codigo} ${p.nombre} ${p.marca || ''}`).includes(w))) : [];
  const quizas = useMemo(() => pal.length && !hall.length ? kdxParecidos(q, prods) : [], [q, prods]); const elegir = hall.find(p => norm(p.codigo) === norm(q).trim()) || hall[0];
  return (<>
    <Field label={etiqueta}><input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (elegir) onElegir(elegir); } }} type="search" autoComplete="off" placeholder="Código, nombre o marca" className={inputCls} data-t="kdc-buscar" /></Field>
    {pal.length > 0 && <ul className="rounded-xl border border-slate-200 divide-y divide-slate-200" data-t="kdc-hall">
      {quizas.length > 0 && <li className="p-3 text-sm text-slate-600">No hay uno escrito así. Quizás es uno de estos:</li>}
      {(hall.length ? hall.slice(0, 8) : quizas).map(p => <li key={p.codigo}><button type="button" onClick={() => onElegir(p)} data-add={p.codigo} className="w-full text-left p-3 min-h-[44px] flex items-center justify-between gap-3 hover:bg-slate-50"><span className="min-w-0"><span className="block font-semibold text-sm break-words">{p.nombre}</span><span className="flex gap-x-3 text-xs text-slate-600"><span>{p.codigo}</span>{p.marca && <span>{p.marca}</span>}</span></span>{dato && <span className="shrink-0 text-xs text-slate-600">{dato(p)}</span>}</button></li>)}
      {hall.length > 8 && <li className="p-3 text-sm text-slate-600">Hay {hall.length - 8} más. Escriba algo más para encontrarlo.</li>}
      {onNuevo ? <li><button type="button" onClick={() => onNuevo(q.trim())} className="w-full text-left p-3 min-h-[44px] font-semibold text-sm inline-flex items-center gap-2 hover:bg-slate-50"><Plus className="w-4 h-4" />{hall.length || quizas.length ? 'No está: crear producto nuevo' : 'No existe: crear producto nuevo'}</button></li> : !hall.length && !quizas.length && <li className="p-3 text-sm text-slate-600">No existe en el almacén. Si es nuevo, primero registre su compra o agréguelo en Productos.</li>}
    </ul>}
  </>);
}
// Dólares (29 dic 2026): la compra guarda lo que dice el documento y su tipo de cambio; el almacén siempre va en soles.
const dolares = n => 'US$ ' + (Number(n) || 0).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Tipo de cambio de venta de SUNAT para una fecha. Si ese día todavía no está, el último anterior (hasta 10 días), y se avisa.
const kdxCambioDe = (lista, fecha) => { const x = fecha && lista.filter(c => c.fecha <= fecha).sort((a, b) => b.fecha.localeCompare(a.fecha))[0]; if (!x || (new Date(fecha + 'T12:00') - new Date(x.fecha + 'T12:00')) / 864e5 > 10) return null; return { venta: Number(x.venta), fecha: x.fecha, justo: x.fecha === fecha }; };
// Lista pegada desde Excel: producto (código o nombre), cantidad, costo unitario y, si viene, el total. Lo que no se reconoce se devuelve con su motivo.
function kdxPegado(texto, prods, ya) {
  const num = x => { let s = String(x).replace(/US\$|S\/\.?|\$|\s/gi, ''); if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, ''); return kdxNum(s, 6); }; const plano = x => norm(x).replace(/[^a-z0-9]+/g, ' ').trim();
  const QUE = { cod: /^(codigo|cod)$/, nom: /^(producto|descripcion|nombre|articulo|detalle)$/, cant: /^(cantidad|cant)$/, costo: /^((costo|precio|valor) (unitario|unit|c u)|costo|precio|p unit|p u)$/, tot: /^((costo |precio |valor )?total|importe)$/ };
  const lineas = String(texto).split(/\r?\n/).filter(l => l.trim()); const parte = l => l.split(/\t|;| {2,}/).map(x => x.trim()); let col = null; const vistos = new Set(ya), bien = [], mal = [];
  lineas.forEach((l, i) => {
    const c = parte(l); const no = por => mal.push({ linea: l, por });
    if (!i) { const m = {}; c.forEach((x, j) => Object.keys(QUE).forEach(k => { if (m[k] == null && QUE[k].test(plano(x))) m[k] = j; })); if (m.cant != null && (m.cod != null || m.nom != null)) { col = m; return; } }
    let cod, nom, n; if (col) { cod = c[col.cod] || ''; nom = c[col.nom] || ''; n = ['cant', 'costo', 'tot'].map(k => col[k] == null ? '' : c[col[k]] || ''); }
    else { cod = c[0]; const resto = c.slice(1).filter(x => x !== ''); nom = resto.length && num(resto[0]) == null ? resto.shift() : c[0]; n = [resto[0] || '', resto[1] || '', resto[2] || '']; }
    const K = cod.toUpperCase().replace(/\s+/g, ''); let q = prods.find(x => x.codigo === K); if (!q && nom) { const h = prods.filter(x => x.activo && [plano(x.nombre), plano(`${x.nombre} ${x.marca || ''}`)].includes(plano(nom))); if (h.length > 1) return no('hay varios productos con ese nombre: ponga el código'); q = h[0]; }
    if (!q) return no('no encontré ese producto'); if (!q.activo) return no('está retirado'); if (vistos.has(q.codigo)) return no('ya está en la compra');
    const cant = num(n[0]), costo = n[1] === '' ? null : num(n[1]), tot = n[2] === '' ? null : num(n[2]); if (!(cant > 0) || kdxNum(String(cant)) == null) return no('la cantidad no es válida'); if ((n[1] !== '' && costo == null) || (n[2] !== '' && tot == null)) return no('el costo no es válido'); if (costo == null && tot == null) return no('falta el costo');
    if (costo != null && tot != null && Math.abs(costo * cant - tot) > Math.max(.05, tot * .01)) return no('el costo unitario y el total no coinciden');
    vistos.add(q.codigo); bien.push({ p: q, cant: String(cant), costo: costo == null ? '' : String(kdxUn4(costo)), tot: tot == null ? null : String(kdxR2(tot)) });
  });
  return { bien, mal };
}
function KdxCompra({ prods, cats, ini, saldos, compras, corrige, toast, onClose, onListo, onProducto }) {
  const hoy = dayKey(Date.now()); const vacia = () => ({ id: kdxUid(), proveedor: '', doc_tipo: 'factura', doc_num: '', fecha: hoy, nota: '', motivo: '', foto: null, moneda: 'PEN', cambio: '', cambioMano: false, items: [] });
  const guardado = useMemo(() => { if (corrige) return null; try { const b = JSON.parse(localStorage.getItem(KDX_BORRADOR) || 'null'); return b && Array.isArray(b.items) && (b.items.length || b.proveedor) ? b : null; } catch (e) { return null; } }, []);
  const [d, setD] = useState(() => corrige ? { ...vacia(), proveedor: corrige.proveedor, doc_tipo: corrige.doc_tipo, doc_num: corrige.doc_num || '', fecha: corrige.fecha, nota: corrige.nota || '', foto: corrige.foto || null, moneda: corrige.moneda || 'PEN', cambio: corrige.cambio ? String(Number(corrige.cambio)) : '', cambioMano: !!corrige.cambio, items: corrige.items.map(i => ({ codigo: i.codigo, cant: String(i.cantidad), costo: String(i.costo_doc ?? i.costo), tot: String(i.total_doc ?? i.total), medida: '', habia: '', despues: true })) } : guardado ? { ...vacia(), ...guardado } : vacia());
  const [recuperada, setRecuperada] = useState(!!guardado); const [arch, setArch] = useState(null); const [nuevo, setNuevo] = useState(null); /* nombre escrito, o null */ const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const subida = useRef(null);
  useEffect(() => { if (corrige) return; try { if (d.items.length || d.proveedor) localStorage.setItem(KDX_BORRADOR, JSON.stringify(d)); else localStorage.removeItem(KDX_BORRADOR); } catch (e) {} }, [d]);
  // Tipo de cambio: se llena solo con el de venta de SUNAT de la fecha del documento, y se puede cambiar a mano
  const [cambios, setCambios] = useState(null); useEffect(() => { let vivo = true; sb.from('kardex_cambio').select('fecha,venta,fuente').order('fecha', { ascending: false }).limit(900).then(({ data }) => { if (vivo) setCambios(data || []); }, () => { if (vivo) setCambios([]); }); return () => { vivo = false; }; }, []);
  const usd = d.moneda === 'USD', sugiere = useMemo(() => cambios ? kdxCambioDe(cambios, d.fecha) : null, [cambios, d.fecha]); const tc = usd ? kdxNum(d.cambio, 4) : 1, tcOk = !usd || (tc >= 1 && tc <= 20);
  useEffect(() => { if (usd && !d.cambioMano && cambios) setD(x => ({ ...x, cambio: sugiere ? String(sugiere.venta) : '' })); }, [usd, d.cambioMano, sugiere, cambios]);
  const din = usd ? dolares : soles, enSol = l => usd ? kdxR2((l.total || 0) * (tcOk ? tc : 0)) : l.total || 0; const ancho = useAncho(760); const [pegar, setPegar] = useState(null); const [pegMal, setPegMal] = useState([]); const [falla, setFalla] = useState('');
  const pegarLista = () => { const { bien, mal } = kdxPegado(pegar, prods, d.items.map(i => i.codigo)); if (bien.length) setD(x => ({ ...x, items: [...x.items, ...bien.map(b => ({ codigo: b.p.codigo, cant: b.cant, costo: b.costo, tot: b.tot, medida: '', habia: '', despues: false }))] })); setPegMal(mal); setPegar(mal.length ? mal.map(m => m.linea).join('\n') : null); if (bien.length) toast(bien.length === 1 ? 'Se agregó 1 producto' : `Se agregaron ${bien.length} productos`); };
  const set = k => e => { const v = e.target.value; setD(x => ({ ...x, [k]: v })); }; const pon = (cod, c) => setD(x => ({ ...x, items: x.items.map(i => i.codigo === cod ? { ...i, ...c } : i) }));
  const porCod = useMemo(() => Object.fromEntries(prods.map(p => [p.codigo, p])), [prods]);
  const provs = useMemo(() => [...new Set([...compras.map(c => c.proveedor), ...prods.map(p => p.proveedor)].filter(Boolean))].sort(), [prods, compras]);
  const agregar = (p, x) => { setD(y => y.items.some(i => i.codigo === p.codigo) ? y : { ...y, items: [...y.items, { codigo: p.codigo, cant: '', costo: '', tot: null, medida: '', habia: '', despues: false, ...x }] }); setErr(''); enfocar.current = p.codigo; };
  const enfocar = useRef(null); useEffect(() => { if (!enfocar.current) return; const el = document.querySelector(`[data-linea="${enfocar.current}"] input`); if (el) { enfocar.current = null; el.focus(); } }); // al agregar, el cursor va a la cantidad en el mismo instante
  const libres = useMemo(() => prods.filter(p => p.activo && !d.items.some(i => i.codigo === p.codigo)), [prods, d.items]);
  const prov = d.proveedor.trim().replace(/\s+/g, ' ').toUpperCase(), clave = d.doc_tipo === 'sin' ? '' : kdxClave(d.doc_num); const totalDoc = kdxR2(d.items.reduce((s, i) => s + (kdxLinea(i).total || 0), 0)), total = kdxR2(d.items.reduce((s, i) => s + enSol(kdxLinea(i)), 0));
  const otras = compras.filter(c => c.tipo === 'compra' && !c.anulado && (!corrige || c.id !== corrige.id));
  const igual = clave ? otras.find(c => c.doc_clave === clave && c.doc_tipo === d.doc_tipo) : null; const parecida = !igual && total > 0 && otras.find(c => c.proveedor === prov && c.fecha === d.fecha && Math.abs(c.total - total) < .01);
  const contadoDespues = i => { const m = ini[i.codigo]; return !!(m && d.fecha && !(m.datos && m.datos.desde_compra) && dayKey(m.fecha) >= d.fecha); };
  const ult = p => { const s = saldos[p.codigo]; return s && s.ult_costo != null ? Number(s.ult_costo) : p.costo_ref == null ? null : Number(p.costo_ref); };
  const guardar = async () => {
    if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); setFalla('');
    try {
      if (prov.length < 2) throw new Error('Escriba el proveedor.');
      if (d.doc_tipo !== 'sin' && !/\d/.test(d.doc_num)) throw new Error('Escriba el número del documento, por ejemplo F001-1234.');
      if (d.doc_tipo === 'sin' && d.nota.trim().length < 4) throw new Error('Escriba por qué la compra no tiene documento.');
      if (!d.fecha || d.fecha > hoy) throw new Error('Revise la fecha: no puede ser futura.');
      if (!tcOk) throw new Error('Escriba el tipo de cambio, por ejemplo 3.504.');
      if (igual && igual.proveedor === prov) throw new Error(`Ya está registrada la ${KDX_DOC[d.doc_tipo].toLowerCase()} ${igual.doc_num} de ${prov}.`);
      if (!d.items.length) throw new Error('Agregue al menos un producto.');
      const items = d.items.map(i => {
        const p = porCod[i.codigo], l = kdxLinea(i), no = m => { setFalla(i.codigo); const el = document.querySelector(`[data-linea="${i.codigo}"]`); if (el) el.scrollIntoView({ block: 'center' }); throw new Error(`${i.codigo}: ${m}`); };
        if (!p) no('ese producto ya no existe.'); if (!(l.n > 0)) no('escriba la cantidad.'); if (l.u == null || l.total == null) no('escriba el costo unitario o el total.');
        if (!p.medida && !i.medida) no('elija la medida.'); const h = ini[i.codigo] ? null : kdxNum(i.habia); if (!ini[i.codigo] && h == null) no('escriba cuánto había antes de esta compra. Si no había, ponga 0.');
        if (contadoDespues(i) && !i.despues) no('confirme si esta mercadería llegó después del conteo.');
        return { codigo: i.codigo, cantidad: l.n, costo: l.u, total: l.total, medida: p.medida || i.medida, habia: h };
      });
      if (corrige && d.motivo.trim().length < 4) throw new Error('Escriba el motivo de la corrección.');
      let foto = d.foto;
      if (arch) {
        if (!subida.current || subida.current.arch !== arch) {
          const pdf = /pdf$/i.test(arch.type); if (pdf && arch.size > 5e6) throw new Error('El PDF pesa más de 5 MB. Suba una foto del documento.');
          let blob = arch; if (!pdf) { try { blob = await comprimirBlob(arch, 1600, .75); } catch (e) { throw new Error('No se pudo leer la foto. Quítela o elija otra.'); } } const path = `${d.fecha.slice(0, 7)}/${d.id}-${Date.now()}.${pdf ? 'pdf' : 'jpg'}`;
          const { error } = await sb.storage.from('kardex').upload(path, blob, { contentType: pdf ? 'application/pdf' : 'image/jpeg', upsert: false }); if (error) throw new Error('No se pudo subir la foto. Vuelva a intentar, o quítela y guarde sin foto.'); subida.current = { arch, path };
        }
        foto = subida.current.path;
      }
      const { data, error } = await sb.rpc('kardex_compra_guardar', { p: { id: d.id, proveedor: prov, doc_tipo: d.doc_tipo, doc_num: d.doc_tipo === 'sin' ? null : d.doc_num, fecha: d.fecha, nota: d.nota.trim() || null, foto, items, moneda: d.moneda, ...(usd ? { cambio: tc } : {}) }, p_corrige: corrige ? corrige.id : null, p_motivo: corrige ? d.motivo.trim() : null });
      if (error || !data) throw error || new Error('No se pudo guardar.');
      try { if (!corrige) localStorage.removeItem(KDX_BORRADOR); } catch (e) {}
      // si se cortó la señal y se reintentó con cambios, la base conserva la primera versión: se avisa para que la corrija
      const otra = data.fecha !== d.fecha || data.proveedor !== prov || (data.moneda || 'PEN') !== d.moneda || (usd && Number(data.cambio) !== tc) || JSON.stringify(data.items.map(i => [i.codigo, Number(i.cantidad), Number(i.total_doc ?? i.total)])) !== JSON.stringify(items.map(i => [i.codigo, i.cantidad, i.total]));
      await onListo(); setFalla(''); toast(otra ? 'Esta compra ya se había guardado antes de sus últimos cambios. Ábrala y corríjala.' : corrige ? 'Compra corregida' : `Compra guardada: ${soles(data.total)}`); onClose(data.id); return;
    } catch (e) { setErr(kdxError(e)); }
    ocupado.current = false; setBusy(false);
  };
  const aviso = 'text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900';
  return (<>
    <Sheet ancho title={corrige ? 'Corregir compra' : 'Registrar compra'} icon={Receipt} onClose={() => { if (nuevo == null && !busy) onClose(); }}>
      <div data-t="kdx-compra" className="space-y-4">
        {recuperada && <div className={aviso + ' flex items-center justify-between gap-3'}><p>Se recuperó la compra que estaba llenando.</p><button onClick={() => { setD(vacia()); setArch(null); setRecuperada(false); }} className="min-h-[44px] underline font-semibold shrink-0">Vaciar</button></div>}
        <Field label="Proveedor" hint={prov.length > 2 && !provs.includes(prov) ? 'Es un proveedor nuevo. Si ya compró ahí, elija el nombre de la lista.' : null}><input value={d.proveedor} onChange={set('proveedor')} list="kdx-provs" autoComplete="off" className={inputCls + ' uppercase'} data-t="kdc-prov" /></Field><datalist id="kdx-provs">{provs.map(x => <option key={x} value={x} />)}</datalist>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <Field label="Documento"><select value={d.doc_tipo} onChange={set('doc_tipo')} className={inputCls} data-t="kdc-tipo">{Object.entries(KDX_DOC).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Fecha del documento"><input type="date" value={d.fecha} max={hoy} onChange={set('fecha')} className={inputCls} data-t="kdc-fecha" /></Field>
          {d.doc_tipo !== 'sin' && <div className="col-span-2 md:col-span-1"><Field label={`Número de ${KDX_DOC[d.doc_tipo].toLowerCase()}`}><input value={d.doc_num} onChange={set('doc_num')} autoComplete="off" placeholder={{ factura: 'F001-1234', boleta: 'B001-1234', guia: 'T001-1234' }[d.doc_tipo]} className={inputCls + ' uppercase'} data-t="kdc-num" /></Field></div>}
          <Field label="Moneda"><select value={d.moneda} onChange={e => { const v = e.target.value; setD(x => ({ ...x, moneda: v, cambio: '', cambioMano: false })); }} className={inputCls} data-t="kdc-moneda"><option value="PEN">Soles</option><option value="USD">Dólares</option></select></Field>
          {usd && <Field label="Tipo de cambio"><input value={d.cambio} onChange={e => { const v = e.target.value; setD(x => ({ ...x, cambio: v, cambioMano: true })); }} inputMode="decimal" placeholder="3.504" className={inputCls} data-t="kdc-cambio" /></Field>}
        </div>
        {usd && cambios && <p className={sugiere && (sugiere.justo || d.cambioMano) ? 'text-sm text-slate-700' : aviso} data-t="kdc-cambio-nota">{!sugiere ? 'No tengo el tipo de cambio de esa fecha. Escríbalo a mano.' : `${sugiere.justo ? 'Venta de SUNAT de ese día' : `Todavía no hay dato de ese día. El último de SUNAT es del ${kdxDia(sugiere.fecha)}`}: ${sugiere.venta}.`} {sugiere && d.cambioMano && tc !== sugiere.venta && <button type="button" onClick={() => setD(x => ({ ...x, cambioMano: false }))} className="min-h-[44px] underline font-semibold">Usar ese</button>}</p>}
        {d.doc_tipo === 'guia' && <p className="text-sm text-slate-700">Cuando llegue la factura, corrija esta compra y cambie el documento. No registre otra, porque la mercadería entraría dos veces.</p>}
        <Field label={d.doc_tipo === 'sin' ? '¿Por qué no tiene documento?' : 'Nota (opcional)'}><input value={d.nota} onChange={set('nota')} className={inputCls} data-t="kdc-nota" /></Field>
        {igual && <p className={aviso} data-t="kdc-igual">{igual.proveedor === prov ? `Ya está registrada la ${kdxDoc(igual)} de ${prov}, del ${kdxDia(igual.fecha)}.` : `Hay otra compra con ese número, de ${igual.proveedor}. Revise que no sea la misma.`}</p>}
        {parecida && <p className={aviso} data-t="kdc-parecida">Hay otra compra de {prov} con la misma fecha y el mismo total ({kdxDoc(parecida)}). Revise que no sea la misma.</p>}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3"><p className="font-bold">Productos{d.items.length > 0 && <span className="font-normal text-slate-600" data-t="kdc-cuantos"> ({d.items.length})</span>}</p><button type="button" onClick={() => { setPegar(pegar == null ? '' : null); setPegMal([]); }} className="min-h-[44px] underline text-sm" data-t="kdc-pegar">{pegar == null ? 'Pegar lista de Excel' : 'Cerrar'}</button></div>
          {pegar != null && <div className="rounded-xl border-2 border-slate-200 p-3 space-y-3" data-t="kdc-pega">
            <p className="text-sm text-slate-700">Copie las filas en Excel y péguelas aquí. En este orden: código o nombre, cantidad, costo unitario y total (el total es opcional).</p>
            {pegMal.length > 0 && <div className={aviso} data-t="kdc-pegmal"><p className="font-bold">{pegMal.length === 1 ? 'Falta 1 fila. Corríjala y agregue otra vez:' : `Faltan ${pegMal.length} filas. Corríjalas y agregue otra vez:`}</p>{pegMal.slice(0, 12).map((m, i) => <p key={i} className="break-words">{m.linea.trim().split(/\t|;/)[0].slice(0, 60)}: {m.por}</p>)}{pegMal.length > 12 && <p>y {pegMal.length - 12} más</p>}</div>}
            <textarea value={pegar} onChange={e => setPegar(e.target.value)} rows={5} aria-label="Lista copiada de Excel" className={inputCls + ' py-2 text-sm'} data-t="kdc-pegtxt" /><Btn variant="ghost" disabled={!pegar.trim()} onClick={pegarLista}>Agregar a la compra</Btn></div>}
          {d.items.length > 0 && (() => {
            const lm = d.items.some(i => porCod[i.codigo] && !porCod[i.codigo].medida), lh = d.items.some(i => !ini[i.codigo]); const cols = `minmax(0,1fr) 84px 104px 112px${lm ? ' 116px' : ''}${lh ? ' 92px' : ''} 44px`; const sim = usd ? 'US$' : 'S/';
            const inp = 'w-full min-h-[44px] px-2 rounded-lg border-2 border-slate-300 bg-white text-slate-900 focus:border-[#c9962b]'; const casilla = (l, x, k) => ancho ? <span key={k}>{x}</span> : <label key={k} className="block min-w-0"><span className="block text-xs text-slate-600 mb-0.5">{l}</span>{x}</label>;
            return <div className="rounded-xl border-2 border-slate-200 divide-y divide-slate-200" data-t="kdc-lineas">
              {ancho && <div className="grid gap-2 px-2 py-2 text-xs font-semibold text-slate-600" style={{ gridTemplateColumns: cols }}><span>Producto</span><span>Cantidad</span><span>Costo {sim}</span><span>Total {sim}</span>{lm && <span>Medida</span>}{lh && <span>Había antes</span>}<span /></div>}
              {d.items.map(i => { const p = porCod[i.codigo]; if (!p) return null; const l = kdxLinea(i), u = ult(p), uS = l.u == null || !tcOk ? null : l.u * tc;
                const cas = [casilla('Cantidad', <input value={i.cant} onChange={e => pon(i.codigo, { cant: e.target.value })} inputMode="decimal" aria-label={`Cantidad de ${i.codigo}`} className={inp} data-t="kdl-cant" />, 'c'), casilla(`Costo ${sim}`, <input value={l.uTxt} onChange={e => pon(i.codigo, { costo: e.target.value, tot: null })} inputMode="decimal" aria-label={`Costo unitario de ${i.codigo}`} className={inp} data-t="kdl-costo" />, 'u'), casilla(`Total ${sim}`, <input value={l.tTxt} onChange={e => pon(i.codigo, { tot: e.target.value })} inputMode="decimal" aria-label={`Total de ${i.codigo}`} className={inp} data-t="kdl-total" />, 't')];
                const med = !p.medida && casilla('Medida', <select value={i.medida} onChange={e => pon(i.codigo, { medida: e.target.value })} aria-label={`Medida de ${i.codigo}: cómo se cuenta`} className={inp} data-t="kdl-medida"><option value="">Elegir…</option>{KDX_MEDIDAS.map(x => <option key={x}>{x}</option>)}</select>, 'm'); const hab = !ini[i.codigo] && casilla('Había antes', <input value={i.habia} onChange={e => pon(i.codigo, { habia: e.target.value })} inputMode="decimal" aria-label={`Cuánto había de ${i.codigo} antes de esta compra`} className={inp} data-t="kdl-habia" />, 'h');
                const nom = <span className="min-w-0"><span className="block font-semibold text-sm leading-snug break-words">{p.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{p.codigo}</span>{p.marca && <span>{p.marca}</span>}{p.medida && <span>{p.medida}</span>}{u != null && <span>Última {soles(u)}</span>}</span></span>; const quita = <button type="button" onClick={() => setD(x => ({ ...x, items: x.items.filter(y => y.codigo !== i.codigo) }))} aria-label={`Quitar ${i.codigo}`} className="min-h-[44px] min-w-[44px] rounded-lg inline-flex items-center justify-center text-slate-600 hover:bg-slate-100"><Trash2 className="w-5 h-5" /></button>;
                return <div key={i.codigo} data-linea={i.codigo} className={`p-2 space-y-2 ${falla === i.codigo ? 'bg-red-50' : ''}`}>
                  {ancho ? <div className="grid gap-2 items-center" style={{ gridTemplateColumns: cols }}>{nom}{cas}{lm && (med || <span />)}{lh && (hab || <span className="text-xs text-slate-600">Ya contado</span>)}{quita}</div>
                    : <><div className="flex items-start gap-2"><div className="flex-1 min-w-0">{nom}</div>{quita}</div><div className="grid grid-cols-3 gap-2">{cas}</div>{(med || hab) && <div className="grid grid-cols-2 gap-2">{med}{hab}</div>}</>}
                  {u > 0 && uS != null && (uS > u * 1.5 || uS < u * .5) && <p className="text-sm text-amber-900 bg-amber-50 border border-amber-300 rounded-lg px-3 py-2" data-t="kdl-precio">El costo cambió mucho: antes {soles(u)}, ahora {soles(uS)}. Revise que esté bien escrito.</p>}
                  {contadoDespues(i) && <label className={aviso + ' flex items-start gap-3 cursor-pointer'}><input type="checkbox" checked={i.despues} onChange={e => pon(i.codigo, { despues: e.target.checked })} className="w-6 h-6 shrink-0" data-t="kdl-despues" /><span>Se contó el {fCorta(ini[i.codigo].fecha)}. Confirmo que esta mercadería llegó después y no está en ese conteo.</span></label>}
                </div>; })}
            </div>; })()}
          {d.items.some(i => !ini[i.codigo]) && <p className="text-xs text-slate-600">Había antes: cuánto quedaba en el almacén antes de esta compra. Si no quedaba nada, ponga 0.</p>}
          <KdxBuscar key={d.items.length} etiqueta={d.items.length ? 'Agregar otro producto' : 'Agregar producto'} prods={libres} onElegir={p => agregar(p)} onNuevo={setNuevo} />
        </div>
        <div className="rounded-xl bg-slate-100 p-3 flex items-center justify-between gap-3"><div className="min-w-0"><p className="font-bold">Total de la compra</p><p className="text-xs text-slate-600">Con IGV. Debe ser igual al del documento.</p></div><p className="font-bold text-xl whitespace-nowrap text-right shrink-0" data-t="kdc-total">{din(totalDoc)}{usd && <span className="block text-sm font-normal text-slate-600">{tcOk ? soles(total) : 'Falta el tipo de cambio'}</span>}</p></div>
        <div className="space-y-2">{arch || d.foto ? <div className="flex items-center justify-between gap-3"><p className="text-sm font-semibold min-w-0 break-words">{arch ? arch.name : 'Documento ya adjunto'}</p><button type="button" onClick={() => { setArch(null); setD(x => ({ ...x, foto: null })); }} className="min-h-[44px] underline text-sm shrink-0">Quitar</button></div> : null}
          <label className="min-h-[52px] rounded-xl border-2 border-dashed border-slate-400 flex items-center justify-center gap-2 font-semibold text-slate-700 cursor-pointer bg-slate-50"><Camera className="w-5 h-5" />{arch || d.foto ? 'Cambiar foto o PDF' : 'Foto o PDF del documento (opcional)'}<input type="file" accept="image/*,application/pdf" className="sr-only" onChange={e => { const a = e.target.files[0]; e.target.value = ''; if (a) setArch(a); }} data-t="kdc-foto" /></label></div>
        {corrige && <Field label="Motivo de la corrección"><input value={d.motivo} onChange={set('motivo')} className={inputCls} data-t="kdc-motivo" /></Field>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        <Btn className="w-full" disabled={busy} onClick={guardar}>{busy ? 'Guardando…' : corrige ? 'Guardar corrección' : 'Guardar compra'}</Btn>
      </div>
    </Sheet>
    {nuevo != null && <KdxProducto p={null} prods={prods} cats={cats} toast={toast} inicial={{ nombre: nuevo, proveedor: prov }} usar="Agregar a la compra" onUsar={x => { setNuevo(null); agregar(x); }} onClose={() => setNuevo(null)} onCuenta={() => {}} onProducto={r => { onProducto(r); setNuevo(null); agregar(r, { habia: '0' }); }} />}
  </>);
}
function KdxVerCompra({ c, compras, prods, toast, onClose, onListo, onCorregir, onAbrir }) {
  const [modo, setModo] = useState(''); const [motivo, setMotivo] = useState(''); const [dev, setDev] = useState({}); const [num, setNum] = useState(''); const [fecha, setFecha] = useState(dayKey(Date.now())); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const idDev = useRef(kdxUid());
  const porCod = Object.fromEntries(prods.map(p => [p.codigo, p])); const esDev = c.tipo === 'devolucion'; const devs = compras.filter(x => x.origen === c.id && !x.anulado); const origen = esDev && compras.find(x => x.id === c.origen); const anterior = c.corrige && compras.find(x => x.id === c.corrige); const sig = c.anulado && c.anulado.corregida && compras.find(x => x.id === c.anulado.corregida);
  const queda = i => Math.round((Number(i.cantidad) - devs.reduce((s, x) => s + x.items.filter(y => y.codigo === i.codigo).reduce((a, y) => a + Number(y.cantidad), 0), 0)) * 1000) / 1000;
  const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); };
  const anular = () => uno(async () => { if (motivo.trim().length < 4) throw new Error('Escriba el motivo.'); const { data, error } = await sb.rpc('kardex_compra_anular', { p_id: c.id, p_motivo: motivo.trim() }); if (error || !data) throw error || new Error('No se pudo guardar.'); await onListo(); setModo(''); setMotivo(''); toast(esDev ? 'Devolución anulada' : 'Compra anulada'); });
  const devolver = () => uno(async () => {
    const items = c.items.filter(i => String(dev[i.codigo] || '').trim() !== '').map(i => { const n = kdxNum(dev[i.codigo]); if (n == null) throw new Error(`${i.codigo}: la cantidad no es válida.`); if (n > queda(i)) throw new Error(`${i.codigo}: solo se pueden devolver ${kdxCant(queda(i), porCod[i.codigo] && porCod[i.codigo].medida)}.`); return { codigo: i.codigo, cantidad: n }; }).filter(i => i.cantidad > 0);
    if (!items.length) throw new Error('Escriba cuánto se devuelve.'); if (motivo.trim().length < 4) throw new Error('Escriba el motivo de la devolución.');
    const { data, error } = await sb.rpc('kardex_devolver', { p: { id: idDev.current, origen: c.id, fecha, doc_num: num, motivo: motivo.trim(), items } }); if (error || !data) throw error || new Error('No se pudo guardar.');
    idDev.current = kdxUid(); await onListo(); setModo(''); setMotivo(''); setDev({}); setNum(''); toast(`Devolución guardada: ${soles(data.total)}`);
  });
  const enlace = 'min-h-[44px] underline text-slate-700 text-left';
  return (
    <Sheet title={esDev ? 'Devolución al proveedor' : kdxDoc(c)} icon={Receipt} onClose={() => { if (!busy) onClose(); }}>
      <div data-t="kdx-vercompra" className="space-y-4">
        {c.anulado && <div className="text-sm bg-red-50 border border-red-300 rounded-xl p-3 text-red-800"><p className="font-bold">{sig ? 'Corregida: esta versión ya no cuenta' : 'Anulada: no cuenta en el almacén'}</p><p>Motivo: {c.anulado.motivo}. {aUsuario(c.anulado.por)}, {fLarga(c.anulado.fecha)}</p>{sig && <button onClick={() => onAbrir(sig.id)} className="min-h-[44px] underline font-semibold">Ver la versión corregida</button>}</div>}
        <dl className="grid grid-cols-2 gap-3 text-sm">{[['Proveedor', c.proveedor], ['Fecha', kdxDia(c.fecha)], ...(c.moneda === 'USD' ? [['Moneda', 'Dólares'], ['Tipo de cambio', String(Number(c.cambio))]] : []), ...(esDev ? [['Compra', origen ? kdxDoc(origen) : ''], ['Nota de crédito', c.doc_num]] : []), ['Registró', `${aUsuario(c.por)}, ${fCorta(c.creado)}`], ...(c.motivo ? [[esDev ? 'Motivo' : 'Motivo de la corrección', c.motivo]] : []), ...(c.nota ? [['Nota', c.nota]] : [])].map(([t, x]) => <div key={t}><dt className="text-xs text-slate-600">{t}</dt><dd className="font-semibold break-words">{x || 'Sin dato'}</dd></div>)}</dl>
        <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm">{c.items.map(i => { const p = porCod[i.codigo] || {}; return <li key={i.codigo} className="py-2 space-y-2"><div className="flex justify-between gap-3"><span className="min-w-0 break-words">{i.codigo} {p.nombre}</span><span className="shrink-0 text-right"><b>{soles(i.total)}</b><span className="block text-xs text-slate-600">{kdxCant(i.cantidad, p.medida)} a {soles(i.costo)}</span>{i.total_doc != null && <span className="block text-xs text-slate-600">{dolares(i.total_doc)}</span>}</span></div>
          {modo === 'devolver' && <Field label={`¿Cuánto se devuelve? Hasta ${kdxCant(queda(i), p.medida)}`}><input value={dev[i.codigo] || ''} onChange={e => setDev({ ...dev, [i.codigo]: e.target.value })} disabled={!queda(i)} inputMode="decimal" className={inputCls} data-dev={i.codigo} /></Field>}</li>; })}</ul>
        <p className="flex justify-between font-bold text-lg"><span>Total</span><span data-t="kdv-total" className="text-right">{soles(c.total)}{c.moneda === 'USD' && <span className="block text-sm font-normal text-slate-600">{dolares(c.total_doc)}</span>}</span></p>
        {devs.length > 0 && <div className="space-y-1"><p className="font-bold text-sm">Devoluciones</p>{devs.map(x => <button key={x.id} onClick={() => onAbrir(x.id)} className={enlace + ' block text-sm'}>{kdxDia(x.fecha)}: {soles(x.total)}, {x.motivo}</button>)}</div>}
        {modo === 'devolver' && <div className="space-y-3"><div className="grid grid-cols-2 gap-3"><Field label="Fecha"><input type="date" value={fecha} min={c.fecha} max={dayKey(Date.now())} onChange={e => setFecha(e.target.value)} className={inputCls} /></Field><Field label="Nota de crédito (opcional)"><input value={num} onChange={e => setNum(e.target.value)} className={inputCls + ' uppercase'} /></Field></div></div>}
        {modo && <div className="space-y-3"><Field label={modo === 'anular' ? '¿Por qué se anula?' : 'Motivo de la devolución'}><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} data-t="kdv-motivo" /></Field>
          <Btn className="w-full" variant={modo === 'anular' ? 'red' : 'primary'} disabled={busy} onClick={modo === 'anular' ? anular : devolver}>{busy ? 'Guardando…' : modo === 'anular' ? 'Sí, anular' : 'Guardar devolución'}</Btn><Btn variant="ghost" className="w-full" onClick={() => { setModo(''); setMotivo(''); setErr(''); }}>Cancelar</Btn></div>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        {!modo && <div className="flex flex-wrap gap-x-5 text-sm">
          {c.foto && <button onClick={() => kdxVerArchivo(c.foto, toast)} className={enlace}>Ver documento</button>}
          {!c.anulado && !esDev && !devs.length && <button onClick={() => onCorregir(c)} className={enlace}>Corregir</button>}
          {!c.anulado && !esDev && c.items.some(i => queda(i) > 0) && <button onClick={() => { setModo('devolver'); setErr(''); }} className={enlace}>Devolver al proveedor</button>}
          {!c.anulado && !devs.length && <button onClick={() => { setModo('anular'); setErr(''); }} className={enlace}>Anular</button>}
          {anterior && <button onClick={() => onAbrir(anterior.id)} className={enlace}>Ver la versión anterior</button>}</div>}
        {!modo && !c.anulado && devs.length > 0 && <p className="text-sm text-slate-600">Para corregir o anular esta compra, primero anule su devolución.</p>}
      </div>
    </Sheet>
  );
}
function KdxCompras({ compras, onAbrir, onNueva }) {
  const [q, setQ] = useState(''); const [mes, setMes] = useState(''); const [anu, setAnu] = useState(false); const [tope, setTope] = useState(40);
  const meses = [...new Set(compras.map(c => c.fecha.slice(0, 7)))].sort().reverse(); const hayAnu = compras.some(c => c.anulado);
  const pal = norm(q).split(/\s+/).filter(Boolean); const lista = compras.filter(c => (anu || !c.anulado) && (!mes || c.fecha.startsWith(mes)) && pal.every(w => norm(`${c.proveedor} ${c.doc_num || ''} ${kdxDoc(c)} ${c.items.map(i => i.codigo).join(' ')}`).includes(w)));
  const vivas = lista.filter(c => !c.anulado); const total = vivas.reduce((s, c) => s + (c.tipo === 'compra' ? 1 : -1) * Number(c.total), 0);
  if (!compras.length) return <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3" data-t="kdx-compras"><p className="font-semibold">Todavía no hay compras.</p><p className="text-sm text-slate-700">Registre cada factura, boleta o guía cuando llegue la mercadería. El saldo y el costo promedio cambian solos.</p><Btn onClick={onNueva}>Registrar compra</Btn></section>;
  return (
    <div className="space-y-4" data-t="kdx-compras">
      <div className="grid sm:grid-cols-[1fr_220px] gap-2"><input value={q} onChange={e => setQ(e.target.value)} type="search" data-buscador aria-label="Buscar compra" placeholder="Proveedor, documento o código" className={inputCls} />
        <select value={mes} onChange={e => setMes(e.target.value)} aria-label="Mes" className={inputCls}><option value="">Todos los meses</option>{meses.map(m => <option key={m} value={m}>{new Date(m + '-15T12:00').toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })}</option>)}</select></div>
      <div className="flex flex-wrap items-center justify-between gap-x-4"><p className="text-sm text-slate-700" data-t="kdx-comprado">Comprado menos devuelto: <b>{soles(total)}</b></p>{hayAnu && <label className="min-h-[44px] inline-flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={anu} onChange={e => setAnu(e.target.checked)} className="w-5 h-5" />Mostrar anuladas</label>}</div>
      <ul className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200">
        {lista.slice(0, tope).map(c => <li key={c.id}><button onClick={() => onAbrir(c.id)} data-compra={c.id} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold break-words">{c.proveedor}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{c.tipo === 'devolucion' ? 'Devolución' : kdxDoc(c)}</span><span>{kdxDia(c.fecha)}</span><span>{c.items.length} {c.items.length === 1 ? 'producto' : 'productos'}</span>{c.moneda === 'USD' && <span>{dolares(c.total_doc)}</span>}</span></span><span className="shrink-0 text-right text-sm"><b className={c.anulado ? 'line-through' : ''}>{c.tipo === 'devolucion' ? '− ' : ''}{soles(c.total)}</b>{c.anulado && <span className="block text-xs text-red-800">{c.anulado.corregida ? 'Corregida' : 'Anulada'}</span>}</span><ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button></li>)}
        {!lista.length && <li className="p-5 text-slate-600">No hay compras con ese filtro.</li>}
      </ul>
      {lista.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 80)}>Ver más ({lista.length - tope} restantes)</Btn>}
    </div>
  );
}
/* Kardex, paso 3 (28 dic 2026): salidas del almacén. Se guardan solo con funciones de la base (kardex_salida_guardar, kardex_retornar, kardex_salida_anular).
   Una salida a una placa crea sola su mantenimiento. Autos del Sr. Minaya: en la misma operación. Autos del Sr. Oscar: la función de servidor «kardex-taller» de su base lee la salida guardada y lo registra allá. */
const KDX_BORRADOR_S = 'kdx_borrador_salida';
const KDX_DEST_XLS = d => d === 'venta' ? 'Venta a otra persona' : d === 'taller' ? 'Uso del taller' : 'Vehículo';
const KDX_DESTINO = { minaya: 'Auto del Sr. Minaya', oscar: 'Auto del Sr. Oscar', venta: 'Venta a otra persona', taller: 'Uso del taller' };
const kdxPorEnviar = s => s.tipo === 'salida' && s.destino === 'oscar' && Number((s.enviado && s.enviado.version) || 0) < Number(s.version);
const KDX_CAT_MANT = { 'FRENOS': 'Frenos', 'LLANTAS': 'Llantas', 'CAJA': 'Transmisión/Embrague', 'EMBRAGUE': 'Transmisión/Embrague', 'GAS': 'Sistema de gas (GNV/GLP)', 'ELECTRICO': 'Sistema Eléctrico', 'ARRANCADOR': 'Sistema Eléctrico', 'FOCOS': 'Sistema Eléctrico', 'FAROS Y ACCESORIOS': 'Sistema Eléctrico', 'AMORTIGUADORES DELANTEROS': 'Suspensión/Dirección', 'AMORTIGUADORES POSTERIOR': 'Suspensión/Dirección', 'RESORTE': 'Suspensión/Dirección', 'RODAJE DELANTERO': 'Suspensión/Dirección', 'RODAJE POSTERIOR': 'Suspensión/Dirección', 'SUSPENSION Y DIRECCION': 'Suspensión/Dirección', 'TRAPECIO': 'Suspensión/Dirección', 'ACCESORIO': 'Documentos/Carrocería/Auxilio', 'OTROS': 'Documentos/Carrocería/Auxilio' };
const kdxCatMant = c => KDX_CAT_MANT[norm(c).toUpperCase().trim()] || 'Motor/Bujías/Aceite';
async function kdxTaller(body) {
  const { data } = await sb.auth.getSession(); const token = data && data.session && data.session.access_token; if (!token) throw new Error('Vuelva a iniciar sesión.');
  const x = await fetch(BASES.oscar.url + '/functions/v1/kardex-taller', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: BASES.oscar.key, Authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
  const j = await x.json().catch(() => null); if (!x.ok || !j || j.error) throw new Error((j && j.error) || 'No se pudo conectar con la base del Sr. Oscar.'); return j;
}
// Controles por KM que podría reiniciar lo que sale (aceite, bujías, filtro de aire, frenos y los propios del auto): siempre se pregunta
const kdxControles = (nombres, componentes) => {
  const out = {}; const fijos = COMP_DEF.map(c => c.key);
  nombres.forEach(n => buscarParecidos(n, { componentes }).forEach(x => { if (DOC_KEYS.includes(x.key) || (x.tipo === 'lista' && (x.peso < 10 || !(fijos.includes(x.key) || componentes[x.key])))) return; out[x.key] = (componentes[x.key] && componentes[x.key].nombre) || x.label; }));
  return out;
};
function KdxSalida({ ajustes = [], prods, ini, saldos, salidas, db, corrige, toast, onClose, onListo }) {
  const hoy = dayKey(Date.now()); const vacia = () => ({ id: kdxUid(), destino: '', placa: '', persona: '', recibe: '', fecha: hoy, km: '', servicio: '', taller: 'Pajor', cat: '', pos: [], ctrl: {}, nota: '', motivo: '', solo: false, trabajo: '', items: [] });
  const guardado = useMemo(() => { if (corrige) return null; try { const b = JSON.parse(localStorage.getItem(KDX_BORRADOR_S) || 'null'); return b && Array.isArray(b.items) && (b.items.length || b.placa) ? { ...vacia(), ...b } : null; } catch (e) { return null; } }, []);
  const [d, setD] = useState(() => corrige ? { ...vacia(), destino: corrige.destino, placa: corrige.placa || '', persona: corrige.persona || '', recibe: corrige.recibe || '', fecha: corrige.fecha, km: corrige.km == null ? '' : String(corrige.km), servicio: corrige.servicio == null ? '' : String(Number(corrige.servicio)), taller: corrige.mant.taller || '', cat: corrige.mant.categoria || '', pos: String(corrige.mant.posicion || '').split(',').map(x => x.trim()).filter(Boolean), ctrl: Object.fromEntries((corrige.mant.controles || []).map(c => [c.key, { si: true, freq: String(c.frecuencia || '') }])), nota: corrige.nota || '', solo: !corrige.items.length, trabajo: corrige.mant.trabajo || '', items: corrige.items.map(i => ({ codigo: i.codigo, cant: String(i.cantidad), medida: '', habia: '', costo: '' })) } : guardado || vacia());
  const [recuperada, setRecuperada] = useState(!!guardado); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const [otro, setOtro] = useState(false);
  const [oscar, setOscar] = useState(null); const [errO, setErrO] = useState(''); const [uO, setUO] = useState(null); const [q, setQ] = useState('');
  useEffect(() => { if (corrige) return; try { if (d.items.length || d.placa) localStorage.setItem(KDX_BORRADOR_S, JSON.stringify(d)); else localStorage.removeItem(KDX_BORRADOR_S); } catch (e) {} }, [d]);
  const placasO = async () => { setErrO(''); try { setOscar((await kdxTaller({ accion: 'placas' })).placas); } catch (e) { setErrO(kdxError(e).replace(': no se guardó', '')); } }; useEffect(() => { placasO(); }, []);
  const unidadO = async () => { setErrO(''); const placa = d.placa; try { const u = await kdxTaller({ accion: 'unidad', placa }); setUO({ ...u, placa }); } catch (e) { setErrO(kdxError(e).replace(': no se guardó', '')); } };
  useEffect(() => { if (d.destino === 'oscar' && d.placa && (!uO || uO.placa !== d.placa)) unidadO(); setOtro(false); }, [d.destino, d.placa]);
  const set = k => e => { const v = e.target.value; setD(x => ({ ...x, [k]: v })); }; const pon = (cod, c) => setD(x => ({ ...x, items: x.items.map(i => i.codigo === cod ? { ...i, ...c } : i) }));
  const porCod = useMemo(() => Object.fromEntries(prods.map(p => [p.codigo, p])), [prods]); const auto = d.destino === 'minaya' || d.destino === 'oscar' || d.destino === 'auto';
  const enfocar = useRef(null); useEffect(() => { if (!enfocar.current) return; const el = document.querySelector(`[data-linea="${enfocar.current}"] input`); if (el) { enfocar.current = null; el.focus(); } });
  const agregar = p => { setD(y => y.items.some(i => i.codigo === p.codigo) ? y : { ...y, items: [...y.items, { codigo: p.codigo, cant: '', medida: '', habia: '', costo: '' }] }); setErr(''); enfocar.current = p.codigo; };
  const libres = useMemo(() => prods.filter(p => p.activo && !d.items.some(i => i.codigo === p.codigo)), [prods, d.items]);
  // Autos de los dos dueños en un solo buscador: así nadie tiene que saber de quién es cada placa
  const autos = useMemo(() => [...((db && db.vehicles) || []).map(v => ({ placa: v.placa, marca: v.marca, modelo: v.modelo, destino: 'minaya' })), ...(oscar || []).map(v => ({ ...v, destino: 'oscar' }))].sort((a, b) => a.placa.localeCompare(b.placa)), [db, oscar]);
  const lim = t => norm(t).replace(/[^a-z0-9]/g, ''); const hallA = lim(q) ? autos.filter(a => lim(a.placa).includes(lim(q)) || lim(`${a.marca} ${a.modelo}`).includes(lim(q))) : [];
  const vM = d.destino === 'minaya' && db.vehicles.find(v => v.placa === d.placa); const unidad = d.destino === 'minaya' ? vM && { km: vM.kmActual, componentes: vM.componentes || {}, mants: db.records.filter(r => r.placa === d.placa && mantAplicado(r)) } : d.destino === 'oscar' && uO && uO.placa === d.placa ? uO : null;
  const sel = d.placa && (autos.find(a => a.placa === d.placa && a.destino === d.destino) || { placa: d.placa });
  const viejo = c => corrige ? corrige.items.filter(i => i.codigo === c).reduce((s, i) => s + Number(i.cantidad), 0) : 0; const viejoV = c => corrige ? corrige.items.filter(i => i.codigo === c).reduce((s, i) => s + Number(i.total), 0) : 0;
  // Si la fecha es anterior a un conteo, se compara con lo que había antes de ese conteo (igual que kardex_lugar en la base). «b»: el conteo que vino después de la salida que se corrige.
  const lugar = c => { const l = ajustes.filter(a => a.codigo === c).sort((x, y) => (x.orden ?? x.n) - (y.orden ?? y.n)), tras = f => l.find(a => dayKey(a.fecha) > f); const b = corrige && l.find(a => dayKey(a.fecha) > corrige.fecha || (dayKey(a.fecha) === corrige.fecha && a.creado > corrige.creado)); return { a: corrige && d.fecha === corrige.fecha ? b : tras(d.fecha), b }; };
  const hay = i => { if (!ini[i.codigo]) return kdxNum(i.habia); const s = saldos[i.codigo], { a, b } = lugar(i.codigo); return Math.round(((a ? Number(a.datos.contado) - Number(a.cantidad) : Number(s ? s.saldo : 0)) + (a === b || (!a && !b) ? viejo(i.codigo) : 0)) * 1000) / 1000; };
  const cu = i => { const p = porCod[i.codigo] || {}, s = saldos[i.codigo]; if (!ini[i.codigo]) return p.costo_ref == null ? kdxNum(i.costo, 4) : Number(p.costo_ref); const h = hay(i), { a, b } = lugar(i.codigo); if (a) return h > 0 ? Number(a.costo) : null; return h > 0 ? (Number(s ? s.valor : 0) + (b ? 0 : viejoV(i.codigo))) / h : null; };
  const total = d.items.reduce((s, i) => s + (kdxNum(i.cant) || 0) * (cu(i) || 0), 0); const solo = auto && !!d.solo; const nombres = solo ? [d.trabajo] : d.items.map(i => (porCod[i.codigo] || {}).nombre || '');
  const cat = d.cat || (d.items[0] ? kdxCatMant((porCod[d.items[0].codigo] || {}).categoria) : ''); const comps = (unidad && unidad.componentes) || {};
  const sug = auto && unidad ? kdxControles(nombres, comps) : {}; const ctrls = { ...sug, ...Object.fromEntries(Object.keys(d.ctrl).filter(k => d.ctrl[k].si && !sug[k]).map(k => [k, (comps[k] && comps[k].nombre) || (Object.values(CATEGORIAS).flat().find(x => x[0] === k) || [k, k])[1]])) };
  const freq = k => { const c = d.ctrl[k]; if (c && c.freq != null && c.freq !== '') return c.freq; const f = comps[k] ? comps[k].frecuencia : (COMP_DEF.find(x => x.key === k) || {}).frecuencia; return f ? String(f) : ''; }; const ponC = (k, c) => setD(x => ({ ...x, ctrl: { ...x.ctrl, [k]: { ...x.ctrl[k], ...c } } }));
  const libresC = Object.keys(comps).filter(k => !ctrls[k] && !DOC_KEYS.includes(k)); const kmN = d.km.trim() === '' ? null : /^\d+$/.test(d.km.trim()) ? Number(d.km) : NaN;
  // ¿Ya hay un mantenimiento o una salida igual en esos días?
  const dias = f => Math.abs(new Date(dayKey(f) + 'T12:00') - new Date(d.fecha + 'T12:00')) / DAY; const mants = auto && unidad && d.fecha ? unidad.mants.filter(r => dias(r.fecha) <= 1.1 && !(corrige && r.id === 'KDX-' + corrige.id)) : [];
  const repes = auto && d.placa ? salidas.filter(s => s.tipo === 'salida' && !s.anulado && s.placa === d.placa && (!corrige || s.id !== corrige.id) && dias(s.fecha + 'T12:00') <= 1.1 && s.items.some(i => d.items.some(x => x.codigo === i.codigo))) : [];
  const parecido = mants.length > 0 || repes.length > 0;
  const guardar = async () => {
    if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr('');
    try {
      if (!d.destino) throw new Error('Elija a dónde sale.'); if (auto && !d.placa) throw new Error('Elija la placa.'); if (auto && !unidad) throw new Error('Todavía no se leen los datos de ese auto. Toque Reintentar.');
      if (d.destino === 'venta' && d.persona.trim().length < 3) throw new Error('Escriba a quién se le vende.'); if (d.destino === 'taller' && d.nota.trim().length < 4) throw new Error('Escriba para qué se usa en el taller.');
      if (!d.fecha || d.fecha > hoy) throw new Error('Revise la fecha: no puede ser futura.'); if (solo ? d.trabajo.trim().length < 4 : !d.items.length) throw new Error(solo ? 'Escriba qué trabajo se hizo.' : 'Agregue al menos un producto.'); if (solo && !cat) throw new Error('Elija la categoría.'); if (solo && !(kdxNum(d.servicio, 2) > 0)) throw new Error('Escriba el costo de la mano de obra.');
      const items = solo ? [] : d.items.map(i => {
        const p = porCod[i.codigo], n = kdxNum(i.cant), no = m => { throw new Error(`${i.codigo}: ${m}`); }; if (!p) no('ese producto ya no existe.'); if (!(n > 0)) no('escriba la cantidad.'); if (!p.medida && !i.medida) no('elija la medida.');
        const h = hay(i); if (h == null) no('escriba cuánto había antes de esta salida.'); if (cu(i) == null && h > 0) no('escriba cuánto cuesta cada uno.'); if (n > h) no(h > 0 ? `solo hay ${kdxCant(h, p.medida || i.medida)} en el almacén.` : 'no hay en el almacén. Si llegó mercadería, primero registre la compra.');
        return { codigo: i.codigo, cantidad: n, medida: p.medida || i.medida, ...(ini[i.codigo] ? {} : { habia: h, costo: kdxNum(i.costo, 4) }) };
      });
      let mant = null, serv = null;
      if (auto) {
        if (kmN != null && !(kmN > 0)) throw new Error('El KM solo lleva números.'); if (kmN != null && kmN > Number(unidad.km || 0) + 1000) throw new Error(`El KM es muy superior al último de ${d.placa} (${fmt(unidad.km)}). Revíselo.`);
        if (d.servicio.trim() !== '') { serv = kdxNum(d.servicio, 2); if (serv == null) throw new Error('La mano de obra no es válida.'); } if (cat === 'Llantas' && !d.pos.length) throw new Error('Elija en qué posición va la llanta.');
        const controles = Object.entries(ctrls).filter(([k, n]) => { const c = d.ctrl[k]; if (!c || c.si == null) throw new Error(`Responda si se reinicia el control de ${n}.`); return c.si; }).map(([k, n]) => { const f = kdxNum(freq(k), 0), t = comps[k] && comps[k].tiempo && comps[k].tiempo.n > 0 ? comps[k].tiempo : null; if (!(f > 0) && !t) throw new Error(`Escriba cada cuántos km se cambia ${n}.`); return { key: k, nombre: n, frecuencia: f || 0, ...(t ? { tiempo: t } : {}) }; });
        if (parecido && !otro) throw new Error('Confirme si es otro trabajo: ya hay uno registrado en esos días.');
        mant = { categoria: cat, posicion: cat === 'Llantas' ? d.pos.join(', ') : '', taller: d.taller.trim(), controles, ...(solo ? { trabajo: d.trabajo.trim() } : {}) };
      }
      if (corrige && d.motivo.trim().length < 4) throw new Error('Escriba el motivo de la corrección.');
      const { data, error } = await sb.rpc('kardex_salida_guardar', { p: { id: d.id, destino: d.destino, placa: auto ? d.placa : null, persona: d.destino === 'venta' ? d.persona.trim() : null, recibe: d.recibe.trim() || null, fecha: d.fecha, km: auto ? kmN : null, servicio: serv, mant, nota: d.nota.trim() || null, items }, p_corrige: corrige ? corrige.id : null, p_motivo: corrige ? d.motivo.trim() : null });
      if (error || !data) throw error || new Error('No se pudo guardar.');
      try { if (!corrige) localStorage.removeItem(KDX_BORRADOR_S); } catch (e) {}
      // si se cortó la señal y se reintentó con cambios, la base conserva la primera versión: se avisa
      const distinta = data.destino !== d.destino || (data.placa || '') !== (auto ? d.placa : '') || JSON.stringify(data.items.map(i => [i.codigo, Number(i.cantidad)])) !== JSON.stringify(items.map(i => [i.codigo, i.cantidad]));
      await onListo(); toast(distinta ? 'Esta salida ya se había guardado antes de sus últimos cambios. Ábrala y corríjala.' : corrige ? 'Salida corregida' : auto ? `Salida guardada y mantenimiento de ${d.placa}` : 'Salida guardada'); onClose(data.id); return;
    } catch (e) { setErr(kdxError(e)); }
    ocupado.current = false; setBusy(false);
  };
  const aviso = 'text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900'; const elige = on => `min-h-[48px] px-2 rounded-xl font-semibold text-sm border-2 ${on ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`;
  return (
    <Sheet title={corrige ? 'Corregir salida' : 'Registrar salida'} icon={ArrowLeftRight} onClose={() => { if (!busy) onClose(); }}>
      <div data-t="kdx-salida" className="space-y-4">
        {recuperada && <div className={aviso + ' flex items-center justify-between gap-3'}><p>Se recuperó la salida que estaba llenando.</p><button onClick={() => { setD(vacia()); setRecuperada(false); }} className="min-h-[44px] underline font-semibold shrink-0">Vaciar</button></div>}
        <div><p className="text-sm font-semibold text-slate-700 mb-1">¿A dónde sale?</p><div className="grid grid-cols-3 gap-2">{[['auto', 'Un auto'], ['venta', 'Venta'], ['taller', 'Uso del taller']].map(([k, l]) => { const on = k === 'auto' ? auto : d.destino === k; return <button key={k} type="button" data-t={'kds-' + k} aria-pressed={on} onClick={() => { if (!on) setD(x => ({ ...x, destino: k, placa: '' })); }} className={elige(on)}>{l}</button>; })}</div></div>
        {auto && (d.placa ? <div className="rounded-xl border-2 border-slate-200 p-3 flex items-center justify-between gap-3" data-t="kds-unidad"><div><p className="font-bold text-lg">{d.placa}</p><p className="text-sm text-slate-700">{[sel.marca, sel.modelo].filter(Boolean).join(' ')}</p><p className="text-xs text-slate-600">{KDX_DESTINO[d.destino]}{unidad && unidad.km ? `, último KM ${fmt(unidad.km)}` : ''}</p></div><button type="button" onClick={() => setD(x => ({ ...x, destino: 'auto', placa: '', ctrl: {} }))} className="min-h-[44px] underline text-sm shrink-0">Cambiar</button></div>
          : <div className="space-y-2"><Field label="Placa"><input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (hallA.length === 1) { setD(x => ({ ...x, destino: hallA[0].destino, placa: hallA[0].placa })); setQ(''); } } }} type="search" autoComplete="off" placeholder="Placa, marca o modelo" className={inputCls + ' uppercase'} data-t="kds-placa" /></Field>
            {lim(q) && <ul className="rounded-xl border border-slate-200 divide-y divide-slate-200" data-t="kds-autos">{hallA.slice(0, 6).map(a => <li key={a.destino + a.placa}><button type="button" data-auto={a.placa} onClick={() => { setD(x => ({ ...x, destino: a.destino, placa: a.placa })); setQ(''); }} className="w-full text-left p-3 min-h-[44px] flex justify-between gap-3 hover:bg-slate-50"><span><b>{a.placa}</b> <span className="text-sm text-slate-700">{[a.marca, a.modelo].filter(Boolean).join(' ')}</span></span><span className="text-xs text-slate-600 shrink-0">{a.destino === 'oscar' ? 'Sr. Oscar' : 'Sr. Minaya'}</span></button></li>)}{hallA.length > 6 && <li className="p-3 text-sm text-slate-600">Hay {hallA.length - 6} más. Siga escribiendo.</li>}{!hallA.length && <li className="p-3 text-sm text-slate-600">{oscar || errO ? 'Esa placa no está en ninguna de las dos flotas.' : 'Buscando también en la flota del Sr. Oscar…'}</li>}</ul>}</div>)}
        {auto && errO && (!oscar || (d.destino === 'oscar' && !unidad)) && <div className={aviso + ' flex items-center justify-between gap-3'} data-t="kds-erroscar"><p>No se pudieron leer los autos del Sr. Oscar. {errO}</p><button type="button" onClick={() => { if (!oscar) placasO(); if (d.destino === 'oscar') unidadO(); }} className="min-h-[44px] underline font-semibold shrink-0">Reintentar</button></div>}
        {d.destino === 'venta' && <Field label="¿A quién se le vende?"><input value={d.persona} onChange={set('persona')} className={inputCls + ' uppercase'} data-t="kds-persona" /></Field>}
        <Field label={solo ? 'Fecha del trabajo' : 'Fecha en que salió'}><input type="date" value={d.fecha} max={hoy} onChange={set('fecha')} className={inputCls} data-t="kds-fecha" /></Field>
        {auto && <label className="flex items-center gap-3 cursor-pointer min-h-[44px] text-sm"><input type="checkbox" checked={solo} onChange={e => setD(x => ({ ...x, solo: e.target.checked, trabajo: '', cat: '', ctrl: {}, items: [] }))} className="w-6 h-6 shrink-0" data-t="kds-solo" /><span>Solo mano de obra, sin repuestos</span></label>}
        {solo && <Field label="¿Qué trabajo se hizo?"><input value={d.trabajo} onChange={set('trabajo')} maxLength={300} placeholder="Ejemplo: ajuste de frenos" className={inputCls} data-t="kds-trabajo" /></Field>}
        {!solo && <div className="space-y-3">
          {d.items.map(i => { const p = porCod[i.codigo] || { nombre: 'Producto no encontrado' }, m = p.medida || i.medida, h = hay(i), n = kdxNum(i.cant), c = cu(i); return (
            <div key={i.codigo} data-linea={i.codigo} className="rounded-xl border-2 border-slate-200 p-3 space-y-3">
              <div className="flex items-start justify-between gap-2"><p className="font-semibold text-sm min-w-0 break-words">{i.codigo} {p.nombre}{p.marca ? <span className="block text-xs font-normal text-slate-600">{p.marca}</span> : null}</p><button type="button" onClick={() => setD(x => ({ ...x, items: x.items.filter(y => y.codigo !== i.codigo) }))} aria-label={`Quitar ${i.codigo}`} className="min-h-[44px] underline text-sm shrink-0">Quitar</button></div>
              <Field label={`Cantidad que sale${m ? ` (${m})` : ''}`} hint={!ini[i.codigo] ? null : lugar(i.codigo).a ? `Antes del conteo había ${kdxCant(h, m)}` : `Hay ${kdxCant(h, m)}`}><input value={i.cant} onChange={e => pon(i.codigo, { cant: e.target.value })} inputMode="decimal" className={inputCls} data-t="kdl-cant" /></Field>
              {!p.medida && <Field label="Medida: cómo se cuenta"><select value={i.medida} onChange={e => pon(i.codigo, { medida: e.target.value })} className={inputCls} data-t="kdl-medida"><option value="">Elegir…</option>{KDX_MEDIDAS.map(x => <option key={x}>{x}</option>)}</select></Field>}
              {!ini[i.codigo] && <Field label={`¿Cuánto había antes de esta salida?${m ? ` (${m})` : ''}`} hint="Todavía no se ha contado. Cuente también lo que está sacando ahora."><input value={i.habia} onChange={e => pon(i.codigo, { habia: e.target.value })} inputMode="decimal" className={inputCls} data-t="kdl-habia" /></Field>}
              {!ini[i.codigo] && p.costo_ref == null && <Field label={`Costo de cada ${m || 'uno'} (S/)`} hint="No hay una compra anterior que lo diga. Con IGV."><input value={i.costo} onChange={e => pon(i.codigo, { costo: e.target.value })} inputMode="decimal" className={inputCls} data-t="kdl-costo" /></Field>}
              {n > 0 && h != null && n > h ? <p className="text-sm font-semibold text-red-800" data-t="kdl-falta">{h > 0 ? `Solo hay ${kdxCant(h, m)}.` : 'No hay en el almacén. Si llegó mercadería, primero registre la compra.'}</p> : n > 0 && c != null ? <p className="text-sm text-slate-700" data-t="kdl-vale">Costo {soles(n * c)}{h != null ? `, quedan ${kdxCant(Math.round((h - n) * 1000) / 1000, m)}` : ''}</p> : null}
            </div>); })}
          <KdxBuscar key={d.items.length} etiqueta={d.items.length ? 'Agregar otro producto' : 'Agregar producto'} prods={libres} onElegir={agregar} dato={p => ini[p.codigo] ? kdxCant((saldos[p.codigo] || {}).saldo || 0, p.medida) : 'Sin contar'} />
        </div>}
        {auto && d.placa && (solo || d.items.length > 0) && <div className="rounded-xl border-2 border-slate-200 p-3 space-y-3" data-t="kds-mant">
          <p className="font-bold">Mantenimiento de {d.placa}</p><p className="text-sm text-slate-600 -mt-2">Se registra solo al guardar.</p>
          <div className="grid grid-cols-2 gap-3"><Field label="KM"><input placeholder="Opcional" value={d.km} onChange={set('km')} inputMode="numeric" className={inputCls} data-t="kds-km" /></Field><Field label="Mano de obra (S/)"><input placeholder={solo ? '' : 'Opcional'} value={d.servicio} onChange={set('servicio')} inputMode="decimal" className={inputCls} data-t="kds-serv" /></Field></div>
          {kmN == null && unidad && unidad.km > 0 && <p className="text-xs text-slate-600">Sin KM se usa el último conocido ({fmt(unidad.km)}), marcado como estimado.</p>}
          {kmN > 0 && unidad && kmN < unidad.km && <p className={aviso}>El último KM de {d.placa} es {fmt(unidad.km)}, mayor que el escrito. Revíselo.</p>}
          <div className="grid grid-cols-2 gap-3"><Field label="Categoría"><select value={cat} onChange={set('cat')} className={inputCls} data-t="kds-cat">{!cat && <option value="">Elegir…</option>}{Object.keys(CATEGORIAS).map(c => <option key={c}>{c}</option>)}</select></Field><Field label="Taller"><input value={d.taller} onChange={set('taller')} className={inputCls} data-t="kds-taller" /></Field></div>
          {cat === 'Llantas' && <div><p className="text-sm font-semibold text-slate-700 mb-1">Posición</p><div className="grid grid-cols-5 gap-2">{POSICIONES.map(x => <button key={x} type="button" aria-pressed={d.pos.includes(x)} onClick={() => setD(y => ({ ...y, pos: y.pos.includes(x) ? y.pos.filter(z => z !== x) : [...y.pos, x] }))} className={elige(d.pos.includes(x)).replace('text-sm', 'text-xs')}>{x}</button>)}</div></div>}
          {Object.entries(ctrls).map(([k, n]) => { const c = d.ctrl[k] || {}; return <div key={k} data-ctrl={k} className="border-t border-slate-200 pt-3 space-y-2"><p className="text-sm font-semibold">¿Se cambió y empieza de nuevo la cuenta de {n}?</p><div className="grid grid-cols-2 gap-2">{[[true, 'Sí'], [false, 'No']].map(([v, l]) => <button key={l} type="button" aria-pressed={c.si === v} onClick={() => ponC(k, { si: v })} className={elige(c.si === v)}>{l}</button>)}</div>{c.si && <Field label="Se cambia cada cuántos km"><input value={c.freq != null ? c.freq : freq(k)} onChange={e => ponC(k, { freq: e.target.value })} inputMode="numeric" className={inputCls} data-t="kds-freq" /></Field>}</div>; })}
          {libresC.length > 0 && <Field label="Otro control que empieza de nuevo (opcional)"><select value="" onChange={e => { if (e.target.value) ponC(e.target.value, { si: true }); }} className={inputCls} data-t="kds-otroctrl"><option value="">Ninguno</option>{libresC.map(k => <option key={k} value={k}>{comps[k].nombre || k}</option>)}</select></Field>}
        </div>}
        {parecido && (solo || d.items.length > 0) && <div className={aviso + ' space-y-2'} data-t="kds-parecido">{repes.length > 0 ? <p>Ya hay una salida con ese producto para {d.placa}: {repes.map(s => `${kdxDia(s.fecha)}, ${s.items.map(i => (porCod[i.codigo] || {}).nombre || i.codigo).join(', ')}`).join('. ')}.</p> : <p>{d.placa} ya tiene un mantenimiento en esos días: {mants.slice(0, 3).map(r => `${r.pieza}, ${fCorta(r.fecha)}`).join('. ')}.</p>}<label className="flex items-start gap-3 cursor-pointer min-h-[44px]"><input type="checkbox" checked={otro} onChange={e => setOtro(e.target.checked)} className="w-6 h-6 shrink-0" data-t="kds-otro" /><span>Es otro trabajo. Si es el mismo, no lo guarde dos veces.</span></label></div>}
        <Field label="¿Quién lo recibió? (opcional)"><input value={d.recibe} onChange={set('recibe')} className={inputCls + ' uppercase'} data-t="kds-recibe" /></Field>
        <Field label={d.destino === 'taller' ? '¿Para qué se usa?' : 'Nota (opcional)'} hint={auto ? 'Solo se ve en el Kardex.' : null}><input value={d.nota} onChange={set('nota')} className={inputCls} data-t="kds-nota" /></Field>
        {!solo && <div className="rounded-xl bg-slate-100 p-3 flex items-center justify-between gap-3"><div><p className="font-bold">Costo de los productos</p><p className="text-xs text-slate-600">Al costo promedio, con IGV.</p></div><p className="font-bold text-xl whitespace-nowrap" data-t="kds-total">{soles(total)}</p></div>}
        {corrige && <Field label="Motivo de la corrección"><input value={d.motivo} onChange={set('motivo')} className={inputCls} data-t="kds-motivo" /></Field>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        <Btn className="w-full" disabled={busy} onClick={guardar}>{busy ? 'Guardando…' : corrige ? 'Guardar corrección' : 'Guardar salida'}</Btn>
      </div>
    </Sheet>
  );
}
const kdxQuien = s => s.placa || s.persona || 'Uso del taller';
function KdxVerSalida({ cierres, c, salidas, prods, toast, onClose, onListo, onCorregir, onAbrir }) {
  const [modo, setModo] = useState(''); const [motivo, setMotivo] = useState(''); const [dev, setDev] = useState({}); const [fecha, setFecha] = useState(dayKey(Date.now())); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const idDev = useRef(kdxUid());
  const porCod = Object.fromEntries(prods.map(p => [p.codigo, p])); const esRet = c.tipo === 'retorno', auto = !!c.placa; const devs = salidas.filter(x => x.origen === c.id && !x.anulado); const origen = esRet && salidas.find(x => x.id === c.origen); const anterior = c.corrige && salidas.find(x => x.id === c.corrige); const sig = c.anulado && c.anulado.corregida && salidas.find(x => x.id === c.anulado.corregida);
  const queda = i => Math.round((Number(i.cantidad) - devs.reduce((s, x) => s + x.items.filter(y => y.codigo === i.codigo).reduce((a, y) => a + Number(y.cantidad), 0), 0)) * 1000) / 1000;
  const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); };
  const anular = () => uno(async () => { if (motivo.trim().length < 4) throw new Error('Escriba el motivo.'); const { data, error } = await sb.rpc('kardex_salida_anular', { p_id: c.id, p_motivo: motivo.trim() }); if (error || !data) throw error || new Error('No se pudo guardar.'); await onListo(); setModo(''); setMotivo(''); toast(esRet ? 'Devolución anulada' : 'Salida anulada'); });
  const devolver = () => uno(async () => {
    const items = c.items.filter(i => String(dev[i.codigo] || '').trim() !== '').map(i => { const n = kdxNum(dev[i.codigo]); if (n == null) throw new Error(`${i.codigo}: la cantidad no es válida.`); if (n > queda(i)) throw new Error(`${i.codigo}: solo pueden volver ${kdxCant(queda(i), porCod[i.codigo] && porCod[i.codigo].medida)}.`); return { codigo: i.codigo, cantidad: n }; }).filter(i => i.cantidad > 0);
    if (!items.length) throw new Error('Escriba cuánto vuelve.'); if (motivo.trim().length < 4) throw new Error('Escriba el motivo de la devolución.');
    const { data, error } = await sb.rpc('kardex_retornar', { p: { id: idDev.current, origen: c.id, fecha, motivo: motivo.trim(), items } }); if (error || !data) throw error || new Error('No se pudo guardar.');
    idDev.current = kdxUid(); await onListo(); setModo(''); setMotivo(''); setDev({}); toast(`Volvió al almacén: ${soles(data.total)}`);
  });
  const enlace = 'min-h-[44px] underline text-slate-700 text-left'; const raiz = origen || c; const falta = kdxPorEnviar(raiz); const vuelto = devs.reduce((s, x) => s + Number(x.total), 0); const ctrl = (c.mant && c.mant.controles) || []; const cobro = c.destino === 'oscar' && (cierres || []).find(x => !x.anulado && x.filas.some(f => f.id === c.id));
  return (
    <Sheet title={esRet ? `Volvió al almacén: ${kdxQuien(c)}` : `Salida ${c.n}: ${kdxQuien(c)}`} icon={ArrowLeftRight} onClose={() => { if (!busy) onClose(); }}>
      <div data-t="kdx-versalida" className="space-y-4">
        {c.anulado && <div className="text-sm bg-red-50 border border-red-300 rounded-xl p-3 text-red-800"><p className="font-bold">{sig ? 'Corregida: esta versión ya no cuenta' : 'Anulada: no cuenta en el almacén'}</p><p>Motivo: {c.anulado.motivo}. {aUsuario(c.anulado.por)}, {fLarga(c.anulado.fecha)}</p>{sig && <button onClick={() => onAbrir(sig.id)} className="min-h-[44px] underline font-semibold">Ver la versión corregida</button>}</div>}
        <dl className="grid grid-cols-2 gap-3 text-sm">{[['Destino', KDX_DESTINO[c.destino]], ['Fecha', kdxDia(c.fecha)], ...(auto && !esRet ? [['KM', c.km ? fmt(c.km) : 'Estimado'], ['Mano de obra', c.servicio == null ? 'Sin dato' : soles(c.servicio)], ['Empieza de nuevo', ctrl.length ? ctrl.map(x => x.nombre).join(', ') : 'Ningún control']] : []), ['Registró', `${aUsuario(c.por)}, ${fCorta(c.creado)}`], ...(c.recibe ? [['Recibió', c.recibe]] : []), ...(c.motivo ? [[esRet ? 'Motivo' : 'Motivo de la corrección', c.motivo]] : []), ...(c.nota ? [['Nota', c.nota]] : [])].map(([t, x]) => <div key={t}><dt className="text-xs text-slate-600">{t}</dt><dd className="font-semibold break-words">{x || 'Sin dato'}</dd></div>)}</dl>
        {auto && !(c.anulado && sig) && <p data-t="kvs-mant" className={`text-sm rounded-xl p-3 border ${falta ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-emerald-50 border-emerald-300 text-emerald-900'}`}>{falta ? `El mantenimiento de ${c.placa} todavía no llega a la base del Sr. Oscar.${raiz.enviado && raiz.enviado.error ? ` ${raiz.enviado.error}` : ''}` : c.anulado && !esRet ? `El mantenimiento de ${c.placa} también quedó anulado.` : `El mantenimiento de ${c.placa} está al día.`}</p>}
        {cobro && !c.anulado && <p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900" data-t="kvs-cobrado">Ya entró en la cuenta de {mesTxt(cobro.mes)}. Si cambia algo, la diferencia pasa al siguiente mes que se cierre.</p>}
        {!esRet && !c.items.length && c.mant && c.mant.trabajo && <p className="text-sm"><span className="block text-xs text-slate-600">Trabajo, sin repuestos</span><b>{c.mant.trabajo}</b></p>}
        <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm">{c.items.map(i => { const p = porCod[i.codigo] || {}; return <li key={i.codigo} className="py-2 space-y-2"><div className="flex justify-between gap-3"><span className="min-w-0 break-words">{i.codigo} {p.nombre}</span><span className="shrink-0 text-right"><b>{soles(i.total)}</b><span className="block text-xs text-slate-600">{kdxCant(i.cantidad, p.medida)} a {soles(i.costo)}</span></span></div>
          {modo === 'devolver' && <Field label={`¿Cuánto vuelve? Hasta ${kdxCant(queda(i), p.medida)}`}><input value={dev[i.codigo] || ''} onChange={e => setDev({ ...dev, [i.codigo]: e.target.value })} disabled={!queda(i)} inputMode="decimal" className={inputCls} data-dev={i.codigo} /></Field>}</li>; })}</ul>
        <p className="flex justify-between font-bold text-lg"><span>Total al costo</span><span data-t="kvs-total">{soles(c.total)}</span></p>
        {devs.length > 0 && <div className="space-y-1"><p className="font-bold text-sm">Volvió al almacén: {soles(vuelto)}</p>{devs.map(x => <button key={x.id} onClick={() => onAbrir(x.id)} className={enlace + ' block text-sm'}>{kdxDia(x.fecha)}: {soles(x.total)}, {x.motivo}</button>)}</div>}
        {modo === 'devolver' && <Field label="Fecha en que volvió"><input type="date" value={fecha} min={c.fecha} max={dayKey(Date.now())} onChange={e => setFecha(e.target.value)} className={inputCls} /></Field>}
        {modo && <div className="space-y-3"><Field label={modo === 'anular' ? '¿Por qué se anula?' : 'Motivo de la devolución'}><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} data-t="kvs-motivo" /></Field>
          <Btn className="w-full" variant={modo === 'anular' ? 'red' : 'primary'} disabled={busy} onClick={modo === 'anular' ? anular : devolver}>{busy ? 'Guardando…' : modo === 'anular' ? 'Sí, anular' : 'Guardar devolución'}</Btn><Btn variant="ghost" className="w-full" onClick={() => { setModo(''); setMotivo(''); setErr(''); }}>Cancelar</Btn></div>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        {!modo && <div className="flex flex-wrap gap-x-5 text-sm">
          {!c.anulado && !esRet && !devs.length && <button onClick={() => onCorregir(c)} className={enlace}>Corregir</button>}
          {!c.anulado && !esRet && c.items.some(i => queda(i) > 0) && <button onClick={() => { setModo('devolver'); setErr(''); }} className={enlace}>Devolver al almacén</button>}
          {!c.anulado && !devs.length && <button onClick={() => { setModo('anular'); setErr(''); }} className={enlace}>Anular</button>}
          {origen && <button onClick={() => onAbrir(origen.id)} className={enlace}>Ver la salida</button>}
          {anterior && <button onClick={() => onAbrir(anterior.id)} className={enlace}>Ver la versión anterior</button>}</div>}
        {!modo && !c.anulado && devs.length > 0 && <p className="text-sm text-slate-600">Para corregir o anular esta salida, primero anule su devolución.</p>}
      </div>
    </Sheet>
  );
}
function KdxSalidas({ salidas, onAbrir, onNueva }) {
  const [q, setQ] = useState(''); const [mes, setMes] = useState(''); const [des, setDes] = useState(''); const [anu, setAnu] = useState(false); const [tope, setTope] = useState(40);
  if (!salidas.length) return <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3" data-t="kdx-salidas"><p className="font-semibold">Todavía no hay salidas.</p><p className="text-sm text-slate-700">Registre todo lo que se saque del almacén. Si va a un auto, su mantenimiento se crea solo.</p><Btn onClick={onNueva}>Registrar salida</Btn></section>;
  const meses = [...new Set(salidas.map(c => c.fecha.slice(0, 7)))].sort().reverse(); const hayAnu = salidas.some(c => c.anulado); const pal = norm(q).split(/\s+/).filter(Boolean);
  const lista = salidas.filter(c => (anu || !c.anulado) && (!mes || c.fecha.startsWith(mes)) && (!des || c.destino === des) && pal.every(w => norm(`${kdxQuien(c)} ${String(c.placa || '').replace('-', '')} ${c.recibe || ''} ${c.nota || ''} ${c.items.map(i => i.codigo).join(' ')}`).includes(w)));
  const total = lista.filter(c => !c.anulado).reduce((s, c) => s + (c.tipo === 'salida' ? 1 : -1) * Number(c.total), 0);
  return (
    <div className="space-y-4" data-t="kdx-salidas">
      <div className="grid sm:grid-cols-[1fr_200px_200px] gap-2"><input value={q} onChange={e => setQ(e.target.value)} type="search" data-buscador aria-label="Buscar salida" placeholder="Placa, persona o código" className={inputCls} />
        <select value={des} onChange={e => setDes(e.target.value)} aria-label="Destino" className={inputCls}><option value="">Todos los destinos</option>{Object.entries(KDX_DESTINO).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <select value={mes} onChange={e => setMes(e.target.value)} aria-label="Mes" className={inputCls}><option value="">Todos los meses</option>{meses.map(m => <option key={m} value={m}>{new Date(m + '-15T12:00').toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })}</option>)}</select></div>
      <div className="flex flex-wrap items-center justify-between gap-x-4"><p className="text-sm text-slate-700" data-t="kdx-salido">Salió menos lo que volvió: <b>{soles(total)}</b></p>{hayAnu && <label className="min-h-[44px] inline-flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={anu} onChange={e => setAnu(e.target.checked)} className="w-5 h-5" />Mostrar anuladas</label>}</div>
      <ul className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200">
        {lista.slice(0, tope).map(c => <li key={c.id}><button onClick={() => onAbrir(c.id)} data-salida={c.id} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold break-words">{kdxQuien(c)}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{c.tipo === 'retorno' ? 'Volvió al almacén' : KDX_DESTINO[c.destino]}</span><span>{kdxDia(c.fecha)}</span><span>{c.items.length ? `${c.items.length} ${c.items.length === 1 ? 'producto' : 'productos'}` : `Solo mano de obra ${soles(c.servicio)}`}</span></span></span><span className="shrink-0 text-right text-sm"><b className={c.anulado ? 'line-through' : ''}>{c.tipo === 'retorno' ? '− ' : ''}{soles(c.total)}</b>{c.anulado && <span className="block text-xs text-red-800">{c.anulado.corregida ? 'Corregida' : 'Anulada'}</span>}{kdxPorEnviar(c) && <span className="block text-xs text-amber-900">Por enviar</span>}</span><ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button></li>)}
        {!lista.length && <li className="p-5 text-slate-600">No hay salidas con ese filtro.</li>}
      </ul>
      {lista.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 80)}>Ver más ({lista.length - tope} restantes)</Btn>}
    </div>
  );
}
/* Kardex, paso 4 (28 dic 2026): avisos y reportes. Solo lee: todo sale de los mismos movimientos, compras y salidas; lo anulado no cuenta.
   Cada movimiento lleva la fecha de su documento (no el día en que se anotó). Lo que vuelve al almacén resta en la fecha en que volvió. */
const KDX_REPS = [['comprar', 'Lista de compra'], ['producto', 'Kardex de un producto'], ['mes', 'Resumen del almacén'], ['placa', 'Gasto por placa'], ['oscar', 'Cuenta del Sr. Oscar']];
const kdxR2 = n => Math.round(n * 100) / 100; const kdxR3 = n => Math.round(n * 1000) / 1000;
// Lo contado que llegó a su mínimo. Se pide hasta el máximo, en enteros. Sin mínimo (o mínimo 0) no hay aviso.
function kdxPorComprar(prods, ini, saldos) {
  return prods.filter(p => p.activo && ini[p.codigo] && Number(p.minimo) > 0).map(p => {
    const s = saldos[p.codigo] || {}, saldo = Number(s.saldo ?? ini[p.codigo].cantidad), c = s.ult_costo ?? p.costo_ref; const pedir = Math.max(1, Math.ceil(Number(p.maximo ?? p.minimo) - saldo));
    return { p, saldo, pedir, costo: c == null ? null : Number(c), prov: p.proveedor || s.ult_proveedor || 'SIN PROVEEDOR' };
  }).filter(x => x.saldo <= Number(x.p.minimo)).sort((a, b) => a.prov.localeCompare(b.prov, 'es') || a.p.nombre.localeCompare(b.p.nombre, 'es'));
}
// Movimientos vigentes por producto, ordenados por fecha del documento; el conteo inicial siempre va primero
function kdxPorProducto(movs, compras, salidas) {
  const id = Object.fromEntries(movs.map(m => [m.id, m])), co = Object.fromEntries(compras.map(c => [c.id, c])), sa = Object.fromEntries(salidas.map(c => [c.id, c])); const out = {};
  movs.filter(m => !m.anulado).forEach(m => {
    let raiz = m; for (let i = 0; i < 50 && raiz.datos && raiz.datos.corrige && id[raiz.datos.corrige]; i++) raiz = id[raiz.datos.corrige];
    const c = co[m.compra], s = sa[m.salida], cant = Number(m.cantidad); const valor = m.valor == null ? cant * Number(m.costo) : Number(m.valor);
    const que = s ? (s.tipo === 'retorno' ? `Volvió al almacén: ${kdxQuien(s)}` : `Salida: ${kdxQuien(s)}`) : c ? (c.tipo === 'devolucion' ? `Devolución a ${c.proveedor}` : `Compra: ${c.proveedor}`) : m.tipo === 'inicial' ? 'Conteo inicial' : cant ? `Conteo: ${cant < 0 ? 'faltaba' : 'sobraba'}` : 'Conteo: coincide';
    (out[m.codigo] = out[m.codigo] || []).push({ id: m.id, f: s ? s.fecha : c ? c.fecha : dayKey(raiz.fecha), ord: Number(m.orden ?? m.n), n: Number(m.n), ini: m.tipo === 'inicial', aj: m.tipo === 'ajuste', cant, valor, que, compra: c && c.id, salida: s && s.id });
  });
  Object.values(out).forEach(l => { const i = l.find(x => x.ini); if (i) i.f = l.reduce((a, x) => x.f < a ? x.f : a, i.f); l.sort((a, b) => (b.ini - a.ini) || a.f.localeCompare(b.f) || a.ord - b.ord || a.aj - b.aj || a.n - b.n); });
  return out;
}
// Cómo empezó, qué entró, qué salió y qué quedó entre dos fechas. En soles y en cantidad.
function kdxResumen(porProd, desde, hasta) {
  return Object.entries(porProd).map(([codigo, l]) => {
    const r = { codigo, habia: 0, vHabia: 0, conto: 0, vConto: 0, entro: 0, vEntro: 0, salio: 0, vSalio: 0, dif: 0, vDif: 0 };
    l.forEach(m => { if (m.f > hasta) return; const k = m.f < desde ? ['habia', 'vHabia'] : m.ini ? ['conto', 'vConto'] : m.aj ? ['dif', 'vDif'] : m.compra ? ['entro', 'vEntro'] : ['salio', 'vSalio']; const g = k[0] === 'salio' ? -1 : 1; r[k[0]] += g * m.cant; r[k[1]] += g * m.valor; });
    ['habia', 'conto', 'entro', 'salio', 'dif'].forEach(k => { r[k] = kdxR3(r[k]); }); r.queda = kdxR3(r.habia + r.conto + r.entro - r.salio + r.dif); r.vQueda = r.vHabia + r.vConto + r.vEntro - r.vSalio + r.vDif; return r;
  }).filter(r => r.habia || r.conto || r.entro || r.salio || r.dif || Math.abs(r.vQueda) > .004).sort((a, b) => a.codigo.localeCompare(b.codigo));
}
// Lo gastado por placa o persona: repuestos al costo (menos lo que volvió) más la mano de obra anotada en la salida
function kdxGasto(salidas, desde, hasta, destino) {
  const g = {};
  salidas.filter(s => !s.anulado && s.fecha >= desde && s.fecha <= hasta && (!destino || s.destino === destino)).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.n - b.n).forEach(s => {
    const q = kdxQuien(s), k = s.destino + q, x = g[k] = g[k] || { k, quien: q, destino: s.destino, filas: [], rep: 0, mano: 0 }; const rep = (s.tipo === 'retorno' ? -1 : 1) * Number(s.total), mano = s.tipo === 'salida' ? Number(s.servicio || 0) : 0;
    x.filas.push({ s, rep, mano, total: kdxR2(rep + mano) }); x.rep = kdxR2(x.rep + rep); x.mano = kdxR2(x.mano + mano);
  });
  return Object.values(g).map(x => ({ ...x, total: kdxR2(x.rep + x.mano) })).sort((a, b) => b.total - a.total || a.quien.localeCompare(b.quien));
}
// Kardex promedio ponderado de un producto entre dos fechas. Ingresos: lo que aumenta el almacén. Consumo: lo que lo baja. Saldo: cantidad, costo promedio y valor.
function kdxTarjeta(l, desde, hasta) {
  let s = 0, v = 0, previo = null; const filas = [];
  (l || []).forEach(m => { s = kdxR3(s + m.cant); v += m.valor; const x = { ...m, s, v, prom: s > 0 ? v / s : null }; if (m.f < desde) previo = x; else if (m.f <= hasta) filas.push(x); });
  return { previo, filas, ahora: { s, v, prom: s > 0 ? v / s : null } };
}
const KDX_COLS_TARJETA = [{ h: 'Fecha', w: 13, fmt: F.fecha }, { h: 'Detalle', w: 44 }, { h: 'Cantidad' }, { h: 'Costo unitario', fmt: F.sol }, { h: 'Costo total', fmt: F.sol }, { h: 'Cantidad' }, { h: 'Costo unitario', fmt: F.sol }, { h: 'Costo total', fmt: F.sol }, { h: 'Cantidad' }, { h: 'Costo promedio', fmt: F.sol }, { h: 'Valor', fmt: F.sol }];
const KDX_GRUPOS = [['', 1, 2], ['INGRESOS', 3, 5], ['CONSUMO', 6, 8], ['SALDO', 9, 11]];
function kdxFilasTarjeta(l, desde, hasta) {
  const { previo, filas } = kdxTarjeta(l, desde, hasta); const fin = x => [x.s, x.prom == null ? null : kdxUn4(x.prom), kdxR2(x.v)];
  return [...(previo ? [[xdia(desde), 'Saldo anterior', null, null, null, null, null, null, ...fin(previo)]] : []), ...filas.map(m => { const c = m.cant || m.ini ? [Math.abs(m.cant), m.cant ? kdxUn4(m.valor / m.cant) : null, kdxR2(Math.abs(m.valor))] : [null, null, null], no = [null, null, null]; return [xdia(m.f), m.que, ...(m.cant < 0 ? [...no, ...c] : [...c, ...no]), ...fin(m)]; })];
}
// Hoja «Consulta»: se escribe un código o parte del nombre en el recuadro amarillo y sale su kardex. Los datos van en una hoja oculta.
function kdxHojaConsulta(wb, { prods, hechos, desde, hasta, nota, elegido }) {
  const ws = wb.addWorksheet('Consulta', { views: [{ state: 'frozen', ySplit: 10 }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } }), dt = wb.addWorksheet('Datos', { state: 'hidden' }); const D = 'Datos!', C = 'Consulta!$B$4';
  const pinta = c => { c.font = { bold: true, color: { argb: XC.oro } }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; }; const borde = { style: 'thin', color: { argb: XC.borde } };
  const l = prods.filter(p => p.activo || hechos[p.codigo]); const tarj = Object.fromEntries(l.map(p => [p.codigo, kdxFilasTarjeta(hechos[p.codigo], desde, hasta)])); let k = 1, max = 1;
  l.forEach(p => { tarj[p.codigo].forEach((f, i) => { dt.getCell(k, 1).value = `${p.codigo}|${i + 1}`; f.forEach((x, j) => { if (x != null) dt.getCell(k, j + 2).value = x; }); k++; }); max = Math.max(max, tarj[p.codigo].length); });
  const ini = l.find(p => p.codigo === elegido) || l.find(p => tarj[p.codigo].length) || l[0], texto = p => `${p.codigo} ${p.nombre}${p.marca ? ' ' + p.marca : ''}`; const pos = l.indexOf(ini) + 2, n = l.length + 1;
  dt.getCell('S1').value = 0; let van = 0; const hall = l.filter(p => texto(p).includes(ini.codigo));
  l.forEach((p, i) => { const r = i + 2; if (hall.includes(p)) van++; dt.getCell('N' + r).value = texto(p); dt.getCell('O' + r).value = p.codigo; dt.getCell('P' + r).value = p.nombre; dt.getCell('Q' + r).value = p.marca || 'Sin marca'; dt.getCell('R' + r).value = p.medida || 'Por definir'; dt.getCell('S' + r).value = { formula: `S${r - 1}+IF(ISNUMBER(SEARCH(SUBSTITUTE(TRIM(${C})," ","*"),N${r})),1,0)`, result: van }; });
  dt.getCell('U1').value = { formula: `IF(TRIM(${C})="",0,IFERROR(MATCH(TRIM(${C}),O1:O${n},0),IFERROR(MATCH(TRIM(${C}),N1:N${n},0),IFERROR(MATCH(1,S1:S${n},0),0))))`, result: pos }; dt.getCell('U2').value = { formula: `IF(U1=0,"",INDEX(O1:O${n},U1))`, result: ini.codigo };
  ws.columns = [...KDX_COLS_TARJETA.map((c, i) => ({ width: i === 1 ? 46 : 15 })), { width: 3 }, { width: 60 }]; ws.mergeCells('A1:K1'); ws.mergeCells('A2:K2'); ws.mergeCells('B4:F4'); ws.mergeCells('B5:F5'); ws.mergeCells('B6:F6');
  ws.getCell('A1').value = 'PAJOR SAC. Kardex por producto'; pinta(ws.getCell('A1')); ws.getCell('A1').alignment = { vertical: 'middle' }; ws.getRow(1).height = 28; ws.getCell('A2').value = nota; ws.getCell('A2').font = { italic: true, size: 10 };
  const rot = (c, x) => { ws.getCell(c).value = x; ws.getCell(c).font = { bold: true }; }; rot('A4', 'Buscar'); const b = ws.getCell('B4'); b.value = ini.codigo; b.font = { bold: true, size: 14 }; b.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2B3' } }; b.border = { top: borde, bottom: borde, left: borde, right: borde }; b.alignment = { vertical: 'middle' }; ws.getRow(4).height = 26;
  b.dataValidation = { type: 'list', allowBlank: true, showErrorMessage: false, showInputMessage: true, promptTitle: 'Buscar producto', prompt: 'Escriba el código o parte del nombre, o elija de la lista.', formulae: [`${D}$N$2:$N$${n}`] };
  ws.getCell('B5').value = { formula: `IF(${D}U1=0,"No hay ningún producto con ese texto",IF(${D}S${n}>1,"Hay "&${D}S${n}&" parecidos: están a la derecha. Para ver otro, escriba su código",""))`, result: van > 1 ? `Hay ${van} parecidos: están a la derecha. Para ver otro, escriba su código` : '' }; ws.getCell('B5').font = { italic: true, size: 10 };
  rot('A6', 'Producto'); ws.getCell('B6').value = { formula: `IF(${D}U1=0,"",${D}U2&"  "&INDEX(${D}P1:P${n},${D}U1)&"  "&INDEX(${D}Q1:Q${n},${D}U1))`, result: `${ini.codigo}  ${ini.nombre}  ${ini.marca || 'Sin marca'}` }; ws.getCell('B6').font = { bold: true };
  rot('A7', 'Medida'); ws.getCell('B7').value = { formula: `IF(${D}U1=0,"",INDEX(${D}R1:R${n},${D}U1))`, result: ini.medida || 'Por definir' };
  const T = tarj[ini.codigo], ult = T[T.length - 1]; dt.getCell('U3').value = { formula: `IF(U1=0,0,COUNTIF(A1:A${Math.max(k - 1, 1)},U2&"|*"))`, result: T.length };
  [['H', 'Queda', 8], ['I', 'Costo promedio', 9], ['J', 'Valor', 10]].forEach(([c, h, i]) => { ws.getCell(c + 6).value = h; pinta(ws.getCell(c + 6)); ws.getCell(c + 6).alignment = { horizontal: 'center' }; const L = 'BCDEFGHIJKL'[i], x = ws.getCell(c + 7), m = `INDEX(${D}$${L}:$${L},MATCH(${D}$U$2&"|"&${D}$U$3,${D}$A:$A,0))`; x.value = { formula: `IFERROR(IF(${m}="","",${m}),"Sin contar")`, result: ult ? ult[i] ?? '' : 'Sin contar' }; if (i > 8) x.numFmt = F.sol; x.font = { bold: true, size: 13 }; x.alignment = { horizontal: 'center' }; });
  KDX_GRUPOS.forEach(([txt, a, z]) => { for (let i = a; i <= z; i++) pinta(ws.getCell(9, i)); ws.mergeCells(9, a, 9, z); ws.getCell(9, a).value = txt || null; ws.getCell(9, a).alignment = { horizontal: 'center' }; });
  KDX_COLS_TARJETA.forEach((c, i) => { const x = ws.getCell(10, i + 1); x.value = c.h; pinta(x); x.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }; }); ws.getCell('M10').value = 'Productos parecidos'; pinta(ws.getCell('M10'));
  for (let i = 1; i <= max; i++) { const w = `${D}$W$${i}`; dt.getCell('W' + i).value = { formula: `IFERROR(MATCH($U$2&"|${i}",$A:$A,0),0)`, result: T[i - 1] ? l.slice(0, l.indexOf(ini)).reduce((s, p) => s + tarj[p.codigo].length, 0) + i : 0 };
    KDX_COLS_TARJETA.forEach((c, j) => { const L = 'BCDEFGHIJKL'[j], x = ws.getCell(10 + i, j + 1), v = T[i - 1] && T[i - 1][j]; x.value = { formula: `IF(${w}=0,"",IF(INDEX(${D}$${L}:$${L},${w})="","",INDEX(${D}$${L}:$${L},${w})))`, result: v == null ? '' : v }; if (c.fmt) x.numFmt = c.fmt; x.border = { bottom: borde }; x.alignment = { vertical: 'top', wrapText: j === 1, horizontal: j > 1 ? 'right' : 'left' }; }); }
  for (let i = 1; i <= 25; i++) ws.getCell('M' + (10 + i)).value = { formula: `IFERROR(INDEX(${D}$N$1:$N$${n},MATCH(${i},${D}$S$1:$S$${n},0)),"")`, result: hall[i - 1] ? texto(hall[i - 1]) : '' };
  wb.calcProperties = { fullCalcOnLoad: true };
}
const fmt3 = n => Number(n).toLocaleString('es-PE', { maximumFractionDigits: 3 });
const kdxMayus = t => String(t || '').trim().replace(/\s+/g, ' ').toUpperCase();
function useAncho(px) { const q = `(min-width:${px}px)`; const [si, setSi] = useState(() => matchMedia(q).matches); useEffect(() => { const m = matchMedia(q), f = () => setSi(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []); return si; }
async function kdxExcel(hojas) {
  const ExcelJS = await cargarExcelJS(); const wb = new ExcelJS.Workbook(); wb.creator = 'Pajor SAC';
  hojas.forEach(({ nombre, titulo, nota, cols, filas, suma = [], grupos, arma }) => {
    if (arma) return arma(wb); const H = grupos ? 4 : 3; // fila de los títulos
    const ws = wb.addWorksheet(nombre, { views: [{ state: 'frozen', ySplit: H }], pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } }); const n = cols.length; ws.columns = cols.map(c => ({ width: Math.max(c.w || 14, ...c.h.split(' ').map(x => x.length + 5)) })); // sitio para la flecha del filtro
    const pinta = c => { c.font = { bold: true, color: { argb: XC.oro } }; c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: XC.negro } }; };
    ws.mergeCells(1, 1, 1, n); ws.mergeCells(2, 1, 2, n); ws.getCell(1, 1).value = `PAJOR SAC. ${titulo}`; pinta(ws.getCell(1, 1)); ws.getRow(1).height = 28; ws.getCell(1, 1).alignment = { vertical: 'middle' }; ws.getCell(2, 1).value = nota; ws.getCell(2, 1).font = { italic: true, size: 10 };
    (grupos || []).forEach(([txt, a, b]) => { for (let i = a; i <= b; i++) pinta(ws.getCell(3, i)); if (b > a) ws.mergeCells(3, a, 3, b); const x = ws.getCell(3, a); x.value = txt || null; x.alignment = { horizontal: 'center' }; });
    cols.forEach((c, i) => { const x = ws.getCell(H, i + 1); x.value = c.h; pinta(x); x.alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' }; }); ws.getRow(H).height = 34;
    filas.forEach((f, r) => cols.forEach((c, i) => { const x = ws.getCell(H + 1 + r, i + 1); x.value = f[i] == null || f[i] === '' ? null : f[i]; if (c.fmt) x.numFmt = c.fmt; x.alignment = { vertical: 'top', wrapText: true }; x.border = { bottom: { style: 'thin', color: { argb: XC.borde } } }; }));
    if (filas.length) { ws.autoFilter = { from: { row: H, column: 1 }, to: { row: H + filas.length, column: n } }; const r = H + 1 + filas.length; for (let i = 1; i <= n; i++) pinta(ws.getCell(r, i)); ws.getCell(r, 1).value = suma.length ? 'TOTAL' : null; suma.forEach(i => { const L = ws.getColumn(i + 1).letter, x = ws.getCell(r, i + 1); x.value = { formula: `SUBTOTAL(9,${L}${H + 1}:${L}${r - 1})`, result: kdxR2(filas.reduce((s, f) => s + (Number(f[i]) || 0), 0)) }; if (cols[i].fmt) x.numFmt = cols[i].fmt; }); }
    else ws.getCell(H + 1, 1).value = 'Sin datos en este periodo';
  });
  return wb.xlsx.writeBuffer();
}
/* Cierre de la cuenta del Sr. Oscar (28 dic 2026). La cuenta la calcula la base (kardex_cuenta): lo que vale hoy cada salida menos lo ya cobrado.
   Un mes cerrado queda congelado; si algo de ese mes cambia, la diferencia entra sola como ajuste en el siguiente. */
const kdxMesSig = m => { const [y, x] = m.split('-').map(Number); return x === 12 ? `${y + 1}-01` : `${y}-${String(x + 1).padStart(2, '0')}`; }; const kdxFinMes = m => dayKey(new Date(Number(m.slice(0, 4)), Number(m.slice(5)), 0, 12));
const kdxMonto = n => `${n < 0 ? '− ' : ''}${soles(Math.abs(n))}`;
const kdxEstado = c => Number(c.total) === 0 ? 'Sin cobro' : c.pagado ? `Pagado el ${kdxDia(c.pagado.fecha)}` : Number(c.total) < 0 ? 'A favor del Sr. Oscar' : 'Por pagar';
function KdxCierres({ cierres, salidas, onAbrir }) {
  const [todos, setTodos] = useState(false); const hoy = dayKey(Date.now()); const vivos = cierres.filter(c => !c.anulado).sort((a, b) => b.mes.localeCompare(a.mes)); const prim = salidas.filter(s => s.destino === 'oscar' && !s.anulado).map(s => s.fecha.slice(0, 7)).sort()[0];
  const sig = vivos.length ? kdxMesSig(vivos[0].mes) : prim; if (!sig) return null; const listo = kdxFinMes(sig) <= hoy; const debe = kdxR2(vivos.filter(c => !c.pagado).reduce((s, c) => s + Number(c.total), 0));
  return (
    <section className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200" data-t="kdr-cierres">
      <div className="p-3 sm:px-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2"><div><p className="font-bold">Meses cerrados</p><p className="text-sm text-slate-600">{!vivos.length ? 'Todavía no hay ninguno.' : debe > 0 ? <>Por pagar: <b>{soles(debe)}</b></> : debe < 0 ? <>A favor del Sr. Oscar: <b>{soles(-debe)}</b></> : 'Todo pagado.'}</p></div>
        {listo ? <Btn onClick={() => onAbrir({ mes: sig })}>Cerrar {mesTxt(sig)}</Btn> : <p className="text-sm text-slate-600"><span className="inline-block first-letter:uppercase">{mesTxt(sig)}</span> se puede cerrar desde el {kdxDia(kdxFinMes(sig))}</p>}</div>
      {vivos.slice(0, todos ? 999 : 3).map(c => <button key={c.id} data-cierre={c.mes} onClick={() => onAbrir(c)} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold capitalize">{mesTxt(c.mes)}</span><span className={`block text-xs ${c.pagado ? 'text-emerald-800' : Number(c.total) > 0 ? 'text-amber-900' : 'text-slate-600'}`}>{kdxEstado(c)}</span></span><b className="shrink-0">{kdxMonto(Number(c.total))}</b><ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button>)}
      {vivos.length > 3 && <button onClick={() => setTodos(!todos)} className="w-full min-h-[44px] text-sm underline">{todos ? 'Ver menos' : `Ver los ${vivos.length}`}</button>}
    </section>);
}
function KdxCierre({ c, cierres, toast, onClose, onListo, onSalida }) {
  const nuevo = !c.id; const [d, setD] = useState(nuevo ? null : c); const [modo, setModo] = useState(''); const [fecha, setFecha] = useState(dayKey(Date.now())); const [nota, setNota] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const id = useRef(kdxUid());
  const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); };
  const cuenta = () => uno(async () => { const { data, error } = await sb.rpc('kardex_cuenta', { p_mes: c.mes }); if (error || !data) throw error || new Error('No se pudo leer la cuenta.'); setD(data); }); useEffect(() => { if (nuevo) cuenta(); }, []);
  const rpc = async (fn, a) => { const { data, error } = await sb.rpc(fn, a); if (error || !data) throw error || new Error('No se pudo guardar.'); setModo(''); setNota(''); setD(data); try { await onListo(); } catch (e) {} return data; };
  const cerrar = () => uno(async () => { await rpc('kardex_cerrar_mes', { p_id: id.current, p_mes: c.mes, p_total: Number(d.total) }); toast(`${mesTxt(c.mes)}: mes cerrado`); });
  const pagar = () => uno(async () => { if (!fecha) throw new Error('Escriba la fecha del pago.'); await rpc('kardex_cierre_pagar', { p_id: d.id, p_fecha: fecha, p_nota: nota.trim() || null }); toast('Pago anotado'); });
  const quitar = () => uno(async () => { if (nota.trim().length < 4) throw new Error('Escriba el motivo.'); await rpc('kardex_cierre_pagar', { p_id: d.id, p_fecha: null, p_nota: nota.trim() }); toast('Pago quitado'); });
  const abrir = () => uno(async () => { if (nota.trim().length < 4) throw new Error('Escriba el motivo.'); await rpc('kardex_cierre_anular', { p_id: d.id, p_motivo: nota.trim() }); toast('Mes reabierto'); onClose(); });
  const filas = (d && d.filas) || [], propias = filas.filter(f => !f.ajuste), aj = filas.filter(f => f.ajuste); const tot = f => kdxR2(Number(f.rep) + Number(f.mano)); const cerrado = d && d.id, pag = cerrado && d.pagado, total = d ? Number(d.total) : 0; const ultimo = cerrado && !cierres.some(x => !x.anulado && x.mes > d.mes);
  const linea = f => `${kdxDia(f.fecha)}, ${f.placa}: ${f.tipo === 'retorno' ? 'volvió ' : ''}${f.detalle}`; const parte = f => [Number(f.rep) ? `Repuestos ${kdxMonto(Number(f.rep))}` : '', Number(f.mano) ? `Mano de obra ${kdxMonto(Number(f.mano))}` : ''].filter(Boolean);
  const txt = () => `*Cuenta del Sr. Oscar, ${mesTxt(d.mes)}*\n\n` + propias.map(f => `- ${linea(f)}. ${kdxMonto(tot(f))}`).join('\n') + (aj.length ? `\n\n*Ajustes de meses anteriores*\n` + aj.map(f => `- ${linea(f)}. ${f.motivo}. ${kdxMonto(tot(f))}`).join('\n') : '') + `\n\nRepuestos: ${kdxMonto(Number(d.repuestos))}\nMano de obra: ${kdxMonto(Number(d.mano))}\n*Total: ${kdxMonto(total)}*${pag ? `\n${kdxEstado(d)}` : ''}`;
  const bajar = () => uno(async () => { let buf; try { buf = await kdxExcel([{ nombre: 'Cuenta', titulo: `Cuenta del Sr. Oscar, ${mesTxt(d.mes)}`, nota: `${cerrado ? kdxEstado(d) : 'Sin cerrar'}. Costos con IGV. Generado el ${fLarga(Date.now())}`, suma: [5, 6, 7], cols: [{ h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Placa', w: 11 }, { h: 'Salida', w: 9 }, { h: 'Detalle', w: 60 }, { h: 'Ajuste de un mes anterior', w: 28 }, { h: 'Repuestos', fmt: F.sol }, { h: 'Mano de obra', fmt: F.sol }, { h: 'Total', fmt: F.sol }], filas: filas.map(f => [xdia(f.fecha), f.placa, f.n, (f.tipo === 'retorno' ? 'Volvió: ' : '') + f.detalle, f.motivo, Number(f.rep), Number(f.mano), tot(f)]) }]); } catch (e) { throw new Error('No se pudo generar el Excel. Revise su conexión.'); }
    const nombre = `Pajor_Cuenta_Sr_Oscar_${d.mes}.xlsx`; if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); toast('Excel descargado'); });
  const lista = l => <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm">{l.map(f => <li key={f.id}><button onClick={() => onSalida(f.id)} className="w-full text-left py-2 min-h-[44px] flex justify-between gap-3 hover:bg-slate-50"><span className="min-w-0"><span className="block break-words"><b>{f.placa}</b> {f.tipo === 'retorno' ? 'Volvió: ' : ''}{f.detalle}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{kdxDia(f.fecha)}</span>{Number(f.mano) !== 0 && parte(f).map(x => <span key={x}>{x}</span>)}{f.motivo && <span className="text-amber-900">{f.motivo}</span>}</span></span><b className="shrink-0">{kdxMonto(tot(f))}</b></button></li>)}</ul>;
  const enlace = 'min-h-[44px] underline text-slate-700 text-left'; const va = m => { setModo(m); setErr(''); setNota(m === 'pagar' && pag ? pag.nota || '' : ''); if (m === 'pagar') setFecha(pag ? pag.fecha : dayKey(Date.now())); };
  return (
    <Sheet title={`${cerrado ? 'Cuenta de' : 'Cerrar'} ${mesTxt(c.mes)}`} icon={Wallet} onClose={() => { if (!busy) onClose(); }}>
      <div data-t="kdx-cierre" className="space-y-4">
        {!d && !err && <p className="text-slate-600">Sacando la cuenta…</p>}
        {d && <>
          {cerrado && <p data-t="kci-estado" className={`text-sm rounded-xl p-3 border ${pag || !total ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'}`}><b>{kdxEstado(d)}</b>{pag && pag.nota ? `. ${pag.nota}` : ''}. Cerrado por {aUsuario(d.por)}, {fCorta(d.creado)}.</p>}
          {propias.length > 0 && lista(propias)}{!filas.length && <p className="text-slate-600">No hay nada por cobrar en ese mes.</p>}
          {aj.length > 0 && <div className="space-y-2" data-t="kci-ajustes"><p className="font-bold text-sm">Ajustes de meses ya cerrados: {kdxMonto(aj.reduce((s, f) => s + tot(f), 0))}</p>{lista(aj)}</div>}
          <div className="rounded-xl bg-slate-100 p-3 space-y-1" data-t="kci-total"><p className="flex justify-between gap-3 text-sm"><span>Repuestos</span><span>{kdxMonto(Number(d.repuestos))}</span></p><p className="flex justify-between gap-3 text-sm"><span>Mano de obra</span><span>{kdxMonto(Number(d.mano))}</span></p><p className="flex justify-between gap-3 font-bold text-lg"><span>{total < 0 ? 'A favor del Sr. Oscar' : pag ? 'Total pagado' : 'Debe al Sr. Minaya'}</span><span>{soles(Math.abs(total))}</span></p></div>
          {!cerrado && <><p className="text-sm text-slate-700">Al cerrar, este monto queda fijo. Si después se corrige algo de ese mes, la diferencia entra en el siguiente.</p><Btn className="w-full" disabled={busy} onClick={cerrar}>{busy ? 'Guardando…' : 'Cerrar mes'}</Btn></>}
          {cerrado && !modo && total !== 0 && !pag && <Btn className="w-full" onClick={() => va('pagar')}>Marcar como pagado</Btn>}
          {modo && <div className="space-y-3 rounded-xl border-2 border-slate-200 p-3">{modo === 'pagar' && <Field label="¿Qué día se pagó?"><input type="date" value={fecha} max={dayKey(Date.now())} onChange={e => setFecha(e.target.value)} className={inputCls} data-t="kci-fecha" /></Field>}
            <Field label={modo === 'pagar' ? 'Detalle (opcional)' : modo === 'quitar' ? '¿Por qué se quita el pago?' : '¿Por qué se reabre el mes?'} hint={modo === 'pagar' ? 'Ejemplo: transferencia, número de operación.' : null}><input value={nota} onChange={e => setNota(e.target.value)} className={inputCls} data-t="kci-nota" /></Field>
            <Btn className="w-full" variant={modo === 'pagar' ? 'primary' : 'red'} disabled={busy} onClick={modo === 'pagar' ? pagar : modo === 'quitar' ? quitar : abrir}>{busy ? 'Guardando…' : modo === 'pagar' ? 'Guardar pago' : modo === 'quitar' ? 'Sí, quitar el pago' : 'Sí, reabrir'}</Btn><Btn variant="ghost" className="w-full" onClick={() => va('')}>Cancelar</Btn></div>}
        </>}
        {err && <div role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3 space-y-1"><p>{err}</p>{nuevo && !cerrado && <button onClick={cuenta} className="min-h-[44px] underline">Volver a sacar la cuenta</button>}</div>}
        {d && !modo && <div className="flex flex-wrap gap-x-5 text-sm">{filas.length > 0 && <><button onClick={async () => toast(await copiar(txt()) ? 'Copiado. Ya puede pegarlo en WhatsApp' : 'No se pudo copiar')} className={enlace}>Copiar para WhatsApp</button><button disabled={busy} onClick={bajar} className={enlace}>Bajar Excel</button></>}
          {pag && <><button onClick={() => va('pagar')} className={enlace}>Corregir el pago</button><button onClick={() => va('quitar')} className={enlace}>Quitar el pago</button></>}{cerrado && !pag && ultimo && <button onClick={() => va('reabrir')} className={enlace}>Reabrir el mes</button>}</div>}
      </div>
    </Sheet>);
}
/* Kardex, paso 5 (28 dic 2026): conteo mensual. Se cuenta sin ver el saldo; al revisar salen las diferencias y al aprobar el saldo pasa a ser lo contado.
   Lo contado manda: si después se registra o corrige algo de antes del conteo, la base vuelve a sacar la diferencia sola (kardex_revisar_saldos). */
const kdxMovido = i => i.cant != null; const kdxResta = (a, b) => Math.round((Number(a) - Number(b)) * 1000) / 1000;
const kdxAbierto = conteos => conteos.find(c => !c.aprobado && !c.anulado);
// Los que más se mueven (salidas de 90 días) y los más caros (valor en el almacén), por turnos; si faltan, los que hace más tiempo no se cuentan
function kdxPrincipales(prods, ini, saldos, salidas, ajustes, n) {
  const act = prods.filter(p => p.activo && ini[p.codigo]), desde = dayKey(Date.now() - 90 * 864e5), veces = {}, visto = {};
  salidas.filter(s => s.tipo === 'salida' && !s.anulado && s.fecha >= desde).forEach(s => s.items.forEach(i => { veces[i.codigo] = (veces[i.codigo] || 0) + 1; })); ajustes.forEach(a => { if (!visto[a.codigo] || a.fecha > visto[a.codigo]) visto[a.codigo] = a.fecha; });
  const val = p => Number((saldos[p.codigo] || {}).valor || 0); const mov = act.filter(p => veces[p.codigo]).sort((a, b) => veces[b.codigo] - veces[a.codigo] || val(b) - val(a)), caro = act.filter(p => val(p) > 0).sort((a, b) => val(b) - val(a)), resto = [...act].sort((a, b) => (visto[a.codigo] || '').localeCompare(visto[b.codigo] || '') || a.codigo.localeCompare(b.codigo));
  const out = new Set(); for (let i = 0; i < act.length && out.size < n; i++) [mov[i], caro[i]].forEach(p => { if (p && out.size < n) out.add(p.codigo); }); resto.forEach(p => { if (out.size < n) out.add(p.codigo); }); return [...out];
}
// Avisa cuando pasó más de un mes sin contar, o medio año sin contar todo. Se cuenta desde el conteo inicial.
function kdxTocaContar(conteos, ini) {
  const l = Object.values(ini).map(m => dayKey(m.fecha)).sort(); if (!l.length || kdxAbierto(conteos)) return ''; const ya = conteos.filter(c => c.aprobado && !c.anulado).map(c => ({ t: c.tipo, f: dayKey(c.aprobado.en) })); const ult = (f, d) => f.map(x => x.f).concat(d).sort().pop(); const hace = f => Math.round((new Date(dayKey(Date.now()) + 'T12:00') - new Date(f + 'T12:00')) / 864e5);
  return hace(ult(ya.filter(x => x.t === 'todo'), l[0])) > 182 ? 'Ya toca contar todo el almacén (se hace 2 veces al año).' : hace(ult(ya, l[0])) > 31 ? 'Ya toca el conteo del mes.' : '';
}
function KdxConteos({ conteos, prods, ini, saldos, salidas, ajustes, toast, onAbrir, onListo }) {
  const [tipo, setTipo] = useState('parcial'); const [n, setN] = useState(60); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [anu, setAnu] = useState(false); const id = useRef(kdxUid()); const ocupado = useRef(false);
  const cont = prods.filter(p => p.activo && ini[p.codigo]).length, sin = prods.filter(p => p.activo).length - cont; const abierto = kdxAbierto(conteos); const lista = conteos.filter(c => c !== abierto && (anu || !c.anulado)); const todo = conteos.find(c => c.tipo === 'todo' && c.aprobado && !c.anulado);
  const empezar = async () => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { const { data, error } = await sb.rpc('kardex_conteo_abrir', { p_id: id.current, p_tipo: tipo, p_codigos: tipo === 'todo' ? null : kdxPrincipales(prods, ini, saldos, salidas, ajustes, n) }); if (error || !data) throw error || new Error('No se pudo empezar.'); id.current = kdxUid(); await onListo(); onAbrir(data.id); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); };
  const hechos = c => Object.values(c.items).filter(kdxMovido).length; const op = (k, l, s) => <button type="button" data-t={'kco-' + k} aria-pressed={tipo === k} onClick={() => setTipo(k)} className={`min-h-[56px] p-3 rounded-xl text-left border-2 ${tipo === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}><span className="block font-semibold">{l}</span><span className="block text-xs opacity-90">{s}</span></button>;
  return (
    <div className="space-y-4" data-t="kdx-conteos">
      {abierto ? <section className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3" data-t="kco-abierto"><div><p className="font-bold">Conteo en curso</p><p className="text-sm text-slate-600">{abierto.tipo === 'todo' ? 'Todo el almacén' : 'Los principales'}, desde el {fCorta(abierto.creado)}. Contados {fmt(hechos(abierto))} de {fmt(Object.keys(abierto.items).length)}.</p></div><Btn className="w-full" onClick={() => onAbrir(abierto.id)}>Seguir contando</Btn></section>
        : !cont ? <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2"><p className="font-semibold">Primero va el conteo inicial.</p><p className="text-sm text-slate-700">Cada producto se cuenta una vez en Productos. Desde entonces, aquí se compara cada mes lo que hay con lo que debería haber.</p></section>
        : <section className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3" data-t="kco-nuevo"><p className="font-bold">Nuevo conteo</p>
          <div className="grid sm:grid-cols-2 gap-2">{op('parcial', 'Los principales', 'Los que más se mueven y los más caros. Cada mes.')}{op('todo', 'Todo el almacén', `${fmt(cont)} ${cont === 1 ? 'producto' : 'productos'}. Dos veces al año.`)}</div>
          {tipo === 'parcial' && cont > 30 && <Field label="¿Cuántos productos?"><select value={n} onChange={e => setN(Number(e.target.value))} className={inputCls} data-t="kco-n">{[30, 60, 100].map(x => <option key={x} value={x}>{Math.min(x, cont) < x ? `Los ${cont}` : x}</option>)}</select></Field>}
          <p className="text-sm text-slate-600">{todo ? `La última vez que se contó todo fue el ${fCorta(todo.aprobado.en)}.` : 'Todavía no se ha hecho un conteo de todo el almacén.'}{sin > 0 ? ` ${sin === 1 ? 'Falta 1 producto' : `Faltan ${fmt(sin)} productos`} de conteo inicial: no ${sin === 1 ? 'entra' : 'entran'} aquí.` : ''}</p>
          {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}<Btn className="w-full" disabled={busy} onClick={empezar}>{busy ? 'Espere…' : 'Empezar a contar'}</Btn></section>}
      {conteos.some(c => c.anulado) && <label className="min-h-[44px] flex items-center gap-2 text-sm"><input type="checkbox" checked={anu} onChange={e => setAnu(e.target.checked)} className="w-5 h-5" />Ver anulados</label>}
      {lista.length > 0 && <ul className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200" data-t="kco-lista">{lista.map(c => { const a = c.aprobado; return <li key={c.id}><button onClick={() => onAbrir(c.id)} data-conteo={c.id} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold">{c.tipo === 'todo' ? 'Todo el almacén' : 'Los principales'}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{fCorta(a ? a.en : c.creado)}</span><span>{fmt(hechos(c))} contados</span>{c.anulado && <span className="text-red-800">Anulado</span>}</span></span>{a && <span className="shrink-0 text-right text-sm"><b>{a.contados === a.iguales ? 'Todo coincide' : `${fmt(a.contados - a.iguales)} con diferencia`}</b></span>}<ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button></li>; })}</ul>}
    </div>);
}
// Una línea para contar. Se guarda sola al salir de la casilla o con Enter. Nunca dice cuánto debería haber.
function KdxContarFila({ p, item, otra, borrador, onGuardar, onPend }) {
  const ya = item && item.cant != null ? String(item.cant) : ''; const [v, setV] = useState(otra ? '' : borrador ?? ya); const [est, setEst] = useState(''); const [err, setErr] = useState(''); const [mov, setMov] = useState(false); const enviando = useRef(false); const ult = useRef(null);
  const antes = useRef(ya); useEffect(() => { if (!otra && !enviando.current && v.trim() === antes.current) setV(ya); antes.current = ya; }, [ya]); const pend = v.trim() !== (otra ? '' : ya); useEffect(() => { if (!otra) onPend(p.codigo, pend ? v : null); }, [pend, v]); // lo que no se pudo guardar no se pierde al buscar otro producto
  const guardar = async forzar => {
    const t = v.trim(); if (enviando.current) { ult.current = true; return; } if (!forzar && !otra && t === ya) { setErr(''); return; } if (otra && !t) return; const n = t === '' ? null : kdxNum(t); if (t !== '' && n == null) { setErr('Escriba solo la cantidad, por ejemplo 12.'); return; }
    enviando.current = true; setEst('va'); setErr(''); try { await onGuardar(p.codigo, n, !!(otra || forzar)); setMov(false); setEst('ok'); } catch (e) { setEst(''); const m = kdxError(e); setMov(/movió después/.test(m)); setErr(m); } enviando.current = false; };
  useEffect(() => { if (est === 'ok' && ult.current) { ult.current = null; if (pend) guardar(); } }, [est, ya]);
  const sig = e => { if (e.key !== 'Enter') return; e.preventDefault(); const l = [...document.querySelectorAll('[data-t=kco-cant]')], x = l[l.indexOf(e.target) + 1]; if (x) x.focus(); else e.target.blur(); };
  return (
    <li className="p-3 space-y-1" data-contar={p.codigo}><label className="flex items-center gap-3"><span className="flex-1 min-w-0"><span className="block font-semibold text-sm break-words">{p.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{p.codigo}</span>{p.marca && <span>{p.marca}</span>}<span>{p.categoria}</span></span></span>
      <span className="shrink-0 w-28 text-right"><input value={v} onChange={e => { setV(e.target.value); setEst(''); }} onBlur={() => guardar()} onKeyDown={sig} inputMode="decimal" autoComplete="off" enterKeyHint="next" aria-label={`Cantidad contada de ${p.nombre}`} className={inputCls + ' text-right'} data-t="kco-cant" /><span className="block text-xs text-slate-600 h-4">{est === 'va' ? 'Guardando…' : !pend && ya && !otra ? <span className="text-emerald-800">Guardado</span> : p.medida}</span></span></label>
      {err && <p role="alert" className="text-sm font-semibold text-red-800">{err} <button type="button" onClick={() => guardar(mov)} className="min-h-[44px] underline">{mov ? 'Ya lo conté otra vez, guardar' : 'Reintentar'}</button></p>}</li>);
}
function KdxConteo({ c, prods, ini, saldos, ajustes, toast, onClose, onListo }) {
  const abierto = !c.aprobado && !c.anulado; const [items, setItems] = useState(c.items); const [paso, setPaso] = useState(abierto ? 'contar' : 'ver'); const [q, setQ] = useState(''); const [solo, setSolo] = useState(null); const [tope, setTope] = useState(60); const [motivo, setMotivo] = useState(''); const [acomp, setAcomp] = useState(c.acompana || ''); const [notas, setNotas] = useState({}); const [otra, setOtra] = useState('');
  const [modo, setModo] = useState(''); const [cod, setCod] = useState(''); const [cant, setCant] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const ocupado = useRef(false); const pend = useRef(new Map()); const avisado = useRef(false);
  const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); }; useEffect(() => { setItems(c.items); if (!abierto) setPaso('ver'); }, [c]);
  const rpc = async (fn, a) => { const { data, error } = await sb.rpc(fn, a); if (error || !data) throw error || new Error('No se pudo guardar.'); return data; }; const onPend = (k, v) => { if (v != null) pend.current.set(k, v); else pend.current.delete(k); };
  const anotar = async (codigo, n, o) => { const i = await rpc('kardex_conteo_anotar', { p_id: c.id, p_codigo: codigo, p_cantidad: n, p_otra: o }); setItems(x => ({ ...x, [codigo]: i })); };
  const porCod = useMemo(() => Object.fromEntries(prods.map(p => [p.codigo, p])), [prods]); const P = k => porCod[k] || { codigo: k, nombre: k };
  const cods = useMemo(() => Object.keys(items).sort((a, b) => (P(a).categoria || '').localeCompare(P(b).categoria || '', 'es') || P(a).nombre.localeCompare(P(b).nombre, 'es') || a.localeCompare(b)), [Object.keys(items).length, porCod]);
  const hechos = cods.filter(k => kdxMovido(items[k])), faltan = cods.length - hechos.length; const pal = norm(q).split(/\s+/).filter(Boolean); const lista = cods.filter(k => (!solo || solo.has(k)) && pal.every(w => norm(`${k} ${P(k).nombre} ${P(k).marca || ''} ${P(k).categoria || ''}`).includes(w)));
  useEffect(() => { setTope(60); }, [q, solo]);
  // Revisar: lo contado contra el saldo del momento en que se contó
  const saldo = k => Number((saldos[k] || {}).saldo || 0); const cu = k => { const s = saldos[k] || {}; return Number(s.saldo) > 0 ? Number(s.valor) / Number(s.saldo) : Number(s.ult_costo ?? P(k).costo_ref ?? 0); };
  const vivos = useMemo(() => Object.fromEntries(ajustes.filter(a => a.conteo === c.id).map(a => [a.codigo, a])), [ajustes, c]); const filas = hechos.map(k => { if (abierto) { const dif = kdxResta(items[k].cant, items[k].habia); return { k, cant: Number(items[k].cant), dif, valor: kdxR2(dif * cu(k)), movido: kdxResta(items[k].habia, saldo(k)) !== 0 }; } const a = vivos[k], dif = a ? Number(a.cantidad) : Number(items[k].dif || 0); return { k, cant: Number(a ? a.datos.contado : items[k].cant), dif, valor: kdxR2(Number(a ? a.valor : items[k].valor || 0)), nota: a && a.datos.nota, era: a && a.datos.contado === items[k].cant && kdxResta(dif, items[k].dif) !== 0 ? Number(items[k].dif) : null }; });
  const movidos = abierto ? filas.filter(f => f.movido) : [], difs = filas.filter(f => f.dif && !f.movido).sort((a, b) => Math.abs(b.valor) - Math.abs(a.valor) || a.k.localeCompare(b.k)); const falta = kdxR2(-difs.reduce((s, f) => s + Math.min(0, f.valor), 0)), sobra = kdxR2(difs.reduce((s, f) => s + Math.max(0, f.valor), 0)); const iguales = filas.filter(f => !f.dif && !f.movido).length;
  const revisar = () => uno(async () => { if (pend.current.size) throw new Error(`Hay cantidades sin guardar: ${[...pend.current.keys()].slice(0, 5).join(', ')}.`); await onListo(); setPaso('revisar'); setQ(''); setSolo(null); });
  const aprobar = () => uno(async () => { if (difs.length && motivo.trim().length < 4) throw new Error('Escriba el motivo de las diferencias.'); await rpc('kardex_conteo_aprobar', { p_id: c.id, p_visto: Object.fromEntries(hechos.map(k => [k, items[k].cant])), p_motivo: motivo.trim() || null, p_acompana: acomp.trim() || null, p_notas: Object.fromEntries(Object.entries(notas).filter(([, x]) => x.trim())) }); await onListo(); toast('Conteo aprobado. El almacén quedó al día'); });
  const anular = () => uno(async () => { if (motivo.trim().length < 4) throw new Error('Escriba el motivo.'); await rpc('kardex_conteo_anular', { p_id: c.id, p_motivo: motivo.trim() }); await onListo(); toast('Conteo anulado'); onClose(); });
  const corregir = () => uno(async () => { if (modo === 'acomp') await rpc('kardex_conteo_corregir', { p_id: c.id, p_codigo: null, p_cantidad: null, p_motivo: null, p_acompana: acomp.trim() || null }); else { const n = kdxNum(cant); if (!cod) throw new Error('Elija el producto.'); if (n == null) throw new Error('Escriba la cantidad correcta.'); if (motivo.trim().length < 4) throw new Error('Escriba el motivo.'); await rpc('kardex_conteo_corregir', { p_id: c.id, p_codigo: cod, p_cantidad: n, p_motivo: motivo.trim() }); } await onListo(); setModo(''); setCod(''); setCant(''); setMotivo(''); toast('Conteo corregido'); });
  const baja = async (nombre, hojas) => { let buf; try { buf = await kdxExcel(hojas); } catch (e) { throw new Error('No se pudo generar el Excel. Revise su conexión.'); } if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); toast('Excel descargado'); };
  const base = [{ h: 'Código', w: 10 }, { h: 'Producto', w: 46 }, { h: 'Marca', w: 14 }, { h: 'Categoría', w: 24 }, { h: 'Medida', w: 11 }]; const pb = k => [k, P(k).nombre, P(k).marca, P(k).categoria, P(k).medida]; const dia = dayKey(c.aprobado ? c.aprobado.en : Date.now());
  const papel = () => uno(() => baja(`Pajor_Hoja_para_contar_${dia}.xlsx`, [{ nombre: 'Para contar', titulo: 'Hoja para contar', nota: 'Anote lo que hay de verdad. Luego se pasa a la página.', cols: [...base, { h: 'Cantidad contada', w: 18 }], filas: cods.map(pb) }]));
  const excel = () => uno(() => baja(`Pajor_Conteo_${dia}.xlsx`, [{ nombre: 'Conteo', titulo: `Conteo del almacén, ${kdxDia(dia)}`, nota: `Falta ${soles(falta)}. Sobra ${soles(sobra)}. Costos con IGV.${c.aprobado && c.aprobado.motivo ? ` Motivo: ${c.aprobado.motivo}` : ''}`, suma: [8], cols: [...base, { h: 'Debía haber', w: 12 }, { h: 'Se contó', w: 12 }, { h: 'Diferencia', w: 12 }, { h: 'Valor', fmt: F.sol }, { h: 'Nota', w: 30 }], filas: filas.map(f => [...pb(f.k), kdxResta(f.cant, f.dif), f.cant, f.dif, f.valor, f.nota]) }]));
  const cerrar = () => { if (busy) return; if (paso === 'contar' && pend.current.size && !avisado.current) { avisado.current = true; setErr('Hay cantidades sin guardar. Si cierra otra vez, se pierden.'); return; } if (abierto) onListo(); onClose(); };
  const enlace = 'min-h-[44px] underline text-slate-700 text-left'; const va = m => { setModo(m); setErr(''); setMotivo(''); setCod(''); setCant(''); setAcomp(c.acompana || ''); }; const signo = (n, m) => `${n > 0 ? 'Sobra' : 'Falta'} ${kdxCant(Math.abs(n), m)}`;
  const cifras = <div className="grid grid-cols-3 gap-2" data-t="kco-cifras">{[['Coinciden', fmt(iguales)], ['Falta', soles(falta)], ['Sobra', soles(sobra)]].map(([t, x]) => <div key={t} className="rounded-xl bg-slate-100 p-3 min-w-0"><p className="text-xs text-slate-600">{t}</p><p className="font-bold break-words">{x}</p></div>)}</div>;
  return (
    <Sheet title={paso === 'contar' ? 'Contar el almacén' : paso === 'revisar' ? 'Revisar el conteo' : `Conteo del ${kdxDia(dayKey(c.aprobado ? c.aprobado.en : c.creado))}`} icon={ClipboardCheck} onClose={cerrar}>
      <div data-t="kdx-conteo" className="space-y-4">
        {paso === 'contar' && <>
          <div><p className="flex justify-between gap-3 text-sm"><span data-t="kco-van">Contados <b>{fmt(hechos.length)}</b> de {fmt(cods.length)}</span><button type="button" disabled={busy} onClick={papel} className="underline">Hoja para imprimir</button></p><div className="h-2 rounded-full bg-slate-200 mt-2 overflow-hidden"><div className="h-full bg-emerald-600" style={{ width: `${cods.length ? hechos.length / cods.length * 100 : 0}%` }} /></div></div>
          <p className="text-sm text-slate-700">Escriba lo que hay de verdad. Si no queda nada, ponga 0. Se guarda solo y puede seguir después.</p>
          <input value={q} onChange={e => setQ(e.target.value)} type="search" className={inputCls} placeholder="Buscar por código, nombre o marca" aria-label="Buscar en el conteo" data-t="kco-buscar" />
          <label className="min-h-[44px] flex items-center gap-2 text-sm"><input type="checkbox" checked={!!solo} onChange={e => setSolo(e.target.checked ? new Set(cods.filter(k => !kdxMovido(items[k]))) : null)} className="w-5 h-5" data-t="kco-solo" />Ver solo los que faltan ({fmt(faltan)})</label>
          <ul className="rounded-xl border border-slate-200 divide-y divide-slate-200" data-t="kco-filas">{lista.slice(0, tope).map(k => <KdxContarFila key={k} p={P(k)} item={items[k]} borrador={pend.current.get(k)} onGuardar={anotar} onPend={onPend} />)}{!lista.length && <li className="p-4 text-sm text-slate-600">{solo && !pal.length ? 'No falta ninguno.' : 'No está en este conteo.'}</li>}</ul>
          {lista.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 120)}>Ver más ({lista.length - tope} restantes)</Btn>}
          {c.tipo === 'parcial' && <KdxBuscar key={cods.length} etiqueta="Agregar otro producto al conteo" prods={prods.filter(p => p.activo && ini[p.codigo] && !items[p.codigo])} onElegir={p => uno(async () => { await anotar(p.codigo, null, false); setQ(p.codigo); setSolo(null); })} />}
          <Btn className="w-full" disabled={busy || !hechos.length} onClick={revisar}>{busy ? 'Espere…' : 'Revisar diferencias'}</Btn></>}
        {paso === 'revisar' && <>
          {movidos.length > 0 && <section className="space-y-2" data-t="kco-movidos"><p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900"><b>{movidos.length === 1 ? '1 producto se movió' : `${movidos.length} productos se movieron`} después de contarse.</b> Cuente otra vez para que la cuenta sea justa.</p><ul className="rounded-xl border border-slate-200 divide-y divide-slate-200">{movidos.map(f => <KdxContarFila key={f.k} otra p={P(f.k)} item={items[f.k]} onGuardar={anotar} onPend={onPend} />)}</ul></section>}
          {cifras}{faltan > 0 && <p className="text-sm text-slate-700">{faltan === 1 ? '1 producto no se contó y queda como está.' : `${fmt(faltan)} productos no se contaron y quedan como están.`}</p>}
          {!difs.length && !movidos.length && <p className="text-sm bg-emerald-50 border border-emerald-300 rounded-xl p-3 text-emerald-900">Todo lo contado coincide.</p>}
          {difs.length > 0 && <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm" data-t="kco-difs">{difs.map(f => <li key={f.k} data-dif={f.k} className="py-3 space-y-2"><div className="flex justify-between gap-3"><span className="min-w-0"><span className="block font-semibold break-words">{P(f.k).nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{f.k}</span><span>Debía haber {kdxCant(items[f.k].habia, P(f.k).medida)}</span><span>Se contó {kdxCant(f.cant, P(f.k).medida)}</span></span></span><span className="shrink-0 text-right"><b className={f.dif < 0 ? 'text-red-800' : 'text-amber-900'}>{signo(f.dif, P(f.k).medida)}</b><span className="block text-xs text-slate-600">{soles(Math.abs(f.valor))}</span></span></div>
            {otra === f.k ? <ul className="rounded-xl border border-slate-200"><KdxContarFila otra p={P(f.k)} item={items[f.k]} onGuardar={async (...a) => { await anotar(...a); await onListo(); setOtra(''); }} onPend={onPend} /></ul> : <div className="flex items-center gap-3"><input value={notas[f.k] || ''} onChange={e => setNotas({ ...notas, [f.k]: e.target.value })} aria-label={`Nota de ${P(f.k).nombre}`} placeholder="¿Qué pasó? (opcional)" className={inputCls + ' flex-1 min-w-0'} /><button type="button" onClick={() => setOtra(f.k)} className="min-h-[44px] underline shrink-0">Contar otra vez</button></div>}</li>)}</ul>}
          {difs.length > 0 && <Field label="Motivo de las diferencias" hint="Si falta registrar una compra o una salida, regístrela primero y cuente otra vez ese producto."><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} data-t="kco-motivo" /></Field>}
          <Field label="¿Quién acompañó el conteo? (opcional)"><input value={acomp} onChange={e => setAcomp(e.target.value)} className={inputCls} data-t="kco-acomp" /></Field>
          <p className="text-sm text-slate-700">Al aprobar, el saldo de cada producto pasa a ser lo que se contó.</p>
          <Btn className="w-full" disabled={busy || movidos.length > 0} onClick={aprobar}>{busy ? 'Guardando…' : difs.length ? 'Aprobar y ajustar el almacén' : 'Aprobar conteo'}</Btn><Btn variant="ghost" className="w-full" disabled={busy} onClick={() => { setPaso('contar'); setErr(''); setOtra(''); }}>Volver a contar</Btn></>}
        {paso === 'ver' && <>
          {c.anulado && <p className="text-sm bg-red-50 border border-red-300 rounded-xl p-3 text-red-800"><b>Anulado.</b> {c.anulado.motivo}. {aUsuario(c.anulado.por)}, {fCorta(c.anulado.fecha)}.{c.aprobado ? ' El almacén volvió a lo que decían sus movimientos.' : ''}</p>}
          {c.aprobado && <><dl className="grid grid-cols-2 gap-3 text-sm">{[['Qué se contó', c.tipo === 'todo' ? 'Todo el almacén' : 'Los principales'], ['Aprobó', aUsuario(c.aprobado.por)], ['Acompañó', c.acompana || 'Sin anotar'], ['Contados', fmt(filas.length)], ...(c.aprobado.motivo ? [['Motivo', c.aprobado.motivo]] : [])].map(([t, x]) => <div key={t}><dt className="text-xs text-slate-600">{t}</dt><dd className="font-semibold break-words">{x}</dd></div>)}</dl>{cifras}
            {difs.length ? <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm" data-t="kco-difs">{difs.map(f => <li key={f.k} data-dif={f.k} className="py-2 flex justify-between gap-3"><span className="min-w-0"><span className="block font-semibold break-words">{P(f.k).nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{f.k}</span><span>Debía haber {kdxCant(kdxResta(f.cant, f.dif), P(f.k).medida)}</span><span>Se contó {kdxCant(f.cant, P(f.k).medida)}</span></span>{f.nota && <span className="block text-xs">{f.nota}</span>}{f.era != null && <span className="block text-xs text-amber-900">Al aprobar: {f.era ? signo(f.era, P(f.k).medida).toLowerCase() : 'coincidía'}. Después se registró o corrigió algo de antes.</span>}</span><span className="shrink-0 text-right"><b className={f.dif < 0 ? 'text-red-800' : 'text-amber-900'}>{signo(f.dif, P(f.k).medida)}</b><span className="block text-xs text-slate-600">{soles(Math.abs(f.valor))}</span></span></li>)}</ul> : <p className="text-sm text-slate-700">Sin diferencias.</p>}
            {filas.some(f => f.era != null && !f.dif) && <p className="text-sm text-slate-700" data-t="kco-explicadas">{filas.filter(f => f.era != null && !f.dif).map(f => P(f.k).nombre).join(', ')}: la diferencia se explicó con lo que se registró después.</p>}
            {(c.historial || []).length > 0 && <div className="text-sm space-y-1"><p className="font-bold">Correcciones</p>{c.historial.map((h, i) => <p key={i} className="text-slate-700">{fCorta(h.en)}: {h.que}, de {h.antes ?? 'vacío'} a {h.ahora ?? 'vacío'}{h.motivo ? `. ${h.motivo}` : ''}</p>)}</div>}</>}
        </>}
        {modo && <div className="space-y-3 rounded-xl border-2 border-slate-200 p-3" data-t="kco-modo">
          {modo === 'corregir' && (cod ? <><p className="font-semibold text-sm">{cod} {P(cod).nombre} <button type="button" onClick={() => setCod('')} className="min-h-[44px] underline font-normal">Cambiar</button></p><Field label={`Cantidad correcta (${P(cod).medida})`} hint={`Se había anotado ${kdxCant((filas.find(f => f.k === cod) || {}).cant || 0, P(cod).medida)}`}><input value={cant} onChange={e => setCant(e.target.value)} inputMode="decimal" className={inputCls} data-t="kco-nueva" /></Field></> : <KdxBuscar etiqueta="¿Qué producto se anotó mal?" prods={hechos.map(P)} onElegir={p => setCod(p.codigo)} />)}
          {modo === 'acomp' ? <Field label="¿Quién acompañó el conteo?"><input value={acomp} onChange={e => setAcomp(e.target.value)} className={inputCls} data-t="kco-acomp" /></Field> : <Field label={modo === 'anular' ? '¿Por qué se anula?' : '¿Por qué se corrige?'} hint={modo === 'anular' ? (abierto ? 'Lo contado no cambia el almacén.' : 'El almacén vuelve a lo que decían sus movimientos.') : null}><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} data-t="kco-porque" /></Field>}
          <Btn className="w-full" variant={modo === 'anular' ? 'red' : 'primary'} disabled={busy} onClick={modo === 'anular' ? anular : corregir}>{busy ? 'Guardando…' : modo === 'anular' ? 'Sí, anular conteo' : 'Guardar corrección'}</Btn><Btn variant="ghost" className="w-full" onClick={() => va('')}>Cancelar</Btn></div>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        {!modo && !c.anulado && paso !== 'revisar' && <div className="flex flex-wrap gap-x-5 text-sm">{c.aprobado && <><button disabled={busy} onClick={excel} className={enlace}>Bajar Excel</button><button onClick={() => va('corregir')} className={enlace}>Corregir una cantidad</button><button onClick={() => va('acomp')} className={enlace}>Cambiar quién acompañó</button></>}<button onClick={() => va('anular')} className={enlace}>Anular conteo</button></div>}
      </div>
    </Sheet>);
}
function KdxReportes({ db, cierres, onCierre, prods, ini, saldos, compras, salidas, toast, ver, setVer, prod, setProd, onProducto, onCompra, onSalida }) {
  const hoy = dayKey(Date.now()), mes = monthKey(Date.now()), ant = mesPrevio(mes); const fin = m => dayKey(new Date(Number(m.slice(0, 4)), Number(m.slice(5)), 0, 12));
  const [desde, setDesde] = useState(mes + '-01'); const [hasta, setHasta] = useState(hoy); const [q, setQ] = useState(''); const [des, setDes] = useState(''); const [movs, setMovs] = useState(null); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [tope, setTope] = useState(60); const turno = useRef(0);
  const leer = async () => { const t = ++turno.current; setErr(''); try { const m = await leerTodo(() => sb.from('kardex_movimientos').select('id,n,orden,codigo,tipo,cantidad,costo,valor,fecha,datos,anulado,compra,salida').order('n')); if (t === turno.current) setMovs(m); } catch (e) { if (t === turno.current) setErr(kdxError(e).replace('no se guardó', 'no se pudo leer')); } };
  const [due, setDue] = useState(''); useEffect(() => { leer(); }, [compras, salidas, ini]); useEffect(() => { setTope(60); }, [ver, desde, hasta, q, des, due]);
  // De quién es cada auto: sale de su ficha. Los del Sr. Oscar se piden a su base.
  const [autosO, setAutosO] = useState(null); const [errO, setErrO] = useState(''); const ancho = useAncho(900);
  const pideO = async () => { setErrO(''); try { const j = await kdxTaller({ accion: 'placas' }); const l = j.todas || j.placas || []; setAutosO(l); return l; } catch (e) { setErrO('No se pudo leer de quién son los autos del Sr. Oscar.'); return null; } };
  useEffect(() => { if ((ver === 'placa' || ver === 'oscar') && !autosO) pideO(); }, [ver]);
  const fichas = o => Object.fromEntries([...((db && db.vehicles) || []).map(x => ['minaya' + x.placa, x]), ...(o || []).map(x => ['oscar' + x.placa, x])]); const fichasYa = useMemo(() => fichas(autosO), [db, autosO]);
  const auto = (destino, placa, f = fichasYa) => { const x = f[destino + placa] || {}; return { vehiculo: kdxMayus(`${x.marca || ''} ${x.modelo || ''}`), dueno: ['minaya', 'oscar'].includes(destino) ? kdxMayus(x.propietario) || 'SIN PROPIETARIO' : '' }; };
  const porCod = useMemo(() => Object.fromEntries(prods.map(p => [p.codigo, p])), [prods]); const hechos = useMemo(() => movs ? kdxPorProducto(movs, compras, salidas) : {}, [movs, compras, salidas]);
  const malRango = !desde || !hasta || desde > hasta; const conFechas = ver !== 'comprar'; const lim = t => norm(t).replace(/[^a-z0-9]/g, ''); const casa = t => !lim(q) || lim(t).includes(lim(q));
  const periodo = malRango ? '' : desde.slice(0, 7) === hasta.slice(0, 7) && desde.endsWith('-01') && hasta === fin(hasta.slice(0, 7)) ? mesTxt(desde.slice(0, 7)) : `${kdxDia(desde)} al ${kdxDia(hasta)}`;
  const pedir = useMemo(() => kdxPorComprar(prods, ini, saldos), [prods, ini, saldos]); const sinContar = prods.filter(p => p.activo && !ini[p.codigo]).length, sinMin = prods.filter(p => p.activo && ini[p.codigo] && !(Number(p.minimo) > 0)).length;
  const gastos = useMemo(() => malRango ? [] : kdxGasto(salidas, desde, hasta, ver === 'oscar' ? 'oscar' : des).map(g => ({ ...g, ...auto(g.destino, g.quien) })), [salidas, desde, hasta, des, ver, fichasYa]); const duenos = [...new Set(gastos.map(g => g.dueno).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')); const elDue = duenos.includes(due) ? due : ''; const grupos = gastos.filter(g => (!elDue || g.dueno === elDue) && casa(g.quien)); const suma = (l, k) => kdxR2(l.reduce((s, x) => s + x[k], 0));
  const resumen = useMemo(() => malRango ? [] : kdxResumen(hechos, desde, hasta), [hechos, desde, hasta]).filter(r => casa(`${r.codigo} ${(porCod[r.codigo] || {}).nombre} ${(porCod[r.codigo] || {}).marca || ''}`));
  const p = porCod[prod]; const tar = kdxTarjeta(hechos[prod], desde, hasta), mios = malRango ? [] : tar.filas, previo = malRango ? null : tar.previo;
  const detalle = x => !x.s.items.length ? (x.s.mant && x.s.mant.trabajo) || 'Mano de obra' : x.s.items.map(i => `${kdxCant(i.cantidad, (porCod[i.codigo] || {}).medida)} ${(porCod[i.codigo] || {}).nombre || i.codigo}`).join(', ');
  const estimado = pedir.reduce((a, x) => a + x.pedir * (x.costo || 0), 0), sinCosto = pedir.filter(x => x.costo == null).length; const provs = [...new Set(pedir.map(x => x.prov))];
  const copia = async t => toast(await copiar(t) ? 'Copiado. Ya puede pegarlo en WhatsApp' : 'No se pudo copiar');
  const txtCompra = () => `*Lista de compra, ${fCorta(Date.now())}*\n` + provs.map(k => `\n*${k}*\n` + pedir.filter(x => x.prov === k).map(x => `- ${kdxCant(x.pedir, x.p.medida)}: ${x.p.nombre}${x.p.marca ? `, ${x.p.marca}` : ''} (${x.p.codigo}). Queda ${kdxCant(x.saldo, x.p.medida)}`).join('\n')).join('\n');
  const txtOscar = () => `*Cuenta del Sr. Oscar, ${periodo}*\n` + grupos.map(g => `\n*${g.quien}*: ${soles(g.total)}\n` + g.filas.map(x => `- ${kdxDia(x.s.fecha)}: ${x.s.tipo === 'retorno' ? 'volvió ' : ''}${detalle(x)}. ${x.rep < 0 ? '− ' : ''}${soles(Math.abs(x.rep))}${x.mano ? ` + mano de obra ${soles(x.mano)}` : ''}`).join('\n')).join('\n') + `\n\nRepuestos: ${soles(suma(grupos, 'rep'))}\nMano de obra: ${soles(suma(grupos, 'mano'))}\n*Total: ${soles(suma(grupos, 'total'))}*`;
  const hojaResumen = (lista, nota) => { const cd = lista.some(r => r.dif); /* la diferencia de conteos solo sale si hubo */ return { nombre: 'Resumen', titulo: 'Resumen del almacén', nota, suma: cd ? [5, 7, 9, 11, 13, 15] : [5, 7, 9, 11, 13], cols: [{ h: 'Código', w: 10 }, { h: 'Producto', w: 46 }, { h: 'Categoría', w: 22 }, { h: 'Medida', w: 11 }, { h: 'Había', w: 10 }, { h: 'Valor', fmt: F.sol }, { h: 'Conteo inicial', w: 10 }, { h: 'Valor', fmt: F.sol }, { h: 'Ingresos', w: 10 }, { h: 'Valor', fmt: F.sol }, { h: 'Consumo', w: 10 }, { h: 'Valor', fmt: F.sol }, ...(cd ? [{ h: 'Diferencia de conteo', w: 12 }, { h: 'Valor', fmt: F.sol }] : []), { h: 'Queda', w: 10 }, { h: 'Valor', fmt: F.sol }], filas: lista.map(r => { const x = porCod[r.codigo] || {}; return [r.codigo, x.nombre, x.categoria, x.medida, r.habia, kdxR2(r.vHabia), r.conto, kdxR2(r.vConto), r.entro, kdxR2(r.vEntro), r.salio, kdxR2(r.vSalio), ...(cd ? [r.dif, kdxR2(r.vDif)] : []), r.queda, kdxR2(r.vQueda)]; }) }; };
  const hojas = () => {
    const nota = `Periodo: ${periodo}. Costos con IGV. Generado el ${fLarga(Date.now())}`;
    if (ver === 'comprar') return [{ nombre: 'Lista de compra', titulo: 'Lista de compra', nota: `Productos en su mínimo o por debajo. Costo estimado con la última compra. Generado el ${fLarga(Date.now())}`, suma: [9], cols: [{ h: 'Proveedor', w: 24 }, { h: 'Código', w: 10 }, { h: 'Producto', w: 46 }, { h: 'Marca', w: 14 }, { h: 'Medida', w: 11 }, { h: 'Hay', w: 9 }, { h: 'Mínimo', w: 9 }, { h: 'Pedir', w: 9 }, { h: 'Costo unitario', fmt: F.sol }, { h: 'Costo estimado', fmt: F.sol }], filas: pedir.map(x => [x.prov, x.p.codigo, x.p.nombre, x.p.marca, x.p.medida, x.saldo, Number(x.p.minimo), x.pedir, x.costo, x.costo == null ? null : kdxR2(x.costo * x.pedir)]) }];
    if (ver === 'producto') return [{ nombre: 'Kardex', titulo: `${p.codigo} ${p.nombre}`, nota: `${nota}. Medida: ${p.medida || 'por definir'}`, grupos: KDX_GRUPOS, cols: KDX_COLS_TARJETA, filas: kdxFilasTarjeta(hechos[p.codigo], desde, hasta) }];
    if (ver === 'mes') return [hojaResumen(resumen, nota)];
    const tit = ver === 'oscar' ? 'Cuenta del Sr. Oscar' : 'Gasto por placa';
    return [{ nombre: 'Por placa', titulo: tit, nota, suma: [4, 5, 6], cols: [{ h: 'Placa o persona', w: 24 }, { h: 'Vehículo', w: 24 }, { h: 'Propietario', w: 26 }, { h: 'Destino', w: 22 }, { h: 'Repuestos', fmt: F.sol }, { h: 'Mano de obra', fmt: F.sol }, { h: 'Total', fmt: F.sol }], filas: grupos.map(g => [g.quien, g.vehiculo, g.dueno, KDX_DEST_XLS(g.destino), g.rep, g.mano, g.total]) },
      { nombre: 'Detalle', titulo: `${tit}, detalle`, nota, suma: [7, 8, 9], cols: [{ h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Placa o persona', w: 22 }, { h: 'Vehículo', w: 24 }, { h: 'Propietario', w: 26 }, { h: 'Salida', w: 9 }, { h: 'Movimiento', w: 16 }, { h: 'Productos', w: 60 }, { h: 'Repuestos', fmt: F.sol }, { h: 'Mano de obra', fmt: F.sol }, { h: 'Total', fmt: F.sol }], filas: grupos.flatMap(g => g.filas.map(x => [xdia(x.s.fecha), g.quien, g.vehiculo, g.dueno, x.s.n, x.s.tipo === 'retorno' ? 'Volvió' : 'Salida', detalle(x), x.rep, x.mano, x.total])) }];
  };
  // Todo el Kardex en un solo Excel: consulta por producto, resumen, ingresos y consumo, cada hoja con sus filtros
  const completo = async () => {
    const o = autosO || await pideO(), f = fichas(o); const nota = `Periodo: ${periodo}. Costos con IGV. Generado el ${fLarga(Date.now())}${o ? '' : '. Falta el propietario de los autos del Sr. Oscar: no hubo conexión con su base'}`; const co = Object.fromEntries(compras.map(c => [c.id, c])), sa = Object.fromEntries(salidas.map(c => [c.id, c])); const ing = [], con = [];
    Object.entries(hechos).forEach(([k, l]) => { const x = porCod[k] || {}; l.filter(m => m.f >= desde && m.f <= hasta).forEach(m => { const dat = [k, x.nombre, x.marca, x.categoria], cu = m.cant ? kdxUn4(m.valor / m.cant) : null; const c = co[m.compra], s = sa[m.salida];
      if (c) { const d = c.tipo === 'devolucion' ? co[c.origen] || c : c, it = c.items.find(i => i.codigo === k); ing.push([m.f, m.n, xdia(m.f), c.tipo === 'devolucion' ? 'Devolución' : 'Compra', c.proveedor, d.doc_tipo ? kdxDoc(d) : '', ...dat, m.cant, x.medida, cu, kdxR2(m.valor), it && it.total_doc != null ? Number(it.total_doc) : null, c.cambio ? Number(c.cambio) : null]); }
      if (s) { const a = auto(s.destino, s.placa, f); con.push([m.f, m.n, xdia(m.f), s.tipo === 'retorno' ? 'Volvió' : 'Salida', kdxQuien(s), a.vehiculo, a.dueno, KDX_DEST_XLS(s.destino), ...dat, -m.cant, x.medida, cu, kdxR2(-m.valor)]); } }); });
    const orden = l => l.sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1]).map(x => x.slice(2)); const prodC = [{ h: 'Código', w: 10 }, { h: 'Producto', w: 46 }, { h: 'Marca', w: 14 }, { h: 'Categoría', w: 24 }, { h: 'Cantidad' }, { h: 'Medida', w: 11 }, { h: 'Costo unitario', fmt: F.sol }, { h: 'Costo total', fmt: F.sol }];
    return [{ arma: wb => kdxHojaConsulta(wb, { prods, hechos, desde, hasta, nota, elegido: prod }) }, hojaResumen(kdxResumen(hechos, desde, hasta), nota),
      { nombre: 'Ingresos', titulo: 'Ingresos al almacén', nota: `${nota}. Lo devuelto al proveedor va en negativo`, suma: [8, 11], cols: [{ h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Movimiento', w: 14 }, { h: 'Proveedor', w: 34 }, { h: 'Documento', w: 24 }, ...prodC, { h: 'Total en dólares', fmt: '"US$ "#,##0.00' }, { h: 'Tipo de cambio', fmt: '0.000' }], filas: orden(ing) },
      { nombre: 'Consumo', titulo: 'Consumo del almacén', nota: `${nota}. Lo que volvió al almacén va en negativo`, suma: [10, 13], cols: [{ h: 'Fecha', w: 12, fmt: F.fecha }, { h: 'Movimiento', w: 14 }, { h: 'Placa o persona', w: 22 }, { h: 'Vehículo', w: 24 }, { h: 'Propietario', w: 26 }, { h: 'Destino', w: 22 }, ...prodC], filas: orden(con) }];
  };
  const bajar = async todo => { if (busy) return; setBusy(true); try { const buf = await kdxExcel(todo ? await completo() : hojas()); const nombre = `Pajor_Kardex_${todo ? 'completo' : { comprar: 'Lista_de_compra', producto: prod, mes: 'Resumen', placa: 'Gasto_por_placa', oscar: 'Cuenta_Sr_Oscar' }[ver]}_${todo || conFechas ? `${desde}_a_${hasta}` : hoy}.xlsx`; if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); toast('Excel descargado'); } catch (e) { toast('No se pudo generar el Excel. Revise su conexión.'); } setBusy(false); };
  const cifra = (l, n) => <div className={`grid gap-2 ${n || 'grid-cols-3'}`} data-t="kdr-cifras">{l.map(([t, x]) => <div key={t} className="bg-white rounded-2xl border border-slate-200 p-3 min-w-0"><p className="text-xs text-slate-600">{t}</p><p className="font-bold text-base sm:text-xl break-words">{x}</p></div>)}</div>;
  const vacio = t => <p className="bg-white rounded-2xl border border-slate-200 p-5 text-slate-600">{t}</p>; const caja = 'bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200'; const hay = ver === 'comprar' ? pedir.length : malRango || !movs ? 0 : ver === 'producto' ? (p ? mios.length : 0) : ver === 'mes' ? resumen.length : grupos.length;
  const rango = (a, b) => { setDesde(a); setHasta(b); }; const chip = (l, a, b) => <button key={l} type="button" aria-pressed={desde === a && hasta === b} onClick={() => rango(a, b)} className={`min-h-[44px] px-4 rounded-full font-semibold text-sm border-2 ${desde === a && hasta === b ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>;
  return (
    <div className="space-y-4" data-t="kdx-reportes">
      <Field label="Reporte"><select value={ver} onChange={e => { setVer(e.target.value); setQ(''); }} className={inputCls} data-t="kdr-cual">{KDX_REPS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
      {ver === 'oscar' && <KdxCierres cierres={cierres} salidas={salidas} onAbrir={onCierre} />}
      {conFechas && <div className="space-y-2"><div className="flex flex-wrap gap-2">{chip('Este mes', mes + '-01', hoy)}{chip('Mes pasado', ant + '-01', fin(ant))}{chip('Este año', mes.slice(0, 4) + '-01-01', hoy)}</div>
        <div className="grid grid-cols-2 gap-2"><Field label="Desde"><input type="date" value={desde} max={hoy} onChange={e => setDesde(e.target.value)} className={inputCls} data-t="kdr-desde" /></Field><Field label="Hasta"><input type="date" value={hasta} onChange={e => setHasta(e.target.value)} className={inputCls} data-t="kdr-hasta" /></Field></div>
        {malRango && <p role="alert" className="text-sm font-semibold text-red-800">Revise las fechas: la primera debe ser anterior a la segunda.</p>}</div>}
      {ver === 'producto' && (p ? <div className="bg-white rounded-2xl border border-slate-200 p-3 flex items-center justify-between gap-3"><div className="min-w-0"><p className="font-bold break-words">{p.nombre}</p><p className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{p.codigo}</span>{p.marca && <span>{p.marca}</span>}</p></div><button onClick={() => setProd('')} className="min-h-[44px] underline text-sm shrink-0">Cambiar</button></div>
        : <KdxBuscar etiqueta="¿De qué producto?" prods={prods} onElegir={x => setProd(x.codigo)} dato={x => ini[x.codigo] ? kdxCant((saldos[x.codigo] || {}).saldo || 0, x.medida) : 'Sin contar'} />)}
      {(ver === 'mes' || ver === 'placa' || ver === 'oscar') && <div className={`grid gap-2 ${ver === 'placa' ? 'sm:grid-cols-[1fr_220px_220px]' : ver === 'oscar' ? 'sm:grid-cols-[1fr_220px]' : ''}`}><input value={q} onChange={e => setQ(e.target.value)} type="search" data-buscador aria-label="Buscar en el reporte" placeholder={ver === 'mes' ? 'Código, nombre o marca' : 'Placa'} className={inputCls} />{ver === 'placa' && <select value={des} onChange={e => setDes(e.target.value)} aria-label="Destino del reporte" className={inputCls}><option value="">Todos los destinos</option>{Object.entries(KDX_DESTINO).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>}{ver !== 'mes' && <select value={elDue} onChange={e => setDue(e.target.value)} aria-label="Propietario" className={inputCls}><option value="">Todos los propietarios</option>{duenos.map(x => <option key={x}>{x}</option>)}</select>}</div>}
      {conFechas && movs && !malRango && <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:px-4 flex flex-wrap items-center justify-between gap-3" data-t="kdr-todo"><p className="text-sm text-slate-700 flex-1 min-w-[220px]"><b className="block text-base text-slate-900">Kardex completo</b>Un solo Excel con estas fechas: búsqueda por producto, resumen, ingresos y consumo, con filtros.</p><Btn disabled={busy} onClick={() => bajar(true)}><Download className="w-5 h-5" />{busy ? 'Espere…' : 'Descargar todo'}</Btn></div>}
      {(ver === 'placa' || ver === 'oscar') && errO && <div role="alert" className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900 flex items-center justify-between gap-3"><p>{errO}</p><button onClick={pideO} className="min-h-[44px] underline font-semibold">Reintentar</button></div>}
      {err && <div role="alert" className="text-sm bg-red-50 border border-red-300 rounded-xl p-3 text-red-800 flex items-center justify-between gap-3"><p>{err}</p><button onClick={leer} className="min-h-[44px] underline font-semibold">Reintentar</button></div>}
      {hay > 0 && <div className="flex flex-wrap gap-2"><Btn variant="ghost" disabled={busy} onClick={() => bajar(false)}><Download className="w-5 h-5" />{busy ? 'Espere…' : 'Excel'}</Btn>{(ver === 'comprar' || ver === 'oscar') && <Btn variant="ghost" onClick={() => copia(ver === 'comprar' ? txtCompra() : txtOscar())}><Copy className="w-5 h-5" />Copiar para WhatsApp</Btn>}</div>}
      {ver === 'comprar' && <>
        {pedir.length > 0 && cifra([['Productos por comprar', fmt(pedir.length)], ['Costo estimado', soles(estimado)]], 'grid-cols-2')}
        {provs.map(k => <section key={k} className="space-y-2" data-prov={k}><h3 className="font-bold">{k}</h3><ul className={caja}>{pedir.filter(x => x.prov === k).map(x => <li key={x.p.codigo}><button onClick={() => onProducto(x.p.codigo)} data-pedir={x.p.codigo} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold break-words">{x.p.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{x.p.codigo}</span>{x.p.marca && <span>{x.p.marca}</span>}<span>Mínimo {kdxCant(x.p.minimo, x.p.medida)}</span></span></span><span className="shrink-0 text-right text-sm"><b>Pedir {kdxCant(x.pedir, x.p.medida)}</b><span className={`block text-xs ${x.saldo > 0 ? 'text-amber-900' : 'text-red-800'}`}>{x.saldo > 0 ? `Queda ${kdxCant(x.saldo, x.p.medida)}` : 'No queda nada'}</span></span></button></li>)}</ul></section>)}
        {!pedir.length && vacio('Ningún producto contado llegó a su mínimo.')}
        <div className="text-sm text-slate-600 space-y-1" data-t="kdr-notas">{pedir.length > 0 && <p>Se sugiere pedir hasta el máximo de cada producto. El costo es el de su última compra{sinCosto ? `; ${sinCosto === 1 ? '1 no tiene costo y no suma' : sinCosto + ' no tienen costo y no suman'}` : ''}.</p>}{sinContar > 0 && <p>{sinContar === 1 ? '1 producto todavía no se cuenta, así que no puede avisar.' : `${fmt(sinContar)} productos todavía no se cuentan, así que no pueden avisar.`}</p>}{sinMin > 0 && <p>{sinMin === 1 ? '1 producto contado no tiene mínimo.' : `${fmt(sinMin)} productos contados no tienen mínimo.`}</p>}</div></>}
      {conFechas && !movs && !err && <p className="text-slate-600">Cargando el reporte…</p>}
      {ver === 'producto' && p && movs && !malRango && <>
        {ini[p.codigo] && <div data-t="kdr-ahora">{cifra([['Hay ahora', kdxCant(tar.ahora.s, p.medida)], ['Costo promedio', tar.ahora.prom == null ? 'Sin saldo' : soles(tar.ahora.prom)], ['Valor', soles(tar.ahora.v)]])}</div>}
        {ancho ? <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto"><table className="w-full text-sm border-collapse" data-t="kdr-movs">
          <thead className="bg-black text-[#ecc35e]"><tr><th colSpan="2" /><th colSpan="3" className="p-2 border-l border-slate-600">Ingresos</th><th colSpan="3" className="p-2 border-l border-slate-600">Consumo</th><th colSpan="3" className="p-2 border-l border-slate-600">Saldo</th></tr>
            <tr className="text-xs">{['Fecha', 'Detalle', 'Cantidad', 'Costo unit.', 'Total', 'Cantidad', 'Costo unit.', 'Total', 'Cantidad', 'Promedio', 'Valor'].map((x, i) => <th key={i} className={`p-2 font-semibold ${i < 2 ? 'text-left' : 'text-right'} ${[2, 5, 8].includes(i) ? 'border-l border-slate-600' : ''}`}>{x}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-200">{previo && <tr><td className="p-2 whitespace-nowrap">{kdxDia(desde)}</td><td className="p-2" colSpan="7">Saldo anterior</td>{[fmt3(previo.s), previo.prom == null ? '' : soles(previo.prom), soles(previo.v)].map((x, i) => <td key={i} className={`p-2 text-right whitespace-nowrap font-semibold ${i ? '' : 'border-l border-slate-200'}`}>{x}</td>)}</tr>}
            {mios.map(m => { const abre = m.salida ? () => onSalida(m.salida) : m.compra ? () => onCompra(m.compra) : null; const c = m.cant || m.ini ? [fmt3(Math.abs(m.cant)), m.cant ? soles(m.valor / m.cant) : '', soles(Math.abs(m.valor))] : ['', '', ''], no = ['', '', '']; const n = [...(m.cant < 0 ? [...no, ...c] : [...c, ...no]), fmt3(m.s), m.prom == null ? '' : soles(m.prom), soles(m.v)];
              return <tr key={m.id} data-mov><td className="p-2 whitespace-nowrap">{kdxDia(m.f)}</td><td className="p-2 min-w-[180px]">{abre ? <button onClick={abre} className="text-left underline min-h-[32px] break-words">{m.que}</button> : m.que}{m.s < 0 && <span className="block text-xs text-amber-900">Ese día no había tanto: revise la fecha de la salida o de la compra.</span>}</td>{n.map((x, i) => <td key={i} className={`p-2 text-right whitespace-nowrap ${[0, 3, 6].includes(i) ? 'border-l border-slate-200' : ''} ${i === 6 ? 'font-semibold' : ''}`}>{x}</td>)}</tr>; })}
            {!mios.length && <tr><td colSpan="11" className="p-5 text-slate-600">No tuvo movimientos en esas fechas.</td></tr>}</tbody></table></div>
        : <ul className={caja} data-t="kdr-movs">{previo && <li className="p-3 sm:px-4 flex justify-between gap-3 text-sm"><span>Saldo anterior</span><b>{kdxCant(previo.s, p.medida)}</b></li>}
          {mios.map(m => { const abre = m.salida ? () => onSalida(m.salida) : m.compra ? () => onCompra(m.compra) : null; const C = abre ? 'button' : 'div'; return <li key={m.id}><C {...(abre ? { onClick: abre } : {})} data-mov className={`w-full text-left p-3 sm:px-4 flex items-center gap-3 ${abre ? 'hover:bg-slate-50' : ''}`}><span className="flex-1 min-w-0"><span className="block font-semibold break-words">{m.que}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{kdxDia(m.f)}</span><span>{soles(Math.abs(m.valor))}</span></span>{m.s < 0 && <span className="block text-xs text-amber-900">Ese día no había tanto: revise la fecha de la salida o de la compra.</span>}</span><span className="shrink-0 text-right text-sm"><b>{m.cant > 0 && !m.ini ? '+ ' : m.cant < 0 ? '− ' : ''}{kdxCant(Math.abs(m.cant), p.medida)}</b><span className="block text-xs text-slate-600">Saldo {kdxCant(m.s, p.medida)}</span>{m.prom != null && <span className="block text-xs text-slate-600">Promedio {soles(m.prom)}</span>}</span></C></li>; })}
          {!mios.length && <li className="p-5 text-slate-600">No tuvo movimientos en esas fechas.</li>}</ul>}
        {(mios.length > 0 || previo) && <p className="flex justify-between gap-3 font-bold" data-t="kdr-final"><span>Quedó el {kdxDia(hasta)}</span><span className="text-right">{kdxCant((mios[mios.length - 1] || previo).s, p.medida)}, {soles((mios[mios.length - 1] || previo).v)}</span></p>}</>}
      {ver === 'mes' && movs && !malRango && (resumen.length ? <>
        {cifra([['Había', soles(suma(resumen, 'vHabia'))], ...(suma(resumen, 'vConto') ? [['Conteo inicial', soles(suma(resumen, 'vConto'))]] : []), ['Ingresos', soles(suma(resumen, 'vEntro'))], ['Consumo', soles(suma(resumen, 'vSalio'))], ...(resumen.some(r => r.dif) ? [['Diferencia de conteo', kdxMonto(suma(resumen, 'vDif'))]] : []), ['Queda', soles(suma(resumen, 'vQueda'))]], 'grid-cols-2 sm:grid-cols-5')}
        <ul className={caja}>{resumen.slice(0, tope).map(r => { const x = porCod[r.codigo] || {}; const n = k => kdxCant(r[k], x.medida); return <li key={r.codigo}><button onClick={() => { setProd(r.codigo); setVer('producto'); setQ(''); }} data-res={r.codigo} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block font-semibold break-words">{x.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{r.codigo}</span><span>Había {n('habia')}</span>{r.conto !== 0 && <span>Conteo inicial {n('conto')}</span>}<span>Ingresos {n('entro')}</span><span>Consumo {n('salio')}</span>{r.dif !== 0 && <span className="text-amber-900">Conteo: {r.dif < 0 ? 'faltaba' : 'sobraba'} {kdxCant(Math.abs(r.dif), x.medida)}</span>}</span></span><span className="shrink-0 text-right text-sm"><b>Queda {n('queda')}</b><span className="block text-xs text-slate-600">{soles(r.vQueda)}</span></span></button></li>; })}</ul>
        {resumen.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 120)}>Ver más ({resumen.length - tope} restantes)</Btn>}
        <p className="text-sm text-slate-600">Ingresos: compras menos lo devuelto al proveedor. Consumo: salidas menos lo que volvió al almacén.</p></> : vacio('No hay movimientos hasta esas fechas.'))}
      {(ver === 'placa' || ver === 'oscar') && !malRango && (grupos.length ? <>
        {cifra([['Repuestos', soles(suma(grupos, 'rep'))], ['Mano de obra', soles(suma(grupos, 'mano'))], [ver === 'oscar' ? 'Total de esas fechas' : 'Total', soles(suma(grupos, 'total'))]])}
        {grupos.slice(0, tope).map(g => <section key={g.k} className={caja} data-grupo={g.quien}><div className="p-3 sm:px-4 flex justify-between gap-3"><div className="min-w-0"><p className="font-bold break-words">{g.quien}</p><p className="flex flex-wrap gap-x-3 text-xs text-slate-600">{g.vehiculo && <span>{g.vehiculo}</span>}<span>{g.dueno || KDX_DESTINO[g.destino]}</span></p></div><p className="font-bold shrink-0">{soles(g.total)}</p></div>
          {g.filas.map(x => <button key={x.s.id} onClick={() => onSalida(x.s.id)} data-fila={x.s.id} className="w-full text-left p-3 sm:px-4 flex items-center gap-3 text-sm hover:bg-slate-50"><span className="flex-1 min-w-0"><span className="block break-words">{x.s.tipo === 'retorno' ? 'Volvió: ' : ''}{detalle(x)}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{kdxDia(x.s.fecha)}</span>{x.mano > 0 && <span>Mano de obra {soles(x.mano)}</span>}</span></span><span className="shrink-0">{x.total < 0 ? '− ' : ''}{soles(Math.abs(x.total))}</span></button>)}</section>)}
        {grupos.length > tope && <Btn variant="ghost" className="w-full" onClick={() => setTope(tope + 60)}>Ver más ({grupos.length - tope} restantes)</Btn>}
        <p className="text-sm text-slate-600">Repuestos al costo, con IGV. Lo que vuelve al almacén se resta en la fecha en que volvió.{ver === 'oscar' ? ' Solo suma lo registrado como salida del almacén.' : ''}</p></> : vacio(ver === 'oscar' ? 'No hay salidas a autos del Sr. Oscar en esas fechas.' : 'No hay salidas en esas fechas.'))}
    </div>
  );
}
function KdxProducto({ p, onMovs, cuenta, saldo, inicial, usar = 'Abrir', onUsar, prods, cats, toast, onClose, onCuenta, onProducto }) {
  const txt = v => v == null ? '' : String(Number(v)); const sigCod = 'A' + String(Math.max(0, ...prods.map(x => Number((x.codigo.match(/^A(\d+)$/) || [])[1]) || 0)) + 1).padStart(3, '0'); const de = x => ({ codigo: x ? x.codigo : sigCod, nombre: x ? x.nombre : '', categoria: x ? x.categoria : '', marca: (x && x.marca) || '', proveedor: (x && x.proveedor) || '', medida: (x && x.medida) || '', minimo: txt(x && x.minimo), maximo: txt(x && x.maximo), nota: (x && x.nota) || '' });
  const [f, setF] = useState(() => ({ ...de(p), ...(p ? {} : inicial) })); const [edit, setEdit] = useState(!p); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const [cant, setCant] = useState(''); const [costo, setCosto] = useState(() => txt(cuenta ? cuenta.costo : p && p.costo_ref)); const [tot, setTot] = useState(null); const [motivo, setMotivo] = useState(''); const [corrige, setCorrige] = useState(false); const [hist, setHist] = useState(null);
  const ocupado = useRef(false); const uno = async fn => { if (ocupado.current) return; ocupado.current = true; setBusy(true); setErr(''); try { await fn(); } catch (e) { setErr(kdxError(e)); } ocupado.current = false; setBusy(false); };
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const parecidos = useMemo(() => p ? [] : kdxParecidos(f.nombre, prods), [p, f.nombre, prods]);
  const igual = f.nombre.trim().length > 2 && prods.find(x => x.activo && (!p || x.codigo !== p.codigo) && norm(x.nombre).replace(/\s+/g, ' ').trim() === norm(f.nombre).replace(/\s+/g, ' ').trim());
  const guardar = () => uno(async () => {
    const cod = p ? p.codigo : f.codigo.trim().toUpperCase();
    if (!p && !/^[A-Z]{1,3}\d{3,5}$/.test(cod)) throw new Error('El código lleva 1 a 3 letras y luego 3 a 5 números. Ejemplo: ' + sigCod + '.');
    const rep = !p && prods.find(x => x.codigo === cod); if (rep) throw new Error(`El código ${cod} ya lo tiene ${rep.nombre}.`);
    if (f.nombre.trim().length < 3) throw new Error('Escriba el nombre del producto.');
    if (!f.categoria) throw new Error('Elija la categoría.');
    if (!f.medida) throw new Error('Elija la medida: cómo se cuenta este producto.');
    const mi = f.minimo === '' ? null : kdxNum(f.minimo), ma = f.maximo === '' ? null : kdxNum(f.maximo);
    if ((f.minimo !== '' && mi == null) || (f.maximo !== '' && ma == null)) throw new Error('El mínimo y el máximo deben ser números.');
    if (mi != null && ma != null && ma < mi) throw new Error('El máximo no puede ser menor que el mínimo.');
    const may = t => t.trim().replace(/\s+/g, ' ').toUpperCase() || null; const fila = { nombre: may(f.nombre), categoria: f.categoria, marca: may(f.marca), proveedor: may(f.proveedor), medida: f.medida, minimo: mi, maximo: ma, nota: f.nota.trim() || null };
    const { data, error } = await (p ? sb.from('kardex_productos').update(fila).eq('codigo', cod) : sb.from('kardex_productos').insert({ codigo: cod, ...fila })).select(KDX_COLS).single();
    if (error || !data) throw error || new Error('No se pudo guardar.');
    onProducto(data); setF(de(data)); setEdit(false); toast(p ? 'Producto actualizado' : `Producto agregado: ${cod}`);
  });
  // costo unitario o total: se escribe uno y el otro se calcula (tot = null cuando manda el unitario)
  const nCant = kdxNum(cant), nTot = tot == null ? null : kdxNum(tot, 4), costoU = tot == null ? costo : nCant > 0 && nTot != null ? String(kdxUn4(nTot / nCant)) : '', totalV = tot != null ? tot : nCant != null && kdxNum(costo, 4) != null ? String(Math.round(nCant * kdxNum(costo, 4) * 100) / 100) : '';
  const contar = () => uno(async () => {
    const n = kdxNum(cant), c = kdxNum(costoU, 4);
    if (n == null) throw new Error('Escriba cuánto hay. Si no queda nada, ponga 0.');
    if (c == null) throw new Error('Escriba el costo de cada ' + p.medida + '. Si no tuvo costo, ponga 0.');
    if (cuenta && motivo.trim().length < 4) throw new Error('Escriba el motivo de la corrección.');
    const { data, error } = await sb.rpc('kardex_contar', { p_codigo: p.codigo, p_cantidad: n, p_costo: c, p_motivo: cuenta ? motivo.trim() : null });
    if (error || !data) throw error || new Error('No se pudo guardar.');
    onCuenta(data); setCorrige(false); setCant(''); setMotivo(''); setTot(null); setCosto(txt(data.costo)); toast('Conteo guardado: ' + kdxCant(n, p.medida));
  });
  const activar = v => uno(async () => { const { data, error } = await sb.from('kardex_productos').update({ activo: v }).eq('codigo', p.codigo).select(KDX_COLS).single(); if (error || !data) throw error || new Error('No se pudo guardar.'); onProducto(data); toast(v ? 'Producto activado' : 'Producto retirado'); });
  const hay = saldo ? Number(saldo.saldo) : cuenta ? Number(cuenta.cantidad) : 0, vale = saldo ? Number(saldo.valor) : cuenta ? hay * Number(cuenta.costo) : 0; const comprado = saldo && saldo.ult_costo != null;
  const verHist = () => uno(async () => { const { data, error } = await sb.from('kardex_historial').select('n,accion,antes,ahora,cuando,quien').eq('codigo', p.codigo).order('n', { ascending: false }).limit(50); if (error) throw error; setHist(data || []); });
  const NOM = { nombre: 'Nombre', categoria: 'Categoría', marca: 'Marca', proveedor: 'Proveedor', medida: 'Medida', minimo: 'Mínimo', maximo: 'Máximo', nota: 'Nota', activo: 'Activo' }; const v = x => x == null || x === '' ? 'vacío' : x === true ? 'sí' : x === false ? 'no' : String(x);
  const linea = h => { const a = h.antes || {}, n = h.ahora || {}; if (/^movimiento/.test(h.accion) && n.tipo === 'ajuste') { const t = `Conteo: había ${kdxCant(n.datos.contado, p.medida)}${Number(n.cantidad) ? `, ${n.cantidad < 0 ? 'faltaba' : 'sobraba'} ${kdxCant(Math.abs(n.cantidad), p.medida)}` : ', coincide'}`; return !h.antes ? t : n.anulado ? `Conteo anulado o corregido. Motivo: ${n.anulado.motivo || ''}` : `Diferencia recalculada. ${t}`; } if (/^movimiento/.test(h.accion) && n.tipo !== 'inicial') { const t = `${n.salida ? (n.tipo === 'entrada' ? 'Volvió al almacén' : 'Salida') : n.tipo === 'entrada' ? 'Compra' : 'Devolución al proveedor'}: ${kdxCant(Math.abs(n.cantidad), p.medida)} a ${soles(n.costo)}`; if (h.antes && !n.anulado) return `Costo recalculado. ${t}`; return h.antes ? `Anulado. ${t}. Motivo: ${(n.anulado && n.anulado.motivo) || ''}` : t; } if (/^movimiento/.test(h.accion)) return h.antes ? `Conteo anulado: ${kdxCant(a.cantidad, p.medida)}. Motivo: ${(n.anulado && n.anulado.motivo) || ''}` : `Conteo inicial: ${kdxCant(n.cantidad, p.medida)} a ${soles(n.costo)}`; if (!h.antes) return 'Producto creado'; return Object.keys(NOM).filter(k => JSON.stringify(a[k]) !== JSON.stringify(n[k])).map(k => `${NOM[k]}: de ${v(a[k])} a ${v(n[k])}`).join('. ') || 'Sin cambios'; };
  const medidas = f.medida && !KDX_MEDIDAS.includes(f.medida) ? [...KDX_MEDIDAS, f.medida] : KDX_MEDIDAS; const pide = p && p.activo && (!cuenta || corrige);
  return (
    <Sheet title={p ? `${p.codigo} ${p.nombre}` : 'Agregar producto'} icon={HardDrive} onClose={onClose}>
      <div data-t="kdx-ficha" className="space-y-4">
        {p && p.nota && !edit && <p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900">{p.nota}</p>}
        {p && !edit && <dl className="grid grid-cols-2 gap-3 text-sm">{[['Marca', p.marca], ['Categoría', p.categoria], ['Proveedor', p.proveedor], ['Medida', p.medida || 'Por definir'], ['Stock mínimo', p.minimo == null ? null : kdxCant(p.minimo, p.medida)], ['Última compra', comprado ? `${soles(saldo.ult_costo)}, ${kdxDia(saldo.ult_fecha)}, ${saldo.ult_proveedor}` : p.costo_ref == null ? null : soles(p.costo_ref) + (p.costo_ref_fecha ? ', ' + fCorta(p.costo_ref_fecha + 'T12:00') : '')]].map(([t, x]) => <div key={t}><dt className="text-xs text-slate-600">{t}</dt><dd className="font-semibold break-words">{x || 'Sin dato'}</dd></div>)}</dl>}
        {p && !edit && cuenta && !corrige && <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 flex items-center justify-between gap-3"><div><p className="text-xs text-emerald-900">Hay ahora</p><p className="font-bold text-lg" data-t="kdx-saldo">{kdxCant(hay, p.medida)}</p>{hay > 0 && <p className="text-sm" data-t="kdx-prom">Costo promedio {soles(vale / hay)}, valor {soles(vale)}</p>}<p className="text-xs text-slate-700">Conteo inicial: {kdxCant(cuenta.cantidad, p.medida)} a {soles(cuenta.costo)}. Contó {aUsuario(cuenta.por)}, {fCorta(cuenta.fecha)}</p></div><BtnLapiz nombre="Corregir el conteo" onClick={() => { setCorrige(true); setCant(txt(cuenta.cantidad)); setCosto(txt(cuenta.costo)); setTot(null); setErr(''); }} /></div>}
        {pide && !edit && (p.medida ? <div className="rounded-xl border-2 border-slate-200 p-3 space-y-3">
          <p className="font-bold">{corrige ? 'Corregir el conteo' : 'Conteo inicial'}</p>
          <Field label={`¿Cuánto hay? (${p.medida})`}><input value={cant} onChange={e => setCant(e.target.value)} inputMode="decimal" className={inputCls} data-t="kdx-cant" /></Field>
          <div className="grid grid-cols-2 gap-3"><Field label="Costo unitario (S/)"><input value={costoU} onChange={e => { setTot(null); setCosto(e.target.value); }} inputMode="decimal" className={inputCls} data-t="kdx-costo" /></Field><Field label="Costo total (S/)"><input value={totalV} onChange={e => setTot(e.target.value)} inputMode="decimal" className={inputCls} data-t="kdx-total" /></Field></div>
          {!cuenta && p.costo_ref != null && <p className="text-xs text-slate-600 -mt-1">El costo es el de la última compra, con IGV. Puede cambiar el unitario o el total; el otro se calcula solo.</p>}
          {corrige && <Field label="Motivo de la corrección"><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} data-t="kdx-motivo" /></Field>}
          <Btn className="w-full" disabled={busy} onClick={contar}>{busy ? 'Guardando…' : 'Guardar conteo'}</Btn>
          {corrige && <Btn variant="ghost" className="w-full" onClick={() => { setCorrige(false); setErr(''); }}>Cancelar</Btn>}
        </div> : <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 space-y-2"><p className="text-sm text-amber-900">Antes de contarlo hay que definir su medida: galón, litro, botella u otra.</p><Btn variant="ghost" className="w-full" onClick={() => setEdit(true)}>Definir medida</Btn></div>)}
        {edit && <div className="space-y-3">
          {!p && <Field label="Código" hint="Es el siguiente de la lista. Puede cambiarlo; después de guardar ya no se cambia."><input value={f.codigo} onChange={set('codigo')} className={inputCls + ' uppercase'} data-t="kdx-codigo" /></Field>}
          <Field label="Nombre"><input value={f.nombre} onChange={set('nombre')} className={inputCls + ' uppercase'} autoComplete="off" data-t="kdx-nombre" /></Field>
          {parecidos.length > 0 && <div className="rounded-xl border border-slate-300 overflow-hidden" data-t="kdx-parecidos"><p className="p-3 text-sm font-semibold bg-slate-100">¿Es alguno de estos? Ya están registrados.</p><ul className="divide-y divide-slate-200">{parecidos.map(x => <li key={x.codigo}><button type="button" disabled={!onUsar || (!x.activo && usar !== 'Abrir')} onClick={() => onUsar(x)} data-parecido={x.codigo} className="w-full text-left p-3 min-h-[44px] flex items-center justify-between gap-3 hover:bg-slate-50"><span className="min-w-0"><span className="block font-semibold text-sm break-words">{x.nombre}</span><span className="flex flex-wrap gap-x-3 text-xs text-slate-600"><span>{x.codigo}</span>{x.marca && <span>{x.marca}</span>}{!x.activo && <span>Retirado</span>}</span></span>{(x.activo || usar === 'Abrir') && <span className="shrink-0 text-sm underline">{usar}</span>}</button></li>)}</ul><p className="p-3 text-sm text-slate-600 border-t border-slate-200">Si no es ninguno, siga llenando.</p></div>}
          {igual && <p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900">Ya existe un producto con ese nombre: {igual.codigo}{igual.marca ? `, marca ${igual.marca}` : ''}. Si es de otra marca, está bien que tenga su propio código.</p>}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Categoría"><select value={f.categoria} onChange={set('categoria')} className={inputCls} data-t="kdx-cat"><option value="">Elegir…</option>{cats.map(c => <option key={c}>{c}</option>)}</select></Field>
            <Field label="Medida"><select value={f.medida} onChange={set('medida')} className={inputCls} data-t="kdx-medida"><option value="">Elegir…</option>{medidas.map(c => <option key={c}>{c}</option>)}</select></Field>
            <Field label="Marca"><input value={f.marca} onChange={set('marca')} className={inputCls + ' uppercase'} data-t="kdx-marca" /></Field>
            <Field label="Proveedor"><input value={f.proveedor} onChange={set('proveedor')} className={inputCls + ' uppercase'} data-t="kdx-prov" /></Field>
            <Field label="Stock mínimo"><input value={f.minimo} onChange={set('minimo')} inputMode="decimal" className={inputCls} data-t="kdx-min" /></Field>
            <Field label="Stock máximo"><input value={f.maximo} onChange={set('maximo')} inputMode="decimal" className={inputCls} data-t="kdx-max" /></Field>
          </div>
          {cuenta && p.medida !== f.medida && <p className="text-sm bg-amber-50 border border-amber-300 rounded-xl p-3 text-amber-900">Hay {kdxCant(hay, p.medida)}. Al cambiar la medida, el número no se convierte: revise el saldo después.</p>}
          <Field label="Nota"><input value={f.nota} onChange={set('nota')} className={inputCls} data-t="kdx-nota" /></Field>
          <Btn className="w-full" disabled={busy} onClick={guardar}>{busy ? 'Guardando…' : p ? 'Guardar cambios' : 'Agregar producto'}</Btn>
          {p && <Btn variant="ghost" className="w-full" onClick={() => { setF(de(p)); setEdit(false); setErr(''); }}>Cancelar</Btn>}
        </div>}
        {err && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-xl p-3">{err}</p>}
        {p && !edit && !corrige && <div className="flex flex-wrap gap-x-5 text-sm">
          <button onClick={() => { setEdit(true); setErr(''); }} className="min-h-[44px] underline text-slate-700">Editar producto</button>
          {cuenta && onMovs && <button onClick={onMovs} className="min-h-[44px] underline text-slate-700">Ver su Kardex</button>}
          <button onClick={() => hist ? setHist(null) : verHist()} className="min-h-[44px] underline text-slate-700">{hist ? 'Ocultar cambios' : 'Ver cambios'}</button>
          <button onClick={() => activar(!p.activo)} disabled={busy} className="min-h-[44px] underline text-slate-700">{p.activo ? 'Retirar de la lista' : 'Volver a la lista'}</button></div>}
        {hist && !edit && <ul className="text-sm divide-y divide-slate-200" data-t="kdx-hist">{hist.map(h => <li key={h.n} className="py-2"><p>{linea(h)}</p><p className="text-xs text-slate-600">{h.quien === 'carga' ? 'Carga del Excel' : aUsuario(h.quien)}, {fLarga(h.cuando)}</p></li>)}</ul>}
      </div>
    </Sheet>
  );
}

function CobranzasModulo({ visible, vista, onVista, onResumen, onOpen }) {
  const marco = useRef(null); const quiere = useRef(vista); quiere.current = vista; const visto = useRef(visible); visto.current = visible; const cb = useRef({}); cb.current = { onVista, onResumen, onOpen };
  const ventana = () => { try { const w = marco.current && marco.current.contentWindow; return w && w.COB ? w : null; } catch (e) { return null; } };
  const poner = () => { const w = ventana(); if (!w || w.COB.UI.vista === quiere.current) return; w.COB.UI.vista = quiere.current; w.COB.UI.verFicha = false; w.COB.render(); w.scrollTo(0, 0); };
  const cargado = useRef(false); // hasta que el marco termina de cargar, su vista inicial no manda sobre el menú
  const abrirPedido = () => { const w = ventana(); if (!w || !cargado.current || !window.__COB_ABRIR) return; const id = window.__COB_ABRIR; window.__COB_ABRIR = null; w.COB.abrir(id); };
  useEffect(() => { poner(); abrirPedido(); });
  const [listo, setListo] = useState(false); const [err, setErr] = useState(''); const [estado, setEstado] = useState('ok'); const [n, setN] = useState(0);
  useEffect(() => {
    let vivo = true; let pend = false, corriendo = false, reintento = null;
    const cargar = async () => {
      try {
        const email = (await sb.auth.getUser()).data.user.email;
        const [cts, vs, cob, paps, flotaRegs] = await Promise.all([
          leerTodo(() => sb.from('contratos').select('id,placa,codigo,estado,inicio,fin,renueva,created_at,datos,terminado,firma_fecha:firma_arrendatario->>fecha').in('estado', ['firmado', 'terminado']).order('created_at')),
          leerTodo(() => sb.from('vehiculos').select('placa,conductor,telefono,activo').order('placa')),
          leerTodo(() => sb.from('cobranzas').select('id,datos').order('id')),
          leerTodo(() => sb.from('registros').select('id,placa,tipo,fecha,conductor,datos').eq('tipo', 'papeleta').order('fecha')), // paso 4b (17 dic): papeletas → deuda de la parte del conductor
          // paso 4c (17 dic): choques, devoluciones y mantenimientos, solo los datos que usa Cobranzas (sin fotos ni firmas, para no cargar de más)
          leerTodo(() => sb.from('registros').select('id,placa,tipo,fecha,conductor,modo:datos->>modo,anulado:datos->anulado,items:datos->checklist->items,estadoFisico:datos->>estadoFisico,nota:datos->>nota,tipoIncidente:datos->>tipoIncidente,descripcion:datos->>descripcion,responsable:datos->responsable,pieza:datos->>pieza,taller:datos->>taller,docKey:datos->>docKey,estado:datos->>estado').in('tipo', ['entrega', 'incidente', 'mantenimiento']).order('fecha')).catch(() => leerTodo(() => sb.from('registros').select('id,placa,tipo,fecha,conductor,datos').in('tipo', ['entrega', 'incidente', 'mantenimiento']).order('fecha')))]);
        const avisos = flotaRegs.map(r => r.datos ? r : { id: r.id, placa: r.placa, tipo: r.tipo, fecha: r.fecha, conductor: r.conductor, datos: Object.fromEntries(Object.entries({ modo: r.modo, anulado: r.anulado, checklist: r.items ? { items: r.items } : null, estadoFisico: r.estadoFisico, nota: r.nota, tipoIncidente: r.tipoIncidente, descripcion: r.descripcion, responsable: r.responsable, pieza: r.pieza, taller: r.taller, docKey: r.docKey, estado: r.estado }).filter(([, v]) => v != null)) });
        const ctr = {}; cob.filter(r => String(r.id).startsWith('ctr:')).forEach(r => { ctr[r.id.slice(4)] = r.datos || {}; });
        const contratos = cts.map(c => { const x = ctr[c.id] || {}; const d = c.datos || {}; const fa = c.firma_fecha || (c.firma_arrendatario && c.firma_arrendatario.fecha);
          return { ...c, firma_arrendatario: fa ? { fecha: fa } : null, datos: { ...d, c: { ...(d.c || {}), ...(x.libre ? { libre: x.libre } : {}), ...(x.nac ? { nac: x.nac } : {}) }, ...(x.celActual ? { celActual: x.celActual } : {}), ...(x.tarifas ? { tarifas: x.tarifas } : {}), ...(x.arranque ? { arranque: x.arranque } : {}), ...(x.fuera ? { fueraCob: x.fuera } : {}) } }; });
        const filas = cob.filter(r => !String(r.id).startsWith('ctr:'));
        const base = {}; filas.forEach(r => { base[r.id] = JSON.stringify(r.datos); });
        const B = window.__COB_BASE = { t: { contratos, vehiculos: vs, registros: [...paps, ...avisos], cobranzas: filas.map(r => ({ id: r.id, datos: r.datos })) }, usuario: email, partes: { avisos: true }, alCambiar: [], leido: Date.now(),
          abrirVehiculo: (placa, foco) => { window.focus(); cb.current.onOpen(placa, foco); }, volver: () => { window.focus(); volverAtras(); }, // el teclado pasa del marco a la página (si no, Esc y los atajos quedaban sin efecto)
          alPintar: () => { const w = ventana(); if (!w) return; if (cargado.current && visto.current && w.COB.UI.vista !== quiere.current) cb.current.onVista(w.COB.UI.vista); try { cb.current.onResumen(w.COB.resumen()); } catch (e) {} } };
        // Guarda en la base solo lo que cambió (una fila por registro). Si falla (sin internet), avisa y reintenta solo.
        const enviar = async () => {
          if (corriendo) { pend = true; return; } corriendo = true; pend = false;
          try {
            const T = B.t.cobranzas || []; const ahora = new Date().toISOString();
            const cambian = T.filter(r => base[r.id] !== JSON.stringify(r.datos)); const quitar = Object.keys(base).filter(id => !T.some(r => r.id === id) && !/^(mov|uni):/.test(id)); // pagos, deudas y cuentas nunca se borran (la base tampoco lo permite)
            setN(cambian.length + quitar.length); if (!cambian.length && !quitar.length) { setEstado('ok'); return; }
            setEstado('guardando');
            const cfgN = cambian.find(r => r.id === 'cfg'); if (cfgN) { const { data: cs } = await sb.from('cobranzas').select('datos').eq('id', 'cfg').maybeSingle(); const rs = cs && cs.datos && Number(cs.datos.recibo); if (rs > (Number(cfgN.datos.recibo) || 0)) cfgN.datos = { ...cfgN.datos, recibo: rs }; } // 4e: el número de recibo nunca retrocede si otra persona registró pagos
            for (let i = 0; i < cambian.length; i += 200) { const lote = cambian.slice(i, i + 200).map(r => ({ id: r.id, datos: r.datos, por: email, actualizado: ahora }));
              const { error } = await sb.from('cobranzas').upsert(lote); if (error) throw error; lote.forEach(r => { base[r.id] = JSON.stringify(r.datos); }); }
            for (const id of quitar) { const { error } = await sb.from('cobranzas').delete().eq('id', id); if (error) throw error; delete base[id]; }
            setN(0); setEstado('ok');
          } catch (e) { setEstado('error'); clearTimeout(reintento); reintento = setTimeout(() => { if (vivo) enviar(); }, 10000); }
          finally { corriendo = false; if (pend && vivo) enviar(); }
        };
        B.persist = () => { enviar(); };
        B.sinGuardar = () => (B.t.cobranzas || []).some(r => base[r.id] !== JSON.stringify(r.datos)) || Object.keys(base).some(id => !/^(mov|uni):/.test(id) && !(B.t.cobranzas || []).some(r => r.id === id));
        if (vivo) setListo(true);
      } catch (e) { if (vivo) setErr('No se pudo cargar Cobranzas. Revise su conexión e intente de nuevo.'); }
    };
    cargar();
    const salir = e => { const B = window.__COB_BASE; if (B && B.sinGuardar && B.sinGuardar()) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', salir);
    return () => { vivo = false; clearTimeout(reintento); window.removeEventListener('beforeunload', salir); };
  }, []);
  const extra = COB_EXTRA[vista];
  return (
    <div data-t="cobranzas" className={visible ? 'flex-1 min-h-0 flex flex-col' : 'hidden'}>
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-8 pt-4 pb-1 flex flex-col sm:flex-row sm:items-center gap-2">
        {extra ? <div className="flex-1 flex items-center gap-2"><button onClick={() => onVista('mas')} className="min-h-[44px] pr-2 font-semibold text-sm inline-flex items-center gap-1"><ChevronLeft className="w-5 h-5 text-[#a87a1c]" />Más</button><h2 className="font-display font-bold text-xl">{extra}</h2></div>
          : vista === 'conductores' ? <h2 className="flex-1 font-display font-bold text-2xl tracking-tight">Conductores</h2>
          : <div role="tablist" aria-label="Cobranzas" className="flex-1 grid grid-cols-4 gap-1 bg-white border-2 border-slate-200 p-1 rounded-xl">{COB_SUB.map(([k, l, I]) => <button key={k} role="tab" data-cob-sub={k} aria-selected={vista === k} onClick={() => onVista(k)} className={`min-h-[52px] sm:min-h-[48px] px-1 rounded-lg text-xs sm:text-sm font-semibold inline-flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 ${vista === k ? 'bg-black text-[#ecc35e]' : 'text-slate-600'}`}><I className="w-4 h-4 shrink-0" />{l}</button>)}</div>}
        <span data-t="cob-estado" className={`${estado === 'ok' ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${estado === 'error' ? 'bg-red-50 text-red-800' : estado === 'guardando' ? 'bg-sky-50 text-sky-900' : 'text-emerald-700'}`}>{estado === 'error' ? `No se pudo guardar (${n} cambio(s)): revise su conexión. Se reintenta solo; no cierre la página.` : estado === 'guardando' ? 'Guardando…' : <><Check className="w-4 h-4" />Todo guardado</>}</span>
      </div>
      {err ? <div className="m-4 rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-red-800 font-semibold">{err}</div> : !listo ? <p className="p-6 text-slate-600">Cargando…</p>
        : <iframe ref={marco} title="Cobranzas" src="/cobranzas.html" onLoad={() => { poner(); cargado.current = true; abrirPedido(); const B = window.__COB_BASE; B && B.alPintar && B.alPintar(); }} className="block w-full flex-1 min-h-0 border-0 bg-[#f4f4f2]" />}
    </div>);
}
/* Modo oscuro (23 dic 2026): se guarda en este equipo (cada quien elige el suyo) y se avisa a Cobranzas y a otras pestañas abiertas por el evento "storage". */
const TEMA_KEY = 'pajor_tema';
const temaOscuro = () => document.documentElement.dataset.tema === 'oscuro';
const ponerTema = osc => { if (osc) document.documentElement.dataset.tema = 'oscuro'; else delete document.documentElement.dataset.tema; };
window.addEventListener('storage', e => { if (e.key === TEMA_KEY) ponerTema(e.newValue === 'oscuro'); });
function BotonTema() {
  const [osc, setOsc] = useState(temaOscuro);
  const cambiar = () => { const n = !osc; ponerTema(n); setOsc(n); try { localStorage.setItem(TEMA_KEY, n ? 'oscuro' : 'claro'); } catch (e) {} };
  return <button type="button" role="switch" aria-checked={osc} onClick={cambiar} className="w-full text-left px-3 min-h-[48px] hover:bg-slate-50 inline-flex items-center gap-2"><Moon className="w-4 h-4" /><span className="flex-1">Modo oscuro</span><span aria-hidden="true" className={`w-10 h-6 rounded-full p-0.5 inline-flex ${osc ? 'bg-[#c9962b] justify-end' : 'bg-slate-300 justify-start'}`}><span className="w-5 h-5 rounded-full bg-white text-black shadow" /></span></button>;
}
function Panel({ db, api, acceso, online, onExit, onOpen, toast, contratos, recargarContratos, pedirMasiva, onMasiva }) {
  const esGer = !!(acceso && acceso.autorizado); const [menu, setMenu] = useState(false); // sin roles (10 dic 2026): todo usuario autorizado tiene acceso completo
  const data = useMemo(() => db.vehicles.map(v => ({ v, a: analizar(v, db.records) })), [db]);
  const [modal, setModal] = useState(null); const [q, setQ] = useState(''); const [busy, setBusy] = useState(false); const [qPre, setQPre] = useState('');
  const ss = (k, d) => { try { return sessionStorage.getItem(k) || d; } catch (e) { return d; } };
  const [fil, setFilRaw] = useState(() => ss('pajor_fil', 'todos')); const [prob, setProbRaw] = useState(() => ss('pajor_prob', ''));
  const setFil = k => { setFilRaw(k); try { sessionStorage.setItem('pajor_fil', k); } catch (e) {} };
  const setProb = k => { setProbRaw(k); try { sessionStorage.setItem('pajor_prob', k); } catch (e) {} };
  const pendientes = data.flatMap(d => d.a.pendientes.map(p => ({ ...p, v: d.v })));
  const maxG = Math.max(1, ...data.map(d => d.a.gasto.total));
  const totalFlota = data.reduce((s, d) => s + d.a.gasto.total, 0);
  const mesActual = monthKey(Date.now());
  const totalMes = data.reduce((s, d) => s + ((d.a.meses[mesActual] || {}).total || 0), 0);
  const nq = norm(q).replace(/-/g, '').trim();
  const docDe = (a, k) => a.docs.find(d => d.key === k);
  const PROBS = [
    ['rev', 'Revisión atrasada', CalendarCheck, a => a.revEstado === 'rojo', a => a.diasDesdeRev == null ? 1e9 : a.diasDesdeRev],
    ['km', 'Exceso de KM', Gauge, a => a.kmEstado === 'rojo', () => 0],
    ['mant', 'Mantenimiento vencido', Wrench, a => a.componentes.some(c => c.estado === 'rojo'), a => Math.min(...a.componentes.map(c => c.urg))],
    ...DOCS.map(([k, , corto]) => [k, k === 'citv' ? 'Revisión técnica' : k === 'gas' ? 'Gas anual' : corto, DOC_ICON[k], a => { const d = docDe(a, k); return d && !d.na && d.estado !== 'verde'; }, a => { const d = docDe(a, k); return d.dias == null ? -1e9 : d.dias; }]),
  ];
  const probAct = PROBS.find(p => p[0] === prob);
  const cuentaProb = p => data.filter(d => p[3](d.a)).length;
  const lista = data.filter(({ v, a }) => (fil === 'todos' || a.estadoGeneral === fil) && (!probAct || probAct[3](a)) && (!nq || [v.placa, v.conductor, v.propietario, `${v.marca} ${v.modelo} ${v.anio}`].some(t => norm(t).replace(/-/g, '').includes(nq))))
    .sort((x, y) => probAct ? probAct[4](x.a) - probAct[4](y.a) || x.v.placa.localeCompare(y.v.placa) : RANK[y.a.estadoGeneral] - RANK[x.a.estadoGeneral] || x.v.placa.localeCompare(y.v.placa));
  const cuenta = e => data.filter(d => d.a.estadoGeneral === e).length;
  const [tab, setTab] = useState(() => { try { return sessionStorage.getItem('pajor_tab') || 'inicio'; } catch (e) { return 'inicio'; } });
  const [verCob, setVerCob] = useState(false); const [verKdx, setVerKdx] = useState(false); useEffect(() => { let v = true; sb && sb.auth.getUser().then(({ data }) => { const em = data && data.user && data.user.email; if (v) { setVerCob(cobVisible(em)); setVerKdx(kdxVisible(em)); } }).catch(() => {}); return () => { v = false; }; }, []);
  const TABS = verCob ? TABS_PANEL : TABS_PANEL.filter(t => t[0] !== 'conductores' && t[0] !== 'cobranzas'); const enMas = ['presupuestos', 'gastos']; // en el celular, Presupuestos y Gastos se abren desde Más
  const [cobSub, setCobSub] = useState('cobranza'); const [cobRes, setCobRes] = useState(null);
  const esCob = verCob && ['conductores', 'cobranzas', 'ajustes', 'guia'].includes(tab); const cobVista = tab === 'conductores' ? 'conductores' : COB_EXTRA[tab] ? tab : cobSub;
  const irCob = (vista, uid) => { if (vista === 'mas') return cambiarTab('mas'); if (vista === 'conductores' || COB_EXTRA[vista]) cambiarTab(vista); else cambiarTab('cobranzas', vista);
    if (uid) { window.__COB_ABRIR = uid; setPedidoCob(n => n + 1); } };
  // Al entrar a Cobranzas o Conductores se vuelve a leer la base (pudo cambiar un contrato, una papeleta o algo de otra persona); no se recarga si hay algo sin guardar
  const [cobRev, setCobRev] = useState(0); const [, setPedidoCob] = useState(0);
  function refrescarCob() { const B = window.__COB_BASE; if (verCob && B && Date.now() - B.leido > 1500 && !(B.sinGuardar && B.sinGuardar()) && !(B.escribiendo && B.escribiendo())) setCobRev(n => n + 1); }
  function cambiarTab(k, sub, volviendo) {
    if (!volviendo && (k !== tab || (sub && sub !== cobSub))) { PASOS.push([tab, cobSub]); if (PASOS.length > 30) PASOS.shift(); }
    if (k === 'inicio') PASOS.length = 0;
    if (sub) setCobSub(sub);
    if (!esCob && (k === 'conductores' || k === 'cobranzas' || COB_EXTRA[k])) refrescarCob(); setTab(k); try { sessionStorage.setItem('pajor_tab', k); } catch (e) {} window.scrollTo(0, 0); }
  useVolver(() => {
    if (menu) return setMenu(false);
    if (esCob) { const f = document.querySelector('iframe[title=Cobranzas]'), w = f && f.contentWindow; if (w && w.COB && w.COB.esc && w.COB.esc()) return; } // cierra lo que esté abierto dentro de Cobranzas
    if (tab === 'inicio') return;
    const [k, sub] = PASOS.pop() || ['inicio']; cambiarTab(k, sub, true);
  });
  useEffect(() => { if (pedirMasiva) { setModal('masiva'); onMasiva && onMasiva(); } }, [pedirMasiva]); // atajo Alt + R

  const excel = async (solo, titulo = 'Reporte_Flota') => {
    if (busy) return; setBusy(true);
    try {
      const buf = await crearExcel(db, data, contratos, solo); const nombre = `Pajor_${titulo}_${dayKey(Date.now())}.xlsx`;
      if (downloadsNS) await downloadsNS.save({ filename: nombre, data: buf }); else guardarArchivo(nombre, new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      toast('Reporte Excel listo');
    } catch (e) {
      if (e && e.code === 'declined') { setBusy(false); return; }
      setModal({ csv: { nombre: `pajor_historial_${dayKey(Date.now())}.csv`, text: csvHistorial(db), aviso: e && e.code === 'unavailable' ? 'La descarga de archivos no está disponible en esta vista.' : 'No se pudo generar el Excel (revise su conexión a internet).' } });
    }
    setBusy(false);
  };

  return (
    <div className={esCob ? 'h-[100dvh] flex flex-col overflow-hidden pb-[calc(54px+env(safe-area-inset-bottom))] sm:pb-0' : 'min-h-[100dvh]'}>
      <header className="cab-pajor shrink-0 bg-black text-white px-4 lg:px-8 py-2 sm:py-3 sm:sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0"><img src={LOGO} alt="Pajor" className="w-12 h-9 sm:w-16 sm:h-12 object-contain shrink-0" /><div className="min-w-0"><p className="text-[10px] tracking-[.18em] text-zinc-400 font-semibold leading-tight nowrap">PAJOR SAC</p><div className="flex items-center gap-2 min-w-0"><h1 className="font-brand font-extrabold text-lg sm:text-xl chrome leading-tight nowrap shrink-0">Control de flota</h1><span className="nowrap shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#ecc35e] text-black">{BASE.nombre}</span><span className="saludo-fiesta arriba" /></div></div></div>
          <div className="flex items-center gap-2"><span className="hidden sm:inline"><OfflineBadge online={online} /></span><span className="sm:hidden"><OfflineBadge online={online} corto /></span><div className="relative"><button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menú de usuario" className="min-h-[44px] px-3 rounded-lg bg-white/10 font-semibold text-sm inline-flex items-center gap-1.5"><Users className="w-4 h-4" /><span className="hidden min-[400px]:inline">{acceso && acceso.nombre ? acceso.nombre.split(' ')[0] : 'Mi cuenta'}</span></button>
            {menu && <div className="absolute right-0 mt-2 w-64 bg-white text-slate-900 rounded-xl shadow-xl border border-slate-200 z-40 overflow-hidden">
              <p className="px-3 py-2 text-xs text-slate-500 border-b break-all">{acceso.nombre ? acceso.nombre + ' · ' : ''}usuario: {aUsuario(acceso.email)}</p>
              <BotonTema />
              <button onClick={() => { setMenu(false); api.clave(); }} className="w-full text-left px-3 min-h-[48px] hover:bg-slate-50 inline-flex items-center gap-2"><Lock className="w-4 h-4" />Cambiar mi contraseña</button>
              {Object.entries(BASES).filter(([id]) => id !== BASE_ID).map(([id, b]) => <button key={id} onClick={() => { setMenu(false); if (outbox.length) { toast(`Hay ${outbox.length} cambio(s) sin enviar en esta base. Espere a que se envíen antes de cambiar.`); return; } cambiarBase(id); }} className="w-full text-left px-3 min-h-[48px] hover:bg-slate-50 inline-flex items-center gap-2"><RefreshCw className="w-4 h-4" />Ir a los vehículos del {b.nombre}</button>)}
              <button onClick={() => { setMenu(false); onExit(); }} className="w-full text-left px-3 min-h-[48px] hover:bg-slate-50 inline-flex items-center gap-2 text-red-700"><LogOut className="w-4 h-4" />Cerrar sesión</button>
            </div>}</div></div>
        </div>
        <nav className={`fixed sm:static bottom-0 inset-x-0 z-30 sm:z-auto bg-black border-t-2 sm:border-t-0 border-[#c9962b] pb-[env(safe-area-inset-bottom)] sm:pb-0 max-w-[1440px] mx-auto sm:mt-2 sm:-mb-3 grid ${verCob ? 'grid-cols-5 sm:grid-cols-7' : 'grid-cols-5'} lg:flex lg:gap-2`} aria-label="Secciones">
          {TABS.map(([k, l, I]) => { const badge = k === 'presupuestos' ? pendientes.length : k === 'inicio' ? cuenta('rojo') : 0; const on = tab === k || (k === 'mas' && (!!COB_EXTRA[tab] || tab === 'kardex')); return (
            <button key={k} onClick={() => cambiarTab(k)} data-atajo-tab={k} title={`${l} (Alt + ${TABS.findIndex(t => t[0] === k) + 1})`} aria-current={on ? 'page' : undefined} className={`relative min-h-[52px] lg:px-4 ${verCob && enMas.includes(k) ? 'hidden sm:flex' : 'flex'} flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 text-[11px] sm:text-sm font-semibold ${on ? 'text-[#ecc35e]' : 'text-zinc-400 hover:text-zinc-200'}`}>
              <span className={`relative ${badge > 0 ? 'sm:mr-2' : ''}`}><I className="w-5 h-5 sm:w-5 sm:h-5" />{badge > 0 && <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">{badge}</span>}</span>
              {l}
              {on && <span className="absolute top-0 sm:top-auto sm:bottom-0 left-2 right-2 h-[3px] rounded-b sm:rounded-b-none sm:rounded-t bg-[#e3b54a]" />}
            </button>); })}
        </nav>
      </header>
      {verCob && <CobranzasModulo key={cobRev} visible={esCob} vista={cobVista} onVista={irCob} onResumen={setCobRes} onOpen={onOpen} />}
      <main className={`${esCob ? 'hidden' : ''} max-w-[1440px] mx-auto px-4 lg:px-8 mt-4 space-y-6 pb-28 sm:pb-12`}>
        {tab === 'inicio' && <>
        <EstadoFlota data={data} contratos={contratos} onOpen={onOpen} toast={toast}
          onFiltrar={k => { setFil('todos'); setProb(k); setQ(''); cambiarTab('vehiculos'); }}
          onEstado={k => { setFil(k); setProb(''); setQ(''); cambiarTab('vehiculos'); }}
          acciones={<>
            <button onClick={() => setModal('masiva')} className="min-h-[44px] px-4 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-zinc-900 col-span-2 sm:col-span-1"><ListChecks className="w-4 h-4" />Registrar revisiones / KM</button>
            <button onClick={() => setModal('avisar')} className="min-h-[44px] px-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-slate-500"><MessageCircle className="w-4 h-4 text-[#1fa855]" />Avisar a conductores</button>
            <button onClick={() => { refrescarCob(); setModal('reportes'); }} className="min-h-[44px] px-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-slate-500 disabled:opacity-60"><FileSpreadsheet className="w-4 h-4 text-slate-600" />Reportes</button>
          </>}
          arriba={<EntregasEnCurso db={db} onOpen={onOpen} toast={toast} online={online} />}
          db={db} cob={verCob ? { r: cobRes, ir: irCob } : null} />
        </>}
        {tab === 'vehiculos' && <>
        <section>
          <div className="flex items-center justify-between gap-2 mb-2"><h2 className="font-display font-extrabold text-xl flex items-center gap-2"><Car className="w-6 h-6 text-[#a87a1c]" />Vehículos <span className="text-slate-500 text-base font-sans font-semibold">({lista.length} de {data.length})</span></h2><button onClick={() => setModal('alta')} className="min-h-[44px] px-3 rounded-xl bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><Plus className="w-4 h-4" />Agregar</button></div>
          <Buscador data={data} onOpen={onOpen} q={q} setQ={setQ} />
          <Deslizable foco={fil} className="grid grid-cols-2 sm:flex gap-2 py-2">
            {[['todos', 'Todos', data.length], ['rojo', 'Críticos', cuenta('rojo')], ['ambar', 'Atención', cuenta('ambar')], ['verde', 'Al día', cuenta('verde')]].map(([k, l, c]) => (
              <button key={k} onClick={() => setFil(k)} className={`shrink-0 min-h-[44px] px-4 rounded-full font-semibold text-sm border-2 inline-flex items-center gap-2 ${fil === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{k !== 'todos' ? <EstadoIcon estado={k} className="w-4 h-4" /> : <Car className="w-4 h-4" />}{l} <span className="opacity-70">{c}</span></button>
            ))}
          </Deslizable>
          <Deslizable foco={prob} className="flex flex-wrap items-center gap-2 pb-2">
            <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-slate-500 pr-1">Ver solo</span>
            {PROBS.map(p => { const c = cuentaProb(p); const on = prob === p[0]; const I = p[2] || FileText; return (
              <button key={p[0]} onClick={() => setProb(on ? '' : p[0])} aria-pressed={on} className={`shrink-0 min-h-[44px] px-3 rounded-full font-semibold text-sm border-2 inline-flex items-center gap-1.5 ${on ? 'bg-black text-[#ecc35e] border-black' : c ? 'bg-white border-slate-300 text-slate-900' : 'bg-white border-slate-200 text-slate-500'}`}>
                <I className="w-4 h-4" />{p[1]}<span className={`min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold inline-flex items-center justify-center ${on ? 'bg-[#ecc35e] text-black' : c ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-400'}`}>{c}</span>
              </button>); })}
            {(prob || fil !== 'todos') && <button onClick={() => { setProb(''); setFil('todos'); }} className="shrink-0 min-h-[44px] px-3 rounded-full font-semibold text-sm text-[#a87a1c] underline">Quitar filtros</button>}
          </Deslizable>
          <div className="grid lg:grid-cols-2 2xl:grid-cols-3 gap-2">
            {lista.length === 0 && <p className="lg:col-span-2 2xl:col-span-3 text-slate-500 text-center py-6 bg-white rounded-xl border">Ningún vehículo coincide con la búsqueda.</p>}
            {lista.map(({ v, a }) => (
              <button key={v.placa} onClick={() => onOpen(v.placa)} className="w-full text-left bg-white rounded-2xl border border-slate-200 hover:border-slate-400 hover:shadow-sm transition p-3 flex items-center gap-3">
                <span className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border ${COLORS[a.estadoGeneral].card}`}><EstadoIcon estado={a.estadoGeneral} className="w-6 h-6" /></span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><Plate placa={v.placa} /><b className="text-[15px] font-semibold">{v.conductor || 'Sin conductor'}</b><span className="text-sm text-slate-600 flex flex-wrap gap-x-4"><span>{`${v.marca} ${v.modelo}`.trim()}</span>{v.propietario && <span>{v.propietario}</span>}</span></div>
                  {probAct && docDe(a, prob) && (() => { const d = docDe(a, prob); return <p className={`text-sm mt-1 font-bold ${COLORS[d.estado].text}`}>{d.nombre}: {d.pendienteRT ? `primera revisión técnica en ${d.primeraRT}` : d.dias == null ? 'sin fecha registrada' : d.dias < 0 ? `vencido hace ${-d.dias} ${-d.dias === 1 ? 'día' : 'días'} (${fCorta(d.fecha)})` : d.dias === 0 ? 'vence hoy' : `vence en ${d.dias} ${d.dias === 1 ? 'día' : 'días'} (${fCorta(d.fecha)})`}</p>; })()}
                  <p className="text-sm mt-1 flex flex-wrap gap-x-4"><b>{fmt(v.kmActual)} km</b><span className={COLORS[a.kmEstado].text + ' font-semibold'}>{periodoTxt(a)}</span></p>
                  <p className="text-xs text-slate-600 mt-0.5 flex flex-wrap gap-x-4"><span className={COLORS[a.revEstado].text + ' font-semibold'}>Revisión: {revTxt(a).toLowerCase()}</span>{a.peor && <span>{a.peor.nombre}: {compTxt(a.peor)}</span>}{a.peorDoc && a.peorDoc.estado !== 'verde' && <span>{a.peorDoc.corto}: {a.peorDoc.dias == null ? 'sin fecha' : a.peorDoc.dias < 0 ? 'vencido' : a.peorDoc.dias + ' d'}</span>}</p>
                </div>
                <ChevronRight className="w-6 h-6 text-slate-400" />
              </button>
            ))}
          </div>
        </section>
        </>}
        {tab === 'presupuestos' && <>
        <section>
          <h2 className="font-display font-extrabold text-xl mb-2 flex items-center gap-2"><Receipt className="w-6 h-6 text-[#a87a1c]" />Presupuestos de taller por aprobar</h2>
          {pendientes.length > 0 && <div className="mb-2 max-w-xl"><FiltroUnidades nombre="presupuestos" q={qPre} setQ={setQPre} vehiculos={db.vehicles.filter(v => pendientes.some(p => p.placa === v.placa))} /></div>}
          {pendientes.length === 0 ? <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start gap-3"><CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" /><div><p className="font-semibold">No hay presupuestos por aprobar.</p><p className="text-sm text-slate-600">Cuando el taller envíe un presupuesto desde la ficha de una unidad («Mantenimiento»), aparecerá aquí para aprobarlo o rechazarlo.</p></div></div> : !pendientes.some(p => coincideUnidad(p.v, qPre)) ? <p className="text-slate-500 bg-white rounded-xl p-3 border">Ningún presupuesto coincide con la búsqueda.</p> : (
            <div className="grid lg:grid-cols-2 2xl:grid-cols-3 gap-2 items-start">{pendientes.filter(p => coincideUnidad(p.v, qPre)).map(p => (
              <div key={p.id} className="bg-white rounded-2xl border-2 border-amber-300 p-3 space-y-2">
                <div className="flex items-start justify-between gap-2"><div><p className="font-bold">{p.placa} · {p.pieza}{p.posicion ? ' (' + p.posicion + ')' : ''}</p><p className="text-sm text-slate-600">{p.taller || 'Sin taller'} · {fmt(p.km)} km · {fLarga(p.fecha)}</p></div><p className="font-display font-extrabold text-xl nowrap">{soles(p.costo)}</p></div>
                {p.descripcion && <p className="text-sm text-slate-700">{p.descripcion}</p>}
                {p.foto && <img src={p.foto} alt="Boleta" className="w-24 h-24 object-cover rounded-lg border" />}
                {esGer ? <div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={() => { api.setEstado(p, 'rechazado'); toast('Presupuesto rechazado'); }}><X className="w-5 h-5" />Rechazar</Btn><Btn variant="green" onClick={() => { api.setEstado(p, 'aprobado'); toast('Aprobado: contador reiniciado'); }}><Check className="w-5 h-5" />Aprobar</Btn></div> : <p className="text-sm font-semibold text-amber-800 bg-amber-50 rounded-lg px-3 py-2">Pendiente de aprobación de Gerencia</p>}
                {p.registradoPor && <p className="text-xs text-slate-500">Registrado por {aUsuario(p.registradoPor)}</p>}
              </div>))}</div>
          )}
        </section>
        </>}
        {tab === 'gastos' && <GastosTab db={db} data={data} onOpen={onOpen} toast={toast} />}
        {tab === 'mas' && verCob && <section className="grid grid-cols-2 lg:grid-cols-2 gap-2">
          {[['presupuestos', 'Presupuestos', FileText, pendientes.length, 'sm:hidden'], ['gastos', 'Gastos', Wallet, 0, 'sm:hidden'], ['ajustes', 'Ajustes de Cobranzas', Banknote, 0, ''], ['guia', 'Guía de Cobranzas', BookOpen, 0, '']].map(([k, l, I, b, c]) => <button key={k} data-t={'mas-' + k} onClick={() => cambiarTab(k)} className={`${c} min-h-[64px] px-3 sm:px-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-400 text-left font-semibold text-sm flex items-center gap-2 sm:gap-3`}><I className="w-6 h-6 text-[#a87a1c] shrink-0" /><span className="flex-1">{l}</span>{b > 0 && <span className="shrink-0 min-w-[22px] h-[22px] px-1 rounded-full bg-red-600 text-white text-xs font-bold inline-flex items-center justify-center">{b}</span>}<ChevronRight className={`w-5 h-5 text-slate-400 shrink-0 ${b > 0 ? 'hidden sm:block' : ''}`} /></button>)}
        </section>}
        {tab === 'kardex' && verKdx && <Kardex toast={toast} db={db} />}
        {tab === 'mas' && verKdx && <button data-t="mas-kardex" onClick={() => cambiarTab('kardex')} className="w-full min-h-[64px] px-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-400 text-left font-semibold text-sm flex items-center gap-3"><HardDrive className="w-6 h-6 text-[#a87a1c] shrink-0" /><span className="flex-1">Kardex del almacén</span><ChevronRight className="w-5 h-5 text-slate-400 shrink-0" /></button>}
        {tab === 'mas' && <div className="lg:columns-2 gap-6 [&>*]:break-inside-avoid [&>*]:mb-6">
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <h2 className="font-display font-extrabold text-lg flex items-center gap-2"><Download className="w-5 h-5 text-[#a87a1c]" />Exportar y respaldo</h2>
          <Btn variant="dark" className="w-full" onClick={() => excel()} disabled={busy}><FileSpreadsheet className="w-5 h-5" />{busy ? 'Generando…' : 'Reporte Excel completo (.xlsx)'}</Btn>
          <p className="text-xs text-slate-600">Incluye, entre otras hojas: Consulta por placa, No vinieron a revisión, Resumen, Revisiones y límite, Mantenimiento, Documentos, Gasto mensual, Combustible e Historial. Encabezados fijos, filtros y colores de estado.</p>
          <button onClick={() => setModal({ csv: { nombre: `pajor_historial_${dayKey(Date.now())}.csv`, text: csvHistorial(db) } })} className="text-sm text-slate-700 underline min-h-[44px] inline-flex items-center gap-1"><Copy className="w-4 h-4" />Copiar historial como texto (CSV)</button>
          <p className="text-xs text-slate-500">Los datos se guardan en la nube (Supabase). Sin señal, se guardan en el equipo y se envían solos al volver la conexión. Descargue el reporte Excel de vez en cuando como copia propia.</p>
        </section>

        <QuienManejaba db={db} esGer={esGer} onOpen={onOpen} api={api} toast={toast} />

        <FechasCorte acceso={acceso} online={online} toast={toast} />

        {esGer && <DatosCobranzasPendientes contratos={contratos} onOpen={onOpen} toast={toast} recargar={recargarContratos} />}

        {esGer && <FirmasDuenos db={db} toast={toast} />}

        {esGer && <Usuarios acceso={acceso} toast={toast} />}

        {esGer && <EspacioUso online={online} />}

          {/* "Mi cuenta" se quitó: lo mismo está en el botón "Usuario" de arriba */}
        </div>}
      </main>

      {modal === 'reportes' && <Reportes data={data} contratos={contratos} verCob={verCob} excel={excel} busy={busy} toast={toast} onClose={() => setModal(null)} />}
      {modal === 'avisar' && <AvisarConductores data={data} contratos={contratos} acceso={acceso} online={online} toast={toast} onOpen={p => { setModal(null); onOpen(p); }} onClose={() => setModal(null)} />}
      {modal === 'masiva' && <LecturaMasiva db={db} data={data} toast={toast} onSaveUno={rec => api.addLecturas([rec])} onClose={papAntes => setModal(papAntes && papAntes.length ? { papFaltan: papAntes } : null)} onSave={(recs, papAntes) => { api.addLecturas(recs); const pap = [...(papAntes || []), ...recs.filter(r => r.rv && r.rv.papeletas === 'tiene').map(r => r.placa)]; setModal(pap.length ? { papFaltan: pap } : null); toast(`${recs.length} registro${recs.length === 1 ? '' : 's'} guardado${recs.length === 1 ? '' : 's'}`); }} />}
      {modal && modal.papFaltan && <Sheet title="Falta registrar papeletas" icon={Receipt} onClose={() => setModal(null)}>
        <p className="text-sm text-slate-700">Las revisiones se guardaron. En estas unidades se marcó <b>"Tiene papeletas nuevas"</b>: registre cada papeleta (entidad, monto y responsable).</p>
        <div className="space-y-2">{modal.papFaltan.map(p => <button key={p} onClick={() => { setModal(null); onOpen(p, 'papeleta'); }} className="w-full min-h-[52px] rounded-xl border-2 border-red-300 bg-red-50 px-3 flex items-center justify-between gap-2"><Plate placa={p} /><span className="font-semibold text-red-800 text-sm">Registrar papeleta ›</span></button>)}</div>
        <Btn variant="ghost" className="w-full" onClick={() => setModal(null)}>Más tarde</Btn>
      </Sheet>}
      {modal === 'alta' && <AltaForm db={db} onClose={() => setModal(null)} onSave={v => { api.addVehicle(v); setModal(null); toast('Vehículo agregado: ' + v.placa); }} />}
      {modal && modal.csv && (
        <Sheet title="Historial en texto (CSV)" onClose={() => setModal(null)} icon={FileText}>
          {modal.csv.aviso && <p className="text-sm bg-amber-50 border border-amber-300 rounded-lg p-2 text-amber-900">{modal.csv.aviso}</p>}
          <p className="text-sm text-slate-600">Copie el contenido y péguelo en Excel, o guárdelo como <b>{modal.csv.nombre}</b>.</p>
          <textarea readOnly value={modal.csv.text} rows={10} className={inputCls + ' py-2 font-mono text-xs'} onFocus={e => e.target.select()} />
          <div className="grid grid-cols-2 gap-2"><Btn variant="dark" onClick={() => guardarArchivo(modal.csv.nombre, modal.csv.text, 'text/csv;charset=utf-8')}><Download className="w-5 h-5" />Descargar</Btn><Btn onClick={async () => toast((await copiar(modal.csv.text)) ? 'CSV copiado' : 'Seleccione el texto y copie manualmente')}><Copy className="w-5 h-5" />Copiar</Btn></div>
        </Sheet>
      )}
    </div>
  );
}

/* Reportes (24 dic 2026): todos en una sola ventana desde Inicio. Los de Cobranzas los calcula el módulo de Cobranzas y solo salen a quien puede verlo. */
const REP_FLOTA = [
  ['completo', 'Reporte completo de la flota', null, 'Todas las hojas en un solo Excel. La primera es «Consulta por placa».'],
  ['novino', 'No vinieron a su revisión', ['No vinieron a revisión'], 'Su día ya pasó y todavía no pasan revisión. Quien viene sale de la lista.'],
  ['consulta', 'Consulta por placa', ['Consulta por placa'], 'Elija una placa en el Excel y vea quién la conduce, cuándo vencen sus documentos y cuándo se le hizo cada trabajo.'],
  ['docs', 'Vencimiento de documentos', ['Documentos'], 'SOAT, revisión técnica, gas y cilindro de cada unidad, primero lo que vence antes.'],
  ['mant', 'Mantenimiento por pieza', ['Mantenimiento'], 'Último cambio de cada pieza, cuándo toca el próximo y cuánto falta.'],
  ['ultimos', 'Trabajos de los últimos 30 días', ['Últimos trabajos'], 'Mantenimientos, papeletas, incidentes, entregas y ajustes, lo más nuevo arriba.'],
  ['vigencia', 'Quién manejó cada unidad', ['Vigencia de conductores'], 'Conductor, desde, hasta, garantía y papeletas de cada periodo.'],
  ['limite', 'Revisiones y límite de kilometraje', ['Revisiones y límite', 'Revisión del conductor'], 'Kilómetros recorridos entre revisiones, exceso, limpieza y combustible.'],
  ['gasto', 'Gasto por placa y mes', ['Gasto mensual'], 'Mantenimiento, combustible y papeletas de cada mes.'],
];
const REP_CON_FECHAS = ['diaria', 'semanal', 'mensual', 'historial', 'espreal', 'cuentas', 'evolucion'];
function Reportes({ data, contratos, verCob, excel, busy, toast, onClose }) {
  const [k, setK] = useState('completo'); const [cob, setCob] = useState(null); const [f, setF] = useState({}); const [lento, setLento] = useState(false);
  useEffect(() => { if (!verCob) return; const t0 = Date.now(); const ver = () => { const m = document.querySelector('iframe[title=Cobranzas]'); try { const w = m && m.contentWindow; if (w && w.COB && w.COB.reportes && w.document.readyState === 'complete') { setCob(w.COB); return true; } } catch (e) {} if (Date.now() - t0 > 20000) setLento(true); return false; };
    if (ver()) return; const id = setInterval(() => { if (ver()) clearInterval(id); }, 300); return () => clearInterval(id); }, [verCob]);
  const flota = REP_FLOTA.find(r => r[0] === k); const ck = k.startsWith('cob:') ? k.slice(4) : null;
  const nv = useMemo(() => noVinieron(data, contratos), [data, contratos]);
  const r = useMemo(() => { if (!ck || !cob || ck === 'deudores') return null; try { return cob.reporte(ck, f); } catch (e) { return { error: true }; } }, [ck, cob, f]);
  const hoy = dayKey(Date.now()); const val = (v, i) => r.num.includes(i) && typeof v === 'number' ? soles(v) : v == null ? '' : String(v);
  const filasNv = [...nv.faltan, ...nv.feriado];
  const textoNv = `*No vinieron a su revisión*\n${fLarga(Date.now())}\n` + (nv.faltan.length ? nv.faltan.map(x => `• ${x.v.placa}, ${x.v.conductor}: le tocaba el ${fDiaSem(x.toco)}${x.ult ? `, última revisión el ${fCorta(x.ult + 'T12:00')}` : ', nunca pasó revisión'}`).join('\n') : 'Todos vinieron.');
  const copia = async t => toast((await copiar(t)) ? 'Copiado: péguelo en WhatsApp' : 'No se pudo copiar');
  const bajar = () => { if (flota) return excel(flota[2], flota[0] === 'completo' ? 'Reporte_Flota' : flota[1].normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_')); try { cob.bajar(ck); toast('Reporte Excel listo'); } catch (e) { toast('No se pudo generar el reporte.'); } };
  const listo = flota ? !busy : !!cob && !(r && r.error);
  const Tabla = ({ cols, filas, num = [] }) => <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full text-sm"><thead><tr className="bg-slate-50 text-left">{cols.map((c, i) => <th key={i} className={`px-2.5 py-2 font-semibold text-slate-700 whitespace-nowrap ${num.includes(i) ? 'text-right' : ''}`}>{c}</th>)}</tr></thead><tbody>{filas.map((x, j) => <tr key={j} className="border-t border-slate-200">{x.map((v, i) => <td key={i} className={`px-2.5 py-2 ${num.includes(i) ? 'text-right whitespace-nowrap' : ''}`}>{v}</td>)}</tr>)}</tbody></table></div>;
  return (
    <Sheet title="Reportes" icon={FileSpreadsheet} onClose={onClose}>
      <div data-t="reportes" className="space-y-4">
        <Field label="¿Qué reporte necesita?"><select data-t="rep-cual" value={k} onChange={e => setK(e.target.value)} className={inputCls}>
          <optgroup label="Flota">{REP_FLOTA.map(([x, t]) => <option key={x} value={x}>{t}</option>)}</optgroup>
          {cob && <optgroup label="Cobranzas"><option value="cob:deudores">Quiénes deben (el más completo)</option>{cob.reportes().map(([x, t]) => <option key={x} value={'cob:' + x}>{t}</option>)}</optgroup>}
        </select></Field>
        {verCob && !cob && <p className="text-sm text-slate-600">{lento ? 'Los reportes de Cobranzas no cargaron. Revise su conexión y vuelva a abrir esta ventana.' : 'Cargando los reportes de Cobranzas…'}</p>}
        {flota && <p className="text-sm text-slate-600">{flota[3]}</p>}
        {ck === 'deudores' && <p className="text-sm text-slate-600">Una fila por conductor con todo lo que debe, más los días exactos de renta y el detalle de cada deuda.</p>}
        {k === 'novino' && <>
          <p data-t="nv-n" className="font-semibold">{nv.faltan.length ? `${nv.faltan.length} conductor${nv.faltan.length === 1 ? '' : 'es'} por venir` : 'Todos vinieron a su revisión.'}</p>
          {filasNv.length > 0 && <Tabla cols={['Placa', 'Conductor', 'Le tocaba el']} filas={filasNv.map(x => [<Plate placa={x.v.placa} />, x.v.conductor, <><span className="whitespace-nowrap">{fDiaSem(x.toco).replace(/ (de )?\d{4}$/, '')}</span><span className="block text-xs text-slate-500">{x.ult ? `Última revisión ${haceTxt(x.dias)}` : 'Nunca pasó revisión'}</span>{x.motivo && <span className="block text-xs text-slate-500">Feriado, no cuenta como falta</span>}{x.veces > 1 && <span className="block text-xs text-red-700 font-semibold">No vino {x.veces} veces seguidas</span>}</>])} />}
          {nv.sinDia.length > 0 && <p className="text-xs text-slate-500">Sin día de revisión asignado, no se pueden controlar: {nv.sinDia.map(v => v.placa).join(', ')}.</p>}
        </>}
        {r && r.error && <p className="text-sm text-red-700">No se pudo armar este reporte.</p>}
        {r && !r.error && <>
          {(REP_CON_FECHAS.includes(ck) || r.pick) && <div className="grid grid-cols-2 gap-2">
            {r.pick && <div className="col-span-2"><Field label="Conductor"><select value={f.repU || cob.UI.repU || ''} onChange={e => setF({ ...f, repU: e.target.value })} className={inputCls}>{cob.st.unidades.map(u => <option key={u.id} value={u.id}>{u.placa}, {u.conductor}</option>)}</select></Field></div>}
            <Field label="Desde"><input type="date" max={hoy} value={f.rDesde || cob.UI.rDesde} onChange={e => e.target.value && setF({ ...f, rDesde: e.target.value })} className={inputCls} /></Field>
            <Field label="Hasta"><input type="date" max={hoy} value={f.rHasta || cob.UI.rHasta} onChange={e => e.target.value && setF({ ...f, rHasta: e.target.value })} className={inputCls} /></Field>
          </div>}
          {r.nota && <p className="text-xs text-slate-500">{r.nota}</p>}
          {r.rows.length ? <><Tabla cols={r.cols} num={r.num} filas={r.rows.slice(0, 8).map(x => x.map(val))} /><p className="text-xs text-slate-500">{r.rows.length} fila{r.rows.length === 1 ? '' : 's'}{r.rows.length > 8 ? '. Aquí se ven las primeras 8; el Excel las trae todas.' : ''}</p></> : <p className="text-sm text-slate-600">Sin datos para este reporte.</p>}
        </>}
        <div className="flex flex-col-reverse sm:flex-row gap-2">
          {(k === 'novino' || (r && !r.error)) && <Btn variant="ghost" className="flex-1" onClick={() => copia(k === 'novino' ? textoNv : cob.textoReporte(ck))}><Copy className="w-5 h-5" />Copiar para WhatsApp</Btn>}
          <Btn variant="dark" className="flex-1" onClick={bajar} disabled={!listo}><Download className="w-5 h-5" />{busy ? 'Generando…' : 'Descargar Excel'}</Btn>
        </div>
      </div>
    </Sheet>
  );
}

function EntregasEnCurso({ db, onOpen, toast, online }) {
  const [enviando, setEnviando] = useState(null);
  const sinPdf = useMemo(() => db.records.filter(pdfPendiente).sort((a, b) => new Date(b.fecha) - new Date(a.fecha)), [db.records]);
  const enviar = async r => { const v = db.vehicles.find(x => x.placa === r.placa); if (!v || enviando) return; setEnviando(r.id); try { const d = await checklistADrive(r); toast(d && d.enCurso ? `${r.placa}: ya se está armando, espere un momento` : d && d.unidoAlContrato ? `${r.placa}: contrato completo + checklist guardados en Drive` : `${r.placa}: checklist guardada en Drive`); } catch (e) { toast(e.message); } setEnviando(null); };
  const lista = useMemo(() => db.vehicles.filter(v => v.activo !== false).map(v => {
    const acta = actaPendienteDe(v, db.records);
    if (acta) { const aj = db.records.filter(r => r.placa === v.placa && r.tipo === 'ajuste' && r.actaPendiente && r.actaPendiente.contrato === acta.contrato).pop(); return { v, quien: acta.conductor, contrato: acta.contrato, ck: false, video: false, falla: false, firmaCel: !!acta.firmaEnChecklist, desde: aj ? new Date(aj.fecha).getTime() : null }; }
    const u = ultimoChecklist(v.placa, db.records);
    if (u && !u.video && !u.videoOmitido && Date.now() - new Date(u.fecha).getTime() < 30 * DAY) return { v, quien: u.modo === 'devolucion' ? u.conductor : u.entregaA, contrato: u.contrato, ck: true, video: false, falla: !!u.videoPendiente, dev: u.modo === 'devolucion' };
    return null;
  }).filter(Boolean), [db.vehicles, db.records]);
  const hechas = useMemo(() => db.records.filter(r => entregaCompleta(r) && !pdfPendiente(r) && Date.now() - new Date(r.fecha).getTime() < DAY).sort((a, b) => new Date(b.fecha) - new Date(a.fecha)), [db.records]);
  if (!lista.length && !hechas.length && !sinPdf.length) return null;
  const Paso = ({ ok, t }) => <span className={ok ? 'text-emerald-700' : 'text-slate-500'}>{ok ? '✓' : '○'} {t}</span>;
  return (
    <section className="bg-white rounded-2xl border-2 border-amber-300 p-4 space-y-3">
      <h2 className="font-display font-extrabold text-xl flex items-center gap-2"><ArrowLeftRight className="w-6 h-6 text-amber-600" />Entregas en curso</h2>
      {lista.length > 0 && <p className="text-sm text-slate-600">Contratos ya firmados a los que les falta el checklist o el video. Se pueden terminar desde el celular, junto al vehículo.</p>}
      <div className="space-y-2">{lista.map(x => { const horas = x.desde ? (Date.now() - x.desde) / 36e5 : 0; const tarde = horas >= 24; const hace = !x.desde ? '' : horas < 1 ? 'hace menos de 1 hora' : horas < 24 ? `hace ${Math.floor(horas)} h` : `hace ${Math.floor(horas / 24)} día${Math.floor(horas / 24) === 1 ? '' : 's'}`; return (
        <button key={x.v.placa} onClick={() => onOpen(x.v.placa)} className={`w-full text-left rounded-xl border-2 p-3 flex flex-wrap items-center gap-x-4 gap-y-1 min-h-[56px] ${tarde ? 'border-red-400 bg-red-50' : 'border-slate-200 hover:border-amber-400'}`}>
          <span className="font-display font-extrabold text-lg">{x.v.placa}</span>
          <span className="flex-1 min-w-[140px] text-sm">{x.dev ? 'Devolución de' : 'Entrega a'} <b>{x.quien || '—'}</b>{x.contrato ? <span className="text-slate-500"> · {x.contrato}</span> : null}{hace && <span className={`block text-xs font-semibold ${tarde ? 'text-red-800' : 'text-slate-500'}`}>{tarde ? '⚠ ' : ''}Pendiente {hace}{x.firmaCel ? ' · falta también la firma del conductor' : ''}</span>}</span>
          <span className="text-sm font-semibold flex flex-wrap gap-x-3">{!x.dev && <Paso ok t={x.firmaCel ? 'Contrato aceptado' : 'Contrato'} />}<Paso ok={x.ck} t="Checklist" /><Paso ok={x.video} t={x.falla ? 'Video (no llegó a Drive)' : 'Video'} /></span>
          <span className="text-sm font-bold text-[#a87a1c]">Continuar →</span>
        </button>); })}
        {sinPdf.map(r => <div key={'p' + r.id} className={`w-full rounded-xl border-2 p-3 flex flex-wrap items-center gap-x-4 gap-y-2 min-h-[56px] ${r.pdfError ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white'}`}>
          <button onClick={() => onOpen(r.placa)} className="font-display font-extrabold text-lg">{r.placa}</button>
          <span className="flex-1 min-w-[160px] text-sm">{r.modo === 'devolucion' ? 'Devolución de' : 'Entrega a'} <b>{r.modo === 'devolucion' ? r.conductor : r.entregaA}</b><span className={`block text-xs font-semibold ${r.pdfError ? 'text-red-800' : 'text-slate-600'}`}>✓ Checklist · {r.video ? '✓' : '○'} Video · ○ PDF en Drive{r.pdfError ? ` — no se pudo armar: ${r.pdfError.msg}. Se reintenta solo cada 2 minutos.` : !r.video ? ' — se arma solo al terminar el video' : ' — se está armando, en unos minutos'}</span></span>
          <button disabled={!online || !!enviando} onClick={() => enviar(r)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm disabled:opacity-50">{enviando === r.id ? 'Armando…' : 'Armar ahora'}</button>
        </div>)}
        {hechas.map(r => <button key={r.id} onClick={() => onOpen(r.placa)} className="w-full text-left rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3 flex flex-wrap items-center gap-x-4 gap-y-1 min-h-[52px]">
          <span className="font-display font-extrabold text-lg">{r.placa}</span>
          <span className="flex-1 min-w-[140px] text-sm font-semibold text-emerald-800">✓ Vehículo {r.modo === 'devolucion' ? 'devuelto por' : 'entregado a'} {r.modo === 'devolucion' ? r.conductor : r.entregaA}</span>
          <span className="text-xs text-slate-600">{new Date(r.fecha).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })} · se quita en 24 h</span>
        </button>)}</div>
    </section>
  );
}
function ParadaBanner({ v, contratos, recargar, toast }) {
  const hoy = fechaISO(new Date());
  const p = paradaDe(v.placa, contratos).filter(x => x.abierta).pop();
  const [abrir, setAbrir] = useState(false); const [f, setF] = useState(hoy); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  if (!p) return null;
  const guardar = async () => {
    if (!f || f < p.desde || f > hoy) return setErr(`La fecha debe estar entre el ${fCorta(p.desde + 'T12:00')} y hoy.`);
    setBusy(true); setErr('');
    try { const t = { ...p.ct.terminado, parada: { ...p.ct.terminado.parada, hasta: f, cerradaPor: (await sb.auth.getUser()).data.user.email, cerradaEl: new Date().toISOString() } };
      const { error } = await sb.from('contratos').update({ terminado: t }).eq('id', p.ct.id); if (error) throw error;
      toast(`${v.placa}: volvió a trabajar (${diasEntre(p.desde, f) + 1} día(s) parada)`); setAbrir(false); setBusy(false); recargar && recargar(); }
    catch (e) { setErr('No se pudo guardar. Intente de nuevo.'); setBusy(false); }
  };
  return (
    <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 space-y-2" data-t="parada-banner">
      <div className="flex flex-wrap items-center gap-3"><Wrench className="w-6 h-6 text-amber-700 shrink-0" /><p className="flex-1 min-w-[200px] text-amber-950 text-sm"><b>Unidad parada</b> desde el {fCorta(p.desde + 'T12:00')} (hace {diasEntre(p.desde, hoy)} día(s)) · {p.motivo}</p>
        {!abrir && <button onClick={() => setAbrir(true)} className="min-h-[44px] px-4 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Volvió a trabajar</button>}</div>
      {abrir && <div className="flex flex-wrap items-end gap-2"><Field label="Último día parada"><input type="date" value={f} min={p.desde} max={hoy} onChange={e => setF(e.target.value)} className={inputCls} /></Field><button onClick={guardar} disabled={busy} className="min-h-[44px] px-4 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">{busy ? 'Guardando…' : 'Guardar'}</button><button onClick={() => setAbrir(false)} className="min-h-[44px] px-3 text-sm underline">Cancelar</button></div>}
      {err && <p className="text-red-700 font-semibold text-sm">{err}</p>}
    </div>
  );
}

// 24 dic 2026: papeletas por pagar de la unidad, en su Resumen, separadas por responsable (quien manejaba ese día, que puede ser un ex conductor)
function PapeletasUnidad({ v, records, onVer }) {
  const pend = records.filter(r => r.placa === v.placa && papPendiente(r)).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  if (!pend.length) return null;
  const suma = l => l.reduce((s, r) => s + (Number(r.monto) || 0), 0);
  const grupos = []; pend.forEach(r => { const rp = r.responsable; const nombre = (rp && rp.nombre) || r.conductor || ''; const seguro = !!(rp && rp.nombre);
    const g = grupos.find(x => norm(x.nombre) === norm(nombre) && x.seguro === seguro); if (g) g.l.push(r); else grupos.push({ nombre, seguro, mecanico: seguro && rp.tipo === 'mecanico', l: [r] }); });
  return (
    <section data-t="papeletas-unidad" className="rounded-2xl border-2 border-red-300 bg-red-50 p-3">
      <h3 className="font-display font-extrabold flex items-center gap-2 text-red-900"><Receipt className="w-5 h-5 shrink-0" />{pend.length} papeleta{pend.length === 1 ? '' : 's'} pendiente{pend.length === 1 ? '' : 's'} · <span className="nowrap">{soles(suma(pend))}</span></h3>
      <ul className="mt-1 space-y-1">{grupos.map(g => { const n = g.l.length, desc = g.l.filter(r => r.estadoPapeleta === 'En descargo').length, asume = [...new Set(g.l.map(papRepTxt).filter(Boolean))];
        return <li key={g.nombre + g.seguro} className="text-sm text-red-900 break-words">• {!g.seguro ? <><b>Responsable sin verificar</b>{g.nombre ? ` (${g.nombre})` : ''}</> : <><b>{g.nombre}</b>{g.mecanico ? ' (mecánico)' : norm(g.nombre) !== norm(v.conductor) ? ' (ya no maneja esta unidad)' : ''}</>}: {grupos.length > 1 ? `${n} · ${soles(suma(g.l))} · ` : ''}{g.l.slice(0, 3).map(r => `${r.entidad || 'Sin entidad'} del ${fCorta(r.fecha)}`).join(', ')}{n > 3 ? ` y ${n - 3} más` : ''}{desc ? ` · ${desc === n ? 'en descargo' : desc + ' en descargo'}` : ''}{asume.length ? ` · ${asume.join('; ')}` : ''}</li>; })}</ul>
      <button onClick={onVer} className="mt-1 min-h-[44px] text-sm font-semibold underline text-red-900">Ver el detalle o registrar el pago</button>
    </section>
  );
}

/* Inicio (24 dic 2026): cada dato sale una sola vez. Todas las filas se leen igual: placa | detalle | cifra. */
function CajaInicio({ icon: I, titulo, children, pie, onPie }) {
  return <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
    <h3 className="font-display font-semibold px-4 h-12 shrink-0 flex items-center gap-2 border-b border-slate-100"><I className="w-5 h-5 text-[#a87a1c] shrink-0" /><span>{titulo}</span></h3>
    <div className="flex-1">{children}</div>
    {pie && <button onClick={onPie} className="w-full text-left px-4 min-h-[44px] border-t border-slate-100 text-sm font-semibold text-[#a87a1c] hover:bg-slate-50">{pie} →</button>}
  </section>;
}
const FilaInicio = ({ placa, det, sub, cif, nivel, onClick, cont }) => <button onClick={onClick} className={`w-full text-left px-4 py-2 min-h-[40px] grid grid-cols-[4.75rem_minmax(0,1fr)_auto] gap-x-2 items-baseline text-sm hover:bg-slate-50 ${cont ? '' : 'border-t border-slate-100'}`}>
  <b className="font-semibold tracking-wide nowrap">{cont ? '' : placa}</b><span className="text-slate-600 leading-snug">{det}{sub && <span className="block text-xs text-slate-500">{sub}</span>}</span><b className={`font-semibold text-right nowrap ${nivel ? COLORS[nivel].text : 'text-slate-900'}`}>{cif}</b></button>;
const VacioInicio = ({ children }) => <p className="px-4 py-3 text-sm text-slate-500 flex items-start gap-1.5"><Check className="w-4 h-4 mt-0.5 text-emerald-600 shrink-0" />{children}</p>;
function CobranzaInicio({ cob }) {
  const { r, ir } = cob;
  return <section className="space-y-2" data-t="cobranza-inicio">
    <h3 className="font-display font-bold text-lg">Cobranzas</h3>
    {!r ? <p className="bg-white rounded-2xl border border-slate-200 px-4 py-6 text-sm text-slate-500">Cargando Cobranzas…</p> :
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
      <CajaInicio icon={Banknote} titulo="Cobranza de hoy" pie="Ver planilla" onPie={() => ir('cobranza')}>
        <div className="px-4 py-3"><p className="leading-none nowrap"><span className="text-2xl font-bold">{solesCorto(r.cubierto)}</span> <span className="text-sm text-slate-600">de {solesCorto(r.toca)}</span></p>
          <div className="h-2 mt-3 rounded-full overflow-hidden bg-slate-100"><div className="h-full bg-emerald-500" style={{ width: (r.toca ? Math.min(100, r.cubierto / r.toca * 100) : 100) + '%' }} /></div>
          <p className="text-sm text-slate-700 mt-2">{r.falta > 0 ? <>Falta <b className="text-red-800">{solesCorto(r.falta)}</b> de {r.nFalta} conductor{r.nFalta === 1 ? '' : 'es'}</> : 'Todos pagaron'}</p><p className="text-xs text-slate-500">Hoy se cobra el {r.dia}</p></div>
      </CajaInicio>
      <CajaInicio icon={AlertOctagon} titulo="Los que más deben" pie={r.nDeud > 3 ? `Ver los ${r.nDeud} · ${solesCorto(r.deuda)}` : 'Ver deudores'} onPie={() => ir('deudores')}>
        {r.deudores.map(x => <FilaInicio key={x.uid} placa={x.placa} det={x.nombre} cif={solesCorto(x.monto)} nivel="rojo" onClick={() => ir('conductores', x.uid)} />)}{!r.deudores.length && <VacioInicio>Nadie debe.</VacioInicio>}
      </CajaInicio>
      <CajaInicio icon={Landmark} titulo="Por confirmar con el banco" pie={r.nVer > 3 ? `Ver los ${r.nVer} · ${solesCorto(r.montoVer)}` : 'Ver pagos'} onPie={() => ir('pagos')}>
        {r.porVer.map(x => <FilaInicio key={x.id} placa={x.placa} det={x.nombre} sub={x.medio} cif={solesCorto(x.monto)} nivel="ambar" onClick={() => ir('pagos')} />)}{!r.porVer.length && <VacioInicio>Todos los pagos están confirmados.</VacioInicio>}
      </CajaInicio>
      <CajaInicio icon={Shield} titulo="Garantías por devolver" pie="Ver conductores" onPie={() => ir('conductores')}>
        {r.garantias.map(x => <FilaInicio key={x.uid} placa={x.placa} det={x.nombre} sub={x.dias < 0 ? `venció hace ${-x.dias} d` : `hasta el ${x.vence}`} cif={solesCorto(x.monto)} nivel={x.dias < 0 ? 'rojo' : 'ambar'} onClick={() => ir('conductores', x.uid)} />)}{!r.garantias.length && <VacioInicio>No hay garantías por devolver.</VacioInicio>}
      </CajaInicio>
    </div>}
  </section>;
}
const solesCorto = n => 'S/ ' + Number(n || 0).toLocaleString('es-PE', { minimumFractionDigits: Number.isInteger(Number(n || 0)) ? 0 : 2, maximumFractionDigits: 2 });
function EstadoFlota({ data, db, onOpen, toast, onFiltrar, contratos, onEstado, acciones, arriba, cob }) {
  const [abiertos, setAbiertos] = useState({}); const MAXV = 3; const [filtro, setFiltro] = useState('todo');
  const docCorto = d => d.pendienteRT ? `${d.corto} 1.ª revisión (${d.primeraRT})` : d.na ? `${d.corto} no aplica` : d.dias == null ? `${d.corto} sin fecha` : d.dias < 0 ? `${d.corto} vencido` : d.dias === 0 ? `${d.corto} hoy` : `${d.corto} ${d.dias} d`;
  const docCifra = d => d.pendienteRT ? `desde ${d.primeraRT}` : d.dias == null ? 'sin fecha' : d.dias < 0 ? `hace ${-d.dias} d` : d.dias === 0 ? 'hoy' : `${d.dias} día${d.dias === 1 ? '' : 's'}`;
  // f: texto para "Enviar resumen" (igual que siempre) · p: filas en pantalla [detalle, cifra]
  const docInd = (k, titulo, cond, nivel) => ({ k, titulo, nivel, f: a => { const d = a.docs.filter(cond); return d.length ? d.map(docCorto).join(', ') : null; }, p: a => a.docs.filter(cond).map(d => [d.pendienteRT ? 'Primera revisión técnica' : d.nombre, docCifra(d)]), s: a => Math.max(...a.docs.filter(cond).map(d => d.dias == null ? 1e6 : -d.dias)) });
  const hoyC = fechaISO(new Date()); const dd = c => Math.round((new Date(c.fin + 'T12:00') - new Date(hoyC + 'T12:00')) / DAY);
  const ult = v => { const c = (contratos || []).filter(c => c.placa === v.placa && (c.estado === 'firmado' || c.estado === 'terminado')).sort((x, y) => String(y.inicio).localeCompare(String(x.inicio)))[0]; return c && c.estado === 'firmado' ? c : null; };
  const comp = est => a => a.componentes.filter(x => x.estado === est).sort((x, y) => x.urg - y.urg).map(x => [x.nombre, compTxt(x)]);
  const GRUPOS = [
    { k: 'rev', t: 'Revisiones y KM', icon: Gauge, items: [
      { k: 'exceso', filtro: 'km', titulo: 'Excedió el límite', nivel: 'rojo', f: a => a.ultimoPeriodo && a.ultimoPeriodo.exceso > 0 ? `+${fmt(a.ultimoPeriodo.exceso)} km en ${a.ultimoPeriodo.dias}\u00a0d` : null, p: a => [[`en ${a.ultimoPeriodo.dias} días`, `+${fmt(a.ultimoPeriodo.exceso)} km`]], s: a => a.ultimoPeriodo ? a.ultimoPeriodo.exceso : 0 },
      { k: 'atraso', filtro: 'rev', titulo: 'Revisión atrasada (más de 7 días)', nivel: 'rojo', f: a => a.diasDesdeRev == null ? 'sin revisiones' : a.diasDesdeRev > 7 ? `${a.diasDesdeRev} días` : null, p: (a, v) => [[v.conductor || 'Sin conductor', a.diasDesdeRev == null ? 'nunca' : `${a.diasDesdeRev} días`]], s: a => a.diasDesdeRev == null ? 1e6 : a.diasDesdeRev },
      { k: 'toca', titulo: 'Le toca revisión hoy', nivel: 'ambar', f: a => a.tocaHoy && a.diasDesdeRev <= 7 ? `última ${haceTxt(a.diasDesdeRev)}` : null, p: (a, v) => [[v.conductor || 'Sin conductor', `última ${haceTxt(a.diasDesdeRev)}`]] },
      { k: 'ritmo', titulo: 'Va por encima de 200 km/día', nivel: 'ambar', f: a => a.enCurso && a.enCurso.exceso > 0 ? `${fmt(a.enCurso.km)}/${fmt(a.enCurso.limite)} km` : null, p: a => [[`límite a hoy ${fmt(a.enCurso.limite)} km`, `${fmt(a.enCurso.km)} km`]], s: a => a.enCurso ? a.enCurso.exceso : 0 },
    ] },
    ...(Array.isArray(contratos) ? [{ k: 'ctr', t: 'Contratos', icon: FileText, items: [
      { k: 'ctrv', foco: 'contrato', titulo: 'Vencidos sin renovar', nivel: 'rojo', f: (a, v) => { const c = ult(v); return c && dd(c) < 0 ? `${c.conductor.split(' ')[0]} · venció hace ${-dd(c)} d` : null; }, p: (a, v) => [[v.conductor || ult(v).conductor, `hace ${-dd(ult(v))} d`]], s: (a, v) => { const c = ult(v); return c ? -dd(c) : 0; } },
      { k: 'ctrp', foco: 'contrato', titulo: 'Por vencer (15 días)', nivel: 'ambar', f: (a, v) => { const c = ult(v); return c && dd(c) >= 0 && dd(c) <= 15 ? `${c.conductor.split(' ')[0]} · ${dd(c) === 0 ? 'vence hoy' : dd(c) + ' d'}` : null; }, p: (a, v) => [[v.conductor || ult(v).conductor, dd(ult(v)) === 0 ? 'hoy' : `${dd(ult(v))} días`]], s: (a, v) => { const c = ult(v); return c ? -dd(c) : 0; } },
      { k: 'ctrs', titulo: 'Por subir', nota: 'Tienen conductor pero no contrato en la página: Cobranzas no puede cobrarles.', nivel: 'ambar', foco: v => puedeRegistrarAnterior(v.placa, contratos) ? 'anterior' : undefined, f: (a, v) => v.activo !== false && String(v.conductor || '').trim() && !contratos.some(c => c.placa === v.placa && c.estado === 'firmado') ? v.conductor : null, p: (a, v) => [[v.conductor, puedeRegistrarAnterior(v.placa, contratos) ? 'Subir' : 'Ver']] },
    ] }] : []),
    { k: 'mant', t: 'Mantenimiento', icon: Wrench, items: [
      { k: 'mant', filtro: 'mant', titulo: 'Vencido', largo: 'Mantenimiento vencido', nivel: 'rojo', f: a => { const c = a.componentes.filter(x => x.estado === 'rojo'); return c.length ? c.map(x => `${x.nombre}: ${compTxt(x)}`).join(', ') : null; }, p: comp('rojo'), s: a => -Math.min(...a.componentes.map(x => x.restante != null && x.restante < 0 ? x.restante / LIMITE_DIA : x.urg)) },
      { k: 'prox', titulo: 'Próximo (< 1,000 km o 15 días)', largo: 'Mantenimiento próximo (< 1,000 km o 15 días)', nivel: 'ambar', f: a => { const c = a.componentes.filter(x => x.estado === 'ambar'); return c.length ? c.map(x => `${x.nombre}: ${compTxt(x)}`).join(', ') : null; }, p: comp('ambar'), s: a => -Math.min(...a.componentes.map(x => x.urg)) },
      { k: 'presup', titulo: 'Presupuestos por aprobar', nivel: 'ambar', f: a => a.pendientes.length ? a.pendientes.map(p => soles(p.costo)).join(', ') : null, p: a => a.pendientes.map(p => [p.pieza, soles(p.costo)]) },
      { k: 'parada', titulo: 'Unidades paradas', nivel: 'ambar', f: (a, v) => { const p = paradaDe(v.placa, contratos).filter(x => x.abierta); return p.length ? p.map(x => `${x.motivo}, hace ${diasEntre(x.desde, hoyC)} d`).join(', ') : null; }, p: (a, v) => paradaDe(v.placa, contratos).filter(x => x.abierta).map(x => [`${x.motivo} · desde el ${fCorta(x.desde + 'T12:00')}`, `hace ${diasEntre(x.desde, hoyC)} d`]) },
      { k: 'rend', titulo: 'Caída de rendimiento de combustible', nivel: 'ambar', f: a => a.alertaRend ? `−${Math.round(a.alertaRend.caida * 100)}%` : null, p: a => [['rinde menos que su promedio', `−${Math.round(a.alertaRend.caida * 100)}%`]] },
    ] },
    { k: 'docs', t: 'Documentos', icon: ShieldCheck, items: [
      docInd('docsv', 'Vencidos o sin fecha', d => !d.na && (d.dias == null || d.dias < 0), 'rojo'),
      docInd('hoy', 'Vencen hoy', d => d.dias === 0, 'rojo'),
      docInd('d7', 'Vencen en 7 días', d => d.dias != null && d.dias > 0 && d.dias <= 7, 'ambar'),
      docInd('d30', 'Vencen en 8 a 30 días', d => d.dias != null && d.dias > 7 && d.dias <= 30, 'ambar'),
    ] },
  ];
  const res = GRUPOS.map(g => ({ ...g, items: g.items.map(it => ({ ...it, hits: data.map(d => { const r = it.f(d.a, d.v); return r ? { v: d.v, a: d.a, det: r, s: it.s ? it.s(d.a, d.v) : 0 } : null; }).filter(Boolean).sort((x, y) => y.s - x.s || x.v.placa.localeCompare(y.v.placa)) })) }));
  // Papeletas: un grupo por entidad, con quién es el responsable
  const pend = db.records.filter(papPendiente).sort((a, b) => new Date(b.fecha) - new Date(a.fecha)); const sumaP = l => l.reduce((s, r) => s + (Number(r.monto) || 0), 0);
  const paps = [...ENTIDADES, 'Sin entidad'].map(e => ({ e, l: pend.filter(r => (r.entidad || 'Sin entidad') === e) })).filter(g => g.l.length);
  const papTxt = r => { const rp = r.responsable; return rp && rp.nombre ? `${rp.nombre}${rp.tipo === 'mecanico' ? ' (mecánico)' : rp.ex ? ' (ex conductor)' : ''}` : `Responsable sin verificar${r.conductor ? ': ' + r.conductor : ''}`; };
  const filasDe = it => it.hits.flatMap(h => it.p(h.a, h.v).map(([det, cif], n) => ({ key: h.v.placa + n, placa: h.v.placa, det, cif, cont: n > 0, abrir: () => onOpen(h.v.placa, typeof it.foco === 'function' ? it.foco(h.v) : it.foco) })));
  const decidir = cob && cob.r ? cob.r.decidir : [];
  const temas = [
    ...res.map(g => ({ k: g.k, t: g.t, icon: g.icon, gr: g.items.filter(it => it.hits.length).map(it => ({ k: it.k, t: it.titulo, nota: it.nota, nivel: it.nivel, n: it.hits.length, filtro: it.filtro, filas: filasDe(it) })), sin: g.items.filter(it => !it.hits.length).map(it => (it.largo || it.titulo).replace(/ \(.*\)$/, '').toLowerCase()) })),
    { k: 'pap', t: 'Papeletas', icon: Receipt, total: pend.length ? soles(sumaP(pend)) : '', sin: [], gr: paps.map(g => ({ k: 'pap' + g.e, t: `${g.e} · ${soles(sumaP(g.l))}`, nivel: 'rojo', n: g.l.length, filas: g.l.map(r => ({ key: r.id, placa: r.placa, det: papTxt(r), sub: `${fCorta(r.fecha)}${r.estadoPapeleta === 'En descargo' ? ' · en descargo' : ''}${r.descripcion ? ' · ' + r.descripcion : ''}`, cif: soles(r.monto), abrir: () => onOpen(r.placa) })) })) },
    ...(cob ? [{ k: 'dec', t: 'Por decidir en Cobranzas', icon: Banknote, sin: [], gr: [...new Set(decidir.map(x => x.grupo))].map(t => { const l = decidir.filter(x => x.grupo === t); return { k: 'dec' + t, t, nivel: l[0].nivel, n: l.length, filas: l.map((x, i) => ({ key: x.placa + i, placa: x.placa, det: x.nombre, sub: x.det, cif: x.cif, abrir: () => x.uid && x.ficha ? cob.ir('conductores', x.uid) : cob.ir('cobranza') })) }; }) }] : []),
  ].map(t => ({ ...t, gr: t.gr.slice().sort((x, y) => (x.nivel === 'rojo' ? 0 : 1) - (y.nivel === 'rojo' ? 0 : 1)) }));
  const cuentaT = (t, niv) => t.gr.filter(g => g.nivel === niv).reduce((s, g) => s + g.n, 0);
  const vistos = temas.filter(t => filtro === 'todo' || filtro === 'rojo' || t.k === filtro).map(t => filtro === 'rojo' ? { ...t, gr: t.gr.filter(g => g.nivel === 'rojo') } : t).filter(t => filtro !== 'rojo' || t.gr.length);
  const sinCasos = temas.flatMap(t => t.sin);
  const total = data.length || 1;
  const c = e => data.filter(d => d.a.estadoGeneral === e).length;
  const resumen = `*PAJOR SAC · Estado de flota*\n${fLarga(Date.now())}\nUnidades: ${data.length} (🔴 ${c('rojo')} · 🟡 ${c('ambar')} · 🟢 ${c('verde')})\n` + res.map(g => `\n*${g.t}*\n` + g.items.map(it => `${it.hits.length ? (it.nivel === 'rojo' ? '🔴' : '🟡') : '🟢'} ${it.largo || it.titulo}: ${it.hits.length ? it.hits.map(h => `${h.v.placa} (${h.det})`).join('; ') : 'ninguno'}`).join('\n')).join('\n') + `\n\n*Papeletas pendientes*\n${pend.length ? `🔴 ${pend.length} · ${soles(sumaP(pend))}: ` + pend.map(r => `${r.placa} (${r.entidad || 'sin entidad'} ${soles(r.monto)})`).join('; ') : '🟢 ninguna'}`;
  const chip = (k, txt, n, niv) => <button key={k} onClick={() => setFiltro(k)} aria-pressed={filtro === k} className={`shrink-0 min-h-[40px] px-3 rounded-full text-sm font-semibold border-2 inline-flex items-center gap-1.5 ${filtro === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300 text-slate-900'}`}>{txt}{n > 0 && <span className={`min-w-[20px] h-5 px-1 rounded-full text-xs font-bold inline-flex items-center justify-center ${COLORS[niv].chip}`}>{n}</span>}</button>;
  return (
    <section className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div><h2 className="font-display font-bold text-2xl tracking-tight">Resumen de la flota<span className="saludo-fiesta" /></h2><p className="text-sm text-slate-500 first-letter:uppercase">{fLarga(Date.now())} · {data.length} unidades</p></div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
          {acciones}
          <a href={waLink('', resumen)} target="_blank" rel="noopener" className="min-h-[44px] px-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-slate-500 disabled:opacity-60"><MessageCircle className="w-4 h-4 text-[#1fa855]" />Enviar resumen</a>
          <button onClick={async () => toast((await copiar(resumen)) ? 'Resumen copiado' : 'No se pudo copiar')} className="min-h-[44px] px-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:border-slate-500 disabled:opacity-60"><Copy className="w-4 h-4 text-slate-600" />Copiar resumen</button>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <div className="grid grid-cols-3 md:flex gap-1 md:gap-6">
          {[['rojo', 'críticas'], ['ambar', 'con atención'], ['verde', 'al día']].map(([e, l]) => <button key={e} onClick={() => onEstado && onEstado(e)} className="text-left rounded-lg px-2 py-1 hover:bg-slate-50" title="Ver estas unidades en Vehículos"><span className="flex items-baseline gap-1.5"><EstadoIcon estado={e} className="w-4 h-4 self-center" /><span className="text-2xl font-bold leading-none">{c(e)}</span></span><span className="block text-xs text-slate-600 mt-0.5">{l}</span></button>)}
        </div>
        <div className="flex-1">
          <div className="h-2 rounded-full overflow-hidden flex bg-slate-100">{['rojo', 'ambar', 'verde'].map(e => <div key={e} className={COLORS[e].dot} style={{ width: (c(e) / total * 100) + '%' }} />)}</div>
          <p className="text-xs text-slate-500 mt-1.5">Cada unidad toma el color de su alerta más grave. Toque un número para ver esas unidades.</p>
        </div>
      </div>
      {arriba}
      {cob && <CobranzaInicio cob={cob} />}
      <div className="flex flex-col lg:flex-row lg:items-center gap-2 pt-1">
        <h3 className="font-display font-bold text-lg mr-2">Para atender</h3>
        <div className="flex flex-wrap gap-2">{chip('todo', 'Todo', 0)}{chip('rojo', 'Solo vencido', temas.reduce((s, t) => s + cuentaT(t, 'rojo'), 0), 'rojo')}{temas.map(t => chip(t.k, t.k === 'dec' ? 'Por decidir' : t.t, 0))}</div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3" data-t="para-atender">
        {vistos.map(t => { const I = t.icon, nr = cuentaT(t, 'rojo'), na = cuentaT(t, 'ambar'); return (
          <section key={t.k} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <h3 className="font-display font-semibold px-4 h-12 shrink-0 flex items-center gap-2"><I className="w-5 h-5 text-[#a87a1c] shrink-0" /><span>{t.t}</span>{nr > 0 && <span className={`min-w-[24px] h-6 px-1.5 rounded-lg text-xs font-bold inline-flex items-center justify-center ${COLORS.rojo.chip}`}>{nr}</span>}{na > 0 && <span className={`min-w-[24px] h-6 px-1.5 rounded-lg text-xs font-bold inline-flex items-center justify-center ${COLORS.ambar.chip}`}>{na}</span>}{t.total && <b className="ml-auto text-sm nowrap text-red-800">{t.total}</b>}</h3>
            {t.gr.map(g => { const ab = abiertos[g.k]; const vis = ab ? g.filas : g.filas.slice(0, MAXV); const mas = g.filas.length - MAXV; return (
              <div key={g.k} data-t={'grupo-' + g.k} className="border-t border-slate-200 pb-1">
                <div className="px-4 pt-2.5 pb-1.5 flex items-center gap-2 text-[13px] font-semibold"><span className={`w-2 h-2 rounded-full shrink-0 ${COLORS[g.nivel].dot}`} /><span className={COLORS[g.nivel].text}>{g.t}</span><span className="text-slate-500 font-normal">{g.n}</span>{g.filtro && onFiltrar && <button onClick={() => onFiltrar(g.filtro)} className="ml-auto shrink-0 -my-2 min-h-[36px] text-xs font-semibold text-[#a87a1c] underline">Ver en lista</button>}</div>
                {g.nota && <p className="px-4 pb-2 text-xs text-slate-500">{g.nota}</p>}
                {vis.map(f => <FilaInicio key={f.key} {...f} nivel={g.nivel} onClick={f.abrir} />)}
                {mas > 0 && <button onClick={() => setAbiertos({ ...abiertos, [g.k]: !ab })} className="w-full text-left px-4 min-h-[40px] border-t border-slate-100 text-sm font-semibold text-[#a87a1c] hover:bg-slate-50">{ab ? 'Mostrar menos' : `Ver ${mas} más`}</button>}
              </div>); })}
            {!t.gr.length && <div className="border-t border-slate-200"><VacioInicio>Todo en orden.</VacioInicio></div>}
          </section>); })}
      </div>
      {filtro === 'todo' && sinCasos.length > 0 && <p className="text-xs text-slate-500 flex items-start gap-1.5"><Check className="w-4 h-4 text-emerald-600 shrink-0" /><span>Sin casos: {sinCasos.join(' · ')}</span></p>}
    </section>
  );
}
const Cell = ({ estado, children }) => { const I = ESTADO_ICON[estado]; return <td className="px-2 py-1.5"><span className={`nowrap inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${COLORS[estado].soft}`}><I className="w-3.5 h-3.5" />{children}</span></td>; };

/* ---------- ficha del vehículo ---------- */
function Vehiculo({ db, placa, api, acceso, online, onBack, foco, toast, contratos, recargarContratos }) {
  const esGer = !!(acceso && acceso.autorizado); // sin roles: acceso completo
  const v = db.vehicles.find(x => x.placa === placa);
  const a = useMemo(() => v ? analizar(v, db.records) : null, [v, db.records]);
  const pendActa = useMemo(() => v ? actaPendienteDe(v, db.records) : null, [v, db.records]);
  const pendVideo = useMemo(() => { if (!v) return null; const u = ultimoChecklist(v.placa, db.records); return u && !u.video && !u.videoOmitido && Date.now() - new Date(u.fecha).getTime() < 30 * DAY ? u : null; }, [v, db.records]);
  const [modal, setModal] = useState(() => foco === 'papeleta' ? 'pap' : null); const [renovar, setRenovar] = useState(null); const [verFoto, setVerFoto] = useState(null);
  const gastosRef = useRef(null);
  const [vtab, setVtab] = useState(() => { if (foco === 'gastos') return 'graficos'; if (foco === 'anterior' || (foco === 'contrato' && esGer)) return 'contrato'; try { return sessionStorage.getItem('pajor_vtab') || 'resumen'; } catch (e) { return 'resumen'; } });
  const [histTipo, setHistTipo] = useState('todo'); // con qué filtro abre el Historial (desde «papeletas pendientes» del Resumen)
  const cambiarVtab = k => { if (k !== 'historial') setHistTipo('todo'); setVtab(k); try { sessionStorage.setItem('pajor_vtab', k); } catch (e) {} };
  const [avisoCond, setAvisoCond] = useState(null); // «Avisar al conductor» tras registrar un mantenimiento
  const [pedirTerminar, setPedirTerminar] = useState(false); const [pedirRenovar, setPedirRenovar] = useState(false); const [pedirAnterior, setPedirAnterior] = useState(foco === 'anterior');
  // Contrato vigente del conductor actual: su devolución se hace desde «El conductor deja la unidad» (el contrato se termina al guardar la checklist)
  const ctVigente = useMemo(() => { if (!v || !v.conductor) return null; const hoy = fechaISO(new Date()); return (contratos || []).find(c => c.placa === v.placa && c.estado === 'firmado' && c.inicio <= hoy && norm(c.conductor) === norm(v.conductor)) || null; }, [v, contratos]); // también vencido sin terminar
  const ctActual = useMemo(() => { if (!v) return null; const hoy = fechaISO(new Date()); return (contratos || []).filter(c => c.placa === v.placa && c.estado === 'firmado' && c.inicio <= hoy).sort((x, y) => String(y.inicio).localeCompare(String(x.inicio)))[0] || null; }, [v, contratos]);
  const bajo = useBajo(190);
  useVolver(onBack);
  if (!v) return null;
  const copiarPlaca = <button onClick={async () => toast((await copiar(v.placa)) ? `Placa ${v.placa} copiada` : 'No se pudo copiar')} title="Copiar placa" aria-label="Copiar placa" className="shrink-0 w-11 h-11 rounded-lg bg-white/10 inline-flex items-center justify-center hover:bg-white/20"><Copy className="w-5 h-5 text-[#e3b54a]" /></button>;
  const close = () => setModal(null);

  return (
    <div className="min-h-[100dvh] pb-12">
      {bajo && <div className="cab-suave sm:hidden fixed top-0 inset-x-0 z-30 bg-black text-white px-3 h-14 flex items-center gap-2">
        <button onClick={onBack} aria-label="Volver a la flota" className="min-h-[44px] min-w-[44px] -ml-2 inline-flex items-center justify-center"><ChevronLeft className="w-6 h-6 text-[#e3b54a]" /></button>
        <Plate placa={v.placa} /><span className="flex-1 min-w-0 truncate text-sm text-zinc-300">{v.conductor || `${v.marca} ${v.modelo}`}</span>
        <span className="font-display font-extrabold nowrap">{fmt(v.kmActual)} <span className="text-xs font-sans font-normal text-zinc-400">km</span></span>
      </div>}
      <header className="banner-ficha bg-black text-white px-4 lg:px-8 pt-3 pb-4 sm:sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between gap-2">
            <button onClick={onBack} className="min-h-[44px] pr-3 rounded-lg font-semibold inline-flex items-center gap-1"><ChevronLeft className="w-6 h-6 text-[#e3b54a]" />Flota</button>
            <OfflineBadge online={online} />
          </div>
          {(() => { const modelo = [v.marca, v.modelo, v.anio].filter(Boolean).join(' '); const dato = (t, val, grande) => <div className="min-w-0 rounded-xl bg-white/[0.07] ring-1 ring-white/10 px-3 py-2"><p className="text-[11px] uppercase tracking-wide text-zinc-400 font-semibold">{t}</p><p className={`${grande ? 'font-display font-extrabold text-xl' : 'font-semibold text-[15px]'} leading-tight break-words`}>{val}</p></div>; return (
          <div className="sm:hidden mt-2 space-y-3">
            <div className="flex items-center gap-3">
              <FotoMini v={v} esGer={esGer} onClick={() => setVerFoto(fotoPrincipal(v) ? fotoPrincipal(v)[0] : 'frente')} />
              <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><Plate placa={v.placa} big />{copiarPlaca}</div></div>
            </div>
            <div className="grid grid-cols-2 gap-2">{dato('KM actual', fmt(v.kmActual), true)}{dato('Conductor', v.conductor || 'Sin conductor')}{modelo && dato('Vehículo', modelo)}{v.color && dato('Color', v.color)}</div>
            {(v.propietario || v.tarjeta) && <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-zinc-400">{v.propietario && <span>Propietario: <b className="text-zinc-200 font-semibold">{v.propietario}</b></span>}{v.tarjeta && v.tarjeta !== v.propietario && <span>Tarjeta a nombre de: <b className="text-zinc-200 font-semibold">{v.tarjeta}</b></span>}</div>}
          </div>); })()}
          <div className="hidden sm:flex items-center mt-2 gap-5">
            <FotoMini v={v} esGer={esGer} onClick={() => setVerFoto(fotoPrincipal(v) ? fotoPrincipal(v)[0] : 'frente')} />
            <div className="flex-1"><div className="flex items-center gap-2"><Plate placa={v.placa} big />{copiarPlaca}</div>
              <dl data-t="datos-unidad" className="mt-2 flex flex-wrap gap-x-8 gap-y-2">{[['Conductor', v.conductor || 'Sin conductor'], ['Vehículo', [v.marca, v.modelo, v.anio].filter(Boolean).join(' ')], ['Color', v.color], ['Propietario', v.propietario], ['Tarjeta a nombre de', v.tarjeta !== v.propietario ? v.tarjeta : '']].filter(x => x[1]).map(([t, x]) => <div key={t}><dt className="text-xs text-zinc-400">{t}</dt><dd className="text-[15px] font-semibold text-white leading-snug">{x}</dd></div>)}</dl></div>
            <div className="shrink-0 text-right"><p className="text-xs text-zinc-400">KM actual</p><p className="font-display font-extrabold text-3xl nowrap">{fmt(v.kmActual)}</p></div>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-4 space-y-5">
        <ParadaBanner v={v} contratos={contratos} recargar={recargarContratos} toast={toast} />
        {avisoCond && v.conductor && <div role="status" className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-3 flex flex-wrap items-center gap-3"><MessageCircle className="w-6 h-6 text-emerald-700 shrink-0" /><p className="flex-1 min-w-[180px] text-sm font-semibold">Mantenimiento guardado. ¿Avisar a {nombreCorto(v.conductor)}?</p>
          <div className="flex gap-2"><Btn variant="green" onClick={async () => { if (await enviarHistorial(v, celConductor(v, ctVigente || ctActual), url => txtAviso(v, url, avisoCond.pieza), toast)) setAvisoCond(null); }}>Avisar por WhatsApp</Btn><Btn variant="ghost" onClick={() => setAvisoCond(null)}>No</Btn></div></div>}
        {pendActa && <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 flex flex-wrap items-center gap-3"><AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" /><div className="flex-1 min-w-[200px] text-amber-950 text-sm"><p>Entrega a <b>{pendActa.conductor}</b> (contrato {pendActa.contrato})</p><p className="flex flex-wrap gap-x-3 mt-1 font-semibold"><span className="text-emerald-700">✓ Verificación</span><span className="text-emerald-700">✓ Contrato</span><span>○ Checklist</span><span>○ Video</span></p></div><button onClick={() => setModal({ entrega: { modo: 'entrega' } })} className="min-h-[44px] px-4 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Hacer checklist de entrega</button></div>}
        {pendVideo && !pendActa && <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 flex flex-wrap items-center gap-3"><Camera className="w-6 h-6 text-amber-600 shrink-0" /><p className="flex-1 min-w-[200px] text-amber-950 text-sm">{pendVideo.videoPendiente ? <>El video de la {pendVideo.modo === 'devolucion' ? 'devolución' : 'entrega'} quedó guardado en la página pero <b>no llegó a Google Drive</b>.</> : <>{pendVideo.modo === 'devolucion' ? 'Devolución' : 'Entrega'} de {pendVideo.modo === 'devolucion' ? pendVideo.conductor : pendVideo.entregaA} ({fCorta(pendVideo.fecha)}): <span className="font-semibold">{pendVideo.modo !== 'devolucion' && <span className="text-emerald-700">✓ Contrato · </span>}<span className="text-emerald-700">✓ Checklist</span> · ○ Video</span></>}</p>
          {pendVideo.videoPendiente ? <button onClick={async () => { try { toast('Enviando el video a Drive…'); await reintentarVideo(pendVideo); toast('Video guardado en Google Drive'); } catch (e) { toast(e.message); } }} className="min-h-[44px] px-4 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Reintentar envío</button> : <button onClick={() => setModal({ video: pendVideo })} className="min-h-[44px] px-4 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Grabar video</button>}</div>}
        <section className="grid grid-cols-4 gap-2">
          <ActionBtn icon={Gauge} title="Revisión" sub={'Registrar revisión o KM · ' + revTxt(a)} aviso={a.revEstado === 'verde' ? null : a.diasDesdeRev == null ? 'Sin datos' : a.diasDesdeRev > 7 ? 'Atrasada' : a.tocaHoy ? 'Toca hoy' : null} onClick={() => setModal('lectura')} hot={a.revEstado !== 'verde'} />
          <ActionBtn icon={Wrench} title="Taller" sub="Registrar mantenimiento, taller y repuestos" onClick={() => setModal('mant')} />
          <ActionBtn icon={Receipt} title="Papeletas" sub="Registrar papeleta o incidente" onClick={() => setModal('pap')} />
          <ActionBtn icon={Key} title={pendActa || !v.conductor ? 'Entrega' : 'Devolución'} sub="Acta de entrega o devolución de la unidad" aviso={pendActa ? 'Pendiente' : null} onClick={() => setModal({ entrega: {} })} hot={!!pendActa} />
        </section>
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3">
          <div className="grid grid-flow-col auto-cols-fr sm:flex gap-2">
            {[...(esGer ? [['Editar vehículo', PenLine, () => setModal('editar')]] : []), ...(v.conductor ? [['Mensaje al conductor', MessageCircle, () => setModal('mensaje')], ['Enviar historial al conductor', Send, () => setModal('histcond')]] : [])].map(([t, I, f]) => <button key={t} title={t} aria-label={t} onClick={f} className="min-h-[48px] sm:w-14 rounded-xl bg-white border border-slate-300 inline-flex items-center justify-center hover:border-slate-500"><I className="w-5 h-5 text-[#a87a1c]" /></button>)}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-sm font-semibold text-slate-700 flex items-center gap-1.5" title="La placa se copia sola"><Search className="w-4 h-4 text-[#a87a1c]" />Papeletas en</p>
            <div className="grid grid-cols-4 sm:flex gap-2 w-full sm:w-auto">{CONSULTA_PAPELETAS.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noopener" onClick={e => { copiarYa(v.placa).then(ok => ok && toast(`Placa ${v.placa} copiada: péguela en ${n}`)); abrirConsulta(e, n, url); }} className="min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white font-semibold text-sm inline-flex items-center justify-center hover:border-slate-500">{n}</a>)}</div>
          </div>
        </section>

        <div className="pt-1">
          <Deslizable foco={vtab} fondo="#ffffff" className={`grid ${esGer ? 'grid-cols-5' : 'grid-cols-4'} sm:flex lg:grid ${esGer ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-1 bg-white border-2 border-slate-200 p-1 rounded-xl`} role="tablist">
            {[['resumen', 'Resumen', Gauge], ['historial', 'Historial', History], ['conductores', 'Conductores', Users], ['graficos', 'Gastos', BarChart3], ...(esGer ? [['contrato', 'Contrato', FileText]] : [])].map(([k, l, I], n) => <button key={k} role="tab" data-atajo-tab={k} title={`${l} (Alt + ${n + 1})`} aria-selected={vtab === k} onClick={() => cambiarVtab(k)} className={`shrink-0 sm:flex-1 lg:flex-none min-h-[52px] sm:min-h-[48px] px-0 sm:px-3 lg:px-1 rounded-lg text-[11px] sm:text-sm font-semibold inline-flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 ${vtab === k ? 'bg-black text-[#ecc35e]' : 'text-slate-600'}`}><I className="w-4 h-4 shrink-0" /><span className="text-center leading-tight sm:whitespace-nowrap">{l}</span></button>)}
          </Deslizable>
        </div>

        {vtab === 'resumen' && <div className="grid lg:grid-cols-2 gap-5 items-start">
        <div className="space-y-5">
        {(() => { const av = avisosConductor(v, a); return av.length > 0 && <section aria-label="Avisos del conductor" className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3"><p className="font-display font-extrabold flex items-center gap-2 text-amber-900"><ShieldAlert className="w-5 h-5" />Avisos del conductor · {v.conductor}</p><ul className="mt-1 space-y-1">{av.map(x => <li key={x.k} className="text-sm text-amber-900">• {x.txt}</li>)}</ul></section>; })()}
        <PapeletasUnidad v={v} records={db.records} onVer={() => { setHistTipo('inc'); cambiarVtab('historial'); }} />
        <ControlKm v={v} a={a} />


        <section>
          <h3 className="font-display font-extrabold text-lg mb-2 flex items-center gap-2"><FileText className="w-5 h-5 text-[#a87a1c]" />Documentos del vehículo</h3>
          <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y divide-slate-200">
            {a.docs.filter(d => !d.na || d.auto).map(d => (
              <div key={d.key} className="flex items-center gap-3 p-3">
                {(() => { const I = DOC_ICON[d.key] || FileText; return <span className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center ${COLORS[d.estado].card} ${COLORS[d.estado].icon} border`}><I className="w-5 h-5" /></span>; })()}
                {(() => { const pill = <Pill estado={d.estado}>{d.auto ? 'Aún no le toca' : d.pendienteRT ? (d.estado === 'ambar' ? 'Le toca este año' : 'Pendiente') : d.dias == null ? 'Sin dato' : d.dias < 0 ? `Vencido hace ${-d.dias} d` : d.dias === 0 ? 'Vence hoy' : `${d.dias} días`}</Pill>; return <>
                <div className="flex-1 min-w-0"><p className="font-semibold leading-tight">{d.nombre}</p><p className="text-xs text-slate-600">{d.auto ? `Primera revisión técnica: ${d.primeraRT}, según el año. Si ya la pasó, use «Registrar».` : d.pendienteRT ? `Primera revisión técnica: ${d.primeraRT} (según el cronograma de su placa)` : d.fecha ? <>Vence <span className="nowrap">{fCorta(d.fecha)}</span></> : 'Sin fecha registrada'}</p>{DOC_ARCHIVO[d.key] && d.fecha && (() => { const ar = archivoDoc(db.records, v.placa, d.key); return ar && ar.docArchivo.vence === (v.docs || {})[d.key] ? <a href={ar.docArchivo.url} target="_blank" rel="noopener" className="text-xs font-semibold text-emerald-700 underline inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" />Ver {DOC_ARCHIVO[d.key]} en Drive</a> : <button type="button" onClick={() => setRenovar({ ...d, modo: 'subir' })} className="text-xs font-semibold text-amber-800 underline">Falta subir el {DOC_ARCHIVO[d.key]} · Subir</button>; })()}<div className="mt-1 sm:hidden">{pill}</div></div>
                <span className="hidden sm:inline-flex">{pill}</span></>; })()}
                <button onClick={() => setRenovar(d)} aria-label={(d.auto ? 'Registrar ' : 'Actualizar ') + d.nombre} className="shrink-0 min-h-[44px] px-3 rounded-lg bg-white border border-slate-300 hover:border-slate-500 text-slate-900 font-semibold text-sm inline-flex items-center gap-1 transition"><RefreshCw className="w-4 h-4 text-[#a87a1c]" />{d.auto ? 'Registrar' : 'Actualizar'}</button>
              </div>
            ))}
            {(() => { const ct = ctActual; if (!ct && !v.conductor) return null; // 17 dic 2026: vencimiento del contrato junto a los documentos
              const dias = ct && esISO(ct.fin) ? Math.round((iniDia(ct.fin) - iniDia(fechaISO(new Date()))) / DIA_MS) : null; const est = !ct ? 'ambar' : dias == null ? 'ambar' : dias < 0 ? 'rojo' : dias <= 15 ? 'ambar' : 'verde';
              const yaRenovo = ct && (contratos || []).some(x => x.placa === v.placa && x !== ct && (x.estado === 'borrador' || x.estado === 'firmado') && x.inicio > ct.inicio); // ya hay una renovación (firmada o a medias): se entra a verla
              const pill = <Pill estado={est}>{!ct ? 'Sin contrato' : dias == null ? 'Sin dato' : dias < 0 ? `Vencido hace ${-dias} d` : dias === 0 ? 'Vence hoy' : `${dias} días`}</Pill>;
              return <div data-t="doc-contrato" className="flex items-center gap-3 p-3">
                <span className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center ${COLORS[est].card} ${COLORS[est].icon} border`}><PenLine className="w-5 h-5" /></span>
                <div className="flex-1 min-w-0"><p className="font-semibold leading-tight">Contrato del conductor</p><p className="text-xs text-slate-600">{ct ? <>{ct.conductor || v.conductor} · {ct.codigo}{esISO(ct.fin) ? <> · vence <span className="nowrap">{fCorta(ct.fin + 'T12:00')}</span></> : ''}</> : `${v.conductor}: sin contrato firmado en la app`}</p><div className="mt-1 sm:hidden">{pill}</div></div>
                <span className="hidden sm:inline-flex">{pill}</span>
                {esGer && ct && ctVigente === ct && est !== 'verde' && !yaRenovo ? <button onClick={() => { cambiarVtab('contrato'); setPedirRenovar(true); }} aria-label="Renovar contrato" className="shrink-0 min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><RefreshCw className="w-4 h-4" />Renovar</button> : esGer && <button onClick={() => cambiarVtab('contrato')} aria-label="Ver contrato" className="shrink-0 min-h-[44px] px-3 rounded-lg bg-white border border-slate-300 hover:border-slate-500 text-slate-900 font-semibold text-sm inline-flex items-center gap-1 transition"><FileText className="w-4 h-4 text-[#a87a1c]" />{ct ? 'Ver' : 'Registrar'}</button>}
              </div>; })()}
            {a.docs.every(d => d.na) && <p className="p-3 text-sm text-slate-600">Ningún documento aplica todavía a esta unidad.</p>}
          </div>
        </section>

        {a.alertaRend && <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 text-amber-900"><p className="font-bold flex items-center gap-2"><TrendingDown className="w-5 h-5" />Rendimiento bajó {Math.round(a.alertaRend.caida * 100)}%</p><p className="text-sm">Última carga: {a.alertaRend.ultimo.toFixed(1)} km/gal vs promedio {a.alertaRend.promedio.toFixed(1)} km/gal. Revise presión de llantas, filtros o fugas.</p></div>}
        </div>
        <div className="space-y-5">
        <section>
          <h3 className="font-display font-extrabold text-lg mb-2 flex items-center gap-2"><Wrench className="w-5 h-5 text-[#a87a1c]" />Semáforo mecánico</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
            {a.componentes.length === 0 && <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-600"><p className="font-semibold text-slate-800">Todavía no hay piezas en seguimiento.</p><p>Aparecen aquí cuando registra un mantenimiento (aceite, frenos, llantas…) desde el botón «Mantenimiento». Desde ese momento se avisa cuándo toca el siguiente cambio.</p></div>}
            {a.componentes.slice().sort((x, y) => x.urg - y.urg).map(c => {
              const col = COLORS[c.estado]; const I = c.icon;
              return (
                <div key={c.key} className={`rounded-2xl border-2 p-3 ${col.card}`}>
                  <div className="flex items-center gap-3">
                    <span className={`w-10 h-10 rounded-full ${col.dot} text-white flex items-center justify-center shrink-0`}><I className="w-5 h-5" /></span>
                    <div className="flex-1"><p className="font-bold leading-tight">{c.nombre}</p><p className="text-xs text-slate-600">{[c.frecuencia ? `Cada ${fmt(c.frecuencia)} km` : '', c.tiempo ? (c.frecuencia ? 'o ' : 'Cada ') + tiempoTxt(c.tiempo) : ''].filter(Boolean).join(' ')}{c.frecuencia && c.tiempo ? ' · lo que ocurra primero' : ''}</p></div>
                    <div className="text-right">{c.porTiempo
                      ? <><p className={`font-display font-extrabold text-lg nowrap ${col.text}`}>{c.diasT < 0 ? `Vencido hace ${diasTxt(-c.diasT)}` : c.diasT === 0 ? 'Vence hoy' : diasTxt(c.diasT)}</p><p className="text-xs text-slate-600 nowrap">{c.diasT < 0 ? 'cambiar ya · por tiempo' : 'por tiempo'}{c.restante != null ? ` · ${c.restante < 0 ? 'vencido ' + fmt(-c.restante) : fmt(c.restante)} km` : ''}</p></>
                      : <><p className={`font-display font-extrabold text-lg nowrap ${col.text}`}>{c.restante < 0 ? `Vencido ${fmt(-c.restante)} km` : `${fmt(c.restante)} km`}</p><p className="text-xs text-slate-600 nowrap">{c.restante < 0 ? 'cambiar ya' : c.dias != null ? `≈ ${diasTxt(c.dias)}` : 'sin promedio'}{c.diasT != null ? ` · ${c.diasT < 0 ? 'vencido por tiempo' : diasTxt(c.diasT) + ' por tiempo'}` : ''}</p></>}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-slate-700">
                    <p>Último: <b>{fmt(c.ultimoKm)} km</b><br />{c.ultimaFecha ? fCorta(c.ultimaFecha) : '—'}</p>
                    <p>Próximo: <b>{[c.proximo != null ? fmt(c.proximo) + ' km' : '', c.proxFecha ? fCorta(c.proxFecha) : ''].filter(Boolean).join(' · ')}</b><br /><Pill estado={c.estado} /></p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <OtrosTrabajos v={v} a={a} onVerTodos={() => cambiarVtab('historial')} />
        <GaleriaFotos v={v} esGer={esGer} onAbrir={setVerFoto} />
        </div>
        </div>}
        {vtab === 'historial' && <Historial tipoIni={histTipo} a={a} esGer={esGer} onAnular={r => setModal({ anular: r })} onCorregir={r => setModal({ corregir: r })} onResponsable={r => setModal({ responsable: r })} onPagoEnt={(r, modo) => setModal({ pagoEnt: r, modo })} extra={r => r.tipo === 'entrega' && r.checklist && !r.anulado ? <EntregaExtras r={r} v={v} online={online} toast={toast} onVideo={() => setModal({ video: r })} /> : null} />}
        {vtab === 'conductores' && <ConductoresTab v={v} db={db} esGer={esGer} contratos={contratos} onGuardar={rec => { api.addRecord(rec); toast('Periodo guardado'); }} onPapeleta={sg => setModal({ papPeriodo: sg })} onCorregir={r => setModal({ corregir: r })} />}
        {vtab === 'contrato' && esGer && <ContratoTab v={v} api={api} online={online} toast={toast} contratos={contratos} recargar={recargarContratos || (() => {})} hist={a.hist} records={db.records} onActa={ini => setModal({ entrega: ini })} abrirRenovar={pedirRenovar} onRenovarAbierto={() => setPedirRenovar(false)} abrirTerminar={pedirTerminar} onTerminarAbierto={() => setPedirTerminar(false)} abrirAnterior={pedirAnterior} onAnteriorAbierto={() => setPedirAnterior(false)} />}
        {vtab === 'graficos' && <div className="grid lg:grid-cols-2 gap-5 items-start">
        <PeriodosChart periodos={a.periodos} />

        <div ref={gastosRef}><GastoMensual meses={a.meses} /></div>
        </div>}
      </main>

      {modal === 'lectura' && <LecturaForm v={v} db={db} toast={toast} onClose={close} onSave={rec => { api.addLecturas([rec]); if (rec.rv && rec.rv.papeletas === 'tiene') { setModal('pap'); toast('Revisión guardada. Ahora registre la papeleta.'); } else { close(); toast(rec.revision ? 'Revisión guardada' : 'Lectura guardada'); } }} />}
      {modal === 'mant' && <MantForm v={v} onClose={close} onSave={rec => { api.addMant(rec); close(); toast(rec.estado === 'pendiente' ? 'Presupuesto enviado para aprobación' : 'Mantenimiento guardado'); if (rec.estado !== 'pendiente' && !rec.docKey && v.conductor && online && sb && celConductor(v, ctVigente || ctActual)) setAvisoCond({ pieza: rec.pieza || '' }); }} />}
      {modal === 'mensaje' && <MensajeConductorSheet v={v} a={a} contratos={contratos} acceso={acceso} toast={toast} onClose={close} />}
      {modal === 'histcond' && <HistorialConductorSheet v={v} cel={celConductor(v, ctVigente || ctActual)} online={online} toast={toast} onClose={close} />}
      {(modal === 'comb' || modal === 'pap') && <CombForm v={v} a={a} db={db} tabInicial={modal === 'pap' ? 'pap' : 'comb'} onClose={close} onSave={rec => { api.addRecord(rec); close(); toast('Registro guardado'); }} />}
      {modal && modal.papPeriodo && <CombForm v={v} a={a} db={db} tabInicial="pap" periodo={modal.papPeriodo} onClose={close} onSave={rec => { api.addRecord(rec); close(); toast('Papeleta guardada · responsable: ' + (rec.conductor || '—')); }} />}
      {modal && modal.entrega && <EntregaForm v={v} records={db.records} esGer={esGer} usuario={acceso && acceso.email} nombreUsuario={acceso && acceso.nombre} inicial={modal.entrega.modo ? modal.entrega : null} ctVigente={modal.entrega.terminar ? null : ctVigente}
        onIrTerminar={() => { close(); cambiarVtab('contrato'); setPedirTerminar(true); }} onClose={close} onSave={(rec, patch, danos) => {
        const T = modal.entrega.terminar;
        api.addRecord(rec, patch); setModal({ video: rec });
        if (rec.modo === 'devolucion' && T) {
          const f = dayKey(rec.fecha); const t = { ...T.t, ...(danos ? { danos } : {}), km: rec.km, fecha: f >= T.ct.inicio && f <= dayKey(Date.now()) ? f : T.t.fecha };
          cerrarContrato(T.ct, t, T.sinCond, v, api, recargarContratos).then(() => toast(`Devolución registrada y contrato ${T.ct.codigo} terminado`), () => toast('La devolución se guardó, pero el contrato NO se pudo terminar (sin internet). Vuelva a Contrato → «El conductor deja la unidad».'));
          return;
        }
        toast(rec.modo === 'devolucion' ? `Devolución registrada${patch ? ': unidad sin conductor' : ''}` : 'Checklist guardada · conductor: ' + rec.entregaA);
      }} />}
      {modal && modal.video && <VideoForm v={v} rec={modal.video} online={online} toast={toast} onClose={close} onListo={() => toast('Video guardado en Google Drive')} />}
      {renovar && <RenovarDocForm v={v} d={renovar} modoInicial={renovar.modo} onSubirActual={rec => { api.addRecord(rec); setRenovar(null); toast(`${renovar.nombre} subido a Drive`); }} onClose={() => setRenovar(null)} onSave={rec => { api.addMant(rec); setRenovar(null); toast(`${renovar.nombre} actualizado`); }} onCorregir={r => { api.editVehicle(v.placa, r.patch, r.desc, null, r.extra); setRenovar(null); toast(`Fecha de ${renovar.nombre} corregida`); }} />}
      {verFoto && <VisorFotos v={v} vista={verFoto} esGer={esGer} online={online} onClose={() => setVerFoto(null)} onCambio={(vista, obj, viejo) => { const fotos = { ...(v.fotos || {}) }; if (obj) fotos[vista] = obj; else delete fotos[vista]; api.editVehicle(v.placa, { fotos, conductor: v.conductor }); if (viejo && sb) sb.storage.from('vehiculos').remove([viejo.p, viejo.t].filter(Boolean)).catch(() => {}); toast(obj ? 'Foto guardada' : 'Foto quitada'); }} />}
      {modal && modal.responsable && <ResponsableForm v={v} db={db} rec={modal.responsable} onClose={close} onSave={(resp, motivo) => { api.setResponsable(modal.responsable, resp, motivo); close(); toast('Responsable: ' + resp.nombre); }} />}
      {modal && modal.pagoEnt && (modal.modo === 'anular'
        ? <AnularPagoForm rec={modal.pagoEnt} onClose={close} onSave={motivo => { api.setPagoEntidad(modal.pagoEnt, null, motivo); close(); toast('Pago anulado: la papeleta vuelve a «Pendiente de pago»'); }} />
        : <PagoEntidadForm rec={modal.pagoEnt} modo={modal.modo} onClose={close} onSave={(pago, motivo) => { api.setPagoEntidad(modal.pagoEnt, pago, motivo); close(); toast(modal.modo === 'corregir' ? 'Pago corregido' : 'Pago a la entidad registrado'); }} />)}
      {modal && modal.anular && <AnularForm v={v} db={db} rec={modal.anular} onClose={close} onSave={(motivo, elec) => { api.anularRegistro(modal.anular, motivo, elec); close(); toast('Registro anulado'); }} />}
      {modal && modal.corregir && (() => { const rc = modal.corregir; const ok = (nuevo, motivo) => { api.corregirRegistro(rc, nuevo, motivo); if (nuevo.tipo === 'lectura' && nuevo.rv && nuevo.rv.papeletas === 'tiene' && !(rc.rv && rc.rv.papeletas === 'tiene')) { setModal('pap'); toast('Corrección guardada. Ahora registre la papeleta.'); } else { close(); toast('Corrección guardada'); } };
        return rc.tipo === 'lectura' ? <LecturaForm v={v} db={db} rec={rc} toast={toast} onClose={close} onSave={ok} />
          : rc.tipo === 'mantenimiento' ? <MantForm v={v} rec={rc} onClose={close} onSave={ok} />
          : rc.tipo === 'asignacion' ? <PeriodoForm v={v} segs={lineaConductores(v.placa, db.periodos, db.records.filter(r => r.id !== rc.id), v.conductor)} rec={rc} onClose={close} onSave={ok} />
          : <CombForm v={v} a={a} db={db} rec={rc} onClose={close} onSave={ok} />; })()}
      {modal === 'editar' && <EditForm v={v} ctPlaca={(contratos || []).filter(c => c.placa === v.placa && c.estado === 'firmado' && c.inicio <= fechaISO(new Date())).sort((a, b) => String(b.inicio).localeCompare(String(a.inicio)))[0] || null} recargarContratos={recargarContratos} toast={toast} onClose={close} onSave={(patch, desc, kmRec) => { api.editVehicle(v.placa, patch, desc, kmRec); close(); toast('Cambios guardados'); }} onDelete={retiro => { api.deleteVehicle(v.placa, retiro); onBack(); toast('Vehículo retirado de la flota'); }} onCorregirPlaca={async (nueva, motivo) => { const vieja = v.placa; await api.corregirPlaca(vieja, nueva, motivo); onBack(); toast(`Placa corregida: ${vieja} → ${nueva}`); }} />}
    </div>
  );
}

const ActionBtn = ({ icon: I, title, sub, aviso, onClick, hot }) => (
  <button onClick={onClick} title={sub} aria-label={`${title}: ${sub}`} className={`relative min-h-[92px] sm:min-h-[100px] rounded-2xl px-1 pt-4 pb-3 flex flex-col items-center justify-center gap-2 border-2 active:scale-[.98] transition ${hot ? 'bg-black text-white border-black shadow-lg shadow-black/30 ring-1 ring-[#c9962b]' : 'bg-white border-slate-300 text-slate-900 hover:border-slate-500'}`}>
    {aviso && <span className="absolute top-1 sm:top-2 inset-x-1 sm:left-auto sm:right-2 text-center rounded-full bg-red-600 text-white text-[10px] sm:text-[11px] font-bold px-1.5 sm:px-2 leading-[18px]">{aviso}</span>}
    <I className={`w-8 h-8 ${aviso ? 'mt-1 sm:mt-0' : ''} ${hot ? 'text-[#e3b54a]' : 'text-[#a87a1c]'}`} />
    <span className="font-display font-extrabold text-[13px] sm:text-base leading-tight text-center">{title}</span>
  </button>
);

function Barra({ km, limite }) {
  const pct = Math.min(100, km / Math.max(1, limite) * 100); const ex = km > limite;
  return <div className="h-4 rounded-full bg-slate-200 mt-1 overflow-hidden"><div className={`h-full rounded-full ${ex ? 'bg-red-600' : pct >= 90 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: pct + '%' }} /></div>;
}
function ControlKm({ v, a }) {
  const up = a.ultimoPeriodo, ec = a.enCurso;
  const dia = v.diaRevision != null && v.diaRevision !== '' ? DIAS_SEM[Number(v.diaRevision)] : null;
  return (
    <section className={`rounded-2xl p-4 border-2 ${a.kmEstado === 'rojo' ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'}`}>
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <h3 className="font-display font-extrabold flex items-center gap-2"><Gauge className="w-5 h-5 text-[#a87a1c]" />Límite de kilometraje</h3>
        <span className="hidden sm:inline text-xs text-slate-600 text-right">{fmt(LIMITE_DIA)} km × días entre revisiones<br />Día de revisión: <b>{dia || 'sin definir'}</b></span>
      </div>
      <div className="sm:hidden mt-2 flex flex-wrap gap-1.5 text-xs">
        <span className="rounded-lg bg-white/80 ring-1 ring-slate-200 px-2 py-1 text-slate-600">Límite: <b className="text-slate-900">{fmt(LIMITE_DIA)} km por día</b></span>
        <span className="rounded-lg bg-white/80 ring-1 ring-slate-200 px-2 py-1 text-slate-600">Día de revisión: <b className="text-slate-900">{dia || 'sin definir'}</b></span>
      </div>
      <div className={`mt-3 rounded-xl px-3 py-2 text-sm font-semibold flex items-center gap-2 ${COLORS[a.revEstado].card} ${COLORS[a.revEstado].text}`}><CalendarCheck className="w-5 h-5 shrink-0" />
        {a.diasDesdeRev == null ? 'Sin revisiones registradas' : a.tocaHoy ? `Le toca revisión hoy (${dia}). Última: ${fCorta(a.ultimaRev.t)}${corteTxt(a.ultimaRev) !== 'revisión' ? ' (' + corteTxt(a.ultimaRev) + ')' : ''}` : a.diasDesdeRev > 7 ? `Revisión atrasada: ${a.diasDesdeRev} días desde ${corteUltTxt(a.ultimaRev)} (${fCorta(a.ultimaRev.t)})` : corteTxt(a.ultimaRev) !== 'revisión' ? `Sin revisión desde ${corteUltTxt(a.ultimaRev)}: ${fCorta(a.ultimaRev.t)} (${haceTxt(a.diasDesdeRev)})` : `Última revisión: ${fCorta(a.ultimaRev.t)} (${haceTxt(a.diasDesdeRev)})`}
      </div>
      {up && (
        <div className="mt-3">
          <p className="sm:hidden text-[11px] uppercase tracking-wide font-semibold text-slate-500">Último periodo revisado</p>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm"><span className="font-semibold"><span className="hidden sm:inline">{up.fin === 'revisión' ? 'Última revisión' : 'Hasta la ' + up.fin} · </span><span className="nowrap">{fDM(up.desde)} → {fDM(up.hasta)}</span> <span className="nowrap">({up.dias} días)</span></span>{up.fin !== 'revisión' && up.fin && <span className="self-center text-xs font-bold text-slate-700 bg-slate-100 rounded px-1.5 py-0.5 nowrap">{up.sinConductor ? 'Sin conductor' : 'Conductor: ' + up.conductor}</span>}{!up.enDia && <span className="self-center text-xs font-bold text-amber-800 bg-amber-100 rounded px-1.5 py-0.5 nowrap">Vino {DIAS_SEM[up.dow].toLowerCase()}</span>}</div>
          <p className="mt-1"><span className={`font-display font-extrabold text-3xl ${up.exceso > 0 ? 'text-red-700' : 'text-slate-900'}`}>{fmt(up.km)}</span><span className="text-slate-600 font-semibold"> / {fmt(up.limite)} km</span></p>
          <Barra km={up.km} limite={up.limite} />
          <p className={`text-sm mt-1 font-semibold ${up.exceso > 0 ? 'text-red-700' : 'text-emerald-700'}`}>{up.exceso > 0 ? <>🚨 Excedió {fmt(up.exceso)} km <span className="nowrap">({fmt(up.km / up.dias)} km/día)</span></> : <>Dentro del límite · sobraron {fmt(-up.exceso)} km <span className="nowrap">({fmt(up.km / up.dias)} km/día)</span></>}</p>
        </div>
      )}
      {ec && (
        <div className="mt-3 pt-3 border-t border-slate-200">
          <p className="text-sm font-semibold">Periodo en curso · desde {fDM(ec.desde)} hasta la última lectura {fDM(ec.hasta)} ({ec.dias} {ec.dias === 1 ? 'día' : 'días'})</p>
          <p className="mt-1 text-lg"><b className={ec.exceso > 0 ? 'text-amber-800' : ''}>{fmt(ec.km)}</b><span className="text-slate-600"> / {fmt(ec.limite)} km permitidos a la fecha</span></p>
          <Barra km={ec.km} limite={ec.limite} />
          {ec.exceso > 0 && <p className="text-sm mt-1 font-semibold text-amber-800">Va {fmt(ec.exceso)} km por encima del ritmo de 200 km/día. Se confirma en la próxima revisión.</p>}
        </div>
      )}
      {!up && !ec && <p className="text-sm text-slate-600 mt-3">Registre al menos dos revisiones para calcular el límite.</p>}
      <p className="text-xs text-slate-500 mt-3">Ejemplo: revisión el 26/11 y la siguiente el 02/12 → 6 días → límite 1,200 km. Promedio general: {fmt(a.promDia)} km/día.</p>
    </section>
  );
}

function PeriodosChart({ periodos }) {
  const ps = periodos.slice(-8);
  if (ps.length < 1) return null;
  const max = Math.max(...ps.map(p => Math.max(p.km, p.limite))) * 1.12;
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4">
      <h3 className="font-display font-extrabold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-[#a87a1c]" />Kilómetros entre revisiones</h3>
      <p className="text-xs text-slate-600">Últimos {ps.length} periodos · la línea que cruza es el límite de cada periodo (200 km × días)</p>
      <div className="flex items-end gap-1.5 h-44 mt-3">
        {ps.map(p => (
          <div key={p.hasta} className="flex-1 h-full relative flex flex-col justify-end items-center">
            <span className="text-[11px] font-semibold text-slate-700 mb-0.5 relative z-10">{fmt(p.km)}</span>
            <div className={`w-full rounded-t-md ${p.exceso > 0 ? 'bg-red-600' : 'bg-[#c9962b]'}`} style={{ height: (p.km / max * 100) + '%', minHeight: 2 }} />
            <div className="absolute left-0 right-0 border-t-[3px] border-black" style={{ bottom: (p.limite / max * 100) + '%' }} title={'Límite ' + fmt(p.limite)} />
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 mt-1">{ps.map(p => <span key={p.hasta} className={`flex-1 text-center text-[11px] leading-tight ${p.enDia ? 'text-slate-500' : 'text-amber-700 font-bold'}`}>{fDM(p.hasta)}<br />{p.dias} d</span>)}</div>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm">
          <thead><tr className="text-xs text-slate-600 border-b"><th className="text-left py-2 pr-2">Revisión</th><th className="text-right px-1.5 sm:px-2">Días</th><th className="text-right px-1.5 sm:px-2"><span className="sm:hidden">Recorr.</span><span className="hidden sm:inline">Recorrido</span></th><th className="text-right px-1.5 sm:px-2">Límite</th><th className="text-right pl-1.5 sm:pl-2"><span className="sm:hidden">Dif.</span><span className="hidden sm:inline">Diferencia</span></th></tr></thead>
          <tbody>{periodos.slice().reverse().slice(0, 12).map(p => (
            <tr key={p.hasta} className="border-b last:border-0">
              <td className="py-2 pr-2 nowrap">{fDM(p.hasta)} <span className="text-xs text-slate-500">{DIAS_SEM[p.dow].slice(0, 3)}</span>{!p.enDia && <span className="block sm:inline w-fit sm:ml-1 text-[11px] font-bold text-amber-800 bg-amber-100 rounded px-1">fuera de día</span>}{(p.fin === 'entrega' || p.fin === 'devolución') && <span className="block sm:inline w-fit sm:ml-1 text-[11px] font-bold text-slate-700 bg-slate-100 rounded px-1">{p.fin}</span>}</td>
              <td className="text-right px-1.5 sm:px-2">{p.dias}</td><td className="text-right px-1.5 sm:px-2 nowrap">{fmt(p.km)}</td><td className="text-right px-1.5 sm:px-2 nowrap">{fmt(p.limite)}</td>
              <td className={`text-right pl-1.5 sm:pl-2 font-bold nowrap ${p.exceso > 0 ? 'text-red-700' : 'text-emerald-700'}`}>{p.exceso > 0 ? '+' : '−'}{fmt(Math.abs(p.exceso))}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </section>
  );
}

function GastoMensual({ meses }) {
  const keys = Object.keys(meses).sort().reverse().slice(0, 12);
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4">
      <h3 className="font-display font-extrabold flex items-center gap-2 mb-2"><Receipt className="w-5 h-5 text-[#a87a1c]" />Gasto por mes</h3>
      {keys.length === 0 ? <p className="text-slate-500 text-sm">Sin gastos registrados.</p> : (<>
        <div className="sm:hidden divide-y divide-slate-200">{keys.map(k => { const m = meses[k]; return (
          <div key={k} className="py-2"><div className="flex items-baseline justify-between gap-2"><span className="font-semibold">{mesNombre(k).replace(/^./, c => c.toUpperCase())}</span><b className="nowrap">{soles(m.total)}</b></div><p className="text-xs text-slate-600">Mant. <span className="nowrap">{soles(m.mant)}</span> · Comb. <span className="nowrap">{soles(m.comb)}</span> · Papel. <span className="nowrap">{soles(m.pap)}</span></p></div>); })}</div>
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-xs text-slate-600 border-b"><th className="text-left py-2 pr-2">Mes</th><th className="text-right py-2 px-2">Mant.</th><th className="text-right py-2 px-2">Comb.</th><th className="text-right py-2 px-2">Papel.</th><th className="text-right py-2 pl-2">Total</th></tr></thead>
            <tbody>{keys.map(k => { const m = meses[k]; return (
              <tr key={k} className="border-b last:border-0"><td className="py-2 pr-2 nowrap">{mesNombre(k).replace(/^./, c => c.toUpperCase())}</td><td className="text-right px-2 nowrap">{soles(m.mant)}</td><td className="text-right px-2 nowrap">{soles(m.comb)}</td><td className="text-right px-2 nowrap">{soles(m.pap)}</td><td className="text-right pl-2 font-bold nowrap">{soles(m.total)}</td></tr>); })}</tbody>
          </table>
        </div>
      </>)}
    </section>
  );
}

function Historial({ tipoIni, a, esGer, onAnular, onCorregir, onResponsable, onPagoEnt, extra }) {
  const [tipo, setTipo] = useState(tipoIni || 'todo'); const [pieza, setPieza] = useState(''); const [desde, setDesde] = useState(''); const [hasta, setHasta] = useState('');
  const TIPOS = { todo: ['Todo', () => true], km: ['Revisiones y KM', r => r.tipo === 'lectura'], mant: ['Mantenimiento', r => r.tipo === 'mantenimiento'], comb: ['Combustible', r => r.tipo === 'combustible'], inc: ['Papeletas e incidentes', r => r.tipo === 'papeleta' || r.tipo === 'incidente'], cambios: ['Conductores y ajustes', r => ['entrega', 'ajuste', 'alta', 'asignacion'].includes(r.tipo)] };
  const piezas = [...new Set(a.recs.filter(r => r.tipo === 'mantenimiento').map(r => r.pieza))].sort();
  const lista = a.hist.filter(TIPOS[tipo][1]).filter(r => !pieza || r.pieza === pieza).filter(r => !desde || dayKey(r.fecha) >= desde).filter(r => !hasta || dayKey(r.fecha) <= hasta).slice().reverse();
  const validos = lista.filter(r => !r.anulado); const nAnul = lista.length - validos.length;
  const costo = validos.reduce((s, r) => s + a.costoDe(r), 0);
  const [n, setN] = useState(40);
  const hayFiltro = tipo !== 'todo' || pieza || desde || hasta;
  return (
    <section>
      <h3 className="font-display font-extrabold text-lg mb-2 flex items-center gap-2"><History className="w-5 h-5 text-[#a87a1c]" />Historial completo</h3>
      <Deslizable foco={tipo} fondo="#ffffff" className="flex flex-wrap gap-2 pb-2">
        {Object.entries(TIPOS).map(([k, [l]]) => <button key={k} onClick={() => { setTipo(k); if (k !== 'mant' && k !== 'todo') setPieza(''); }} className={`shrink-0 min-h-[44px] px-4 rounded-full font-semibold text-sm border-2 ${tipo === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}
      </Deslizable>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
        {(tipo === 'mant' || tipo === 'todo') && <label className="col-span-2 sm:col-span-1 text-xs font-semibold text-slate-600">Pieza<select value={pieza} onChange={e => { setPieza(e.target.value); if (e.target.value) setTipo('mant'); }} className={inputCls + ' mt-1'}><option value="">Todas las piezas</option>{piezas.map(p => <option key={p}>{p}</option>)}</select></label>}
        <label className="text-xs font-semibold text-slate-600">Desde<input type="date" value={desde} onChange={e => setDesde(e.target.value)} className={inputCls + ' mt-1'} /></label>
        <label className="text-xs font-semibold text-slate-600">Hasta<input type="date" value={hasta} onChange={e => setHasta(e.target.value)} className={inputCls + ' mt-1'} /></label>
      </div>
      <div className="flex items-center justify-between gap-2 my-2 text-sm">
        <p className="text-slate-700"><b>{validos.length}</b> registro{validos.length === 1 ? '' : 's'}{nAnul ? <span className="text-slate-500"> (+{nAnul} anulado{nAnul === 1 ? '' : 's'})</span> : ''}{costo > 0 ? <> · gasto <b className="nowrap">{soles(costo)}</b></> : ''}</p>
        {hayFiltro && <button onClick={() => { setTipo('todo'); setPieza(''); setDesde(''); setHasta(''); }} className="text-[#a87a1c] font-semibold min-h-[44px] px-2">Limpiar filtros</button>}
      </div>
      <div className="space-y-2">
        {lista.length === 0 && <p className="text-slate-500 text-center py-6">Sin registros con estos filtros.</p>}
        {lista.slice(0, n).map(r => <HistItem key={r.id} r={r} esGer={esGer} onAnular={onAnular} onCorregir={onCorregir} onResponsable={onResponsable} onPagoEnt={onPagoEnt} extra={extra ? extra(r) : null} />)}
        {lista.length > n && <Btn variant="ghost" className="w-full" onClick={() => setN(n + 40)}>Ver {Math.min(40, lista.length - n)} más</Btn>}
      </div>
    </section>
  );
}

function ConductoresTab({ v, db, esGer, contratos, onGuardar, onPapeleta, onCorregir }) {
  const filas = useMemo(() => vigenciaDe(v.placa, db, contratos), [v.placa, v.conductor, db.periodos, db.records, contratos]);
  const segs = filas.map(f => f.sg);
  const ahora = Date.now();
  const esActual = s => ahora >= s.desde && ahora <= s.hasta && norm(s.conductor) === norm(v.conductor);
  const hayActual = !!v.conductor && segs.some(esActual); const sinPeriodo = v.conductor && !hayActual;
  const [form, setForm] = useState(null);
  const recDe = sg => (sg.recIds || []).map(id => db.records.find(r => r.id === id && !r.anulado)).filter(Boolean);
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display font-extrabold text-lg flex items-center gap-2"><Users className="w-5 h-5 text-[#a87a1c]" />Quién manejó esta unidad</h3>
        {esGer && <button onClick={() => setForm({})} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1"><Plus className="w-4 h-4" />Agregar periodo anterior</button>}
      </div>
      <p className="text-sm text-slate-600">Se arma con los contratos (las renovaciones sin días de por medio cuentan como un solo periodo), los periodos registrados a mano y la hora de las actas de entrega y devolución. Con esto la app sabe a quién asignar cada papeleta. La lista de todas las unidades está en el reporte Excel, hoja «Vigencia de conductores».</p>
      {sinPeriodo && <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 text-sm text-amber-950">
        <p><b>{v.conductor}</b> figura como conductor actual, pero no tiene contrato en la app ni periodo registrado. Sus papeletas no se podrán asignar solas.</p>
        {esGer ? <button onClick={() => setForm({ conductor: v.conductor })} className="mt-2 min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold">Indicar desde cuándo maneja</button> : <p className="mt-1">Gerencia debe registrar su contrato o desde cuándo maneja.</p>}
      </div>}
      {segs.length === 0 && !sinPeriodo && <p className="text-slate-500 text-center py-6">Sin conductores registrados para esta unidad.</p>}
      <div className="space-y-2">{filas.slice().reverse().map(({ sg, gar, pp, pend, dias }, i) => { const vig = ahora >= sg.desde && ahora <= sg.hasta; const recs = recDe(sg);
        return <div key={i} data-t="periodo" className={`rounded-xl border-2 p-3 ${vig && !(hayActual && !esActual(sg)) ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
          <div className="flex flex-wrap items-center gap-2"><p className="font-semibold flex-1 min-w-[160px]">{sg.conductor}</p>{vig && (hayActual && !esActual(sg) ? <Pill estado="rojo">Contrato sin cerrar</Pill> : <><Pill estado="verde">Maneja ahora</Pill>{sg.vencio && <Pill estado="ambar">Contrato vencido</Pill>}</>)}</div>
          <dl className="mt-1 grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-1 text-sm">
            <div><dt className="text-xs text-slate-500">Desde</dt><dd className="font-semibold">{fCorta(sg.desde)}{sg.horaIni ? ' ' + hhmm(sg.desde) : ''}</dd></div>
            <div><dt className="text-xs text-slate-500">Hasta</dt><dd className="font-semibold">{sg.hasta === Infinity ? 'Sigue manejando' : fCorta(sg.hasta) + (sg.horaFin ? ' ' + hhmm(sg.hasta) : '')}</dd></div>
            <div><dt className="text-xs text-slate-500">Días</dt><dd className="font-semibold">{dias}</dd></div>
            <div><dt className="text-xs text-slate-500">Garantía</dt><dd className={`font-semibold ${gar ? (gar.entregada < gar.acordada ? 'text-amber-800' : '') : 'text-slate-500'}`}>{garTxt(gar)}</dd></div>
          </dl>
          <p className="text-xs text-slate-500 mt-1">{segBase(sg)}{sg.manual && sg.contratos.length ? ' + periodo anterior registrado a mano' : ''}{sg.actaIni ? ' · acta de entrega' : ''}{sg.actaFin ? ' · acta de devolución' : ''}{sg.nota ? ' · ' + sg.nota : ''}{gar ? ' · garantía según ' + gar.fuente : ''}</p>
          <p className="text-sm mt-1">{pp.length ? <>{pp.length} papeleta{pp.length === 1 ? '' : 's'}{pend.length ? <> · <b className="text-red-700">{pend.length} pendiente{pend.length === 1 ? '' : 's'} ({soles(pend.reduce((a, r) => a + (Number(r.monto) || 0), 0))})</b></> : ' · todas pagadas o en descargo'}</> : <span className="text-slate-500">Sin papeletas en este periodo</span>}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            <button onClick={() => onPapeleta(sg)} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1"><Receipt className="w-4 h-4 text-[#a87a1c]" />Registrar papeleta de este periodo</button>
            {esGer && recs.length > 0 && <BtnLapiz nombre="Corregir periodo" onClick={() => onCorregir(recs[0])} />}
          </div>
        </div>; })}</div>
      {form && <PeriodoForm v={v} segs={segs} inicial={form} onClose={() => setForm(null)} onSave={rec => { onGuardar(rec); setForm(null); }} />}
    </section>
  );
}

/* ---------- Fechas de corte de contratos (editables en Más; cada base las suyas) ---------- */
const CORTES_KEY = 'pajor_cortes_v1' + BASE.sfx;
const cortesGuardados = () => { try { const x = JSON.parse(localStorage.getItem(CORTES_KEY) || 'null'); return x && Array.isArray(x.fechas) ? x : null; } catch (e) { return null; } };
async function cargarCortes() {
  try {
    const { data, error } = await sb.from('ajustes_app').select('*').eq('clave', 'fechas_corte').maybeSingle(); if (error) throw error;
    const x = { fechas: (data && data.valor && Array.isArray(data.valor.fechas) ? data.valor.fechas.filter(esISO) : []).sort(), por: data && data.actualizado_por, en: data && data.updated_at };
    try { localStorage.setItem(CORTES_KEY, JSON.stringify(x)); } catch (e) {}
    return x;
  } catch (e) { const g = cortesGuardados(); return g ? { ...g, sinRed: true } : { fechas: [], falla: true }; }
}
function FechasCorte({ acceso, online, toast }) {
  const [x, setX] = useState(null); const [nueva, setNueva] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  useEffect(() => { cargarCortes().then(setX); }, []);
  const hoy = fechaISO(new Date());
  const guardar = async fechas => {
    if (!online) return setErr('Sin conexión: las fechas de corte solo se cambian con internet.');
    setBusy(true); setErr('');
    try {
      const fs = [...new Set(fechas)].filter(esISO).sort();
      const { error } = await sb.from('ajustes_app').upsert({ clave: 'fechas_corte', valor: { fechas: fs }, actualizado_por: (acceso && (acceso.nombre || acceso.email)) || '', updated_at: new Date().toISOString() }); if (error) throw error;
      setX(await cargarCortes()); setNueva(''); toast('Fechas de corte guardadas');
    } catch (e) { setErr('No se pudo guardar. Revise su conexión e intente de nuevo.'); } finally { setBusy(false); }
  };
  const fechas = x ? x.fechas : [];
  const futuras = fechas.filter(f => f >= hoy);
  const enMes = fechaISO(sumarMeses(hoy, 1)); const proxima = fechas.find(f => f >= enMes);
  const fmtF = f => fCorta(f + 'T12:00');
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
      <h2 className="font-display font-extrabold text-lg flex items-center gap-2"><CalendarCheck className="w-5 h-5 text-[#a87a1c]" />Fechas de corte de contratos</h2>
      <p className="text-sm text-slate-600">Los contratos <b>por meses</b> terminan en la fecha de corte más cercana que quede <b>al menos 1 mes</b> después del inicio. Los contratos por días no cambian.</p>
      {!x && <p className="text-sm text-slate-500">Cargando…</p>}
      {x && x.falla && <p className="text-sm text-amber-800">No se pudieron cargar las fechas de corte. Revise su conexión.</p>}
      {x && !x.falla && !proxima && <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-900">No hay una fecha de corte a más de 1 mes. Agregue la próxima: mientras tanto, los contratos nuevos usan el plazo escrito a mano.</p>}
      {x && !x.falla && <div className="space-y-2">
        {!futuras.length && <p className="text-sm text-slate-500">Aún no hay fechas de corte.</p>}
        {futuras.map(f => <div key={f} className="flex items-center justify-between gap-2 rounded-xl border-2 border-slate-200 px-3 min-h-[48px]"><span className="font-semibold">{fmtF(f)}{f === proxima && <span className="ml-2 text-xs font-bold text-emerald-800 bg-emerald-100 rounded px-1.5 py-0.5">Próxima para contratos nuevos</span>}</span>
          <button disabled={busy} onClick={() => guardar(fechas.filter(y => y !== f))} className="min-h-[44px] px-3 text-sm text-red-700 underline">Quitar</button></div>)}
        {fechas.length > futuras.length && <p className="text-xs text-slate-500">Cortes pasados: {fechas.filter(f => f < hoy).map(fmtF).join(' · ')}</p>}
      </div>}
      {x && !x.falla && <div className="flex flex-wrap items-end gap-2">
        <Field label="Agregar fecha de corte"><input type="date" aria-label="Nueva fecha de corte" min={hoy} value={nueva} onChange={e => setNueva(e.target.value)} className={inputCls} /></Field>
        <Btn disabled={busy || !esISO(nueva) || nueva < hoy || fechas.includes(nueva)} onClick={() => guardar([...fechas, nueva])}>{busy ? 'Guardando…' : 'Agregar fecha'}</Btn>
      </div>}
      {x && x.por && <p className="text-xs text-slate-500">Último cambio: {x.por}{x.en ? ' · ' + fCorta(x.en) : ''}{x.sinRed ? ' (sin conexión: se muestran las últimas guardadas)' : ''}</p>}
      {err && <p className="text-sm text-red-700 font-semibold">{err}</p>}
    </section>
  );
}

/* ---------- Firmas guardadas de los dueños (solo Gerencia) ---------- */
const firmanteDe = a => a.tipo === 'persona' ? a.nombre : (a.rep || a.nombre);
async function cargarFirmasDueno() { const { data, error } = await sb.from('firmas_dueno').select('*').eq('activa', true).order('created_at', { ascending: false }); if (error) throw error; return data || []; }
const docLimpio = d => String(d || '').replace(/\D/g, '');
const firmaGuardadaDe = (firmas, arr) => { if (!arr || !docLimpio(arr.doc)) return null; const mias = (firmas || []).filter(f => docLimpio(f.doc) === docLimpio(arr.doc)); return mias.find(f => norm(firmanteArr(arr)).includes(norm(f.firmante))) || mias[0] || null; };
function FirmasDuenos({ db, toast }) {
  const [firmas, setFirmas] = useState(null); const [err, setErr] = useState(''); const [editar, setEditar] = useState(null);
  const recargar = () => cargarFirmasDueno().then(setFirmas).catch(() => setErr('pendiente'));
  useEffect(() => { recargar(); }, []);
  const duenos = useMemo(() => { const m = new Map(); db.vehicles.forEach(v => { const a = v.ficha && v.ficha.arr; if (!a || !(a.nombre || '').trim()) return; const k = docLimpio(a.doc) || 'sin:' + norm(a.nombre); const d = m.get(k) || { arr: a, placas: [] }; d.placas.push(v.placa); m.set(k, d); }); return [...m.values()]; }, [db.vehicles]);
  const orden = useMemo(() => [...duenos].sort((x, y) => (firmaGuardadaDe(firmas, x.arr) ? 1 : 0) - (firmaGuardadaDe(firmas, y.arr) ? 1 : 0) || y.placas.length - x.placas.length), [duenos, firmas]);
  const sinFirma = firmas ? duenos.filter(d => !firmaGuardadaDe(firmas, d.arr)).length : 0;
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
      <h2 className="font-display font-extrabold text-lg flex items-center gap-2"><PenLine className="w-5 h-5 text-[#a87a1c]" />Firmas de los dueños{sinFirma > 0 && <span className="text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 rounded-full px-2 py-0.5">{sinFirma} sin firma</span>}</h2>
      <p className="text-sm text-slate-600">Cada dueño firma una sola vez. Su firma queda guardada y se usa en los contratos de <b>todas sus unidades</b>, sin que tenga que firmar cada vez.</p>
      {err === 'pendiente' && <p className="text-sm text-amber-800">Esta sección se activa en cuanto se cree su tabla en la base de datos.</p>}
      {!duenos.length && <p className="text-sm text-slate-500">Aún no hay dueños registrados: se toman de la ficha del contrato de cada unidad.</p>}
      <div className="space-y-2">{orden.map(d => { const f = firmaGuardadaDe(firmas, d.arr); const sinDoc = !docLimpio(d.arr.doc); return (
        <div key={(docLimpio(d.arr.doc) || d.arr.nombre)} className={`rounded-xl border-2 p-3 flex flex-wrap items-center gap-3 ${f ? 'border-slate-200' : 'border-amber-300 bg-amber-50/50'}`}>
          <div className="basis-full sm:basis-0 sm:flex-1 min-w-0 sm:min-w-[180px]"><p className="font-semibold">{d.arr.nombre}{!f && firmas && <span className="ml-2 text-xs font-bold text-amber-900 bg-amber-100 rounded px-1.5 py-0.5 align-middle">Nuevo</span>}</p><p className="text-xs text-slate-600">{sinDoc ? 'Sin RUC/DNI en la ficha' : `${d.arr.tipo === 'persona' ? 'DNI' : 'RUC'} ${d.arr.doc}`} · firma: {firmanteDe(d.arr) || '—'} · {d.placas.join(', ')}</p></div>
          {f ? <img src={f.img} alt="Firma guardada" className="h-12 bg-white border rounded" /> : sinDoc ? <span className="text-sm text-amber-800">Complete el {d.arr.tipo === 'persona' ? 'DNI' : 'RUC'} en la ficha de {d.placas[0]} para poder guardar su firma.</span> : <span className="text-sm text-amber-800 font-semibold">Sin firma guardada</span>}
          {err !== 'pendiente' && !sinDoc && <button onClick={() => setEditar(d)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">{f ? 'Cambiar firma' : 'Guardar firma'}</button>}
        </div>); })}</div>
      {editar && <FirmaDuenoForm d={editar} onClose={() => setEditar(null)} onDone={() => { setEditar(null); recargar(); toast('Firma guardada'); }} />}
    </section>
  );
}
function AvisoFirmaDueno({ arr, placa, toast }) {
  const [firmas, setFirmas] = useState(null); const [abrir, setAbrir] = useState(false);
  const recargar = () => cargarFirmasDueno().then(setFirmas).catch(() => setFirmas(null));
  useEffect(() => { recargar(); }, [arr && arr.doc]);
  if (!firmas || !arr || !(arr.nombre || '').trim() || !docLimpio(arr.doc)) return null;
  const f = firmaGuardadaDe(firmas, arr);
  if (f) return <p className="text-sm text-emerald-800 flex items-center gap-2"><PenLine className="w-4 h-4" />Firma de {arr.nombre} guardada: se pone sola en sus contratos.</p>;
  return (<>
    <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-950 flex flex-wrap items-center gap-3">
      <p className="basis-full sm:basis-0 sm:flex-1 min-w-0 sm:min-w-[180px]"><b>Dueño nuevo: {arr.nombre}.</b> Aún no tiene su firma guardada. Guárdela una vez y servirá para todos los contratos de sus unidades.</p>
      <button onClick={() => setAbrir(true)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><PenLine className="w-4 h-4" />Guardar su firma</button>
    </div>
    {abrir && <FirmaDuenoForm d={{ arr, placas: [placa] }} onClose={() => setAbrir(false)} onDone={() => { setAbrir(false); recargar(); toast('Firma guardada'); }} />}
  </>);
}
/* Firma escaneada: quita el fondo del papel (queda solo la tinta) y recorta al trazo */
async function limpiarFirma(src, nivel = 0.55, abajo = 0) {
  const im = await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });
  const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)); const W = Math.round(im.naturalWidth * k), H = Math.round(im.naturalHeight * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(im, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H), px = d.data, n = W * H, g = new Uint8Array(n);
  for (let i = 0; i < n; i++) g[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) | 0;
  const h = new Uint32Array(256); g.forEach(v => h[v]++); let acc = 0, fondo = 255; for (let v = 255; v >= 0; v--) { acc += h[v]; if (acc > n * 0.5) { fondo = v; break; } }
  const corte = fondo * nivel, suave = fondo * Math.min(0.95, nivel + 0.2);
  const filas = new Uint32Array(H), cols = new Uint32Array(W);
  for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) { const i = y * W + xx, v = g[i]; let a = v <= corte ? 255 : v >= suave ? 0 : Math.round(255 * (suave - v) / (suave - corte)); px[i * 4] = 18; px[i * 4 + 1] = 22; px[i * 4 + 2] = 48; px[i * 4 + 3] = a; if (a > 128) { filas[y]++; cols[xx]++; } }
  const umbral = 3; let y0 = 0, y1 = H - 1, x0 = 0, x1 = W - 1;
  while (y0 < H && filas[y0] < umbral) y0++; while (y1 > y0 && filas[y1] < umbral) y1--;
  if (abajo > 0 && y1 > y0) { // quita el sello o texto de abajo: borra esas filas y vuelve a medir
    const yc = y1 - Math.round((y1 - y0) * abajo);
    for (let y = yc + 1; y < H; y++) { filas[y] = 0; for (let xx = 0; xx < W; xx++) { const i = y * W + xx; if (px[i * 4 + 3] > 128) cols[xx]--; px[i * 4 + 3] = 0; } }
    y1 = yc; while (y1 > y0 && filas[y1] < umbral) y1--;
  }
  while (x0 < W && cols[x0] < umbral) x0++; while (x1 > x0 && cols[x1] < umbral) x1--;
  if (y0 >= y1 || x0 >= x1 || (x1 - x0) * (y1 - y0) < 400) throw new Error('No se encontró una firma en la imagen. Use una hoja blanca, con buena luz y la firma en tinta oscura.');
  x.putImageData(d, 0, 0); const m = 12; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(H - 1, y1 + m);
  const kw = Math.min(1, 900 / (x1 - x0)); const o = document.createElement('canvas'); o.width = Math.round((x1 - x0) * kw); o.height = Math.round((y1 - y0) * kw);
  o.getContext('2d').drawImage(c, x0, y0, x1 - x0, y1 - y0, 0, 0, o.width, o.height);
  return o.toDataURL('image/png');
}
function FirmaEscaneada({ onChange }) {
  const [orig, setOrig] = useState(null); const [nivel, setNivel] = useState(0.55); const [abajo, setAbajo] = useState(0); const [res, setRes] = useState(null); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { if (!orig) return; let vivo = true; setErr(''); limpiarFirma(orig, nivel, abajo).then(r => { if (vivo) { setRes(r); onChange(r); } }).catch(e => { if (vivo) { setRes(null); onChange(null); setErr(e.message); } }); return () => { vivo = false; }; }, [orig, nivel, abajo]);
  const elegir = async e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return; setBusy(true); setErr(''); try { const u = await archivoAImagen(f, 2000); setOrig(typeof u === 'string' ? u : u.url || u); } catch (x) { setErr('No se pudo leer el archivo.'); } setBusy(false); };
  return (
    <div className="space-y-3">
      <label className="flex flex-col items-center justify-center gap-1 min-h-[96px] rounded-xl border-2 border-dashed border-slate-400 bg-white cursor-pointer text-center p-3">
        <input type="file" accept="image/*,application/pdf" className="sr-only" onChange={elegir} />
        <FileText className="w-6 h-6 text-slate-500" /><span className="font-semibold">{busy ? 'Leyendo…' : orig ? 'Cambiar foto o escaneo' : 'Subir foto o escaneo de la firma'}</span><span className="text-xs text-slate-500">Firma en tinta oscura sobre hoja blanca. Imagen o PDF.</span>
      </label>
      {err && <p className="text-red-700 font-semibold text-sm">{err}</p>}
      {res && <div className="space-y-2">
        <p className="text-sm font-semibold">Así se verá en el contrato:</p>
        <div className="papel rounded-xl border-2 border-slate-300 bg-white p-3 flex justify-center"><img src={res} alt="Firma limpia" className="max-h-40 max-w-full" /></div>
        <label className="block text-sm"><span className="font-semibold">Ajustar trazo</span> <span className="text-slate-500">(si se ven manchas del papel, muévalo a la izquierda; si la firma sale cortada o débil, a la derecha)</span>
          <input type="range" min="0.35" max="0.8" step="0.05" value={nivel} onChange={e => setNivel(Number(e.target.value))} className="w-full accent-[#c9962b]" /></label>
        <label className="block text-sm"><span className="font-semibold">Quitar sello o texto de abajo</span> <span className="text-slate-500">(muévalo a la derecha hasta que desaparezca el sello, sin cortar la firma; el nombre y cargo ya salen impresos en el contrato)</span>
          <input type="range" min="0" max="0.5" step="0.01" value={abajo} onChange={e => setAbajo(Number(e.target.value))} className="w-full accent-[#c9962b]" /></label>
      </div>}
    </div>
  );
}
function FirmaDuenoForm({ d, onClose, onDone }) {
  const [firmante, setFirmante] = useState(firmanteDe(d.arr)); const [img, setImg] = useState(null); const [ok, setOk] = useState(false); const [modoF, setModoF] = useState('escaneo'); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const texto = `Yo, ${firmante.trim() || '…'}, autorizo que esta firma se use como mi firma${d.arr.tipo === 'persona' ? '' : `, en representación de ${d.arr.nombre}`}, en los contratos de arrendamiento de sus unidades que se registren en esta aplicación.`;
  const guardar = async () => {
    if (!firmante.trim()) return setErr('Escriba el nombre de quien firma.'); if (!img) return setErr('Falta la firma.'); if (!ok) return setErr('Falta marcar la autorización.');
    setBusy(true); setErr('');
    try {
      await sb.from('firmas_dueno').update({ activa: false }).eq('doc', docLimpio(d.arr.doc)).eq('firmante', firmante.trim().toUpperCase()).eq('activa', true);
      const { error } = await sb.from('firmas_dueno').insert({ doc: docLimpio(d.arr.doc), dueno: d.arr.nombre, firmante: firmante.trim().toUpperCase(), img, autoriza: texto + (modoF === 'escaneo' ? ' [Firma tomada de un escaneo en papel]' : '') }); if (error) throw error;
      onDone();
    } catch (e) { setErr('No se pudo guardar. Revise la conexión.'); } finally { setBusy(false); }
  };
  return (
    <Sheet title={`Firma de ${d.arr.nombre}`} onClose={onClose} icon={PenLine}>
      <Field label="Quién firma"><input value={firmante} onChange={e => setFirmante(e.target.value)} className={inputCls} /></Field>
      <div className="grid grid-cols-2 gap-2">{[['escaneo', 'Subir escaneada'], ['mano', 'Firmar aquí']].map(([k, l]) => <button key={k} type="button" onClick={() => { setModoF(k); setImg(null); }} className={`min-h-[44px] rounded-lg border-2 font-semibold text-sm ${modoF === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
      {modoF === 'escaneo' ? <FirmaEscaneada onChange={setImg} /> : <FirmaPad onChange={setImg} />}
      <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span className="text-sm">{texto}</span></label>
      <p className="text-xs text-slate-500">Los contratos ya firmados no cambian. Si cambia la firma, se usa la nueva desde el próximo contrato.</p>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={guardar} disabled={busy}><Check className="w-5 h-5" />{busy ? 'Guardando…' : 'Guardar firma'}</Btn>
    </Sheet>
  );
}

function QuienManejaba({ db, esGer, onOpen, api, toast }) {
  const [placa, setPlaca] = useState(''); const [cuando, setCuando] = useState(toLocalInput(Date.now()));
  const [q, setQ] = useState(''); const [foco, setFoco] = useState(false); const [persona, setPersona] = useState(null); const [idx, setIdx] = useState(0);
  const t = new Date(cuando).getTime();
  const segsDe = useMemo(() => { const m = {}; db.vehicles.forEach(v => { m[v.placa] = lineaConductores(v.placa, db.periodos, db.records, v.conductor); }); return m; }, [db]);
  // índice para el buscador: placas (con conductor actual) y personas (con las unidades que manejaron)
  const indice = useMemo(() => {
    const per = new Map();
    const add = (nombre, placa, sg) => { if (!nombre) return; const k = norm(nombre); const p = per.get(k) || { nombre, unidades: [] }; if (!p.unidades.some(u => u.placa === placa && u.sg === sg)) p.unidades.push({ placa, sg }); per.set(k, p); };
    db.vehicles.forEach(v => { (segsDe[v.placa] || []).forEach(sg => add(sg.conductor, v.placa, sg)); if (v.conductor && !(segsDe[v.placa] || []).some(sg => norm(sg.conductor) === norm(v.conductor))) add(v.conductor, v.placa, null); });
    return { placas: db.vehicles.map(v => ({ placa: v.placa, conductor: v.conductor })).sort((a, b) => a.placa.localeCompare(b.placa)), personas: [...per.values()] };
  }, [db, segsDe]);
  const qn = norm(q).replace(/[\s-]/g, '');
  const sugerencias = !qn ? [] : [
    ...indice.placas.filter(x => norm(x.placa).replace('-', '').includes(qn)).map(x => ({ k: 'v:' + x.placa, tipo: 'placa', titulo: x.placa, sub: x.conductor || 'sin conductor', placa: x.placa })),
    ...indice.personas.filter(p => norm(p.nombre).replace(/\s/g, '').includes(qn) || norm(p.nombre).split(/\s+/).some(w => w.startsWith(norm(q).trim()))).map(p => ({ k: 'p:' + p.nombre, tipo: 'persona', titulo: p.nombre, sub: [...new Set(p.unidades.map(u => u.placa))].join(', '), persona: p })),
  ].slice(0, 8);
  const elegir = sg => { setFoco(false); if (sg.tipo === 'placa') { setPlaca(sg.placa); setPersona(null); setQ(sg.placa); } else { setPersona(sg.persona); setQ(sg.titulo); const u = sg.persona.unidades.slice().sort((a, b) => (b.sg ? b.sg.desde : 0) - (a.sg ? a.sg.desde : 0))[0]; setPlaca(u ? u.placa : ''); } };
  const r = placa && !isNaN(t) ? responsableEn(segsDe[placa] || [], t, db.records, placa) : null;
  const placaTxt = placa ? ` en ${placa}` : '';
  // papeletas cuyo responsable no coincide con la vigencia, o sin responsable claro
  const revisar = useMemo(() => !esGer ? [] : db.records.filter(x => x.tipo === 'papeleta' && !x.anulado && !(x.responsable && x.responsable.tipo !== 'conductor')).map(x => {
    const rr = responsableEn(segsDe[x.placa] || [], new Date(x.fecha).getTime(), db.records, x.placa);
    if (rr.estado !== 'seguro' || norm(rr.seg.conductor) === norm(x.conductor)) return null;
    return { x, rr };
  }).filter(Boolean).sort((a, b) => new Date(b.x.fecha) - new Date(a.x.fecha)), [db, esGer, segsDe]);
  const sinPeriodo = esGer ? db.vehicles.filter(v => { const sg = (segsDe[v.placa] || []).find(s => Date.now() >= s.desde && Date.now() <= s.hasta); return v.conductor && !(sg && norm(sg.conductor) === norm(v.conductor)); }) : [];
  const [verTodo, setVerTodo] = useState(false);
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
      <h2 className="font-display font-extrabold text-lg flex items-center gap-2"><Users className="w-5 h-5 text-[#a87a1c]" />¿Quién manejaba?</h2>
      <div className="relative">
        <label className="text-xs font-semibold text-slate-600">Placa o conductor
          <div className="relative mt-1"><Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input value={q} data-buscador="quien" onChange={e => { setQ(e.target.value); setFoco(true); setIdx(0); }} onFocus={() => setFoco(true)} onBlur={() => setTimeout(() => setFoco(false), 150)} onKeyDown={e => {
              const n = sugerencias.length, abierto = foco && n > 0;
              if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) { e.preventDefault(); setFoco(true); setIdx(i => (i + (e.key === 'ArrowDown' ? 1 : -1) + n) % n); }
              else if (e.key === 'Enter' && n) { e.preventDefault(); elegir(sugerencias[Math.min(idx, n - 1)]); }
              else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (abierto) setFoco(false); else if (q) { setQ(''); setIdx(0); } else e.target.blur(); }
            }} className={inputCls + ' pl-10 pr-10'} placeholder="Ej.: BNH o Jesús" autoComplete="off" role="combobox" aria-expanded={foco && sugerencias.length > 0} />
            {!q && <kbd className="kh absolute right-3 top-1/2 -translate-y-1/2" title="Atajo: / o Ctrl + K">/</kbd>}
          </div>
        </label>
        {foco && sugerencias.length > 0 && <div role="listbox" className="absolute z-20 left-0 right-0 mt-1 bg-white border-2 border-slate-300 rounded-xl shadow-lg overflow-hidden">
          {sugerencias.map((sg, i) => <button key={sg.k} type="button" role="option" aria-selected={i === idx} onMouseDown={e => e.preventDefault()} onMouseEnter={() => setIdx(i)} onClick={() => elegir(sg)} className={`w-full text-left px-3 py-2 min-h-[48px] hover:bg-slate-50 flex items-center gap-2 border-b border-slate-100 last:border-0 ${i === idx ? 'bg-[#fbf3df]' : ''}`}>
            {sg.tipo === 'placa' ? <Car className="w-4 h-4 text-[#a87a1c] shrink-0" /> : <Users className="w-4 h-4 text-[#a87a1c] shrink-0" />}
            <span className="min-w-0"><span className="block font-semibold text-sm">{sg.titulo}</span><span className="block text-xs text-slate-500 truncate">{sg.tipo === 'placa' ? 'Conductor actual: ' + sg.sub : 'Unidades: ' + sg.sub}</span></span>
          </button>)}
        </div>}
        {foco && qn && sugerencias.length === 0 && <p className="text-sm text-slate-500 mt-1">Sin coincidencias.</p>}
      </div>
      <label className="block text-xs font-semibold text-slate-600">Fecha y hora<input type="datetime-local" value={cuando} onChange={e => setCuando(e.target.value)} className={inputCls + ' mt-1'} /></label>
      {persona && <div className="rounded-xl border-2 border-slate-200 p-3 text-sm space-y-1">
        <p className="font-semibold">{persona.nombre}: unidades que manejó</p>
        {persona.unidades.map((u, i) => <button key={i} onClick={() => { setPlaca(u.placa); }} className={`w-full text-left rounded-lg px-2 py-1 min-h-[40px] ${u.placa === placa ? 'bg-[#fbf6e9]' : ''}`}><b>{u.placa}</b> · {u.sg ? `${segTxt(u.sg)} · ${segBase(u.sg)}` : 'conductor actual, sin periodo registrado'}</button>)}
      </div>}
      {r && <div className={`rounded-xl border-2 p-3 ${r.estado === 'seguro' ? 'border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'}`}>
        <p className="text-xs text-slate-600">Quién manejaba{placaTxt} el {fLarga(t)}</p>
        {r.estado === 'seguro' ? <><p className="font-display font-extrabold text-lg">{r.seg.conductor}</p><p className="text-sm text-slate-700">{segTxt(r.seg)} · {segBase(r.seg)}</p></>
          : <p className="text-sm text-amber-950">{r.estado === 'dudoso' ? 'Ese día hubo cambio de conductor sin acta con hora: ' : 'Sin conductor registrado para ese momento. '}{r.candidatos.length ? 'Posibles: ' + r.candidatos.map(sg => `${sg.conductor} (${segTxt(sg)})`).join(' · ') : 'No hay contratos ni periodos para esta unidad.'}</p>}
        {r.mant && <p className="text-sm text-amber-800 mt-1">Ese día hubo mantenimiento ({r.mant.pieza}): pudo manejarla un mecánico.</p>}
        <button onClick={() => onOpen(placa)} className="text-sm font-semibold text-[#a87a1c] underline min-h-[40px]">Ver conductores de {placa}</button>
      </div>}
      {esGer && sinPeriodo.length > 0 && <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-950"><b>{sinPeriodo.length}</b> unidad{sinPeriodo.length === 1 ? '' : 'es'} con conductor actual sin contrato ni periodo registrado: {sinPeriodo.slice(0, 8).map(v => v.placa).join(', ')}{sinPeriodo.length > 8 ? '…' : ''}. Regístrelo en la pestaña Conductores de cada unidad.</p>}
      {esGer && revisar.length > 0 && <div className="space-y-2">
        <h3 className="font-semibold">Papeletas por revisar ({revisar.length})</h3>
        <p className="text-xs text-slate-500">El conductor registrado no coincide con quien manejaba según contratos y periodos.</p>
        {(verTodo ? revisar : revisar.slice(0, 6)).map(({ x, rr }) => <div key={x.id} className="rounded-xl border border-slate-200 p-2 text-sm">
          <button onClick={() => onOpen(x.placa)} className="text-left w-full"><b>{x.placa}</b> · {fLarga(x.fecha)} · {soles(x.monto)}<br /><span className="text-slate-600">Registrada a: {x.conductor || '—'} · según vigencia: <b>{rr.seg.conductor}</b> ({segBase(rr.seg)})</span></button>
          <button onClick={() => { api.setResponsable(x, { nombre: rr.seg.conductor, tipo: 'conductor', base: segBase(rr.seg), ...(rr.seg.hasta !== Infinity && rr.seg.hasta < Date.now() ? { ex: true } : {}) }, 'Corregido según la vigencia de conductores'); toast('Papeleta asignada a ' + rr.seg.conductor); }} className="mt-1 min-h-[40px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-xs">Asignar a {rr.seg.conductor.split(' ')[0]}</button>
        </div>)}
        {revisar.length > 6 && !verTodo && <button onClick={() => setVerTodo(true)} className="text-sm font-semibold text-[#a87a1c] underline min-h-[40px]">Ver las {revisar.length}</button>}
      </div>}
    </section>
  );
}

function ResponsableForm({ v, db, rec, onClose, onSave }) {
  const segs = useMemo(() => lineaConductores(v.placa, db.periodos, db.records, v.conductor), [v.placa, v.conductor, db.periodos, db.records]);
  const r = responsableEn(segs, new Date(rec.fecha).getTime(), db.records, v.placa);
  const pool = [...(r.seg ? [r.seg] : []), ...r.candidatos].filter((sg, i, l) => l.findIndex(x => norm(x.conductor) === norm(sg.conductor)) === i);
  const ops = [...pool.map(sg => ({ k: 'p:' + norm(sg.conductor), nombre: sg.conductor, tipo: 'conductor', base: segBase(sg), sub: `${segTxt(sg)} · ${segBase(sg)}`, ex: sg.hasta !== Infinity && sg.hasta < Date.now() })),
    { k: 'mecanico', nombre: '', tipo: 'mecanico', base: 'elegido a mano', sub: 'Mecánico, personal de la empresa u otra persona' }, { k: 'empresa', nombre: 'Pajor SAC (empresa)', tipo: 'empresa', base: 'elegido a mano', sub: 'La asume la empresa' }];
  const [elec, setElec] = useState(''); const [otro, setOtro] = useState(''); const [motivo, setMotivo] = useState(''); const [err, setErr] = useState('');
  const submit = () => {
    const o = ops.find(x => x.k === elec); if (!o) return setErr('Elija el responsable.');
    const nombre = o.k === 'mecanico' ? otro.trim() : o.nombre; if (!nombre) return setErr('Escriba el nombre.');
    if (norm(nombre) === norm(rec.conductor)) return setErr('Ya está asignada a esa persona.');
    if (motivo.trim().length < 4) return setErr('Escriba el motivo del cambio.');
    onSave({ nombre, tipo: o.tipo, base: o.base, ...(o.ex ? { ex: true } : {}) }, motivo.trim());
  };
  return (
    <Sheet title={`Responsable · ${v.placa}`} onClose={onClose} icon={Users}>
      <div className="rounded-xl border-2 border-slate-200 p-3 text-sm"><p className="font-semibold">{TIPO_LABEL[rec.tipo]} del {fLarga(rec.fecha)}</p><p className="text-slate-700">{detalle(rec)}</p><p className="text-slate-600 mt-1">Asignada ahora a: <b>{rec.conductor || '—'}</b></p></div>
      {r.estado === 'seguro' ? <p className="text-sm bg-emerald-50 border border-emerald-300 rounded-lg p-2">Según contratos y periodos, manejaba <b>{r.seg.conductor}</b>.</p> : <p className="text-sm bg-amber-50 border border-amber-300 rounded-lg p-2">{r.estado === 'dudoso' ? 'Ese día hubo cambio de conductor sin acta con hora.' : 'Para esa fecha no hay conductor con contrato o periodo registrado.'}</p>}
      {r.mant && <p className="text-sm text-amber-800">Ese día hubo mantenimiento ({r.mant.pieza}).</p>}
      {ops.map(o => <button key={o.k} type="button" onClick={() => { setElec(o.k); setErr(''); }} className={`w-full min-h-[52px] rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold ${elec === o.k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{o.k === 'mecanico' ? 'Mecánico u otra persona' : o.nombre}<span className={`block text-xs font-normal ${elec === o.k ? 'text-zinc-300' : 'text-slate-500'}`}>{o.sub}{o.ex ? ' · ya no maneja esta unidad' : ''}</span></button>)}
      {elec === 'mecanico' && <input value={otro} onChange={e => setOtro(e.target.value)} className={inputCls} placeholder="Nombre de quien manejaba" />}
      <Field label="Motivo del cambio (obligatorio)"><input value={motivo} onChange={e => { setMotivo(e.target.value); setErr(''); }} className={inputCls} placeholder="Ej.: la manejaba el mecánico ese día" /></Field>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />Guardar responsable</Btn>
    </Sheet>
  );
}

// rec = periodo a mano que se corrige (17 dic 2026: todo dato se puede corregir, con motivo)
function PeriodoForm({ v, segs, inicial, rec, onClose, onSave }) {
  const R = rec || inicial || {};
  const [conductor, setConductor] = useState(R.conductor || ''); const [desde, setDesde] = useState(R.desde || ''); const [hasta, setHasta] = useState(R.hasta || ''); const [nota, setNota] = useState(R.nota || ''); const [err, setErr] = useState('');
  const [garantia, setGarantia] = useState(R.garantia != null ? String(R.garantia) : ''); const [motivo, setMotivo] = useState('');
  const hoy = dayKey(new Date());
  const submit = () => {
    if (!conductor.trim()) return setErr('Escriba el nombre del conductor.');
    if (!desde) return setErr('Indique desde cuándo manejó (aunque sea aproximado).');
    if (desde > hoy || (hasta && hasta > hoy)) return setErr('Las fechas no pueden ser futuras.');
    if (hasta && hasta < desde) return setErr('La fecha final no puede ser anterior a la inicial.');
    if (garantia !== '' && !(Number(garantia) >= 0)) return setErr('La garantía debe ser un monto (o déjela vacía si no sabe).');
    if (nota.trim().length < 4) return setErr('Escriba de dónde sale el dato (ej.: contrato en papel, recuerdo de Gerencia).');
    const a0 = iniDia(desde), a1 = hasta ? finDia(hasta) : Date.now();
    const cruce = segs.find(sg => norm(sg.conductor) !== norm(conductor) && a0 <= sg.hasta && a1 >= sg.desde && !sg.abierto);
    if (cruce) return setErr(`Se cruza con ${cruce.conductor} (${segTxt(cruce)}). Ajuste las fechas.`);
    const nuevo = { id: uid(), tipo: 'asignacion', placa: v.placa, conductor: conductor.trim(), fecha: new Date(a0).toISOString(), desde, hasta: hasta || null, ...(garantia !== '' ? { garantia: Number(garantia) } : {}), nota: nota.trim(), ...(rec ? { corrigeA: rec.id } : {}) };
    if (!rec) return onSave(nuevo);
    if (['conductor', 'desde', 'hasta', 'garantia', 'nota'].every(k => (rec[k] ?? null) === (nuevo[k] ?? null))) return setErr('No cambió ningún dato.');
    if (motivo.trim().length < 4) return setErr('Escriba el motivo de la corrección.');
    onSave(nuevo, motivo.trim());
  };
  return (
    <Sheet title={`${rec ? 'Corregir periodo' : 'Periodo de conductor'} · ${v.placa}`} onClose={onClose} icon={Users}>
      {rec ? <CorrigeCabecera rec={rec} /> : <p className="text-sm text-slate-600">Para quien manejó antes de tener contrato en la app. Si no sabe la fecha exacta, ponga la más aproximada y explíquelo en la nota.</p>}
      <Field label="Conductor"><input value={conductor} onChange={e => setConductor(e.target.value)} className={inputCls} placeholder="Nombre completo" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Desde"><input type="date" value={desde} max={hoy} onChange={e => { setDesde(e.target.value); setErr(''); }} className={inputCls} /></Field>
        <Field label="Hasta (vacío = sigue)"><input type="date" value={hasta} max={hoy} onChange={e => { setHasta(e.target.value); setErr(''); }} className={inputCls} /></Field>
      </div>
      <Field label="Garantía (S/) · opcional" hint="Lo que dio de garantía según su contrato en papel o lo registrado. Vacío = no se sabe."><input inputMode="decimal" value={garantia} onChange={e => { setGarantia(e.target.value.replace(/[^\d.]/g, '')); setErr(''); }} className={inputCls} placeholder="Ej.: 1000" /></Field>
      <Field label="Nota (obligatoria)" hint="De dónde sale el dato."><input value={nota} onChange={e => { setNota(e.target.value); setErr(''); }} className={inputCls} placeholder="Ej.: contrato en papel de enero 2026" /></Field>
      {rec && <Field label="Motivo de la corrección (obligatorio)"><input value={motivo} onChange={e => { setMotivo(e.target.value); setErr(''); }} className={inputCls} placeholder="Ej.: la fecha de inicio estaba mal" /></Field>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />{rec ? 'Guardar corrección' : 'Guardar periodo'}</Btn>
      {!rec && <p className="text-xs text-slate-500">Si se equivoca, use «Corregir periodo» en esta misma pestaña.</p>}
    </Sheet>
  );
}

function HistItem({ r, esGer, onAnular, onCorregir, onResponsable, onPagoEnt, extra: extraUI }) {
  const [open, setOpen] = useState(false);
  const icons = { lectura: Gauge, mantenimiento: Wrench, combustible: Fuel, papeleta: Receipt, incidente: AlertTriangle, entrega: ArrowLeftRight, alta: Car, ajuste: Settings2 };
  const I = r.anulado ? Ban : icons[r.tipo] || FileText;
  const est = !r.anulado && r.tipo === 'mantenimiento' && r.estado !== 'registrado' ? { pendiente: ['ambar', 'Pendiente aprobación'], aprobado: ['verde', 'Aprobado'], rechazado: ['rojo', 'Rechazado'] }[r.estado] : null;
  const puedeGer = esGer && !r.anulado && onAnular && !r.kardex; // los del Kardex se corrigen o anulan en la salida
  const extra = r.foto || r.firma || (r.tipo === 'mantenimiento' && r.descripcion) || puedeGer || extraUI;
  return (
    <div className={`rounded-xl border ${r.anulado ? 'bg-slate-50 border-dashed border-slate-300' : 'bg-white border-slate-200'}`}>
      <button onClick={() => extra && setOpen(!open)} className="w-full text-left p-3 flex gap-3 items-start min-h-[56px]">
        <I className={`w-5 h-5 mt-0.5 shrink-0 ${r.anulado ? 'text-red-600' : 'text-[#a87a1c]'}`} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><p className={`font-semibold ${r.anulado ? 'line-through text-slate-500' : ''}`}>{r.tipo === 'mantenimiento' ? r.pieza : r.tipo === 'entrega' && r.modo === 'devolucion' ? 'Devolución de la unidad' : TIPO_LABEL[r.tipo]}</p>{r.anulado && <span className={`nowrap text-xs font-bold px-2 py-0.5 rounded-full ${r.anulado.reemplazo ? 'bg-amber-100 text-amber-900' : 'bg-red-100 text-red-800'}`}>{corregidoTxt(r)}</span>}{est && <Pill estado={est[0]}>{est[1]}</Pill>}{extra && <span className="text-xs text-[#a87a1c]">{open ? 'ocultar' : puedeGer && !(r.foto || r.firma || r.descripcion) ? 'opciones' : 'ver detalle'}</span>}</div>
          <p className={`text-sm ${r.anulado ? 'line-through text-slate-500' : 'text-slate-700'}`}>{detalle(r)}</p>
          <p className="text-xs text-slate-500">{fLarga(r.fecha)}{r.conductor ? ' · ' + r.conductor : ''}{r.registradoPor ? ' · registró ' + aUsuario(r.registradoPor) : ''}{regTxt(r)}</p>
          {r.anulado && <p className={`text-xs mt-1 ${r.anulado.reemplazo ? 'text-amber-900' : 'text-red-800'}`}>{corregidoTxt(r)} por {aUsuario(r.anulado.por)} el {fLarga(r.anulado.en)} · <b>{r.anulado.motivo}</b>{r.anulado.reemplazo ? ' · el dato correcto está en el registro nuevo' : ''}</p>}
          {!r.anulado && r.kardex && <p className="text-xs text-slate-600 mt-1">Viene de la salida {r.kardex.n} del almacén. Se corrige o anula en el Kardex.{r.kmEstimado ? ' KM estimado: es el último que se conocía.' : ''}</p>}
          {!r.anulado && r.corrigeA && <p className="text-xs text-amber-900 mt-1">Registro corregido (reemplaza a uno anterior)</p>}
        </div>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-2 text-sm">
          {r.tipo === 'mantenimiento' && r.descripcion && <p className="text-slate-700">{r.descripcion}</p>}
          {extraUI}
          {(r.foto || r.firma) && <div className="flex gap-2">{r.foto && <img src={r.foto} alt="Foto" className="w-28 h-28 object-cover rounded-lg border" />}{r.firma && <img src={r.firma} alt="Firma" className="h-28 rounded-lg border bg-white" />}</div>}
          {puedeGer && <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
            {sePuedeCorregir(r) && onCorregir && <BtnLapiz nombre="Corregir" className="min-h-[52px] min-w-[52px] rounded-xl" onClick={() => onCorregir(r)} />}
            {(r.tipo === 'papeleta' || r.tipo === 'incidente') && onResponsable && <Btn variant="ghost" className="flex-1 min-w-[150px]" onClick={() => onResponsable(r)}><Users className="w-5 h-5" />Cambiar responsable</Btn>}
            {r.tipo === 'papeleta' && onPagoEnt && (!r.pagoEntidad ? <Btn variant="ghost" className="flex-1 min-w-[150px]" onClick={() => onPagoEnt(r, 'nuevo')}><Banknote className="w-5 h-5" />Registrar pago a la entidad</Btn>
              : <><Btn variant="ghost" className="flex-1 min-w-[150px]" onClick={() => onPagoEnt(r, 'corregir')}><PenLine className="w-5 h-5" />Corregir pago</Btn><Btn variant="ghost" className="flex-1 min-w-[150px] text-red-700" onClick={() => onPagoEnt(r, 'anular')}><Ban className="w-5 h-5" />Anular pago</Btn></>)}
            <Btn variant="ghost" className="flex-1 min-w-[150px] text-red-700" onClick={() => onAnular(r)}><Ban className="w-5 h-5" />Anular registro</Btn>
          </div>}
        </div>
      )}
    </div>
  );
}

const MOTIVOS_ANULAR = ['Registrado por error', 'Duplicado', 'Vehículo equivocado', 'Dato incorrecto'];
// Corregir (15 dic 2026): el registro original queda tachado como "Corregido" (anulado con reemplazo) y se guarda uno nuevo con los datos buenos.
const MOTIVOS_CORREGIR = ['Monto mal escrito', 'Fecha equivocada', 'KM mal escrito', 'Dato incorrecto'];
const sePuedeCorregir = r => !r.anulado && (['lectura', 'combustible', 'papeleta', 'incidente', 'asignacion'].includes(r.tipo) || (r.tipo === 'mantenimiento' && !r.docKey && !r.kardex));
const CAMPOS_COMP = ['fecha', 'km', 'nota', 'foto', 'revision', 'rv', 'categoria', 'pieza', 'piezaKey', 'posicion', 'costo', 'costoTipo', 'costoProducto', 'costoServicio', 'taller', 'frecuencia', 'tiempo', 'descripcion', 'estado', 'galones', 'soles', 'grifo', 'entidad', 'numero', 'monto', 'estadoPapeleta', 'tipoIncidente', 'conductor', 'reparto'];
const sinCambios = (rec, nuevo) => CAMPOS_COMP.every(k => JSON.stringify(rec[k] ?? null) === JSON.stringify(nuevo[k] ?? null) || ((rec[k] ?? '') === '' && (nuevo[k] ?? '') === '') || (k === 'fecha' && toLocalInput(rec.fecha) === toLocalInput(nuevo.fecha)));
const corregidoTxt = r => r.anulado && r.anulado.reemplazo ? 'Corregido' : 'Anulado';
function CorrigeCabecera({ rec }) {
  return <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3 text-sm">
    <p className="font-bold text-amber-950">Corrigiendo este registro:</p>
    <p className="font-semibold line-through text-slate-600">{rec.tipo === 'mantenimiento' ? rec.pieza : TIPO_LABEL[rec.tipo]} · {detalle(rec)}</p>
    <p className="text-xs text-slate-600">{fLarga(rec.fecha)}{rec.registradoPor ? ' · registró ' + aUsuario(rec.registradoPor) : ''}</p>
    <p className="text-xs text-amber-900 mt-1">Cambie lo que esté mal. El registro anterior no se borra: queda tachado como «Corregido» con el motivo.</p>
  </div>;
}
function MotivoField({ value, onChange, opciones }) {
  return (
    <div>
      <span className="block text-sm font-semibold text-slate-700 mb-1">Motivo (obligatorio)</span>
      <div className="flex flex-wrap gap-2 mb-2">{opciones.map(o => <button key={o} type="button" onClick={() => onChange(o)} className={`min-h-[40px] px-3 rounded-full text-sm font-semibold border-2 ${value === o ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{o}</button>)}</div>
      <textarea aria-label="Motivo" value={value} onChange={e => onChange(e.target.value)} rows={2} className={inputCls + ' py-2'} placeholder="Explique brevemente qué pasó" />
      <span className="block text-xs text-slate-500 mt-1">Queda guardado junto con su nombre y la fecha.</span>
    </div>
  );
}
const Opcion = ({ activo, onClick, titulo, sub }) => (
  <button type="button" onClick={onClick} className={`w-full min-h-[52px] rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold ${activo ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{titulo}{sub && <span className={`block text-xs font-normal ${activo ? 'text-zinc-300' : 'text-slate-500'}`}>{sub}</span>}</button>
);
const compUlt = c => c ? `último cambio ${fCorta(c.ultimaFecha)} · ${fmt(c.ultimoKm)} km` : 'sin dato';

// Pago de la papeleta a la entidad (17 dic 2026): marca "Pagada", dice quién pagó y se puede corregir o anular con motivo.
function PagoEntidadForm({ rec, modo, onClose, onSave }) {
  const P = (modo === 'corregir' && rec.pagoEntidad) || {}; const hoy = dayKey(new Date()), minF = dayKey(rec.fecha);
  const [fecha, setFecha] = useState(P.fecha || hoy); const [monto, setMonto] = useState(P.monto != null ? String(P.monto) : String(rec.monto ?? '')); const [quien, setQuien] = useState(P.quien || '');
  const [op, setOp] = useState(P.op || ''); const [foto, setFoto] = useState(P.foto || null); const [ajustar, setAjustar] = useState(P.ajustar === true ? 'si' : P.ajustar === false ? 'no' : ''); const [motivo, setMotivo] = useState(''); const [err, setErr] = useState('');
  const esCond = !!(rec.responsable && rec.responsable.tipo === 'conductor'); const base = papParteBase(rec); const m = Number(rec.monto) || 0, mp = Number(monto);
  const preguntaAjuste = esCond && base > 0 && mp > 0 && m > 0 && Math.abs(mp - m) > 0.004;
  const nuevaParte = preguntaAjuste ? r2p(base * mp / m) : base;
  const submit = () => {
    setErr('');
    if (!fecha || fecha < minF || fecha > hoy) return setErr(`La fecha del pago debe estar entre el ${fCorta(minF + 'T12:00')} (día de la papeleta) y hoy.`);
    if (!(mp > 0)) return setErr('Escriba el monto pagado.');
    if (!quien) return setErr('Elija quién pagó.');
    if (preguntaAjuste && !ajustar) return setErr('Responda si la parte del conductor cambia en la misma proporción.');
    const pago = { fecha, monto: r2p(mp), quien, ...(op.trim() ? { op: op.trim() } : {}), ...(foto ? { foto } : {}), ...(preguntaAjuste ? { ajustar: ajustar === 'si' } : {}) };
    if (modo === 'corregir') { const a = rec.pagoEntidad || {}; if (['fecha', 'monto', 'quien', 'op', 'foto', 'ajustar'].every(k => JSON.stringify(a[k] ?? null) === JSON.stringify(pago[k] ?? null))) return setErr('No cambió ningún dato.'); if (motivo.trim().length < 4) return setErr('Escriba el motivo de la corrección.'); }
    onSave(pago, motivo.trim());
  };
  return (
    <Sheet title={`${modo === 'corregir' ? 'Corregir pago' : 'Pago a la entidad'} · ${rec.placa}`} onClose={onClose} icon={Banknote}>
      <div className="rounded-xl border-2 border-slate-200 p-3 text-sm"><p className="font-semibold">Papeleta del {fLarga(rec.fecha)}</p><p className="text-slate-700">{rec.entidad ? rec.entidad + ' · ' : ''}{rec.numero ? 'N.º ' + rec.numero + ' · ' : ''}{soles(rec.monto)} · {rec.descripcion}</p><p className="text-slate-600 mt-1">Responsable: <b>{rec.conductor || '—'}</b>{esCond ? ` · parte del conductor: ${soles(base)}` : ''}</p></div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Fecha del pago"><input type="date" value={fecha} min={minF} max={hoy} onChange={e => { setFecha(e.target.value); setErr(''); }} className={inputCls} /></Field>
        <Field label="Monto pagado (S/)"><input inputMode="decimal" value={monto} onChange={e => { setMonto(e.target.value.replace(/[^\d.]/g, '')); setErr(''); }} className={inputCls} /></Field>
      </div>
      <div className="space-y-2"><span className="block text-sm font-semibold text-slate-700">¿Quién pagó a la entidad?</span>
        <Opcion activo={quien === 'pajor'} onClick={() => { setQuien('pajor'); setErr(''); }} titulo="Pajor" sub={esCond && base > 0 ? `El conductor sigue debiendo su parte en Cobranzas` : 'La empresa pagó'} />
        <Opcion activo={quien === 'responsable'} onClick={() => { setQuien('responsable'); setErr(''); }} titulo={`${rec.conductor || 'El responsable'} (responsable)`} sub={esCond ? 'Pagó directo a la entidad: su deuda de esta papeleta se cierra; si pagó más de su parte, la diferencia queda a su favor' : 'Pagó directo a la entidad'} />
      </div>
      {preguntaAjuste && <div className="space-y-2 rounded-xl border-2 border-amber-300 bg-amber-50 p-3"><span className="block text-sm font-semibold text-amber-900">Se pagó {soles(mp)} y la papeleta era de {soles(m)}. ¿La parte del conductor cambia en la misma proporción?</span>
        <Opcion activo={ajustar === 'si'} onClick={() => { setAjustar('si'); setErr(''); }} titulo={`Sí: su parte pasa de ${soles(base)} a ${soles(nuevaParte)}`} />
        <Opcion activo={ajustar === 'no'} onClick={() => { setAjustar('no'); setErr(''); }} titulo={`No: su parte sigue en ${soles(base)}`} />
      </div>}
      <Field label="N.º de operación (opcional)"><input value={op} onChange={e => setOp(e.target.value)} className={inputCls} /></Field>
      <PhotoInput label="Foto del comprobante (opcional)" value={foto} onChange={setFoto} />
      {modo === 'corregir' && <MotivoField value={motivo} onChange={x => { setMotivo(x); setErr(''); }} opciones={['Monto mal escrito', 'Fecha equivocada', 'Pagó otra persona', 'Dato incorrecto']} />}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />{modo === 'corregir' ? 'Guardar corrección' : 'Guardar pago'}</Btn>
    </Sheet>
  );
}
function AnularPagoForm({ rec, onClose, onSave }) {
  const [motivo, setMotivo] = useState(''); const [err, setErr] = useState('');
  return (
    <Sheet title={`Anular pago · ${rec.placa}`} onClose={onClose} icon={Ban}>
      <div className="rounded-xl border-2 border-slate-200 p-3 text-sm"><p className="font-semibold">{papPagoTxt(rec)}</p><p className="text-slate-600 mt-1">La papeleta vuelve a «Pendiente de pago». El pago anulado queda guardado en el registro.</p></div>
      <MotivoField value={motivo} onChange={x => { setMotivo(x); setErr(''); }} opciones={['Registrado por error', 'Papeleta equivocada', 'El pago no se hizo']} />
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" variant="red" onClick={() => motivo.trim().length < 4 ? setErr('Escriba el motivo.') : onSave(motivo.trim())}><Ban className="w-5 h-5" />Anular pago</Btn>
    </Sheet>
  );
}

function AnularForm({ v, db, rec, onClose, onSave }) {
  const plan = useMemo(() => planAnular(v, db.records, rec), [v, db.records, rec]);
  const [motivo, setMotivo] = useState(''); const [err, setErr] = useState('');
  const [compOp, setCompOp] = useState('manual'); const [cKm, setCKm] = useState(''); const [cFecha, setCFecha] = useState('');
  const [docOp, setDocOp] = useState('manual'); const [dFecha, setDFecha] = useState('');
  const submit = () => {
    if (motivo.trim().length < 4) return setErr('Escriba el motivo de la anulación.');
    const elec = {};
    if (plan.comp && !plan.comp.origen) {
      if (compOp === 'manual') {
        const km = Number(cKm); if (!cKm || isNaN(km) || km <= 0) return setErr('Ingrese el KM del último cambio real de la pieza.');
        if (!cFecha) return setErr('Ingrese la fecha del último cambio real de la pieza.');
        elec.comp = { ...plan.comp.actual, ultimoKm: km, ultimaFecha: new Date(cFecha + 'T12:00').toISOString() };
      } else elec.comp = compOp === 'quitar' ? null : 'dejar';
    }
    if (plan.doc && !plan.doc.origen) {
      if (docOp === 'manual') { if (!dFecha) return setErr(`Ingrese el vencimiento real de ${plan.doc.nombre}.`); elec.doc = dFecha; }
      else elec.doc = 'dejar';
    }
    onSave(motivo.trim(), elec);
  };
  return (
    <Sheet title={`Anular registro · ${v.placa}`} onClose={onClose} icon={Ban}>
      <div className="rounded-xl border-2 border-slate-200 p-3 text-sm">
        <p className="font-semibold">{rec.tipo === 'mantenimiento' ? rec.pieza : TIPO_LABEL[rec.tipo]}</p>
        <p className="text-slate-700">{detalle(rec)}</p>
        <p className="text-xs text-slate-500">{fLarga(rec.fecha)}{rec.registradoPor ? ' · registró ' + aUsuario(rec.registradoPor) : ''}</p>
      </div>
      <p className="text-sm bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-700">El registro <b>no se borra</b>: queda tachado en el historial con el motivo, y deja de contar en cálculos, gastos y reportes.</p>
      <MotivoField value={motivo} onChange={v2 => { setMotivo(v2); setErr(''); }} opciones={MOTIVOS_ANULAR} />
      {(plan.comp || plan.doc || plan.kmActual !== v.kmActual) && <div className="space-y-3">
        <p className="font-semibold text-slate-800">Qué se corrige en el vehículo</p>
        {plan.comp && plan.comp.origen && <p className="text-sm bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-900"><b>{plan.comp.nombre}</b>: {plan.comp.valor ? <>vuelve a su {compUlt(plan.comp.valor)}.</> : 'se quita del plan de mantenimiento (no estaba antes de este registro).'}</p>}
        {plan.comp && !plan.comp.origen && <div className="space-y-2 bg-amber-50 border border-amber-300 rounded-lg p-3">
          <p className="text-sm text-amber-900">No hay un cambio anterior de <b>{plan.comp.nombre}</b> guardado en el sistema. ¿Qué hacemos con la pieza?</p>
          <Opcion activo={compOp === 'manual'} onClick={() => setCompOp('manual')} titulo="Indicar el último cambio real" sub="Si lo sabe (por ejemplo, de su cuaderno o Excel)" />
          {compOp === 'manual' && <div className="grid grid-cols-2 gap-2"><label className="text-xs font-semibold text-slate-600">KM del cambio<input inputMode="numeric" value={cKm} onChange={e => { setCKm(e.target.value.replace(/\D/g, '')); setErr(''); }} className={inputCls + ' mt-1'} /></label><label className="text-xs font-semibold text-slate-600">Fecha del cambio<input type="date" value={cFecha} max={dayKey(new Date())} onChange={e => { setCFecha(e.target.value); setErr(''); }} className={inputCls + ' mt-1'} /></label></div>}
          <Opcion activo={compOp === 'quitar'} onClick={() => setCompOp('quitar')} titulo="Quitar la pieza del plan" sub="Dejará de avisar cuándo toca el cambio" />
          <Opcion activo={compOp === 'dejar'} onClick={() => setCompOp('dejar')} titulo="Dejarla como está" sub={`Sigue con ${compUlt(plan.comp.actual)}`} />
        </div>}
        {plan.doc && plan.doc.origen && <p className="text-sm bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-900"><b>{plan.doc.nombre}</b>: {plan.doc.valor ? (plan.doc.valor === 'NA' ? 'vuelve a «No aplica».' : <>vuelve a vencer el {fCorta(plan.doc.valor + 'T12:00')}.</>) : 'queda sin fecha de vencimiento (no tenía antes de este registro).'}</p>}
        {plan.doc && !plan.doc.origen && <div className="space-y-2 bg-amber-50 border border-amber-300 rounded-lg p-3">
          <p className="text-sm text-amber-900">No hay un vencimiento anterior de <b>{plan.doc.nombre}</b> guardado en el sistema.</p>
          <Opcion activo={docOp === 'manual'} onClick={() => setDocOp('manual')} titulo="Indicar el vencimiento real" />
          {docOp === 'manual' && <input type="date" value={dFecha} onChange={e => { setDFecha(e.target.value); setErr(''); }} className={inputCls} />}
          <Opcion activo={docOp === 'dejar'} onClick={() => setDocOp('dejar')} titulo="Dejarlo como está" sub={`Vence el ${fCorta(plan.doc.actual + 'T12:00')}`} />
        </div>}
        {plan.kmActual !== v.kmActual && <p className="text-sm bg-sky-50 border border-sky-300 rounded-lg p-3 text-sky-900">El KM actual del vehículo pasa de <b>{fmt(v.kmActual)}</b> a <b>{fmt(plan.kmActual)} km</b> (el mayor de los registros que quedan).</p>}
      </div>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn variant="red" className="w-full text-lg" onClick={submit}><Ban className="w-6 h-6" />Anular registro</Btn>
    </Sheet>
  );
}

/* ---------- formularios ---------- */
function RevisionToggle({ value, onChange }) {
  return (
    <div><span className="block text-sm font-semibold text-slate-700 mb-2">Tipo de registro</span>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onChange(true)} className={`min-h-[60px] rounded-xl border-2 px-2 text-sm font-semibold text-left ${value ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>Revisión presencial<span className={`block text-xs font-normal ${value ? 'text-zinc-300' : 'text-slate-500'}`}>Cierra el periodo y calcula el límite</span></button>
        <button type="button" onClick={() => onChange(false)} className={`min-h-[60px] rounded-xl border-2 px-2 text-sm font-semibold text-left ${!value ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>Solo lectura de KM<span className={`block text-xs font-normal ${!value ? 'text-zinc-300' : 'text-slate-500'}`}>Seguimiento entre revisiones</span></button>
      </div>
    </div>
  );
}

/* ---------- Revisión completa (14 dic 2026): combustible, papeletas, limpieza y observaciones ---------- */
// Se guardan en el registro de la revisión como r.rv = { gasolina 0-4, gas 0-GAS_PUNTOS, montoComb, papeletas 'sin'|'tiene', limpInt, limpExt }; la observación va en r.nota.
const GAS_PUNTOS = 5;
const NIV_GASOLINA = ['Vacío', '1/4', '1/2', '3/4', 'Lleno'];
const LIMPIEZA = [['limpio', 'Limpio'], ['regular', 'Regular'], ['sucio', 'Sucio']];
const limpTxt = k => (LIMPIEZA.find(x => x[0] === k) || [, ''])[1];
const rvTexto = rv => !rv ? '' : [rv.gasolina != null ? 'gasolina ' + NIV_GASOLINA[rv.gasolina] : '', rv.gas != null ? `gas ${rv.gas}/${GAS_PUNTOS} puntos` : '', rv.montoComb != null ? 'combustible ' + soles(rv.montoComb) : '', rv.papeletas ? (rv.papeletas === 'tiene' ? 'TIENE papeletas' : 'sin papeletas') : '', rv.limpInt ? 'interior ' + limpTxt(rv.limpInt).toLowerCase() : '', rv.limpExt ? 'exterior ' + limpTxt(rv.limpExt).toLowerCase() : ''].filter(Boolean).join(' · ');
const usaGas = v => !(v.docs && v.docs.gas === 'NA');
function Opciones({ label, ops, value, onChange, cols, req, aria }) {
  return (
    <div role="group" aria-label={aria || label}><span className="block text-sm font-semibold text-slate-700 mb-1.5">{label}{req ? <span className="text-red-700"> *</span> : <span className="font-normal text-slate-500"> (opcional)</span>}</span>
      <div className={`grid gap-1.5 ${cols || 'grid-cols-5'}`}>{ops.map(([k, l, tono]) => { const on = value === k; return <button key={String(k)} type="button" aria-pressed={on} onClick={() => onChange(on && !req ? null : k)} className={`min-h-[48px] rounded-xl border-2 px-1 text-sm font-semibold ${on ? (tono === 'rojo' ? 'bg-red-700 border-red-700 text-white' : tono === 'ambar' ? 'bg-amber-500 border-amber-500 text-black' : tono === 'verde' ? 'bg-emerald-700 border-emerald-700 text-white' : 'bg-black border-black text-[#ecc35e]') : 'bg-white border-slate-300 text-slate-700'}`}>{l}</button>; })}</div>
    </div>
  );
}
function DetallesRevision({ v, records, rv, setRv, nota, setNota, toast, sinNota }) {
  const set = k => x => setRv({ ...rv, [k]: x });
  const pend = records.filter(r => r.placa === v.placa && papPendiente(r));
  return (
    <div className="space-y-4">
      <Opciones label="Nivel de gasolina" ops={NIV_GASOLINA.map((l, i) => [i, l, i <= 1 ? 'ambar' : null])} value={rv.gasolina ?? null} onChange={set('gasolina')} />
      {usaGas(v) && <Opciones label={`Gas (puntos de ${GAS_PUNTOS})`} cols="grid-cols-6" ops={Array.from({ length: GAS_PUNTOS + 1 }, (_, i) => [i, String(i), i <= 1 ? 'ambar' : null])} value={rv.gas ?? null} onChange={set('gas')} />}
      <Field label="Monto de combustible (opcional)" hint="Lo que el conductor gastó en combustible. Solo es un dato informativo: no suma como gasto de la empresa.">
        <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">S/</span><input inputMode="decimal" aria-label="Monto de combustible" value={rv.montoComb ?? ''} onChange={e => { const x = e.target.value.replace(/[^\d.]/g, ''); setRv({ ...rv, montoComb: x === '' ? null : x }); }} className={inputCls + ' pl-10'} placeholder="0.00" /></div>
      </Field>
      <div className="rounded-2xl border-2 border-slate-200 p-3 space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="font-display font-extrabold flex items-center gap-1.5"><Receipt className="w-4 h-4 text-[#a87a1c]" />Papeletas</p><p className="text-xs text-slate-500">Al tocar, la placa se copia sola para pegarla.</p></div>
        <div className="grid grid-cols-4 gap-2">{CONSULTA_PAPELETAS.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noopener" onClick={e => { copiarYa(v.placa).then(ok => ok && toast && toast(`Placa ${v.placa} copiada: péguela en ${n}`)); abrirConsulta(e, n, url); }} className="min-h-[48px] px-1 rounded-xl border-2 border-slate-300 bg-white font-bold text-sm inline-flex items-center justify-center gap-1 hover:border-[#c9962b]">{n}<ExternalLink className="hidden sm:block w-3.5 h-3.5 shrink-0 text-slate-400" /></a>)}</div>
        {pend.length > 0 && <div className="rounded-lg bg-red-50 border border-red-200 p-2 text-sm text-red-900"><p className="font-bold">Ya registradas y pendientes ({pend.length}):</p>{pend.map(r => <p key={r.id}>{r.entidad || 'Sin entidad'} · {soles(r.monto)} · {fCorta(r.fecha)}{r.responsable ? ' · ' + r.responsable.nombre : ''}</p>)}</div>}
        <Opciones label="Resultado de la consulta" cols="grid-cols-2" ops={[['sin', 'Sin papeletas nuevas', 'verde'], ['tiene', 'Tiene papeletas nuevas', 'rojo']]} value={rv.papeletas || null} onChange={set('papeletas')} aria="Papeletas" />
        {rv.papeletas === 'tiene' && <p className="text-sm text-red-800 font-semibold">Al guardar la revisión se abrirá el registro de la papeleta (entidad, monto y responsable).</p>}
      </div>
      <Opciones label="Limpieza interior" cols="grid-cols-3" ops={LIMPIEZA.map(([k, l]) => [k, l, k === 'sucio' ? 'rojo' : k === 'regular' ? 'ambar' : 'verde'])} value={rv.limpInt || null} onChange={set('limpInt')} />
      <Opciones label="Limpieza exterior" cols="grid-cols-3" ops={LIMPIEZA.map(([k, l]) => [k, l, k === 'sucio' ? 'rojo' : k === 'regular' ? 'ambar' : 'verde'])} value={rv.limpExt || null} onChange={set('limpExt')} />
      {!sinNota && <Field label="Observaciones (opcional)"><textarea rows={3} value={nota} onChange={e => setNota(e.target.value)} className={inputCls} placeholder="Ej. se le cambió una llanta (registrar luego en Mantenimiento), golpe en la puerta, etc." /></Field>}
    </div>
  );
}
const rvLimpio = rv => { const o = {}; if (rv.gasolina != null) o.gasolina = rv.gasolina; if (rv.gas != null) o.gas = rv.gas; if (rv.montoComb != null && rv.montoComb !== '' && !isNaN(Number(rv.montoComb))) o.montoComb = Number(rv.montoComb); if (rv.papeletas) o.papeletas = rv.papeletas; if (rv.limpInt) o.limpInt = rv.limpInt; if (rv.limpExt) o.limpExt = rv.limpExt; return o; };
// Avisos sobre el conductor actual (reglas por confirmar con Jefferson; 14 dic 2026)
const AVISO_REGLAS = { sucio: 3, gasolina: 3, km: 2, incidentes: 2, diasInc: 90 };
function avisosConductor(v, a) {
  if (!v.conductor) return [];
  const mio = r => norm(r.conductor || '') === norm(v.conductor);
  const revs = a.recs.filter(r => r.tipo === 'lectura' && r.revision !== false && r.rv && mio(r)).sort((x, y) => new Date(y.fecha) - new Date(x.fecha));
  const out = [];
  const conLimp = revs.filter(r => r.rv.limpInt || r.rv.limpExt).slice(0, AVISO_REGLAS.sucio);
  if (conLimp.length === AVISO_REGLAS.sucio && conLimp.every(r => r.rv.limpInt === 'sucio' || r.rv.limpExt === 'sucio')) out.push({ k: 'sucio', txt: `Carro sucio en las últimas ${AVISO_REGLAS.sucio} revisiones` });
  const conGas = revs.filter(r => r.rv.gasolina != null).slice(0, AVISO_REGLAS.gasolina);
  if (conGas.length === AVISO_REGLAS.gasolina && conGas.every(r => r.rv.gasolina <= 1)) out.push({ k: 'gasolina', txt: `Trae la gasolina baja (vacío o 1/4) en las últimas ${AVISO_REGLAS.gasolina} revisiones` });
  const per = a.periodos.filter(p => norm(p.conductor || '') === norm(v.conductor)).slice(-AVISO_REGLAS.km);
  if (per.length === AVISO_REGLAS.km && per.every(p => p.exceso > 0)) out.push({ k: 'km', txt: `Excedió el límite de KM en los últimos ${AVISO_REGLAS.km} periodos` });
  const desde = Date.now() - AVISO_REGLAS.diasInc * DAY;
  const inc = a.recs.filter(r => r.tipo === 'incidente' && new Date(r.fecha).getTime() >= desde && (mio(r) || (r.responsable && norm(r.responsable.nombre || '') === norm(v.conductor))));
  if (inc.length >= AVISO_REGLAS.incidentes) out.push({ k: 'inc', txt: `${inc.length} incidentes o choques en los últimos ${AVISO_REGLAS.diasInc} días` });
  return out;
}
function LecturaForm({ v, db, onClose, onSave, toast, rec }) {
  const [fecha, setFecha] = useState(toLocalInput(rec ? rec.fecha : Date.now())); const [km, setKm] = useState(rec ? String(rec.km) : ''); const [nota, setNota] = useState(rec ? rec.nota || '' : ''); const [foto, setFoto] = useState(rec ? rec.foto || null : null); const [rev, setRev] = useState(rec ? rec.revision !== false : true);
  const [err, setErr] = useState(''); const [confirm, setConfirm] = useState(null); const [rv, setRv] = useState(rec && rec.rv ? rec.rv : {}); const [motivo, setMotivo] = useState('');
  const recs = useMemo(() => rec ? db.records.filter(r => r.id !== rec.id) : db.records, [db.records, rec]);
  const t = new Date(fecha).getTime(); const kmN = Number(km);
  const val = km ? validarLectura(v.placa, recs, t, kmN) : null;
  const build = () => ({ id: uid(), tipo: 'lectura', placa: v.placa, conductor: rec ? rec.conductor : v.conductor, km: kmN, fecha: new Date(t).toISOString(), nota: nota.trim(), foto, revision: rev, ...(rev ? { rv: rvLimpio(rv) } : {}), ...(rec ? { corrigeA: rec.id } : {}) });
  const submit = () => {
    if (!km) return setErr('Ingrese el kilometraje.');
    if (isNaN(t)) return setErr('Fecha inválida.');
    if (val.error) return setErr(val.error);
    if (rec && sinCambios(rec, build())) return setErr('No cambió ningún dato.');
    if (rec && motivo.trim().length < 4) return setErr('Escriba el motivo de la corrección.');
    setErr('');
    if (val.aviso) return setConfirm(val.aviso);
    onSave(build(), motivo.trim());
  };
  return (
    <Sheet title={`${rec ? 'Corregir revisión / KM' : 'Revisión / KM'} · ${v.placa}`} onClose={onClose} icon={CalendarCheck}>
      {rec && <CorrigeCabecera rec={rec} />}
      <Field label="KM del odómetro" hint={`Último registrado: ${fmt(v.kmActual)} km`}>
        <input inputMode="numeric" autoFocus={!esTactil()} value={km} onChange={e => { setKm(e.target.value.replace(/\D/g, '')); setErr(''); }} className={inputCls + ' text-2xl font-display font-extrabold'} placeholder={String(v.kmActual)} />
      </Field>
      {val && val.error && <p className="text-red-700 font-semibold text-sm -mt-2">{val.error}</p>}
      {rev && val && !val.error && <div className="-mt-2"><InfoLimite placa={v.placa} records={recs} t={t} km={kmN} /></div>}
      {!rev && val && !val.error && val.prev && <p className="text-slate-700 text-sm -mt-2">{rev ? null : <>Recorrido desde el último KM registrado ({fmt(val.prev.km)} km, {fCorta(val.prev.t)}): <b>{fmt(kmN - val.prev.km)} km</b></>}{val.aviso && <span className="text-amber-700 font-semibold"> · se pedirá confirmación</span>}</p>}
      <FechaField value={fecha} onChange={setFecha} />
      <RevisionToggle value={rev} onChange={setRev} />
      {rev && v.diaRevision != null && v.diaRevision !== '' && !isNaN(t) && new Date(t).getDay() !== Number(v.diaRevision) && <p className="text-sm bg-amber-50 border border-amber-300 rounded-lg p-2 text-amber-900 -mt-2">Su día de revisión es <b>{DIAS_SEM[Number(v.diaRevision)].toLowerCase()}</b>; esta fecha es {DIAS_SEM[new Date(t).getDay()].toLowerCase()}. Se registrará como revisión fuera de día y el límite se calculará con los días reales.</p>}
      {rev ? <DetallesRevision v={v} records={recs} rv={rv} setRv={x => { setRv(x); setErr(''); }} nota={nota} setNota={setNota} toast={toast} />
        : <Field label="Nota (opcional)"><input value={nota} onChange={e => setNota(e.target.value)} className={inputCls} placeholder="Ej. dato enviado por el conductor por WhatsApp" /></Field>}
      <PhotoInput label="Foto del odómetro (opcional)" value={foto} onChange={setFoto} />
      {rec && <MotivoField value={motivo} onChange={m => { setMotivo(m); setErr(''); }} opciones={MOTIVOS_CORREGIR} />}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-6 h-6" />{rec ? 'Guardar corrección' : rev ? 'Guardar revisión' : 'Guardar lectura'}</Btn>
      {confirm && <ConfirmBox title="Recorrido inusual" text={`Se registran ${confirm}. ¿El dato es correcto?`} onNo={() => setConfirm(null)} onYes={() => { setConfirm(null); onSave(build(), motivo.trim()); }} />}
    </Sheet>
  );
}

function LecturaMasiva({ db, data, onClose, onSave, onSaveUno, toast }) {
  const [fecha, setFecha] = useState(toLocalInput(Date.now()));
  const [vals, setVals] = useState({}); const [err, setErr] = useState(''); const [confirm, setConfirm] = useState(null); const [rev, setRev] = useState(true);
  const t = new Date(fecha).getTime();
  // Unidades ya registradas ese día (revisión en modo revisión; cualquier KM en modo lectura): se pintan de verde
  const diaF = dayKey(t); const listas = new Set(db.records.filter(r => !r.anulado && r.tipo === 'lectura' && (!rev || r.revision !== false) && dayKey(r.fecha) === diaF).map(r => r.placa));
  const filas = data.map(({ v, a }) => { const km = vals[v.placa]; const val = km ? validarLectura(v.placa, db.records, t, Number(km)) : null; return { v, a, km, val, lista: listas.has(v.placa) }; });
  const llenas = filas.filter(f => f.km);
  // "+ Detalles" por placa (14 dic 2026): combustible, papeletas, limpieza y observaciones, solo en revisión presencial
  const [det, setDet] = useState({}); const [abiertos, setAbiertos] = useState({});
  const detDe = p => det[p] || { rv: {}, nota: '' };
  const conDet = p => { const d = det[p]; return !!d && (Object.keys(rvLimpio(d.rv)).length > 0 || !!d.nota.trim()); };
  // buscador con sugerencias: elige la unidad y salta a su casilla de KM; Enter en la casilla vuelve al buscador
  const [bq, setBq] = useState(''); const [bOpen, setBOpen] = useState(false); const [bIdx, setBIdx] = useState(0); const [marca, setMarca] = useState(null); const buscRef = useRef(null);
  const nb = norm(bq).replace(/[-\s]/g, '').trim();
  const bSug = !nb ? [] : data.map(({ v }) => { const pl = norm(v.placa).replace(/-/g, ''), co = norm(v.conductor || '').replace(/\s/g, ''); const p = pl.startsWith(nb) ? 0 : pl.includes(nb) ? 1 : co.includes(nb) || norm(v.conductor || '').split(/\s+/).some(w => w.startsWith(norm(bq).trim())) ? 2 : -1; return { v, p }; })
    .filter(x => x.p >= 0).sort((x, y) => x.p - y.p || x.v.placa.localeCompare(y.v.placa)).slice(0, 6).map(x => x.v);
  const irA = vv => { setBq(''); setBOpen(false); setBIdx(0); setMarca(vv.placa); const el = document.querySelector(`[data-km-placa="${vv.placa}"]`); if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } setTimeout(() => setMarca(m => m === vv.placa ? null : m), 2500); };
  const buildUno = f => ({ id: uid() + f.v.placa, tipo: 'lectura', placa: f.v.placa, conductor: f.v.conductor, km: Number(f.km), fecha: new Date(t).toISOString(), nota: rev && conDet(f.v.placa) ? detDe(f.v.placa).nota.trim() : '', foto: null, revision: rev, ...(rev && conDet(f.v.placa) ? { rv: rvLimpio(detDe(f.v.placa).rv) } : {}) });
  const build = () => llenas.map(buildUno);
  // Guardar una sola unidad (14 dic 2026): para registrar al momento, vehículo por vehículo
  const [hechas, setHechas] = useState([]); const [papPend, setPapPend] = useState([]); const [errFila, setErrFila] = useState({});
  const guardarUnoYa = f => {
    const rec = buildUno(f); onSaveUno(rec);
    setVals(x => { const y = { ...x }; delete y[f.v.placa]; return y; }); setDet(x => { const y = { ...x }; delete y[f.v.placa]; return y; }); setAbiertos(x => ({ ...x, [f.v.placa]: false }));
    setHechas(x => [...x, f.v.placa]); if (rec.rv && rec.rv.papeletas === 'tiene') setPapPend(x => [...x, f.v.placa]);
    toast && toast(`${f.v.placa}: ${rev ? 'revisión' : 'lectura'} guardada`);
  };
  const guardarUno = placa => {
    const f = filas.find(x => x.v.placa === placa); const e = m => setErrFila(x => ({ ...x, [placa]: m }));
    if (isNaN(t)) return e('Fecha inválida.');
    if (!f.km) return e('Escriba el KM.');
    if (f.val.error) return e(f.val.error);
    e('');
    if (f.val.aviso) return setConfirm({ uno: f, txt: [`${placa}: ${f.val.aviso}`] });
    guardarUnoYa(f);
  };
  const cerrar = () => onClose(papPend);
  const submit = () => {
    if (isNaN(t)) return setErr('Fecha inválida.');
    if (rev) { const sinKm = filas.filter(f => !f.km && conDet(f.v.placa)); if (sinKm.length) return setErr('Tienen detalles pero falta el KM: ' + sinKm.map(f => f.v.placa).join(', ')); }
    if (!llenas.length) return setErr('Ingrese al menos un kilometraje.');
    const malos = llenas.filter(f => f.val.error);
    if (malos.length) return setErr('Corrija: ' + malos.map(f => f.v.placa).join(', '));
    if (rev) {
      const sinKm = filas.filter(f => !f.km && conDet(f.v.placa)); if (sinKm.length) return setErr('Tienen detalles pero falta el KM: ' + sinKm.map(f => f.v.placa).join(', '));
    }
    setErr('');
    const avisos = llenas.filter(f => f.val.aviso);
    if (avisos.length) return setConfirm(avisos.map(f => `${f.v.placa}: ${f.val.aviso}`));
    onSave(build(), papPend);
  };
  return (
    <Sheet title="Revisiones / KM de la flota" onClose={cerrar} icon={ListChecks}>
      <FechaField value={fecha} onChange={setFecha} label="Fecha y hora" />
      <RevisionToggle value={rev} onChange={setRev} />
      <p className="text-sm text-slate-600">Deje vacío lo que no tenga hoy; solo se guardan las placas con dato.</p>
      <div className="relative">
        <div className="relative"><Search className="w-5 h-5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input ref={buscRef} autoFocus={!esTactil()} value={bq} data-buscador="km" autoComplete="off" role="combobox" aria-expanded={bOpen && bSug.length > 0} aria-label="Buscar unidad" placeholder="Buscar placa o conductor…" className={inputCls + ' pl-10 pr-10'}
            onChange={e => { setBq(e.target.value); setBOpen(true); setBIdx(0); }} onFocus={() => setBOpen(true)} onBlur={e => { const el = e.target; setTimeout(() => { if (document.activeElement !== el) setBOpen(false); }, 150); }}
            onKeyDown={e => { const n = bSug.length; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (bOpen && n) setBOpen(false); else if (bq) setBq(''); else e.target.blur(); return; } if (!n) return; if (e.key === 'ArrowDown') { e.preventDefault(); setBOpen(true); setBIdx((bIdx + 1) % n); } if (e.key === 'ArrowUp') { e.preventDefault(); setBOpen(true); setBIdx((bIdx - 1 + n) % n); } if (e.key === 'Enter') { e.preventDefault(); irA(bSug[Math.min(bIdx, n - 1)]); } }} />
          {bq ? <button type="button" onClick={() => setBq('')} aria-label="Limpiar búsqueda" className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center"><X className="w-5 h-5 text-slate-500" /></button> : <kbd className="kh absolute right-3 top-1/2 -translate-y-1/2" title="Atajo: / o Ctrl + K">/</kbd>}
        </div>
        {bOpen && bSug.length > 0 && <ul role="listbox" className="absolute z-30 left-0 right-0 mt-1 bg-white rounded-xl border-2 border-black shadow-xl overflow-hidden">
          {bSug.map((vv, i) => <li key={vv.placa} role="option" aria-selected={i === bIdx}><button type="button" onMouseDown={e => e.preventDefault()} onMouseEnter={() => setBIdx(i)} onClick={() => irA(vv)} className={`w-full text-left px-3 py-2 min-h-[48px] flex items-center gap-2 border-b border-slate-100 ${i === bIdx ? 'bg-[#fbf3df]' : ''}`}><Plate placa={vv.placa} /><span className="text-sm text-slate-600 truncate">{vv.conductor || 'Sin conductor'} · último {fmt(vv.kmActual)} km{vals[vv.placa] ? ' · ya escribió ' + fmt(Number(vals[vv.placa])) : ''}</span></button></li>)}
        </ul>}
        {bOpen && nb && bSug.length === 0 && <p className="absolute z-30 left-0 right-0 mt-1 bg-white rounded-xl border-2 border-slate-300 px-3 py-2 text-sm text-slate-600">Ninguna unidad coincide.</p>}
        <p className="text-xs text-slate-500 mt-1">Escriba placa o conductor, elija con ↑ ↓ y Enter: el cursor salta a su casilla de KM. Al pulsar Enter en la casilla vuelve aquí.</p>
      </div>
      <div className="space-y-2">
        {filas.map(({ v, a, km, val, lista }) => (
          <div key={v.placa} data-lista={lista ? '1' : undefined} className={`fila-rev rounded-xl border-2 p-2 ${marca === v.placa ? 'ring-4 ring-[#ecc35e]' : ''} ${val && val.error ? 'border-red-400 bg-red-50' : val && val.aviso ? 'border-amber-400 bg-amber-50' : lista ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex-1 min-w-0"><div className="flex flex-wrap items-center gap-1.5"><Plate placa={v.placa} />{lista && <span className="text-[11px] font-bold bg-emerald-600 text-white rounded px-1.5 py-0.5">✓ {rev ? 'Revisada' : 'KM anotado'} {diaF === dayKey(Date.now()) ? 'hoy' : 'ese día'}</span>}{a.tocaHoy && !lista && <span className="text-[11px] font-bold bg-amber-100 text-amber-900 rounded px-1.5 py-0.5">Le toca hoy</span>}{a.diasDesdeRev > 7 && !lista && <span className="text-[11px] font-bold bg-red-100 text-red-800 rounded px-1.5 py-0.5">Atrasada</span>}</div><p className="text-xs text-slate-600 mt-1">{v.conductor}{v.conductor ? ' · ' : ''}{rev ? (a.ultimaRev ? <>{corteTxt(a.ultimaRev) === 'revisión' ? 'última revisión' : corteTxt(a.ultimaRev)} {fmt(a.ultimaRev.km)} km · {haceTxt(a.diasDesdeRev)}</> : 'sin revisiones') : <>último KM {fmt(v.kmActual)} · revisión {haceTxt(a.diasDesdeRev)}</>}</p></div>
              <input inputMode="numeric" aria-label={'KM ' + v.placa} data-km-placa={v.placa} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); setMarca(null); buscRef.current && buscRef.current.focus(); } }} value={km || ''} onChange={e => setVals({ ...vals, [v.placa]: e.target.value.replace(/\D/g, '') })} className={inputCls + ' sm:w-40 text-lg font-display font-extrabold text-right'} placeholder={String(v.kmActual)} />
            </div>
            {val && val.error && <p className="text-xs text-red-700 font-semibold mt-1">{val.error}</p>}
            {val && !val.error && (rev ? <InfoLimite chico placa={v.placa} records={db.records} t={t} km={Number(km)} /> : val.prev && <p className="text-xs text-slate-600 mt-1">+{fmt(Number(km) - val.prev.km)} km desde el último KM registrado ({fmt(val.prev.km)} km, {fCorta(val.prev.t)})</p>)}{val && !val.error && val.aviso && <p className="text-xs text-amber-700 font-semibold">Recorrido inusual: se pedirá confirmación</p>}
            {rev && <button type="button" aria-expanded={!!abiertos[v.placa]} onClick={() => setAbiertos({ ...abiertos, [v.placa]: !abiertos[v.placa] })} className="mt-1 min-h-[40px] text-sm font-semibold text-[#a87a1c]">{abiertos[v.placa] ? '− Ocultar detalles' : conDet(v.placa) ? '+ Detalles (con datos: ' + (rvTexto(rvLimpio(detDe(v.placa).rv)) || 'observación') + ')' : '+ Detalles (combustible, papeletas, limpieza)'}</button>}
            {(() => { const av = avisosConductor(v, a); return av.length > 0 && <div className="mt-1 rounded-lg bg-amber-50 border border-amber-300 px-2 py-1 text-xs text-amber-900"><b>Avisos de {v.conductor}:</b> {av.map(x => x.txt).join(' · ')}</div>; })()}
            {rev && abiertos[v.placa] && <div className="mt-2 pt-3 border-t border-slate-200"><DetallesRevision v={v} records={db.records} rv={detDe(v.placa).rv} setRv={x => { setDet({ ...det, [v.placa]: { ...detDe(v.placa), rv: x } }); setErr(''); }} nota={detDe(v.placa).nota} setNota={x => setDet({ ...det, [v.placa]: { ...detDe(v.placa), nota: x } })} toast={toast} /></div>}
            {errFila[v.placa] && <p className="text-xs text-red-700 font-semibold mt-1">{errFila[v.placa]}</p>}
            {(km || conDet(v.placa)) ? <Btn variant="green" className="w-full mt-2" onClick={() => guardarUno(v.placa)}><Check className="w-5 h-5" />Guardar {rev ? 'revisión' : 'lectura'} de {v.placa}</Btn>
              : hechas.includes(v.placa) && <p className="text-xs font-semibold text-emerald-700 mt-1">✓ Guardada hace un momento</p>}
          </div>
        ))}
      </div>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-6 h-6" />Guardar {llenas.length || ''} {rev ? 'revisi' + (llenas.length === 1 ? 'ón' : 'ones') : 'lectura' + (llenas.length === 1 ? '' : 's')}</Btn>
      {confirm && <ConfirmBox title={confirm.uno ? 'Recorrido inusual' : 'Recorridos inusuales'} text={<ul className="list-disc pl-5 text-sm">{(confirm.uno ? confirm.txt : confirm).map(c => <li key={c}>{c}</li>)}</ul>} onNo={() => setConfirm(null)} onYes={() => { const c = confirm; setConfirm(null); if (c.uno) guardarUnoYa(c.uno); else onSave(build(), papPend); }} />}
    </Sheet>
  );
}

const SINONIMOS = { aceite: ['aceite', 'lubricante', 'filtro de aceite', 'cambio de aceite'], bujias: ['bujia'], filtroAire: ['filtro de aire', 'filtro aire'], refrigerante: ['refrigerante', 'anticongelante', 'coolant', 'radiador'], correa: ['correa', 'faja', 'distribucion'], frenos: ['pastilla', 'zapata', 'freno'], discos: ['disco de freno', 'discos', 'rectificado'], liquidoFrenos: ['liquido de freno'], llanta: ['llanta', 'neumatico', 'jebe'], rotacion: ['rotacion'], parche: ['parche', 'pinchazo', 'vulcaniz'], alineacion: ['alineacion', 'balanceo', 'alinear', 'balancear'], amortiguadores: ['amortiguador'], terminales: ['terminal', 'rotula'], bateria: ['bateria'], luces: ['foco', 'luces', 'faro', 'luz '], alternador: ['alternador'], embrague: ['embrague', 'clutch', 'croche'], aceiteCaja: ['aceite de caja', 'aceite caja'], gasMant: ['kit de gas', 'glp', 'gnv', 'reductor'], gasFiltro: ['filtro de gas'], soat: ['soat'], citv: ['revision tecnica', 'citv', 'itv'], gas: ['revision de gas', 'revision anual de gas'], cilindro: ['cilindro'], planchado: ['planchado', 'pintura', 'abolladura'], auxilio: ['grua', 'auxilio'] };
/* Busca si lo que se escribió como "Otro" ya existe en las listas o en esta unidad */
const buscarParecidos = (texto, v) => {
  const n = ' ' + norm(texto).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  if (n.trim().length < 3) return [];
  const out = [];
  Object.entries(CATEGORIAS).forEach(([cat, ops]) => ops.forEach(([key, label]) => {
    if (key === 'otro') return;
    const l = norm(label).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const pal = (SINONIMOS[key] || []).filter(s => n.includes(s.trim().length > 4 ? s : ' ' + s.trim()));
    const pal2 = l.split(' ').filter(w => w.length >= 5 && !['cambio', 'reparacion', 'mantenimiento', 'revision', 'sistema', 'nuevo'].includes(w) && n.includes(' ' + w));
    const peso = n.trim() === l ? 100 : Math.max(0, ...pal.map(s => s.length + 10), ...pal2.map(w => w.length));
    if (peso > 0) out.push({ tipo: 'lista', cat, key, label, peso });
  }));
  Object.entries((v && v.componentes) || {}).forEach(([key, c]) => {
    if (!key.startsWith('custom_')) return;
    const a = norm(c.nombre).trim(), b = n.trim();
    if (a === b) return;
    if (a.includes(b) || b.includes(a) || a.split(' ').some(w => w.length >= 5 && b.includes(w))) out.push({ tipo: 'unidad', key, label: c.nombre, peso: 50 });
  });
  return out.sort((x, y) => y.peso - x.peso).slice(0, 3);
};
// Tipo de costo de un mantenimiento (11 dic 2026, pedido del Sr. Oscar)
const COSTO_TIPOS = [['producto', 'Producto / repuesto'], ['servicio', 'Servicio (mano de obra)'], ['ambos', 'Ambos (producto y servicio)'], ['sin', 'Sin costo / no especificado']];
// 15 dic 2026: trabajos SIN frecuencia (no están en el semáforo) a la vista en la ficha, con su detalle, sin ir al historial
const OTROS_MAX = 6;
function OtrosTrabajos({ v, a, onVerTodos }) {
  // misma fecha y hora: el registrado después va primero
  const lista = a.recs.map((r, i) => [r, i]).filter(([r]) => r.tipo === 'mantenimiento' && !r.piezaKey && !r.docKey).sort((x, y) => (new Date(y[0].fecha) - new Date(x[0].fecha)) || (y[1] - x[1])).map(x => x[0]);
  if (!lista.length) return null;
  const ver = lista.slice(0, OTROS_MAX);
  const montos = r => { const p = ['producto', 'ambos'].includes(r.costoTipo) ? Number(r.costoProducto) || 0 : null, sv = ['servicio', 'ambos'].includes(r.costoTipo) ? Number(r.costoServicio) || 0 : null;
    if (r.costoTipo === 'sin') return 'Sin costo / no especificado';
    return [soles(r.costo), p != null && sv != null ? `producto ${soles(p)} · servicio ${soles(sv)}` : p != null ? 'producto' : sv != null ? 'servicio' : ''].filter(Boolean).join(' · '); };
  return (
    <section aria-label="Otros trabajos">
      <h3 className="font-display font-extrabold text-lg mb-1 flex items-center gap-2"><Wrench className="w-5 h-5 text-[#a87a1c]" />Otros trabajos <span className="text-sm font-normal text-slate-500">sin frecuencia</span></h3>
      <p className="text-xs text-slate-600 mb-2">Trabajos que no tienen control de cambio (no salen en el semáforo). Los más recientes primero.</p>
      <div className="rounded-2xl border-2 border-slate-200 bg-white divide-y divide-slate-200">
        {ver.map(r => { const hace = typeof r.km === 'number' && r.km > 0 && v.kmActual >= r.km ? v.kmActual - r.km : null; const det = (r.descripcion || '').trim(); const extra = det && norm(det) !== norm(r.pieza || '') ? (det.startsWith(r.pieza || '\u0000') ? det.slice((r.pieza || '').length).replace(/^[\s\n:·-]+/, '') : det) : '';
          return (
            <div key={r.id} className="p-3" data-otro-trabajo={r.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"><p className="font-bold">{r.pieza || 'Sin detalle'}{r.posicion ? ` (${r.posicion})` : ''}</p><p className="text-sm font-semibold nowrap">{montos(r)}</p></div>
              {extra && <p className="text-sm text-slate-700 whitespace-pre-line">{extra}</p>}
              <p className="text-xs text-slate-600 mt-0.5">{fCorta(r.fecha)}{typeof r.km === 'number' && r.km > 0 ? ` · ${fmt(r.km)} km` : ''}{hace != null ? ` (hace ${fmt(hace)} km)` : ''}{r.categoria ? ' · ' + r.categoria : ''}{r.taller ? ' · ' + r.taller : ''}{r.estado && !['registrado', 'aprobado'].includes(r.estado) ? ' · ' + r.estado : ''}{regTxt(r)}</p>
            </div>
          ); })}
      </div>
      {lista.length > OTROS_MAX && <button type="button" onClick={onVerTodos} className="mt-2 min-h-[44px] text-sm font-semibold text-[#a87a1c]">Ver todos ({lista.length}) en el Historial</button>}
    </section>
  );
}
const costoTipoTxt = r => r.costoTipo ? (COSTO_TIPOS.find(x => x[0] === r.costoTipo) || [, ''])[1] : 'Sin desglose';
function MantForm({ v, onClose, onSave, rec }) {
  const cats = Object.keys(CATEGORIAS);
  const [cat, setCat] = useState(rec && CATEGORIAS[rec.categoria] ? rec.categoria : cats[0]);
  const [pos, setPos] = useState(rec && rec.posicion ? String(rec.posicion).split(',').map(x => x.trim()).filter(Boolean) : []); const [km, setKm] = useState(String(rec ? rec.km : v.kmActual)); const [taller, setTaller] = useState(rec ? rec.taller || '' : '');
  const [foto, setFoto] = useState(rec ? rec.foto || null : null); const [solicitar, setSolicitar] = useState(rec ? rec.estado === 'pendiente' : false); const [desc, setDesc] = useState(rec ? rec.descripcion || (rec.piezaKey ? '' : rec.pieza || '') : '');
  const [fecha, setFecha] = useState(toLocalInput(rec ? rec.fecha : Date.now())); const [motivo, setMotivo] = useState('');
  const numTxt = x => x == null || x === '' ? '' : String(x);
  const [costoTipo, setCostoTipo] = useState(rec ? rec.costoTipo || '' : ''); const [cProd, setCProd] = useState(rec ? numTxt(rec.costoProducto) : ''); const [cServ, setCServ] = useState(rec ? numTxt(rec.costoServicio) : '');
  const [aplica, setAplica] = useState(rec ? !!rec.piezaKey : null); /* 15 dic 2026: se elige Sí o No al inicio (null = sin elegir) */ const [ctrl, setCtrl] = useState(rec && rec.piezaKey ? rec.piezaKey : ''); const [ctrlNuevo, setCtrlNuevo] = useState('');
  const [preg, setPreg] = useState(false); // 15 dic 2026: al guardar sin "Aplica frecuencia" un trabajo que parece de un control, se pregunta
  const freqDe = p => { const e = v.componentes && v.componentes[p]; return String(e ? (e.frecuencia || '') : (COMP_DEF.find(c => c.key === p) || {}).frecuencia || ''); };
  const tDe = p => { const e = v.componentes && v.componentes[p]; return e && e.tiempo ? e.tiempo : { n: '', u: 'meses' }; };
  const [freq, setFreq] = useState(rec && rec.piezaKey ? numTxt(rec.frecuencia != null ? rec.frecuencia : freqDe(rec.piezaKey)) : ''); const [tN, setTN] = useState(rec && rec.piezaKey ? numTxt((rec.tiempo || tDe(rec.piezaKey)).n) : ''); const [tU, setTU] = useState(rec && rec.piezaKey ? (rec.tiempo || tDe(rec.piezaKey)).u || 'meses' : 'meses');
  const [err, setErr] = useState('');
  // controles que se pueden reiniciar: los de esta unidad y las piezas de la lista de esta categoría (sin documentos)
  const propios = Object.entries(v.componentes || {}).map(([k, c]) => [k, c.nombre || k]);
  const deCat = CATEGORIAS[cat].filter(([k]) => k !== 'otro' && !DOC_KEYS.includes(k) && !(v.componentes || {})[k]);
  const nombreCtrl = k => { const c = (v.componentes || {})[k]; if (c) return c.nombre || k; const e = Object.values(CATEGORIAS).flat().find(x => x[0] === k); return e ? e[1] : k; };
  const elegirCtrl = k => { setCtrl(k); setErr(''); if (k && k !== 'nuevo') { setFreq(freqDe(k)); const t = tDe(k); setTN(String(t.n || '')); setTU(t.u || 'meses'); } else { setFreq(''); setTN(''); setTU('meses'); } };
  const existente = ctrl && ctrl !== 'nuevo' && v.componentes && v.componentes[ctrl];
  const n2 = x => Math.round((Number(x) || 0) * 100) / 100;
  const viejoSinDesglose = !!(rec && !rec.costoTipo); // registro antiguo sin tipo de costo: si no se toca, conserva su costo
  const total = viejoSinDesglose && !costoTipo ? n2(rec.costo) : n2((costoTipo === 'producto' || costoTipo === 'ambos' ? n2(cProd) : 0) + (costoTipo === 'servicio' || costoTipo === 'ambos' ? n2(cServ) : 0));
  // si el detalle se parece a un control de la unidad, se avisa para no dejar su contador sin reiniciar
  const sug = aplica === false ? buscarParecidos(desc.split('\n')[0], v).filter(s => s.tipo !== 'lista' || !DOC_KEYS.includes(s.key)).slice(0, 2) : [];
  const changeCat = c => { setCat(c); setPos([]); if (ctrl && ctrl !== 'nuevo' && !(v.componentes || {})[ctrl]) elegirCtrl(''); };
  const submit = sinReiniciar => {
    const kmN = Number(km); const t = new Date(fecha).getTime(); const det = desc.trim();
    if (aplica == null) return setErr('Indique si aplica frecuencia (Sí o No).');
    if (!det && !aplica) return setErr('Escriba el detalle: qué se hizo o qué pieza se cambió.');
    if (isNaN(t) || t > Date.now() + 5 * 60000) return setErr('Fecha inválida.');
    if (!km || kmN <= 0) return setErr('Ingrese el KM del servicio.');
    if (kmN > v.kmActual + 1000) return setErr('El KM del servicio es muy superior al KM actual. Revise.');
    if (cat === 'Llantas' && pos.length === 0) return setErr('Seleccione la posición de la llanta.');
    if (!costoTipo && !viejoSinDesglose) return setErr('Elija si el costo es del producto, del servicio o de ambos.');
    if ((costoTipo === 'producto' || costoTipo === 'ambos') && (cProd === '' || isNaN(Number(cProd)))) return setErr('Ingrese el costo del producto o repuesto (0 si no tuvo costo).');
    if ((costoTipo === 'servicio' || costoTipo === 'ambos') && (cServ === '' || isNaN(Number(cServ)))) return setErr('Ingrese el costo del servicio (0 si no tuvo costo).');
    if (rec && motivo.trim().length < 4) return setErr('Escriba el motivo de la corrección.');
    if (aplica === false && sug.length && sinReiniciar !== true) { setPreg(true); setErr(''); return; }
    let key = null, nombre = det.split('\n')[0].trim().slice(0, 80);
    if (aplica) {
      if (!ctrl) return setErr('Elija qué control reinicia este trabajo.');
      if (ctrl === 'nuevo' && !ctrlNuevo.trim()) return setErr('Escriba el nombre del control nuevo.');
      if (!(Number(freq) > 0) && !(Number(tN) > 0)) return setErr('Indique cada cuántos km o cada cuánto tiempo.');
      key = ctrl === 'nuevo' ? 'custom_' + norm(ctrlNuevo.trim()).replace(/[^a-z0-9]+/g, '_') : ctrl;
      nombre = ctrl === 'nuevo' ? ctrlNuevo.trim() : nombreCtrl(ctrl);
    }
    const nuevo = ({ id: uid(), tipo: 'mantenimiento', placa: v.placa, conductor: v.conductor, fecha: new Date(t).toISOString(), km: kmN, categoria: cat, pieza: nombre, piezaKey: key, posicion: cat === 'Llantas' ? pos.join(', ') : '', costo: total, costoTipo, costoProducto: ['producto', 'ambos'].includes(costoTipo) ? n2(cProd) : null, costoServicio: ['servicio', 'ambos'].includes(costoTipo) ? n2(cServ) : null, taller, foto, frecuencia: aplica && Number(freq) > 0 ? Number(freq) : null, tiempo: aplica && Number(tN) > 0 ? { n: Number(tN), u: tU } : null, docKey: null, docFecha: null, descripcion: aplica ? (norm(det) !== norm(nombre) ? det : '') : det !== nombre ? det : '', estado: solicitar ? 'pendiente' : 'registrado' });
    if (rec) {
      // la corrección conserva conductor y estado de aprobación del original
      Object.assign(nuevo, { conductor: rec.conductor, estado: rec.estado || 'registrado', corrigeA: rec.id }, rec.resueltoEn ? { resueltoEn: rec.resueltoEn, resueltoPor: rec.resueltoPor } : {});
      if (sinCambios(rec, nuevo)) return setErr('No cambió ningún dato.');
    }
    onSave(nuevo, motivo.trim());
  };
  const costoIn = (label, val, set, aria) => <Field label={label}><input aria-label={aria} inputMode="decimal" value={val} onChange={e => { set(e.target.value.replace(/[^\d.]/g, '')); setErr(''); }} className={inputCls} placeholder="0.00" /></Field>;
  return (
    <Sheet title={`${rec ? 'Corregir mantenimiento' : 'Mantenimiento'} · ${v.placa}`} onClose={onClose} icon={Wrench}>
      {rec && <CorrigeCabecera rec={rec} />}
      <div>
        <span className="block text-sm font-semibold text-slate-700 mb-2">Categoría</span>
        <div className="grid grid-cols-2 gap-2">{cats.map(c => { const I = CAT_ICON[c] || Wrench; return <button key={c} type="button" onClick={() => changeCat(c)} className={`min-h-[56px] rounded-xl px-2 text-sm font-semibold border-2 text-left flex items-center gap-2 ${cat === c ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}><I className={`w-5 h-5 shrink-0 ${cat === c ? '' : 'text-[#a87a1c]'}`} /><span className="min-w-0 leading-tight">{c.replace(/\//g, '/​')}</span></button>; })}</div>
        {cat === 'Documentos/Carrocería/Auxilio' && <p className="text-xs text-slate-500 mt-1">Para renovar SOAT, revisión técnica, gas o cilindro use el botón "Actualizar" de cada documento en la ficha.</p>}
      </div>
      <div role="group" aria-label="¿Aplica frecuencia?" className={`rounded-xl border-2 p-3 ${aplica == null ? 'border-[#c9962b] bg-[#fbf3df]' : 'border-slate-200'}`}>
        <p className="font-bold">¿Aplica frecuencia?</p>
        <p className="text-sm text-slate-600">Sí: la pieza o trabajo se repite cada cierto km o tiempo (aceite, bujías, frenos…) y sale en el semáforo. No: trabajo suelto.</p>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <button type="button" aria-pressed={aplica === true} onClick={() => { setAplica(true); setErr(''); setPreg(false); }} className={`min-h-[52px] rounded-xl border-2 font-semibold ${aplica === true ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>Sí, aplica</button>
          <button type="button" aria-pressed={aplica === false} onClick={() => { setAplica(false); setErr(''); elegirCtrl(''); }} className={`min-h-[52px] rounded-xl border-2 font-semibold ${aplica === false ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>No aplica</button>
        </div>
      </div>
      {aplica && <div className="space-y-3 rounded-xl border-2 border-slate-200 p-3">
        <Field label="¿Qué control reinicia?">
          <select aria-label="Control que reinicia" value={ctrl} onChange={e => elegirCtrl(e.target.value)} className={inputCls}>
            <option value="">Elija…</option>
            {propios.length > 0 && <optgroup label={`Controles de ${v.placa}`}>{propios.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</optgroup>}
            {deCat.length > 0 && <optgroup label={`Otras piezas de ${cat}`}>{deCat.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</optgroup>}
            {ctrl && ctrl !== 'nuevo' && !propios.some(x => x[0] === ctrl) && !deCat.some(x => x[0] === ctrl) && <option value={ctrl}>{nombreCtrl(ctrl)}</option>}
            <option value="nuevo">Nuevo control (escribir nombre)</option>
          </select>
        </Field>
        {ctrl === 'nuevo' && <Field label="Nombre del control nuevo"><input value={ctrlNuevo} onChange={e => setCtrlNuevo(e.target.value)} className={inputCls} placeholder="Ej.: Limpieza de inyectores" /></Field>}
        {ctrl && <div>
          <span className="block text-sm font-semibold text-slate-700 mb-1">Frecuencia para {v.placa} · lo que ocurra primero</span>
          <div className="grid grid-cols-[1fr_auto_1fr_auto] items-center gap-2">
            <input aria-label="Cada cuántos km" inputMode="numeric" value={freq} onChange={e => setFreq(e.target.value.replace(/\D/g, ''))} className={inputCls} placeholder="Ej. 5000" />
            <span className="text-sm font-semibold text-slate-600">km o</span>
            <input aria-label="Cada cuánto tiempo" inputMode="numeric" value={tN} onChange={e => setTN(e.target.value.replace(/\D/g, '').slice(0, 4))} className={inputCls} placeholder="Ej. 6" />
            <select aria-label="Unidad de tiempo" value={tU} onChange={e => setTU(e.target.value)} className={inputCls + ' w-auto'}><option value="meses">meses</option><option value="dias">días</option></select>
          </div>
          <p className="text-xs text-slate-500 mt-1">{existente ? `Regla actual: ${[existente.frecuencia ? 'cada ' + fmt(existente.frecuencia) + ' km' : '', existente.tiempo ? tiempoTxt(existente.tiempo) : ''].filter(Boolean).join(' o ')}. Al guardar, el contador vuelve a empezar desde este servicio.` : 'Puede usar solo km, solo tiempo o ambos.'}</p>
        </div>}
      </div>}
      <Field label={aplica ? 'Detalle (opcional)' : 'Detalle (qué se hizo)'} hint={aplica ? 'Marca, medida u otro dato. Si lo deja vacío se usa el nombre del control.' : 'La primera línea es el nombre que se verá en el historial.'}><textarea aria-label="Detalle" value={desc} onChange={e => { setDesc(e.target.value); setErr(''); setPreg(false); }} rows={3} className={inputCls + ' py-2'} placeholder="Ej.: Cambio de bujías (4) marca NGK" /></Field>
      {sug.length > 0 && (
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-amber-950" role="status">
          <p className="font-bold flex items-center gap-2"><AlertTriangle className="w-5 h-5 shrink-0" />¿Este trabajo tiene control de frecuencia?</p>
          <p className="text-sm mt-0.5">Si es el mismo trabajo, márquelo para que su contador vuelva a empezar desde hoy.</p>
          <div className="mt-2 space-y-1.5">{sug.map(s => (
            <button key={s.tipo + s.key} type="button" onClick={() => { setAplica(true); if (s.tipo === 'lista' && !(v.componentes || {})[s.key]) setCat(s.cat); elegirCtrl(s.key); }} className="w-full min-h-[44px] px-3 rounded-lg bg-white border-2 border-amber-300 text-left text-sm flex items-center gap-2">
              <span className="flex-1"><b>{s.label}</b> <span className="text-slate-600">· {(v.componentes || {})[s.key] ? 'control de ' + v.placa : s.cat}</span></span><span className="font-semibold text-[#a87a1c] shrink-0">Sí, reiniciar</span>
            </button>))}</div>
        </div>)}
      {cat === 'Llantas' && (
        <div><span className="block text-sm font-semibold text-slate-700 mb-2">Posición</span>
          <div className="flex flex-wrap gap-2">{POSICIONES.map(p => <button key={p} type="button" onClick={() => setPos(pos.includes(p) ? pos.filter(x => x !== p) : [...pos, p])} className={`min-w-[64px] min-h-[52px] px-3 rounded-xl font-bold border-2 ${pos.includes(p) ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{p}</button>)}</div>
          <p className="text-xs text-slate-500 mt-1">DI delantera izq. · DD delantera der. · PI posterior izq. · PD posterior der.</p>
        </div>
      )}
      <Field label="KM del servicio"><input inputMode="numeric" value={km} onChange={e => setKm(e.target.value.replace(/\D/g, ''))} className={inputCls} /></Field>
      <Field label="¿Qué se paga?">
        <select aria-label="Tipo de costo" value={costoTipo} onChange={e => { setCostoTipo(e.target.value); setErr(''); }} className={inputCls}>
          <option value="">{viejoSinDesglose ? 'Sin desglose (como estaba)' : 'Elija…'}</option>{COSTO_TIPOS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </Field>
      {viejoSinDesglose && !costoTipo && <p className="text-xs text-slate-500 -mt-2">Registro antiguo sin desglose: si no lo cambia, se mantiene el costo de {soles(Number(rec.costo) || 0)}.</p>}
      {costoTipo && <div className="grid grid-cols-2 gap-3">
        {(costoTipo === 'producto' || costoTipo === 'ambos') && costoIn('Producto / repuesto (S/)', cProd, setCProd, 'Costo del producto')}
        {(costoTipo === 'servicio' || costoTipo === 'ambos') && costoIn('Servicio / mano de obra (S/)', cServ, setCServ, 'Costo del servicio')}
      </div>}
      <div className="flex items-center justify-between rounded-xl bg-black text-white px-4 py-3"><span className="font-semibold">Total</span><span className="font-display font-extrabold text-2xl text-[#ecc35e]" aria-label="Total">{soles(total)}</span></div>
      <FechaField value={fecha} onChange={setFecha} label="Fecha del servicio" />
      <Field label="Taller"><input value={taller} onChange={e => setTaller(e.target.value)} className={inputCls} placeholder="Nombre del taller" /></Field>
      <PhotoInput label="Foto de boleta o factura" value={foto} onChange={setFoto} />
      {!rec && <label className={`flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer ${solicitar ? 'border-amber-400 bg-amber-50' : 'border-slate-300'}`}>
        <input type="checkbox" checked={solicitar} onChange={e => setSolicitar(e.target.checked)} className="w-6 h-6 mt-0.5 accent-[#c9962b]" />
        <span><b>Es un presupuesto por aprobar</b><span className="block text-sm text-slate-600">Queda pendiente en el panel. El contador se reinicia solo cuando se apruebe.</span></span>
      </label>}
      {rec && rec.estado && rec.estado !== 'registrado' && <p className="text-sm rounded-lg bg-slate-50 border border-slate-200 p-2">Estado del presupuesto: <b>{{ pendiente: 'pendiente de aprobación', aprobado: 'aprobado', rechazado: 'rechazado' }[rec.estado] || rec.estado}</b>. La corrección lo conserva.</p>}
      {rec && <MotivoField value={motivo} onChange={m => { setMotivo(m); setErr(''); }} opciones={MOTIVOS_CORREGIR} />}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      {preg && sug.length > 0 && aplica === false && (
        <div className="rounded-xl border-2 border-red-400 bg-red-50 p-3 text-red-950" role="alertdialog" aria-label="¿Reinicia su control?">
          <p className="font-bold">Parece un cambio de {sug.map(x => x.label).join(' o ')}. ¿Reinicia su control?</p>
          <p className="text-sm mt-0.5">Si no lo reinicia, el semáforo mecánico seguirá contando desde el cambio anterior.</p>
          <div className="mt-2 grid gap-2">
            {sug.map(x => <Btn key={x.tipo + x.key} variant="green" className="w-full" onClick={() => { setPreg(false); setAplica(true); if (x.tipo === 'lista' && !(v.componentes || {})[x.key]) setCat(x.cat); elegirCtrl(x.key); setErr('Revise cada cuántos km y pulse Guardar mantenimiento.'); }}>Sí, reiniciar {x.label}</Btn>)}
            <Btn variant="ghost" className="w-full" onClick={() => { setPreg(false); submit(true); }}>No, guardar sin reiniciar</Btn>
          </div>
        </div>)}
      <Btn className="w-full text-lg" variant={solicitar ? 'dark' : 'primary'} onClick={() => submit()}>{rec ? <><Check className="w-5 h-5" />Guardar corrección</> : solicitar ? <><Send className="w-5 h-5" />Guardar como presupuesto</> : <><Check className="w-5 h-5" />Guardar mantenimiento</>}</Btn>
    </Sheet>
  );
}

// periodo (17 dic 2026): papeleta descubierta después, de un periodo pasado (pestaña Conductores): la fecha empieza dentro de ese periodo
const fechaEnPeriodo = sg => { const fin = Math.min(Date.now(), sg.hasta === Infinity ? Date.now() : sg.hasta); let t = iniDia(diaLima(fin)) + 12 * 3600000; if (t > fin) t = fin - 60000; return Math.max(t, sg.desde); };
function CombForm({ v, a, db, onClose, onSave, tabInicial, rec, periodo }) {
  const R = rec || {}; const nt = x => x == null ? '' : String(x);
  const [tab, setTab] = useState(rec ? { combustible: 'comb', papeleta: 'pap', incidente: 'inc' }[rec.tipo] : tabInicial || 'comb'); const [err, setErr] = useState(''); const fechaIni = toLocalInput(rec ? rec.fecha : periodo ? fechaEnPeriodo(periodo) : Date.now()); const [fecha, setFecha] = useState(fechaIni);
  const [km, setKm] = useState(String(rec && rec.km != null ? rec.km : v.kmActual)); const [gal, setGal] = useState(nt(R.galones)); const [sol, setSol] = useState(nt(R.soles)); const [grifo, setGrifo] = useState(R.grifo || '');
  const [monto, setMonto] = useState(nt(R.monto)); const [desc, setDesc] = useState(R.descripcion || ''); const [estP, setEstP] = useState(R.estadoPapeleta || 'Pendiente de pago');
  const [repModo, setRepModo] = useState((R.reparto && R.reparto.modo) || 'conductor'); const [repCond, setRepCond] = useState(R.reparto && R.reparto.modo === 'compartida' ? String(R.reparto.conductor) : '');
  const [tipoInc, setTipoInc] = useState(R.tipoIncidente || 'Choque leve'); const [foto, setFoto] = useState(R.foto || null); const [motivo, setMotivo] = useState('');
  const t = new Date(fecha).getTime();
  const cargas = a.recs.filter(r => r.tipo === 'combustible' && (!rec || r.id !== rec.id) && new Date(r.fecha).getTime() <= t);
  const ultima = cargas[cargas.length - 1];
  const rendPrev = a.rend.slice(-3); const prom = rendPrev.length ? rendPrev.reduce((s, x) => s + x.valor, 0) / rendPrev.length : null;
  const rendNuevo = ultima && Number(gal) > 0 && Number(km) > ultima.km ? (Number(km) - ultima.km) / Number(gal) : null;
  const caida = rendNuevo && prom ? (prom - rendNuevo) / prom : 0;
  const [entidad, setEntidad] = useState(R.entidad || ''); const [numero, setNumero] = useState(R.numero || ''); const [elec, setElec] = useState(''); const [otro, setOtro] = useState(''); const [cambiar, setCambiar] = useState(false);
  const segs = useMemo(() => lineaConductores(v.placa, db.periodos, db.records, v.conductor), [v.placa, v.conductor, db.periodos, db.records]);
  const conResp = tab === 'pap' || tab === 'inc';
  // al corregir sin cambiar la fecha se conserva el responsable (para cambiarlo está «Cambiar responsable»)
  const respFijo = !!(rec && conResp && fecha === fechaIni);
  const resp = conResp && !respFijo && !isNaN(t) ? responsableEn(segs, t, db.records, v.placa) : null;
  useEffect(() => { setElec(''); setCambiar(false); }, [fecha, tab]);
  const opciones = !resp ? [] : [...resp.candidatos.map(sg => ({ k: 'p:' + norm(sg.conductor), nombre: sg.conductor, tipo: 'conductor', sub: `${segTxt(sg)} · ${segBase(sg)}`, base: segBase(sg), ex: sg.hasta !== Infinity && sg.hasta < Date.now() })),
    ...(v.conductor && !resp.candidatos.some(sg => norm(sg.conductor) === norm(v.conductor)) ? [{ k: 'actual', nombre: v.conductor, tipo: 'conductor', sub: 'Conductor actual · sin contrato ni periodo registrado para esa fecha', base: 'conductor actual sin periodo' }] : []),
    { k: 'mecanico', nombre: '', tipo: 'mecanico', sub: 'Mecánico, personal de la empresa u otra persona', base: 'elegido a mano' },
    { k: 'empresa', nombre: 'Pajor SAC (empresa)', tipo: 'empresa', sub: 'La asume la empresa', base: 'elegido a mano' }];
  const auto = resp && resp.estado === 'seguro' && !cambiar ? { nombre: resp.seg.conductor, tipo: 'conductor', base: segBase(resp.seg), ex: resp.seg.hasta !== Infinity && resp.seg.hasta < Date.now() } : null;
  const elegido = auto || (elec === 'mecanico' ? { nombre: otro.trim(), tipo: 'mecanico', base: 'elegido a mano' } : opciones.find(o => o.k === elec) || null);
  const base = () => ({ id: uid(), placa: v.placa, conductor: rec ? rec.conductor : v.conductor, fecha: new Date(t).toISOString(), ...(rec ? { corrigeA: rec.id } : {}) });
  const guardar = nuevo => {
    if (!rec) return onSave(nuevo);
    if (sinCambios(rec, nuevo)) return setErr('No cambió ningún dato.');
    if (motivo.trim().length < 4) return setErr('Escriba el motivo de la corrección.');
    onSave(nuevo, motivo.trim());
  };
  const submit = () => {
    setErr('');
    if (isNaN(t) || t > Date.now() + 5 * 60000) return setErr('Fecha inválida.');
    if (conResp && !respFijo) {
      if (!elegido) return setErr('Elija quién es el responsable.');
      if (elegido.tipo === 'mecanico' && !elegido.nombre) return setErr('Escriba el nombre de quien manejaba.');
    }
    const rsp = respFijo ? { conductor: rec.conductor, ...(rec.responsable ? { responsable: rec.responsable } : {}), ...(rec.cambiosResponsable ? { cambiosResponsable: rec.cambiosResponsable } : {}) } : conResp ? { conductor: elegido.nombre, responsable: { nombre: elegido.nombre, tipo: elegido.tipo, base: auto ? elegido.base : `${elegido.base}${resp.estado !== 'seguro' ? ' (' + (resp.estado === 'dudoso' ? 'día de cambio' : 'sin conductor asignado') + ')' : ''}`, ...(elegido.ex ? { ex: true } : {}) } } : {};
    if (tab === 'comb') {
      if (!Number(km) || (ultima && Number(km) < ultima.km)) return setErr('KM inválido: debe ser mayor a la carga anterior.');
      if (!(Number(gal) > 0) || !(Number(sol) > 0)) return setErr('Ingrese galones y monto en soles.');
      return guardar({ ...base(), tipo: 'combustible', km: Number(km), galones: Number(gal), soles: Number(sol), grifo, foto });
    }
    if (tab === 'pap') { if (!entidad) return setErr('Elija la entidad que puso la papeleta.'); if (monto === '' || !desc.trim()) return setErr('Ingrese monto y descripción de la papeleta.');
      const esCond = respFijo ? !!(rec.responsable && rec.responsable.tipo === 'conductor') : !!(elegido && elegido.tipo === 'conductor');
      let reparto; if (esCond && repModo === 'compartida') { const pc = r2p(repCond); if (!(pc > 0) || pc >= Number(monto)) return setErr('En «Se comparte», la parte del conductor debe ser mayor que 0 y menor que el monto de la papeleta.'); reparto = { modo: 'compartida', conductor: pc }; } else if (esCond && repModo === 'pajor') reparto = { modo: 'pajor' };
      const pagado = R.pagoEntidad ? { pagoEntidad: R.pagoEntidad } : {}; const anulados = R.pagosAnulados ? { pagosAnulados: R.pagosAnulados } : {};
      return guardar({ ...base(), ...rsp, tipo: 'papeleta', entidad, ...(numero.trim() ? { numero: numero.trim().toUpperCase() } : {}), monto: Number(monto), descripcion: desc, estadoPapeleta: R.pagoEntidad ? 'Pagada' : estP, ...(reparto ? { reparto } : {}), ...pagado, ...anulados, foto }); }
    if (!desc.trim()) return setErr('Describa el incidente.');
    guardar({ ...base(), ...rsp, tipo: 'incidente', tipoIncidente: tipoInc, descripcion: desc, foto });
  };
  return (
    <Sheet title={`${rec ? 'Corregir ' + TIPO_LABEL[rec.tipo].toLowerCase() : 'Papeletas e incidentes'} · ${v.placa}`} onClose={onClose} icon={Receipt}>
      {rec && <CorrigeCabecera rec={rec} />}
      {periodo && <div data-t="pap-periodo" className="rounded-xl border-2 border-sky-300 bg-sky-50 p-3 text-sm text-sky-950"><p>Papeleta del periodo de <b>{periodo.conductor}</b>: {segTxt(periodo)}.</p><p className="mt-1">Cambie la fecha y hora a las que figuran en la papeleta.</p>
        {!isNaN(t) && (t < periodo.desde || t > periodo.hasta) && <p className="mt-1 font-semibold text-amber-800">Esa fecha está fuera de este periodo: el responsable se calcula según la fecha (revíselo abajo).</p>}</div>}
      {!rec && !periodo && <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
        {[['pap', 'Papeleta'], ['inc', 'Incidente'], ['comb', 'Combustible']].map(([k, l]) => <button key={k} onClick={() => { setTab(k); setErr(''); setDesc(''); }} className={`min-h-[48px] rounded-lg font-semibold text-sm ${tab === k ? 'bg-white shadow text-black' : 'text-slate-600'}`}>{l}</button>)}
      </div>}
      {tab === 'comb' && <>
        <div className="grid grid-cols-2 gap-3">
          <Field label="KM al cargar"><input inputMode="numeric" value={km} onChange={e => setKm(e.target.value.replace(/\D/g, ''))} className={inputCls} /></Field>
          <Field label="Galones"><input inputMode="decimal" value={gal} onChange={e => setGal(e.target.value.replace(/[^\d.]/g, ''))} className={inputCls} placeholder="12.5" /></Field>
          <Field label="Monto (S/)"><input inputMode="decimal" value={sol} onChange={e => setSol(e.target.value.replace(/[^\d.]/g, ''))} className={inputCls} placeholder="200.00" /></Field>
          <Field label="S/ por galón"><div className={inputCls + ' flex items-center bg-slate-50 font-semibold'}>{Number(gal) > 0 && Number(sol) > 0 ? soles(Number(sol) / Number(gal)) : '—'}</div></Field>
        </div>
        <Field label="Grifo / estación"><input value={grifo} onChange={e => setGrifo(e.target.value)} className={inputCls} /></Field>
        <div className={`rounded-xl p-3 border-2 ${caida > 0.15 ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}>
          <p className="text-sm text-slate-600">Rendimiento (tanque lleno a tanque lleno)</p>
          <p className="font-display font-extrabold text-2xl">{rendNuevo ? rendNuevo.toFixed(1) + ' km/gal' : '—'}</p>
          <p className="text-sm text-slate-600">{prom ? `Promedio previo: ${prom.toFixed(1)} km/gal` : 'Se calcula desde la segunda carga.'}{ultima ? ` · Carga anterior a ${fmt(ultima.km)} km` : ''}</p>
          {caida > 0.15 && <p className="text-red-700 font-bold mt-1">⚠️ Cayó {Math.round(caida * 100)}% vs promedio.</p>}
        </div>
      </>}
      {tab === 'pap' && <>
        <div><span className="block text-sm font-semibold text-slate-700 mb-2">Entidad</span>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">{ENTIDADES.map(e => <button key={e} type="button" onClick={() => { setEntidad(e); setErr(''); }} className={`min-h-[56px] rounded-xl border-2 px-1 text-sm font-bold leading-tight ${entidad === e ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{e}<span className={`block text-[10px] font-normal ${entidad === e ? 'text-zinc-300' : 'text-slate-500'}`}>{ENTIDAD_INFO[e]}</span></button>)}</div>
        </div>
        <Field label="N.º de papeleta (opcional)"><input value={numero} onChange={e => setNumero(e.target.value)} className={inputCls} placeholder="Como figura en la papeleta" /></Field>
        <Field label="Monto de la papeleta (S/)"><input inputMode="decimal" value={monto} onChange={e => setMonto(e.target.value.replace(/[^\d.]/g, ''))} className={inputCls} /></Field>
        <Field label="Infracción / lugar"><textarea value={desc} onChange={e => setDesc(e.target.value)} rows={2} className={inputCls + ' py-2'} placeholder="Ej. Exceso de velocidad – Vía Expresa" /></Field>
        {R.pagoEntidad ? <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3 text-sm"><span className="block font-semibold text-slate-700">Estado</span><p className="font-bold">Pagada</p><p className="text-xs text-slate-600">{papPagoTxt(R)}. Para cambiar el pago use «Corregir pago» en el historial.</p></div>
          : <Field label="Estado" hint="«Pagada» se marca sola al usar «Registrar pago a la entidad» en el historial."><select data-t="estado-pap" value={estP} onChange={e => setEstP(e.target.value)} className={inputCls}>{['Pendiente de pago', 'En descargo', ...(R.estadoPapeleta === 'Pagada' ? ['Pagada'] : [])].map(s => <option key={s}>{s}</option>)}</select></Field>}
      </>}
      {tab === 'inc' && <>
        <Field label="Tipo de incidente"><select value={tipoInc} onChange={e => setTipoInc(e.target.value)} className={inputCls}>{['Choque leve', 'Pinchazo', 'Falla mecánica en ruta', 'Robo / asalto', 'Intervención policial', 'Otro'].map(s => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Descripción"><textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} className={inputCls + ' py-2'} /></Field>
      </>}
      {tab === 'comb' ? <FechaField value={fecha} onChange={setFecha} /> : <Field label={tab === 'pap' ? 'Fecha y hora de la infracción' : 'Fecha y hora del incidente'} hint={tab === 'pap' ? 'La que figura en la papeleta como fecha de la infracción: con ella se sabe quién manejaba.' : 'Cuándo ocurrió: con ella se sabe quién manejaba.'}>
        <input type="datetime-local" value={fecha} max={toLocalInput(Date.now())} onChange={e => setFecha(e.target.value)} className={inputCls} /></Field>}
      {resp && <div className="space-y-2">
        <span className="block text-sm font-semibold text-slate-700">Responsable</span>
        {auto && <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3">
          <p className="font-display font-extrabold text-lg">{auto.nombre}</p>
          <p className="text-sm text-slate-700">Manejaba la unidad: {segTxt(resp.seg)} · {segBase(resp.seg)}</p>
          {auto.ex && <p className="text-sm text-amber-800 font-semibold mt-1">Ya no maneja esta unidad (hasta {fCorta(resp.seg.hasta)}). Revise su garantía o cóbrele aparte.</p>}
          {resp.mant && <p className="text-sm text-amber-800 mt-1">Ese día la unidad tuvo mantenimiento ({resp.mant.pieza}{resp.mant.taller ? ', ' + resp.mant.taller : ''}). Si la manejaba un mecánico, cambie el responsable.</p>}
          <button type="button" onClick={() => setCambiar(true)} className="text-sm font-semibold text-[#a87a1c] underline min-h-[40px]">Cambiar responsable</button>
        </div>}
        {!auto && <>
          {resp.estado !== 'seguro' && <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-900">{resp.estado === 'dudoso' ? 'Ese día hubo cambio de conductor y no hay acta con la hora. Elija quién manejaba.' : 'Para esa fecha no hay un conductor con contrato o periodo registrado. Elija quién manejaba.'}{resp.mant ? ` Ese día también hubo mantenimiento (${resp.mant.pieza}).` : ''}</p>}
          {opciones.map(o => <button key={o.k} type="button" onClick={() => setElec(o.k)} className={`w-full min-h-[52px] rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold ${elec === o.k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{o.k === 'mecanico' ? 'Mecánico u otra persona' : o.nombre}<span className={`block text-xs font-normal ${elec === o.k ? 'text-zinc-300' : 'text-slate-500'}`}>{o.sub}{o.ex ? ' · ya no maneja esta unidad' : ''}</span></button>)}
          {elec === 'mecanico' && <input value={otro} onChange={e => setOtro(e.target.value)} className={inputCls} placeholder="Nombre de quien manejaba" />}
        </>}
      </div>}
      {respFijo && <div className="rounded-xl border-2 border-slate-200 p-3 text-sm"><span className="block font-semibold text-slate-700">Responsable</span><p className="font-display font-extrabold text-lg">{rec.conductor || '—'}</p><p className="text-xs text-slate-500">Se conserva. Si cambia la fecha, se vuelve a calcular quién manejaba. Para cambiar solo el responsable use «Cambiar responsable».</p></div>}
      {tab === 'pap' && (respFijo ? rec.responsable && rec.responsable.tipo === 'conductor' : elegido && elegido.tipo === 'conductor') && <div className="space-y-2" data-t="reparto-pap">
        <span className="block text-sm font-semibold text-slate-700">¿Cómo se reparte el pago?</span>
        {[['conductor', 'Todo el conductor', 'Toda la papeleta pasa a su deuda en Cobranzas'], ['compartida', 'Se comparte', 'Escriba cuánto asume el conductor; el resto lo asume Pajor'], ['pajor', 'Todo Pajor', 'El conductor no debe nada por esta papeleta']].map(([k, t, sub]) => <Opcion key={k} activo={repModo === k} onClick={() => { setRepModo(k); setErr(''); }} titulo={t} sub={sub} />)}
        {repModo === 'compartida' && <Field label="Parte del conductor (S/)" hint={Number(monto) > 0 && Number(repCond) > 0 && Number(repCond) < Number(monto) ? `Pajor asume ${soles(r2p(Number(monto) - Number(repCond)))}` : 'Menor que el monto de la papeleta'}><input inputMode="decimal" value={repCond} onChange={e => { setRepCond(e.target.value.replace(/[^\d.]/g, '')); setErr(''); }} className={inputCls} /></Field>}
      </div>}
      <PhotoInput label={tab === 'comb' ? 'Foto del voucher (opcional)' : 'Foto (opcional)'} value={foto} onChange={setFoto} />
      {rec && <MotivoField value={motivo} onChange={m => { setMotivo(m); setErr(''); }} opciones={MOTIVOS_CORREGIR} />}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />{rec ? 'Guardar corrección' : 'Guardar'}</Btn>
    </Sheet>
  );
}

/* ---------- Checklist de entrega y devolución ---------- */
const CK_SECCIONES = [
  { s: 'Documentos', items: [['tarjeta', 'Tarjeta de propiedad'], ['soat', 'SOAT'], ['citv', 'Revisión técnica'], ['certgas', 'Certificación de gas'], ['lunas', 'Permiso de lunas polarizadas']] },
  { s: 'Seguridad y sistemas', items: [['gps', 'GPS funcionando bien'], ['cortacorriente', 'Cortacorriente'], ['trabagas', 'Trabagas'], ['extintor', 'Extintor'], ['luces', 'Luces (faros, direccionales y freno)'], ['claxon', 'Claxon'], ['tablero', 'Tablero sin luces de alerta'], ['cinturones', 'Cinturones de seguridad'], ['aire', 'Aire acondicionado'], ['camara', 'Cámara de retroceso'], ['bateria', 'Batería']] },
  { s: 'Herramientas y emergencia', items: [['llanta_rep', 'Llanta de repuesto'], ['gata', 'Gata'], ['palanca', 'Palanca'], ['llave_ruedas', 'Llave de ruedas'], ['triangulo', 'Triángulo'], ['botiquin', 'Botiquín'], ['linterna', 'Linterna'], ['cable', 'Cable para pasar corriente'], ['tacos', 'Tacos de seguridad'], ['pie_remolque', 'Pie de remolque']] },
  { s: 'Interior', items: [['radio', 'Radio'], ['parlantes', 'Parlantes'], ['piso_del', 'Piso delantero'], ['piso_post', 'Piso posterior'], ['tapasol', 'Tapasol'], ['forro_timon', 'Forro de timón'], ['espejo_retro', 'Espejo retrovisor'], ['asientos', 'Asientos y tapiz']] },
  { s: 'Exterior', items: [['espejos_lat', 'Espejos laterales'], ['parabrisas', 'Parabrisas y lunas'], ['plumillas', 'Plumillas'], ['antena', 'Antena'], ['emblema', 'Emblema de marca'], ['aros', 'Aros'], ['llantas', 'Llantas (4) en buen estado'], ['portaplaca', 'Portaplaca'], ['tapa_motor', 'Tapa de motor'], ['parrilla', 'Parrilla de techo']] },
  { s: 'Carrocería', carro: true, items: [['c_frente', 'Parte delantera'], ['c_post', 'Parte posterior'], ['c_izq', 'Lado izquierdo'], ['c_der', 'Lado derecho'], ['c_techo', 'Techo']] },
];
const CK_ITEMS = CK_SECCIONES.flatMap(s => s.items.map(([k, l]) => ({ k, l, s: s.s, carro: !!s.carro })));
const CK_EST = { ok: ['Bien', '✓', 'bg-emerald-600 border-emerald-600 text-white'], obs: ['Observado', '!', 'bg-amber-500 border-amber-500 text-slate-950'], falta: ['Falta', '✗', 'bg-red-600 border-red-600 text-white'], na: ['No aplica', '—', 'bg-slate-500 border-slate-500 text-white'] };
const CK_RANGO = { ok: 0, na: 0, obs: 1, falta: 2 };
const NIVELES = ['E', '1/4', '1/2', '3/4', 'F'];
const nivelTxt = n => ({ E: 'Vacío', F: 'Lleno' }[n] || n);
// El gas se mide en puntos: de 0 (vacío) a 4 (lleno). Se guarda con la misma escala de 5 niveles que la gasolina.
const puntosTxt = n => ({ E: '0 puntos (vacío)', '1/4': '1 punto', '1/2': '2 puntos', '3/4': '3 puntos', F: '4 puntos (lleno)' }[n] || n);
// Qué empeoró entre la entrega y la devolución
function diferenciasCk(antes, ahora) {
  if (!antes || !antes.items || !ahora || !ahora.items) return [];
  const d = [];
  CK_ITEMS.forEach(it => { const a = antes.items[it.k], b = ahora.items[it.k]; if (a && b && a !== 'na' && CK_RANGO[b] > CK_RANGO[a]) d.push({ k: it.k, l: it.l, antes: a, ahora: b, nota: (ahora.notas || {})[it.k] || '' }); });
  if (antes.gasolina && ahora.gasolina && NIVELES.indexOf(ahora.gasolina) < NIVELES.indexOf(antes.gasolina)) d.push({ k: 'gasolina', l: 'Gasolina', antes: nivelTxt(antes.gasolina), ahora: nivelTxt(ahora.gasolina), nota: '' });
  if (antes.gas && ahora.gas && antes.gas.tipo !== 'no' && antes.gas.nivel && ahora.gas.nivel && NIVELES.indexOf(ahora.gas.nivel) < NIVELES.indexOf(antes.gas.nivel)) d.push({ k: 'gas', l: 'Gas ' + antes.gas.tipo, antes: puntosTxt(antes.gas.nivel), ahora: puntosTxt(ahora.gas.nivel), nota: '' });
  if (antes.llaves != null && ahora.llaves != null && ahora.llaves < antes.llaves) d.push({ k: 'llaves', l: 'Llaves', antes: String(antes.llaves), ahora: String(ahora.llaves), nota: '' });
  return d;
}
const pdfPendiente = r => !!r.checklist && !r.pdfDrive && !r.anulado && (r.tipo === 'entrega') && Date.now() - new Date(r.fecha).getTime() < 7 * DAY;
const ckEnviando = new Set();
const entregaCompleta = r => r.tipo === 'entrega' && !r.anulado && !!r.checklist && !!(r.video || r.videoOmitido);
const ultimoChecklist = (placa, records) => records.filter(r => r.placa === placa && !r.anulado && r.tipo === 'entrega' && r.checklist).sort((a, b) => new Date(a.fecha) - new Date(b.fecha)).pop() || null;

function NivelBtns({ value, onChange, label, puntos = false }) {
  return (
    <div><span className="block text-sm font-semibold text-slate-700 mb-1">{label}</span>
      <div className="grid grid-cols-5 gap-1">{NIVELES.map((n, i) => <button key={n} type="button" onClick={() => onChange(n)} aria-label={puntos ? puntosTxt(n) : nivelTxt(n)} className={`min-h-[52px] rounded-xl font-bold border-2 ${value === n ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{puntos ? i : n}</button>)}</div>
      {puntos && <p className="text-xs text-slate-500 mt-1">En puntos: 0 = vacío · 4 = lleno</p>}
    </div>
  );
}

function CkFila({ it, est, nota, foto, antes, onEst, onNota, onFoto }) {
  const peor = antes && est && antes !== 'na' && CK_RANGO[est] > CK_RANGO[antes];
  const opciones = it.carro ? ['ok', 'obs'] : ['ok', 'obs', 'falta', 'na'];
  return (
    <div id={'ck-' + it.k} className={`rounded-xl border-2 p-2 bg-white ${peor ? 'border-red-400 bg-red-50' : !est ? 'border-slate-200' : 'border-slate-200'}`}>
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex-1 min-w-[150px]">
          <p className="font-semibold leading-tight">{it.l}</p>
          {antes && <p className={`text-xs ${peor ? 'text-red-700 font-bold' : 'text-slate-500'}`}>En la entrega: {CK_EST[antes][0]}{peor ? ' · empeoró' : ''}</p>}
        </div>
        <div className="flex gap-1" role="radiogroup" aria-label={it.l}>
          {opciones.map(o => <button key={o} type="button" role="radio" aria-checked={est === o} aria-label={it.carro && o === 'ok' ? 'Sin daños' : it.carro && o === 'obs' ? 'Golpe o rayón' : CK_EST[o][0]} title={it.carro && o === 'ok' ? 'Sin daños' : it.carro && o === 'obs' ? 'Golpe o rayón' : CK_EST[o][0]} onClick={() => onEst(est === o ? null : o)}
            className={`min-h-[48px] ${it.carro ? 'min-w-[92px] text-sm' : 'w-12 shrink-0 text-lg'} px-2 rounded-xl border-2 font-bold ${est === o ? CK_EST[o][2] : 'bg-white border-slate-300 text-slate-700'}`}>{it.carro ? (o === 'ok' ? '✓ Sin daños' : '! Daño') : CK_EST[o][1]}</button>)}
        </div>
      </div>
      {est === 'obs' && <div className="mt-2 flex gap-2 items-start">
        <input value={nota || ''} onChange={e => onNota(e.target.value)} className={inputCls + ' flex-1 !min-h-[44px]'} placeholder={it.carro ? 'Describa el golpe o rayón' : 'Qué tiene'} />
        {foto ? <button type="button" onClick={() => onFoto(null)} className="shrink-0 relative"><img src={foto} alt="Foto" className="w-14 h-14 object-cover rounded-lg border-2 border-slate-300" /><span className="absolute -top-1 -right-1 bg-black text-white rounded-full w-5 h-5 text-xs">×</span></button>
          : <label className="shrink-0 w-14 h-14 rounded-lg border-2 border-dashed border-slate-400 flex items-center justify-center cursor-pointer bg-slate-50" title="Agregar foto"><Camera className="w-5 h-5" /><input type="file" accept="image/*" capture="environment" className="sr-only" onChange={async e => { const f = e.target.files && e.target.files[0]; if (f) { try { onFoto(await compressImage(f, 640)); } catch (x) {} } }} /></label>}
      </div>}
    </div>
  );
}

/* Borradores locales (IndexedDB): el checklist no se pierde si se sale de la página o se cierra */
const borrador = (() => {
  let dbp = null;
  const abrir = () => dbp || (dbp = new Promise((ok, mal) => { try { const r = indexedDB.open('pajor-borradores', 1); r.onupgradeneeded = () => r.result.createObjectStore('b'); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); } catch (e) { mal(e); } }));
  const tx = (modo, fn) => abrir().then(db => new Promise((ok, mal) => { const t = db.transaction('b', modo); const q = fn(t.objectStore('b')); t.oncomplete = () => ok(q && q.result); t.onerror = () => mal(t.error); }));
  return { leer: k => tx('readonly', st => st.get(k)).catch(() => null), guardar: (k, val) => tx('readwrite', st => st.put(val, k)).catch(() => null), borrar: k => tx('readwrite', st => st.delete(k)).catch(() => null) };
})();
function EntregaForm({ v, records, esGer, usuario, nombreUsuario, inicial, onClose, onSave, ctVigente, onIrTerminar }) {
  const ini = inicial || {};
  const pend = actaPendienteDe(v, records);
  const [modo, setModo] = useState(ini.modo || (pend ? 'entrega' : null));
  const quienDevuelve = ini.conductor || v.conductor;
  const [sinCt, setSinCt] = useState(false); const [motivoSin, setMotivoSin] = useState('');
  const [quien, setQuien] = useState(''); const [tel, setTel] = useState('');
  const [km, setKm] = useState(String(ini.km != null ? ini.km : v.kmActual));
  const [fecha, setFecha] = useState(ini.fecha && ini.fecha !== fechaISO(new Date()) ? toLocalInput(new Date(ini.fecha + 'T12:00').getTime()) : toLocalInput(Date.now())); // 16 dic: si la devolución es de hoy, la hora es la de ahora (antes 12:00: en la mañana salía "Fecha inválida")
  const previa = modo === 'devolucion' ? ultimaEntregaA(v.placa, records, quienDevuelve) : null;
  const antes = previa && previa.checklist ? previa.checklist : null;
  const ult = useMemo(() => ultimoChecklist(v.placa, records), [v.placa, records]);
  const docsV = useMemo(() => analizar(v, records).docs, [v, records]); // para revisar vencimientos sin salir del checklist
  const [items, setItems] = useState(() => { const o = {}; if (ult) CK_ITEMS.forEach(it => { if (ult.checklist.items[it.k] === 'na') o[it.k] = 'na'; }); return o; });
  const [notas, setNotas] = useState({}); const [fotos, setFotos] = useState({});
  const [gasolina, setGasolina] = useState(''); const [gasTipo, setGasTipo] = useState(() => ult && ult.checklist.gas ? ult.checklist.gas.tipo : ''); const [gasNivel, setGasNivel] = useState('');
  const [llaves, setLlaves] = useState(''); const [estado, setEstado] = useState(''); const [obsGen, setObsGen] = useState('');
  const [danos, setDanos] = useState({}); // { modo, monto, detalle, tocado }: solo al cerrar un contrato
  const [firma, setFirma] = useState(null); const [firmaResp, setFirmaResp] = useState(null); const [err, setErr] = useState('');
  // Firma escaneada del conductor: null = dibujada en pantalla; 'subida' = subida aquí; 'contrato' = la que se subió en su contrato
  const [firmaEsc, setFirmaEsc] = useState(null);
  useEffect(() => { if (modo !== 'entrega' || !pend || !pend.contrato || !sb || firma) return; let vivo = true;
    sb.from('contratos').select('firma_arrendatario').eq('codigo', pend.contrato).maybeSingle().then(({ data }) => { const fa = data && data.firma_arrendatario; if (vivo && fa && fa.img && fa.firma_subida) { setFirma(fa.img); setFirmaEsc('contrato'); } }).catch(() => {});
    return () => { vivo = false; }; }, [modo, pend && pend.contrato]);
  const claveB = 'ck:' + v.placa; const [recuperado, setRecuperado] = useState(null); const [listoB, setListoB] = useState(false); const [padKey, setPadKey] = useState(0);
  useEffect(() => { borrador.leer(claveB).then(b => {
    if (b && b.s && Date.now() - b.t < 7 * DAY && (!ini.modo || b.s.modo === ini.modo) && (b.s.contrato || '') === (pend ? pend.contrato || '' : '')) {
      const x = b.s; setModo(x.modo || modo); setSinCt(!!x.sinCt); setMotivoSin(x.motivoSin || ''); setQuien(x.quien || ''); setTel(x.tel || ''); setKm(x.km || km); setFecha(x.fecha || fecha);
      setItems(x.items || {}); setNotas(x.notas || {}); setFotos(x.fotos || {}); setGasolina(x.gasolina || ''); setGasTipo(x.gasTipo || ''); setGasNivel(x.gasNivel || ''); setLlaves(x.llaves == null ? '' : x.llaves); setEstado(x.estado || ''); setObsGen(x.obsGen || ''); setDanos(x.danos || {}); setFirma(x.firma || null); setFirmaResp(x.firmaResp || null);
      setRecuperado(b.t); setPadKey(k => k + 1);
    }
    setListoB(true);
  }); }, []);
  useEffect(() => { if (!listoB || !modo) return; const t = setTimeout(() => borrador.guardar(claveB, { t: Date.now(), s: { contrato: pend ? pend.contrato || '' : '', modo, sinCt, motivoSin, quien, tel, km, fecha, items, notas, fotos, gasolina, gasTipo, gasNivel, llaves, estado, obsGen, danos, firma, firmaResp } }), 400); return () => clearTimeout(t); }, [listoB, modo, sinCt, motivoSin, quien, tel, km, fecha, items, notas, fotos, gasolina, gasTipo, gasNivel, llaves, estado, obsGen, danos, firma, firmaResp]);
  const descartar = () => { borrador.borrar(claveB); setRecuperado(null); setItems({}); setNotas({}); setFotos({}); setGasolina(''); setGasNivel(''); setLlaves(''); setEstado(''); setObsGen(''); setDanos({}); setFirma(null); setFirmaResp(null); setPadKey(k => k + 1); };
  const nombreNuevo = pend ? pend.conductor : quien.trim();
  const persona = modo === 'entrega' ? nombreNuevo : quienDevuelve;
  const hechos = CK_ITEMS.filter(it => items[it.k]).length;
  const setIt = (k, val) => { setItems(p => { const n = { ...p }; if (val) n[k] = val; else delete n[k]; return n; }); setErr(''); };
  const todoBien = sec => setItems(p => { const n = { ...p }; sec.items.forEach(([k]) => { if (!n[k]) n[k] = 'ok'; }); return n; });
  const irA = k => { const el = document.getElementById('ck-' + k); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const ahoraCk = { items, notas, gasolina, gas: gasTipo ? { tipo: gasTipo, nivel: gasTipo === 'no' ? null : gasNivel } : null, llaves: llaves === '' ? null : Number(llaves) };
  const difs = antes ? diferenciasCk(antes, ahoraCk) : [];
  // Cierre de contrato: los daños se preguntan aquí, ya vista la unidad. Hay que responder si algo salió observado o peor que en la entrega
  const cierra = modo === 'devolucion' && !!ini.terminar; const preguntar = cierra && (difs.length > 0 || CK_ITEMS.some(it => ['obs', 'falta'].includes(items[it.k])) || (!!estado && estado !== 'Bueno'));
  const danosAuto = difsTxt(difs) || CK_ITEMS.filter(it => ['obs', 'falta'].includes(items[it.k])).map(it => it.l + (items[it.k] === 'falta' ? ' (falta)' : '') + ((notas[it.k] || '').trim() ? ` (${notas[it.k].trim()})` : '')).join('; ');
  const dn = { modo: danos.modo || (preguntar ? '' : 'no'), monto: danos.monto || '', tocado: danos.tocado, detalle: danos.tocado ? danos.detalle || '' : danosAuto };
  const submit = () => {
    const t = new Date(fecha).getTime();
    if (isNaN(t) || t > Date.now() + 5 * 60000) return setErr('Fecha inválida.');
    if (!km || isNaN(Number(km))) return setErr('Indique el KM.');
    if (modo === 'entrega' && Number(km) < v.kmActual) return setErr(`El KM no puede ser menor a ${fmt(v.kmActual)}.`);
    if (modo === 'entrega' && !pend) {
      if (motivoSin.trim().length < 4) return setErr('Explique por qué no hay contrato en la app.');
      if (!quien.trim()) return setErr('Indique el nuevo conductor.');
      if (telError(tel)) return setErr(telError(tel));
    }
    if (!gasolina) return setErr('Marque el nivel de gasolina.');
    if (!gasTipo) return setErr('Indique si tiene gas (GNV o GLP) o no.');
    if (gasTipo !== 'no' && !gasNivel) return setErr('Marque el nivel de gas.');
    if (llaves === '') return setErr('Indique cuántas llaves se entregan.');
    const falta = CK_ITEMS.find(it => !items[it.k]); if (falta) { irA(falta.k); return setErr(`Falta revisar: ${falta.l} (${falta.s}).`); }
    const sinNota = CK_ITEMS.find(it => items[it.k] === 'obs' && !(notas[it.k] || '').trim() && !fotos[it.k]); if (sinNota) { irA(sinNota.k); return setErr(`Describa o fotografíe lo observado en: ${sinNota.l}.`); }
    if (!estado) return setErr('Elija el estado general de la unidad.');
    if (estado !== 'Bueno' && !obsGen.trim() && !CK_ITEMS.some(it => items[it.k] === 'obs')) return setErr('Describa el estado de la unidad en observaciones.');
    if (cierra && danosError(dn)) { const el = document.querySelector('[data-t=danos]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return setErr(danosError(dn)); }
    if (!firma) return setErr(modo === 'entrega' ? 'Falta la firma de quien recibe la unidad.' : 'Falta la firma de quien devuelve la unidad.');
    if (!firmaResp) return setErr('Falta la firma del responsable de Pajor.');
    const fotosUsadas = Object.fromEntries(Object.entries(fotos).filter(([k]) => items[k] === 'obs'));
    const notasUsadas = Object.fromEntries(Object.entries(notas).filter(([k, x]) => items[k] === 'obs' && x.trim()).map(([k, x]) => [k, x.trim()]));
    const checklist = { v: 1, items, notas: notasUsadas, fotos: fotosUsadas, gasolina, gas: ahoraCk.gas, llaves: Number(llaves), firmaResp, responsable: usuario || '', responsableNombre: (nombreUsuario || '').trim(), ...(antes ? { diferencias: diferenciasCk(antes, { ...ahoraCk, notas: notasUsadas }) } : {}) };
    borrador.borrar(claveB);
    const base = { id: uid(), tipo: 'entrega', modo, placa: v.placa, fecha: new Date(t).toISOString(), km: Number(km), combustibleNivel: gasolina, estadoFisico: estado, nota: obsGen.trim(), firma, checklist, uaFirma: firmaEsc && firma ? `Firma escaneada subida (${firmaEsc === 'contrato' ? 'la misma del contrato ' + (pend ? pend.contrato : '') : 'en el checklist'}) · ${navigator.userAgent}` : navigator.userAgent, ...(firmaEsc && firma ? { firmaSubida: { origen: firmaEsc, fecha: new Date().toISOString() } } : {}), ...(modo === 'entrega' && pend && pend.firmaEnChecklist ? { firmaContrato: pend.contrato } : {}) };
    if (modo === 'entrega') onSave({ ...base, conductor: nombreNuevo, conductorAnterior: pend ? pend.conductorAnterior : v.conductor, entregaA: nombreNuevo, telefonoNuevo: pend ? pend.telefono : tel.trim(), ...(pend ? { contrato: pend.contrato } : { sinContrato: motivoSin.trim() }) },
      { conductor: nombreNuevo, telefono: pend ? pend.telefono || v.telefono || '' : tel.trim() || (norm(nombreNuevo) === norm(v.conductor) ? v.telefono || '' : '') });
    else onSave({ ...base, conductor: quienDevuelve, conductorAnterior: quienDevuelve, entregaA: '', ...(ini.contrato ? { contrato: ini.contrato } : {}), ...(preguntar && dn.modo === 'no' ? { sinCargoDanos: true } : {}) },
      !ini.mantenerConductor && norm(v.conductor) === norm(quienDevuelve) ? { conductor: '', telefono: '' } : null, cierra ? danosDato(dn) : null);
  };
  const Elegir = ({ k, titulo, sub, off }) => <button type="button" disabled={off} onClick={() => { setModo(k); setErr(''); }} className="w-full min-h-[76px] rounded-2xl border-2 border-slate-300 bg-white px-4 py-3 text-left disabled:opacity-40"><span className="block font-display font-extrabold text-lg">{titulo}</span><span className="block text-sm text-slate-600">{sub}</span></button>;

  // 1) elegir entrega o devolución
  if (!modo) return (
    <Sheet title={`Entrega o devolución · ${v.placa}`} onClose={onClose} icon={ArrowLeftRight}>
      <p className="text-sm text-slate-600">Conductor actual: <b>{v.conductor || 'sin conductor'}</b></p>
      <Elegir k="entrega" titulo="Entregar la unidad a un nuevo conductor" sub="Checklist de entrega, firmas y video" />
      <Elegir k="devolucion" titulo="Recibir la unidad (devolución)" sub={v.conductor ? `${v.conductor} devuelve la unidad · checklist comparado con la entrega` : 'La unidad no tiene conductor asignado'} off={!v.conductor} />
    </Sheet>
  );
  // 1b) devolución suelta con contrato vigente: se hace desde Terminar contrato, para que contrato y checklist vayan juntos
  if (modo === 'devolucion' && !ini.modo && ctVigente) return (
    <Sheet title={`Devolución · ${v.placa}`} onClose={onClose} icon={ArrowLeftRight}>
      <div role="note" className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950">
        <p className="font-semibold">{ctVigente.conductor} tiene el contrato {ctVigente.codigo} {ctVigente.fin < fechaISO(new Date()) ? 'vencido, pero sin terminar' : 'vigente'}.</p>
        <p className="text-sm mt-1">Para recibir la unidad use <b>«El conductor deja la unidad»</b>: ahí se indica el motivo y luego se abre esta misma checklist. <b>El contrato se termina recién al guardar la checklist.</b></p>
      </div>
      <Btn className="w-full" onClick={onIrTerminar}><FileText className="w-5 h-5" />Ir a «El conductor deja la unidad»</Btn>
      <Btn variant="ghost" className="w-full" onClick={() => setModo(null)}>← Volver</Btn>
    </Sheet>
  );
  // 2) entrega sin contrato firmado
  if (modo === 'entrega' && !pend && !sinCt) return (
    <Sheet title={`Entrega · ${v.placa}`} onClose={onClose} icon={ArrowLeftRight}>
      <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950">
        <p className="font-semibold">No hay un contrato nuevo firmado para esta unidad.</p>
        <p className="text-sm mt-1">Cada conductor debe tener su contrato. Primero se verifica al conductor y firma su contrato en la pestaña <b>Contrato</b>; después la checklist de entrega aparece aquí lista, con el nombre y el celular ya puestos.</p>
      </div>
      {esGer && <button type="button" onClick={() => setSinCt(true)} className="w-full min-h-[44px] text-sm font-semibold text-[#a87a1c] underline">Registrar la entrega sin contrato en la app</button>}
      <Btn variant="ghost" className="w-full" onClick={() => inicial ? onClose() : setModo(null)}>{inicial ? 'Entendido' : '← Volver'}</Btn>
    </Sheet>
  );
  // 3) checklist completa
  const titulo = modo === 'entrega' ? `Checklist de entrega · ${persona || 'nuevo conductor'}` : `Checklist de devolución · ${persona}`;
  return (
    <Pantalla placa={v.placa} titulo={titulo} sub={[v.marca, v.modelo, v.anio, v.color && v.color.toLowerCase()].filter(Boolean).join(' ')} onClose={onClose} ancho
      pie={<div className="flex items-center gap-3"><div className="flex-1"><div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-emerald-600 transition-all" style={{ width: `${hechos / CK_ITEMS.length * 100}%` }} /></div><p className="text-xs text-slate-600 mt-1">Revisados {hechos} de {CK_ITEMS.length}{err ? '' : hechos < CK_ITEMS.length ? ' · toque "Guardar" y le llevo al que falta' : ' · completo'}</p>{err && <p className="text-red-700 font-semibold text-sm">{err}</p>}</div><Btn className="text-lg px-6" onClick={submit}><Check className="w-5 h-5" />Guardar</Btn></div>}>
      {!ini.modo && !pend && <button type="button" onClick={() => { if (!hechos || window.confirm('¿Volver a elegir? Se borrará lo que marcó en este checklist.')) { descartar(); setModo(null); setSinCt(false); } }} className="self-start min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm">← Volver a elegir: entrega o devolución</button>}
      {recuperado && <div className="rounded-xl bg-sky-50 border-2 border-sky-300 p-3 text-sm flex flex-wrap items-center gap-3"><span className="flex-1 min-w-[200px]"><b>Se recuperó lo que había avanzado</b> ({new Date(recuperado).toLocaleString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}). Continúe donde se quedó.</span><button type="button" onClick={() => { if (window.confirm('¿Borrar lo avanzado y empezar el checklist de nuevo?')) descartar(); }} className="min-h-[40px] px-3 rounded-lg border-2 border-slate-300 bg-white font-semibold">Empezar de nuevo</button></div>}
      {!recuperado && listoB && <p className="text-xs text-slate-500">Lo que marque se guarda solo en este equipo: si sale de la página, al volver continúa donde se quedó.</p>}
      {modo === 'entrega' && pend && <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3 text-sm flex flex-wrap gap-x-4 gap-y-1 items-center">
        <span className="font-display font-extrabold text-lg">{pend.conductor}</span><span className="text-emerald-900">Contrato {pend.contrato}</span><span className="text-slate-700">{pend.telefono ? 'Cel. ' + pend.telefono : ''}{pend.conductorAnterior ? ' · antes: ' + pend.conductorAnterior : ''}</span>
      </div>}
      {modo === 'entrega' && !pend && <div className="grid sm:grid-cols-3 gap-3 bg-white rounded-xl border-2 border-amber-300 p-3">
        <Field label="Motivo sin contrato (obligatorio)"><input value={motivoSin} onChange={e => { setMotivoSin(e.target.value); setErr(''); }} className={inputCls} placeholder="Ej.: contrato en papel" /></Field>
        <Field label="Nuevo conductor"><input value={quien} onChange={e => setQuien(e.target.value)} className={inputCls} placeholder="Nombre completo" /></Field>
        <Field label="Celular (opcional)"><PhoneInput value={tel} onChange={setTel} /></Field>
      </div>}
      {modo === 'devolucion' && <div className="rounded-xl bg-white border-2 border-slate-200 p-3 text-sm">
        <p><span className="text-slate-600">Devuelve:</span> <b className="font-display text-lg">{quienDevuelve}</b></p>
        {previa ? <p className="text-slate-700">Entrega del {fCorta(previa.fecha)}: <b>{fmt(previa.km)} km</b> · gasolina <b>{nivelTxt(previa.combustibleNivel)}</b>{antes && antes.gas && antes.gas.tipo !== 'no' ? <> · {antes.gas.tipo} <b>{puntosTxt(antes.gas.nivel)}</b></> : ''} · estado <b>{previa.estadoFisico}</b>{antes ? ' · cada ítem muestra cómo estaba al entregarla' : ' · esa entrega no tuvo checklist'}.</p> : <p className="text-slate-500">No hay acta de entrega de este conductor para comparar.</p>}
      </div>}

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-3 space-y-3">
        <h3 className="font-display font-extrabold text-lg">Datos de la {modo === 'entrega' ? 'entrega' : 'devolución'}</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label="Kilometraje"><input inputMode="numeric" value={km} onChange={e => setKm(e.target.value.replace(/\D/g, ''))} className={inputCls + ' text-xl font-display font-extrabold'} /></Field>
          <FechaField value={fecha} onChange={setFecha} label="Fecha y hora" />
          <Field label="Llaves entregadas"><div className="grid grid-cols-4 gap-1">{['1', '2', '3', '4'].map(n => <button key={n} type="button" onClick={() => setLlaves(n)} className={`min-h-[52px] rounded-xl font-bold border-2 ${llaves === n ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{n}</button>)}</div></Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <NivelBtns label="Gasolina" value={gasolina} onChange={g => { setGasolina(g); setErr(''); }} />
          <div className="space-y-2">
            <span className="block text-sm font-semibold text-slate-700">Gas</span>
            <div className="grid grid-cols-3 gap-1">{[['GNV', 'GNV'], ['GLP', 'GLP'], ['no', 'No tiene']].map(([k, l]) => <button key={k} type="button" onClick={() => { setGasTipo(k); setErr(''); }} className={`min-h-[52px] rounded-xl font-bold border-2 ${gasTipo === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
            {gasTipo && gasTipo !== 'no' && <NivelBtns puntos label={`Nivel de ${gasTipo} (puntos)`} value={gasNivel} onChange={g => { setGasNivel(g); setErr(''); }} />}
          </div>
        </div>
        {antes && <p className="text-xs text-slate-500">En la entrega: gasolina {nivelTxt(antes.gasolina)}{antes.gas && antes.gas.tipo !== 'no' ? ` · ${antes.gas.tipo} ${puntosTxt(antes.gas.nivel)}` : ''}{antes.llaves != null ? ` · ${antes.llaves} llave${antes.llaves === 1 ? '' : 's'}` : ''}.</p>}
      </section>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-3 space-y-2">
        <h3 className="font-display font-extrabold text-lg">Documentos del vehículo</h3>
        <div className="grid sm:grid-cols-2 gap-2">{docsV.filter(d => !d.na || d.auto).map(d => { const I = DOC_ICON[d.key] || FileText;
          const txt = d.auto ? `Aún no le toca (vehículo ${v.anio || ''}). La primera es en ${d.primeraRT}.` : d.pendienteRT ? `Primera revisión técnica: ${d.primeraRT}${d.estado === 'ambar' ? ' (le toca este año)' : ' (pendiente)'}` : !d.fecha ? 'Sin fecha registrada' : `Vence el ${fCorta(d.fecha)}`;
          const pill = d.auto ? 'Aún no aplica' : d.pendienteRT ? (d.estado === 'ambar' ? 'Le toca este año' : 'Pendiente') : d.dias == null ? 'Sin dato' : d.dias < 0 ? `Vencido hace ${-d.dias} d` : d.dias === 0 ? 'Vence hoy' : `${d.dias} días`;
          return <div key={d.key} className={`flex items-center gap-3 rounded-xl border-2 p-2 ${d.auto ? 'border-sky-200 bg-sky-50' : COLORS[d.estado].card}`}><span className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center border ${d.auto ? 'bg-white text-sky-700' : COLORS[d.estado].card + ' ' + COLORS[d.estado].icon}`}><I className="w-5 h-5" /></span><div className="flex-1 min-w-0"><p className="font-semibold text-sm leading-tight">{d.nombre}</p><p className="text-xs text-slate-600">{txt}</p>{!d.auto && <div className="mt-1 sm:hidden"><Pill estado={d.estado}>{pill}</Pill></div>}</div>{d.auto ? <span className="text-xs font-semibold text-sky-800 text-right">{pill}</span> : <span className="hidden sm:inline-flex"><Pill estado={d.estado}>{pill}</Pill></span>}</div>; })}</div>
        {docsV.some(d => !d.na && !d.auto && d.estado === 'rojo') && <p className="text-sm font-semibold text-red-800">Hay documentos vencidos o sin fecha: revíselos antes de entregar la unidad.</p>}
      </section>

      <div className="text-xs text-slate-600 flex flex-wrap gap-3 px-1">{Object.entries(CK_EST).map(([k, [l, s, c]]) => <span key={k} className="inline-flex items-center gap-1"><span className={`w-6 h-6 rounded-md border-2 inline-flex items-center justify-center font-bold ${c}`}>{s}</span>{l}</span>)}</div>
      {CK_SECCIONES.map(sec => { const n = sec.items.filter(([k]) => items[k]).length; return (
        <section key={sec.s} className="space-y-2">
          <div className="flex items-center justify-between gap-2 sticky top-0 z-10 bg-[#f2f2f0] py-1">
            <h3 className="font-display font-extrabold text-lg">{sec.s} <span className="text-sm font-normal text-slate-500">{n}/{sec.items.length}</span></h3>
            {n < sec.items.length && <button type="button" onClick={() => todoBien(sec)} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-emerald-500 text-emerald-800 font-semibold text-sm">✓ {sec.carro ? 'Sin daños' : 'Todo bien'} en lo que falta</button>}
          </div>
          {sec.carro && <p className="text-xs text-slate-500 -mt-1">Si hay golpe o rayón, márquelo y tome foto: sirve para comparar en la devolución.</p>}
          <div className="grid lg:grid-cols-2 gap-2">{sec.items.map(([k, l]) => { const it = { k, l, carro: !!sec.carro }; return <CkFila key={k} it={it} est={items[k]} nota={notas[k]} foto={fotos[k]} antes={antes && antes.items ? antes.items[k] : null}
            onEst={val => setIt(k, val)} onNota={x => setNotas(p => ({ ...p, [k]: x }))} onFoto={f => setFotos(p => { const q = { ...p }; if (f) q[k] = f; else delete q[k]; return q; })} />; })}</div>
        </section>); })}

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-3 space-y-3">
        <h3 className="font-display font-extrabold text-lg">Estado general y observaciones</h3>
        <div className="grid grid-cols-3 gap-2">{[['Bueno', 'bg-emerald-600 border-emerald-600'], ['Regular', 'bg-amber-500 border-amber-500'], ['Con daños', 'bg-red-600 border-red-600']].map(([n, c]) => <button key={n} type="button" onClick={() => { setEstado(n); setErr(''); }} className={`min-h-[52px] rounded-xl font-semibold border-2 ${estado === n ? c + ' text-white' : 'bg-white border-slate-300'}`}>{n}</button>)}</div>
        <textarea value={obsGen} onChange={e => setObsGen(e.target.value)} rows={3} className={inputCls + ' py-2'} placeholder="Observaciones generales (limpieza, olores, ruidos, acuerdos…)" />
      </section>

      {antes && <section className={`rounded-2xl border-2 p-3 ${difs.length ? 'border-red-300 bg-red-50' : 'border-emerald-300 bg-emerald-50'}`}>
        <h3 className="font-display font-extrabold text-lg">{difs.length ? `Diferencias con la entrega (${difs.length})` : 'Sin diferencias con la entrega'}</h3>
        {difs.map(d => <p key={d.k} className="text-sm"><b>{d.l}</b>: {CK_EST[d.antes] ? CK_EST[d.antes][0] : d.antes} → <b className="text-red-700">{CK_EST[d.ahora] ? CK_EST[d.ahora][0] : d.ahora}</b>{d.nota ? ' · ' + d.nota : ''}</p>)}
        {difs.length > 0 && <p className="text-xs text-slate-600 mt-1">Quedan anotadas en la devolución para el descuento o cobro que corresponda según el contrato.</p>}
      </section>}
      {cierra && <PreguntaDanos d={dn} onChange={x => { setDanos(x); setErr(''); }} nota={preguntar ? <p className="text-sm text-slate-700">Ya vio la unidad: diga si algo de lo observado lo paga el conductor. Si elige «No», no pasa ningún cobro a Cobranzas.</p> : null} />}

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-3 space-y-3">
        <h3 className="font-display font-extrabold text-lg">Firmas</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {modo === 'entrega' && pend && pend.firmaEnChecklist && <p className="text-sm rounded-xl bg-amber-50 border-2 border-amber-300 p-3"><b>Esta firma también va al contrato {pend.contrato}</b>, en el espacio del arrendatario. Pida al conductor que firme con cuidado, como en su DNI.</p>}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">{[[null, 'Firmar en pantalla'], ['subida', 'Subir firma escaneada']].map(([k, l]) => <button key={l} type="button" aria-pressed={k ? !!firmaEsc : !firmaEsc} onClick={() => { if (k ? !firmaEsc : !!firmaEsc) { setFirmaEsc(k); setFirma(null); setPadKey(n => n + 1); } }} className={`min-h-[44px] rounded-xl border-2 px-2 text-sm font-semibold ${(k ? !!firmaEsc : !firmaEsc) ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
            {firmaEsc === 'contrato' && firma ? <div className="space-y-2"><span className="block text-sm font-semibold text-slate-700">{modo === 'entrega' ? `Conductor que recibe: ${persona || '—'}` : `Conductor que devuelve: ${persona}`}</span><div className="rounded-xl border-2 border-emerald-400 bg-white p-3 flex justify-center"><img src={firma} alt="Firma escaneada del contrato" className="max-h-32 max-w-full" /></div><p className="text-sm text-emerald-800">Se usa la firma escaneada que se subió en su contrato {pend ? pend.contrato : ''}. <button type="button" onClick={() => { setFirmaEsc('subida'); setFirma(null); }} className="underline font-semibold">Subir otra</button></p></div>
            : firmaEsc ? <div className="space-y-2"><span className="block text-sm font-semibold text-slate-700">{modo === 'entrega' ? `Conductor que recibe: ${persona || '—'}` : `Conductor que devuelve: ${persona}`}</span><FirmaEscaneada onChange={setFirma} />{modo === 'entrega' && pend && pend.firmaEnChecklist && <p className="text-xs text-slate-600">Esta firma escaneada también irá a su contrato {pend.contrato}.</p>}</div>
            : <SignaturePad key={'f' + padKey} valor={firma} label={modo === 'entrega' ? `Conductor que recibe: ${persona || '—'}` : `Conductor que devuelve: ${persona}`} onChange={setFirma} texto={modo === 'entrega' ? `Recibo la unidad ${v.placa} en el estado descrito en esta checklist.` : `Devuelvo la unidad ${v.placa} en el estado descrito en esta checklist.`} />}
          </div>
          <SignaturePad key={'r' + padKey} valor={firmaResp} label={`Responsable de Pajor: ${(nombreUsuario || '').trim() || aUsuario(usuario) || '—'}`} onChange={setFirmaResp} texto={`${modo === 'entrega' ? 'Entrego' : 'Recibo'} la unidad ${v.placa} en el estado descrito.`} />
        </div>
      </section>
    </Pantalla>
  );
}

/* ---------- PDF de la checklist (con logo) ---------- */
let logoPngP = null;
const logoPng = () => logoPngP || (logoPngP = new Promise(res => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); res({ data: c.toDataURL('image/png'), w: img.width, h: img.height }); }; img.onerror = () => res(null); img.src = LOGO; }));
const sinTildes = t => String(t == null ? '' : t);
async function pdfChecklist(r, v) {
  await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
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
  return doc.output('blob');
}
// Mismo formato que en Drive: ABC123 - NOMBRE (CHECKLIST DE ENTREGA)
const nombreArchivo = (tipo, r) => `${String(r.placa).replace(/[^A-Z0-9]/gi, '').toUpperCase()} - ${String((r.modo === 'devolucion' ? r.conductor : r.entregaA) || 'SIN CONDUCTOR').toUpperCase().trim()} (${tipo === 'Video' ? 'VIDEO' : 'CHECKLIST DE'} ${r.modo === 'devolucion' ? 'DEVOLUCION' : 'ENTREGA'})`;
const blobA64 = b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(b); });
// El servidor arma el PDF (contrato con anexos + checklist + constancia) y lo sube a Drive; aquí solo se le pide.
async function checklistADrive(r) {
  await esperarSync(r.id);
  const { data, error } = await sb.functions.invoke('drive', { body: { accion: 'armar', recId: r.id } });
  if (error) { let msg = error.message; try { const j = await error.context.json(); msg = j.error || msg; } catch (e) {} throw new Error(msg); }
  if (data && data.error) throw new Error(data.error);
  if (data && data.omitido) return { ...data, enCurso: true };
  return data;
}

/* ---------- Video de la unidad: se graba aquí, va a Drive y se borra de la página ---------- */
const VIDEO_MAX_S = 120;
const tipoVideo = () => { const MR = window.MediaRecorder; if (!MR || !MR.isTypeSupported) return ''; return ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(t => MR.isTypeSupported(t)) || ''; };
// Espera a que el registro llegue a la nube (cola de envío vacía para ese id)
const esperarSync = (id, ms = 20000) => new Promise(res => { const t0 = Date.now(); const mira = () => { if (!outbox.some(o => o.k === 'r:' + id)) return res(true); if (Date.now() - t0 > ms) return res(false); setTimeout(mira, 600); }; mira(); });
async function enviarVideo(rec, blob, onPaso) {
  const ext = /mp4/.test(blob.type) ? 'mp4' : /quicktime/.test(blob.type) ? 'mov' : 'webm';
  const path = `${rec.placa}/${rec.id}-${Date.now()}.${ext}`;
  onPaso('Subiendo el video…');
  const up = await sb.storage.from('videos').upload(path, blob, { contentType: blob.type || 'video/' + ext, upsert: false });
  if (up.error) throw new Error('No se pudo subir el video: ' + up.error.message);
  onPaso('Esperando que el registro quede guardado…');
  await esperarSync(rec.id);
  onPaso('Enviando a Google Drive…');
  const { data, error } = await sb.functions.invoke('drive', { body: { accion: 'video', recId: rec.id, path, nombre: `${nombreArchivo('Video', rec)}.${ext}` } });
  if (error) { let msg = error.message; try { const j = await error.context.json(); msg = j.error || msg; } catch (e) {} throw new Error(msg); }
  if (data && data.error) throw new Error(data.error);
  return data;
}
async function reintentarVideo(rec) {
  const { data, error } = await sb.functions.invoke('drive', { body: { accion: 'video', recId: rec.id, path: rec.videoPendiente.path, nombre: rec.videoPendiente.nombre } });
  if (error) { let msg = error.message; try { const j = await error.context.json(); msg = j.error || msg; } catch (e) {} throw new Error(msg); }
  if (data && data.error) throw new Error(data.error);
  return data;
}

function VideoForm({ v, rec, online, onClose, onListo, toast }) {
  const vidRef = useRef(null); const recRef = useRef(null); const chunks = useRef([]); const stream = useRef(null); const timer = useRef(null);
  const [fase, setFase] = useState('inicio'); // inicio | camara | grabando | revisar | enviando | listo | error
  const [seg, setSeg] = useState(0); const [blob, setBlob] = useState(null); const [url, setUrl] = useState(''); const [msg, setMsg] = useState(''); const [paso, setPaso] = useState('');
  const soporta = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && tipoVideo());
  const parar = () => { if (stream.current) { stream.current.getTracks().forEach(t => t.stop()); stream.current = null; } clearInterval(timer.current); };
  useEffect(() => () => { parar(); if (url) URL.revokeObjectURL(url); }, []);
  const abrirCamara = async () => {
    setMsg('');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 24 } }, audio: true });
      stream.current = s; setFase('camara'); setTimeout(() => { if (vidRef.current) { vidRef.current.srcObject = s; vidRef.current.play().catch(() => {}); } }, 50);
    } catch (e) { setMsg('No se pudo abrir la cámara. Revise el permiso de cámara y micrófono del navegador, o use "Elegir un video ya grabado".'); }
  };
  const grabar = () => {
    const tipo = tipoVideo(); chunks.current = [];
    const mr = new MediaRecorder(stream.current, { mimeType: tipo, videoBitsPerSecond: 1100000, audioBitsPerSecond: 48000 });
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.current.push(e.data); };
    mr.onstop = () => { const b = new Blob(chunks.current, { type: tipo.split(';')[0] }); setBlob(b); const u = URL.createObjectURL(b); setUrl(u); setFase('revisar'); parar(); };
    recRef.current = mr; mr.start(1000); setSeg(0); setFase('grabando');
    const t0 = Date.now(); timer.current = setInterval(() => { const s2 = Math.floor((Date.now() - t0) / 1000); setSeg(s2); if (s2 >= VIDEO_MAX_S && mr.state === 'recording') mr.stop(); }, 250);
  };
  const detener = () => { if (recRef.current && recRef.current.state === 'recording') recRef.current.stop(); };
  const archivo = f => { if (!f) return; if (f.size > 45 * 1024 * 1024) { setMsg(`Ese video pesa ${(f.size / 1048576).toFixed(0)} MB; el máximo es 45 MB. Grábelo aquí en la página (sale más liviano) o recórtelo.`); return; } setBlob(f); setUrl(URL.createObjectURL(f)); setFase('revisar'); };
  const enviar = async () => {
    if (!online) return setMsg('Sin conexión. El video necesita internet para enviarse.');
    setFase('enviando'); setMsg('');
    try { const d = await enviarVideo(rec, blob, setPaso); setFase('listo'); onListo && onListo(d); }
    catch (e) { setMsg(e.message || 'No se pudo enviar.'); setFase('error'); }
  };
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const pesoMB = blob ? blob.size / 1048576 : 0;
  return (
    <Pantalla titulo={`Video de ${rec.modo === 'devolucion' ? 'devolución' : 'entrega'} · ${v.placa}`} sub={rec.modo === 'devolucion' ? rec.conductor : rec.entregaA} onClose={() => { if (fase === 'grabando' || fase === 'enviando') return; if (fase === 'revisar' && !window.confirm('¿Salir sin enviar el video?')) return; parar(); onClose(); }}>
      {fase === 'inicio' && <div className="space-y-4">
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-2">
          <p className="font-display font-extrabold text-lg">Dé una vuelta completa alrededor del carro</p>
          <ul className="text-sm text-slate-700 list-disc pl-5 space-y-1"><li>Empiece por la placa delantera y siga en un solo sentido.</li><li>Acérquese a los golpes o rayones y dígalos en voz alta.</li><li>Termine con el tablero encendido (kilometraje y combustible).</li><li>Máximo {VIDEO_MAX_S / 60} minutos. Al enviarlo se guarda en la carpeta de {v.placa} en Google Drive y se borra de la página.</li></ul>
        </div>
        {soporta ? <Btn className="w-full text-lg" onClick={abrirCamara}><Camera className="w-6 h-6" />Abrir cámara</Btn> : <p className="text-sm text-amber-800">Este navegador no permite grabar dentro de la página. Use "Elegir un video ya grabado".</p>}
        <label className="block w-full min-h-[52px] rounded-xl border-2 border-dashed border-slate-400 bg-white text-center font-semibold py-3 cursor-pointer">Elegir un video ya grabado<input type="file" accept="video/*" className="sr-only" onChange={e => archivo(e.target.files && e.target.files[0])} /></label>
        <button onClick={onClose} className="w-full min-h-[44px] text-sm text-slate-600 underline">Grabar más tarde</button>
      </div>}
      {(fase === 'camara' || fase === 'grabando') && <div className="space-y-3">
        <div className="relative rounded-2xl overflow-hidden bg-black"><video ref={vidRef} muted playsInline className="w-full max-h-[60vh] object-contain" />
          {fase === 'grabando' && <span className="absolute top-3 left-3 bg-red-600 text-white font-bold px-3 py-1 rounded-full text-sm">● {mmss(seg)} / {mmss(VIDEO_MAX_S)}</span>}</div>
        {fase === 'camara' ? <Btn className="w-full text-lg" variant="red" onClick={grabar}>● Empezar a grabar</Btn> : <Btn variant="dark" className="w-full text-lg" onClick={detener}>■ Terminar video</Btn>}
      </div>}
      {(fase === 'revisar' || fase === 'error') && <div className="space-y-3">
        <video src={url} controls playsInline className="w-full max-h-[55vh] rounded-2xl bg-black" />
        <p className="text-sm text-slate-600">Peso: {pesoMB.toFixed(1)} MB</p>
        {msg && <p className="text-red-700 font-semibold">{msg}</p>}
        <div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={() => { if (url) URL.revokeObjectURL(url); setBlob(null); setUrl(''); setFase('inicio'); }}>Repetir</Btn><Btn onClick={enviar}><Send className="w-5 h-5" />Enviar a Drive</Btn></div>
      </div>}
      {fase === 'enviando' && <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 text-center space-y-2"><RefreshCw className="w-10 h-10 mx-auto animate-spin text-[#a87a1c]" /><p className="font-semibold">{paso}</p><p className="text-sm text-slate-600">No cierre esta pantalla.</p></div>}
      {fase === 'listo' && <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 text-center space-y-3"><Check className="w-12 h-12 mx-auto text-emerald-600" /><p className="font-display font-extrabold text-xl">Video guardado en Google Drive</p><p className="text-sm text-slate-700">Drive confirmó el archivo completo y se borró de la página.</p><Btn variant="ghost" className="w-full" onClick={onClose}>Terminar</Btn></div>}
      {fase !== 'revisar' && fase !== 'error' && msg && <p className="text-red-700 font-semibold">{msg}</p>}
    </Pantalla>
  );
}

function EntregaExtras({ r, v, online, toast, onVideo }) {
  const [busy, setBusy] = useState('');
  const ck = r.checklist; const n = CK_ITEMS.filter(it => ck.items[it.k] === 'obs' || ck.items[it.k] === 'falta');
  const verPdf = async () => { setBusy('pdf'); try { const b = await pdfChecklist(r, v); guardarArchivo(nombreArchivo('Checklist', r) + '.pdf', b, 'application/pdf'); } catch (e) { toast('No se pudo generar el PDF'); } setBusy(''); };
  const aDrive = async () => { setBusy('drive'); try { const d = await checklistADrive(r); toast(d && d.enCurso ? 'Ya se está armando, espere un momento' : 'PDF armado y guardado en Google Drive'); } catch (e) { toast(e.message); } setBusy(''); };
  const reint = async () => { setBusy('video'); try { await reintentarVideo(r); toast('Video guardado en Google Drive'); } catch (e) { toast(e.message); } setBusy(''); };
  const b = 'min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1 disabled:opacity-50';
  return (
    <div className="space-y-2">
      <p className="text-slate-700">Checklist: {CK_ITEMS.length - n.length} bien o no aplica{n.length ? ` · ${n.length} observado${n.length === 1 ? '' : 's'} o faltante${n.length === 1 ? '' : 's'}: ${n.map(it => it.l).join(', ')}` : ''} · gasolina {nivelTxt(ck.gasolina)}{ck.gas && ck.gas.tipo !== 'no' ? ` · ${ck.gas.tipo} ${puntosTxt(ck.gas.nivel)}` : ''} · {ck.llaves} llave{ck.llaves === 1 ? '' : 's'}</p>
      {ck.diferencias && ck.diferencias.length > 0 && <p className="text-red-800"><b>Diferencias con la entrega:</b> {ck.diferencias.map(d => d.l).join(', ')}</p>}
      <div className="flex flex-wrap gap-2">
        <button onClick={verPdf} disabled={!!busy} className={b}><FileText className="w-4 h-4" />{busy === 'pdf' ? 'Generando…' : 'Descargar PDF'}</button>
        {r.pdfDrive ? <a href={r.pdfDrive.url} target="_blank" rel="noopener" className={b}><ExternalLink className="w-4 h-4" />Checklist en Drive</a> : online && <button onClick={aDrive} disabled={!!busy} className={b}>{busy === 'drive' ? 'Enviando…' : 'Enviar checklist a Drive'}</button>}
        {r.video ? <a href={r.video.url} target="_blank" rel="noopener" className={b}><Camera className="w-4 h-4" />Ver video en Drive</a> : r.videoPendiente ? online && <button onClick={reint} disabled={!!busy} className={b}>{busy === 'video' ? 'Enviando…' : 'Reintentar envío del video'}</button> : <button onClick={onVideo} className={b}><Camera className="w-4 h-4" />Grabar video</button>}
      </div>
    </div>
  );
}

function Bandera({ iso }) {
  const B = { PE: [['#D91023', 0, 0, 8, 16], ['#fff', 8, 0, 8, 16], ['#D91023', 16, 0, 8, 16]], VE: [['#FFCC00', 0, 0, 24, 5.34], ['#00247D', 0, 5.33, 24, 5.34], ['#CF142B', 0, 10.66, 24, 5.34]], CO: [['#FCD116', 0, 0, 24, 8], ['#003893', 0, 8, 24, 4], ['#CE1126', 0, 12, 24, 4]], EC: [['#FFDD00', 0, 0, 24, 8], ['#034EA2', 0, 8, 24, 4], ['#ED1C24', 0, 12, 24, 4]], CL: [['#fff', 0, 0, 24, 8], ['#D52B1E', 0, 8, 24, 8], ['#0039A6', 0, 0, 8, 8]], BO: [['#D52B1E', 0, 0, 24, 5.34], ['#F9E300', 0, 5.33, 24, 5.34], ['#007934', 0, 10.66, 24, 5.34]], AR: [['#74ACDF', 0, 0, 24, 5.34], ['#fff', 0, 5.33, 24, 5.34], ['#74ACDF', 0, 10.66, 24, 5.34]] }[iso];
  if (!B) return <span className="w-6 h-4 rounded-sm bg-slate-300 inline-flex items-center justify-center text-[9px] font-bold text-slate-700 shrink-0" aria-hidden="true">+</span>;
  return <svg viewBox="0 0 24 16" className="w-6 h-4 rounded-sm shrink-0 border border-black/15" aria-hidden="true">{B.map(([c, x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={c} />)}{iso === 'CL' && <circle cx="4" cy="4" r="1.6" fill="#fff" />}{iso === 'VE' && [6, 9, 12, 15, 18].map(x => <circle key={x} cx={x} cy={x === 12 ? 6.8 : 7.6} r=".7" fill="#fff" />)}{iso === 'AR' && <circle cx="12" cy="8" r="1.6" fill="#F6B40E" />}{iso === 'EC' && <circle cx="12" cy="8" r="1.8" fill="#8a6d1f" />}</svg>;
}
function PhoneInput({ value, onChange }) {
  const ini = partirTel(value);
  const [code, setCode] = useState(ini.code); const [num, setNum] = useState(ini.num);
  const [abierto, setAbierto] = useState(false); const [otro, setOtro] = useState(!PAISES.some(p => p.code === ini.code));
  const ref = useRef(null);
  useEffect(() => { if (!abierto) return; const h = e => { if (ref.current && !ref.current.contains(e.target)) setAbierto(false); }; document.addEventListener('pointerdown', h); return () => document.removeEventListener('pointerdown', h); }, [abierto]);
  const p = otro ? null : PAISES.find(x => x.code === code);
  const emitir = (c, n) => onChange(unirTel(c, n));
  const max = p ? p.len[1] : 13;
  return (
    <div ref={ref} className="relative flex gap-2">
      <button type="button" aria-haspopup="listbox" aria-expanded={abierto} aria-label={`Código de país: ${p ? p.nombre + ' ' + p.code : 'otro'}`} onClick={() => setAbierto(!abierto)} className="min-h-[52px] px-2.5 rounded-xl border-2 border-slate-300 bg-white inline-flex items-center gap-1.5 font-semibold shrink-0 focus:border-[#c9962b]">
        <Bandera iso={p ? p.iso : ''} /><span className="tabular-nums">{p ? code : 'Otro'}</span><ChevronRight className="w-4 h-4 rotate-90 text-slate-500" />
      </button>
      {otro && <input aria-label="Código de país" value={code} onChange={e => { const c = '+' + e.target.value.replace(/\D/g, '').slice(0, 4); setCode(c); emitir(c, num); }} className={inputCls + ' w-20 shrink-0'} inputMode="tel" />}
      <input aria-label="Número de celular" inputMode="tel" value={agrupar(num)} onChange={e => { const n = e.target.value.replace(/\D/g, '').slice(0, max); setNum(n); emitir(code, n); }} className={inputCls + ' flex-1 min-w-0 tabular-nums'} placeholder={code === '+51' && !otro ? '9__ ___ ___' : 'Número'} />
      {abierto && <ul role="listbox" className="absolute z-30 top-full left-0 mt-1 w-60 max-w-[85vw] bg-white rounded-xl border-2 border-slate-200 shadow-xl py-1">
        {PAISES.map(x => <li key={x.iso}><button type="button" role="option" aria-selected={!otro && x.code === code} onClick={() => { setCode(x.code); setOtro(false); setAbierto(false); const n = num.slice(0, x.len[1]); setNum(n); emitir(x.code, n); }} className={`w-full min-h-[44px] px-3 flex items-center gap-2 text-left ${!otro && x.code === code ? 'bg-amber-50 font-semibold' : ''}`}><Bandera iso={x.iso} /><span className="flex-1">{x.nombre}</span><span className="text-slate-500 tabular-nums">{x.code}</span></button></li>)}
        <li><button type="button" role="option" aria-selected={otro} onClick={() => { setOtro(true); setCode('+'); setAbierto(false); emitir('+', num); }} className="w-full min-h-[44px] px-3 flex items-center gap-2 text-left border-t border-slate-200"><Bandera iso="" /><span className="flex-1">Otro país</span></button></li>
      </ul>}
    </div>
  );
}
// Documentos cuya fecha se movió hacia atrás en el formulario Editar (necesitan motivo).
const docsRetrocedidos = (docsAntes, f) => DOC_KEYS.filter(k => { const a = (docsAntes || {})[k]; return a && a !== 'NA' && f[k] && f[k] !== 'NA' && f[k] < a; });
// Corrección de una fecha de vencimiento mal cargada (p. ej. al importar el Excel): puede ser anterior, pide motivo y guarda el valor de antes.
function corregirDocFecha(v, key, nombre, fecha, motivo) {
  const antes = (v.docs || {})[key] || '';
  if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return { error: 'Indique la fecha correcta de vencimiento.' };
  if (fecha === antes) return { error: 'La fecha correcta es igual a la que ya figura. No hay nada que corregir.' };
  if (!motivo || motivo.trim().length < 3) return { error: 'Escriba el motivo de la corrección (queda en el historial).' };
  const txtAntes = antes && antes !== 'NA' ? fCorta(antes + 'T12:00') : 'sin fecha';
  return { patch: { docs: { ...(v.docs || {}), [key]: fecha } }, desc: `Corrección de fecha · ${nombre}: vencía ${txtAntes} → ahora ${fCorta(fecha + 'T12:00')} (${motivo.trim()})`, extra: { conductor: v.conductor, docCorreccion: { key, antes, ahora: fecha, motivo: motivo.trim() } } };
}
// ---------- Documentos en Drive (por ahora solo SOAT): PLACA / PLACA - DOCUMENTOS / SOAT / PLACA - SOAT (emisión) (vencimiento).pdf ----------
const DOC_ARCHIVO = { soat: 'SOAT' };
const fAA = iso => { const [y, m, d] = String(iso).slice(0, 10).split('-'); return `${d}-${m}-${y.slice(2)}`; };
const nombreDocArchivo = (placa, key, emision, vence) => `${placa} - ${DOC_ARCHIVO[key]} (${fAA(emision)}) (${fAA(vence)}).pdf`;
// último archivo subido de ese documento (registro no anulado con docArchivo)
const archivoDoc = (records, placa, key) => records.filter(r => r.placa === placa && !r.anulado && r.docArchivo && r.docArchivo.key === key).sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0] || null;
const MAX_DOC_MB = 8;
// PDF tal cual; una foto se achica y se pone en una hoja A4 en PDF
async function aPdfDoc(file) {
  const esPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
  let blob;
  if (esPdf) blob = file;
  else if (/^image\//.test(file.type)) {
    const img = await comprimirBlob(file, 2000, 0.85); const url = await aDataUrl(img);
    const dim = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res([im.width, im.height]); im.onerror = rej; im.src = url; });
    await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const M = 8, W = 210 - 2 * M, H = 297 - 2 * M, k = Math.min(W / dim[0], H / dim[1]);
    doc.addImage(url, 'JPEG', M + (W - dim[0] * k) / 2, M, dim[0] * k, dim[1] * k);
    blob = doc.output('blob');
  } else throw new Error('El archivo debe ser un PDF o una foto.');
  if (blob.size > MAX_DOC_MB * 1048576) throw new Error(`El archivo pesa más de ${MAX_DOC_MB} MB. Use uno más liviano.`);
  const b64 = String(await aDataUrl(blob)).split(',')[1] || '';
  if (!b64.startsWith('JVBER')) throw new Error('El archivo no es un PDF válido.');
  return b64;
}
function validarDocArchivo({ file, emision, vence }) {
  if (!file) return 'Suba el SOAT: es obligatorio (PDF o foto).';
  if (!emision) return 'Indique la fecha de emisión del SOAT.';
  if (!vence) return 'Indique la fecha de vencimiento.';
  if (emision >= vence) return 'La fecha de emisión debe ser anterior al vencimiento.';
  return '';
}
// sube a Drive por la función segura "drive" y devuelve lo que se guarda en el registro
async function subirDocArchivo(v, key, file, emision, vence) {
  if (!navigator.onLine) throw new Error('Se necesita internet para subir el SOAT a Drive.');
  const base64 = await aPdfDoc(file);
  const { data: d, error } = await sb.functions.invoke('documentos', { body: { accion: 'documento', doc: key, placa: v.placa, emision, vence, base64 } });
  if (error) { let m = 'No se pudo guardar en Google Drive'; try { const j = await error.context.json(); m = j.error || m; } catch (e) {} throw new Error(m); }
  if (!d || !d.url) throw new Error('Drive no devolvió el enlace del archivo. Intente de nuevo.');
  return { key, id: d.id, url: d.url, carpeta: d.carpeta || '', nombre: d.nombre || nombreDocArchivo(v.placa, key, emision, vence), emision, vence, subido: new Date().toISOString() };
}
// ---------- Lectura automática del SOAT (formato oficial APESEG/MTC: Desde, Hasta, Placa) ----------
const isoValida = (y, m, d) => { const t = new Date(Date.UTC(+y, +m - 1, +d)); return t.getUTCFullYear() === +y && t.getUTCMonth() === +m - 1 && t.getUTCDate() === +d && +y >= 2000 && +y <= 2100 ? `${y}-${m}-${d}` : null; };
const masUnAnio = iso => { const [y, m, d] = iso.split('-'); return `${+y + 1}-${m}-${d}`; };
const normPl = p => String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const difPl = (a, b) => a.length !== b.length ? 99 : [...a].filter((c, i) => c !== b[i]).length;
function datosTextoSoat(txt) {
  const T = String(txt || '');
  const fechas = []; const re = /(\d{4})-(\d{2})-(\d{2})|(\d{2})\s?[\/.\-]\s?(\d{2})\s?[\/.\-]\s?(\d{4})|\b(\d{2})(\d{2})(20\d{2})\b|\b(20\d{2})(\d{2})(\d{2})\b/g; let m;
  const tope = new Date().getFullYear() + 2; // un SOAT no empieza años adelante: descarta lecturas como 2073 (era 2023)
  while ((m = re.exec(T))) { const f = m[1] ? isoValida(m[1], m[2], m[3]) : m[4] ? isoValida(m[6], m[5], m[4]) : m[7] ? isoValida(m[9], m[8], m[7]) : isoValida(m[10], m[11], m[12]); if (f && +f.slice(0, 4) <= tope) fechas.push(f); }
  // la vigencia del SOAT es de un año: se busca la pareja (fecha, fecha + 1 año) que más se repite (va dos veces: póliza y control policial)
  const cnt = {}; fechas.forEach(f => { cnt[f] = (cnt[f] || 0) + 1; });
  let par = null;
  Object.keys(cnt).forEach(a => { const b = masUnAnio(a); if (cnt[b]) { const sc = cnt[a] + cnt[b]; if (!par || sc > par.sc || (sc === par.sc && a > par.desde)) par = { desde: a, hasta: b, sc }; } });
  // placa: después de la palabra "Placa" (en la misma línea o en las 2 siguientes)
  const L = T.split(/\r?\n/).map(l => l.trim()).filter(Boolean); let placa = '';
  const i = L.findIndex(l => /\bPla[cz]a\b/i.test(l));
  if (i >= 0) {
    const cands = [...L[i].replace(/^.*?\bPla[cz]a\b\s*[:.]?\s*/i, '').split(/\s+/), ...(L[i + 1] || '').split(/\s+/).slice(0, 1), ...(L[i + 2] || '').split(/\s+/).slice(0, 1)];
    const c = cands.map(normPl).find(x => /^[A-Z0-9]{5,7}$/.test(x) && /\d/.test(x) && /[A-Z]/.test(x)); placa = c || '';
  }
  // si no hay pareja de un año exacto, se usan las fechas que siguen a "Desde" y "Hasta"
  if (!par) {
    const tras = w => { const mm = new RegExp(w + '[^0-9]{0,25}(\\d{2})\\s?[\\/.\\-]\\s?(\\d{2})\\s?[\\/.\\-]\\s?(\\d{4})', 'i').exec(T); return mm ? isoValida(mm[3], mm[2], mm[1]) : null; };
    const de = tras('Desde'), ha = tras('Hasta'); if (de && ha && ha > de) par = { desde: de, hasta: ha };
  }
  return { desde: par ? par.desde : '', hasta: par ? par.hasta : '', placa, soat: /SOAT/i.test(T) };
}
// texto de un PDF (si es electrónico, exacto); si no tiene texto, se lee la imagen
async function textoPdf(file) {
  await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
  const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise; let out = '';
  for (let n = 1; n <= Math.min(pdf.numPages, 2); n++) {
    const tc = await (await pdf.getPage(n)).getTextContent(); let y = null;
    tc.items.forEach(it => { const yy = Math.round(it.transform[5]); out += (y !== null && Math.abs(yy - y) > 3 ? '\n' : ' ') + it.str; y = yy; }); out += '\n';
  }
  return out;
}
async function leerSoat(file, onPaso) {
  const esPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
  let txt = '', porOcr = false;
  if (esPdf) { onPaso('Leyendo el PDF…'); try { txt = await textoPdf(file); } catch (e) { txt = ''; } }
  if (!datosTextoSoat(txt).hasta) {
    onPaso('Leyendo la imagen (puede tardar unos segundos)…'); porOcr = true;
    const url = esPdf ? await archivoAImagen(file, 2200, true) : await aDataUrl(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const k = Math.max(1, Math.min(4, 1800 / Math.max(img.naturalWidth, 1))); // las fotos chicas se agrandan: se leen mejor
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, c.width, c.height);
    await cargarScriptUna('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
    const w = await window.Tesseract.createWorker('spa'); const { data } = await w.recognize(c); await w.terminate(); txt = data.text;
  }
  return { ...datosTextoSoat(txt), porOcr };
}
window.__pruebaSoat = { datosTextoSoat }; // solo para las pruebas automáticas
// avisos al comparar lo leído con la unidad
const avisosSoat = (r, placaUnidad) => { const a = []; if (r && r.placa) { const d = difPl(normPl(r.placa), normPl(placaUnidad)); if (d > (r.porOcr ? 1 : 0)) a.push(`El SOAT parece ser de la placa ${r.placa}, no de ${placaUnidad}.`); } return a; };
function ArchivoDocInput({ file, onChange, onLeido, paso }) {
  return (
    <div>
      <span className="block text-sm font-semibold text-slate-700 mb-1">Archivo del SOAT (obligatorio)</span>
      <label className="min-h-[52px] rounded-xl border-2 border-dashed border-slate-400 flex items-center justify-center gap-2 font-semibold text-slate-700 cursor-pointer bg-slate-50 px-3 text-center">
        <Upload className="w-5 h-5 shrink-0" /><span className="break-all">{file ? file.name : 'Elegir PDF o tomar foto'}</span>
        <input type="file" accept="application/pdf,image/*" aria-label="Archivo del SOAT" className="sr-only" onChange={e => onChange(e.target.files && e.target.files[0] || null)} />
      </label>
      {paso && <p className="text-sm font-semibold text-[#a87a1c] mt-1" role="status">{paso}</p>}
      <p className="text-xs text-slate-500 mt-1">Va a Google Drive: {'PLACA - DOCUMENTOS › SOAT'}. Si es foto, se convierte en PDF.</p>
    </div>
  );
}
function RenovarDocForm({ v, d, onClose, onSave, onCorregir, onSubirActual, modoInicial }) {
  const conArchivo = !!DOC_ARCHIVO[d.key];
  const [modo, setModo] = useState(modoInicial || 'renovar'); const [file, setFile] = useState(null); const [emision, setEmision] = useState(''); const [busy, setBusy] = useState(false);
  const [leido, setLeido] = useState(null); const [paso, setPaso] = useState(''); const [okAviso, setOkAviso] = useState(false);
  const elegirArchivo = async f => {
    // si las fechas las puso el archivo anterior, se limpian: no deben quedar las de otro SOAT
    const prev = leido; if (prev && !prev.error) { if (prev.desde && emision === prev.desde) setEmision(''); if (prev.hasta && modo !== 'subir' && fecha === prev.hasta) setFecha(''); }
    setFile(f); setErr(''); setLeido(null); setOkAviso(false); if (!f || !conArchivo) return;
    try { const r = await leerSoat(f, setPaso); setLeido(r); if (r.desde) setEmision(r.desde); if (r.hasta && modo !== 'subir') setFecha(r.hasta); }
    catch (e) { setLeido({ error: true }); }
    setPaso('');
  };
  const avisos = leido && !leido.error ? [...avisosSoat(leido, v.placa), ...(modo === 'subir' && leido.hasta && leido.hasta !== (v.docs || {})[d.key] ? [`El SOAT dice que vence el ${fCorta(leido.hasta + 'T12:00')}, pero en la ficha figura ${fCorta(((v.docs || {})[d.key] || '') + 'T12:00')}. Si la ficha está mal, use "Corregir fecha"; si es un SOAT nuevo, use "Actualizar".`] : [])] : [];
  const LeidoInfo = () => !file || paso ? null : leido && leido.error ? <p className="text-sm text-amber-800 font-semibold">No se pudo leer el SOAT. Escriba las fechas.</p>
    : leido && (leido.desde || leido.hasta) ? <p className="text-sm text-emerald-800 font-semibold">Se leyó del SOAT: vigencia {leido.desde ? fCorta(leido.desde + 'T12:00') : '?'} al {leido.hasta ? fCorta(leido.hasta + 'T12:00') : '?'}{leido.placa ? ` · placa ${leido.placa}` : ''}. Revise antes de guardar.</p>
    : leido ? <p className="text-sm text-amber-800 font-semibold">No se encontraron las fechas en el archivo. Escríbalas.</p> : null;
  const Avisos = () => avisos.length ? <div className="rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm text-red-900 space-y-1">{avisos.map(a => <p key={a} className="font-semibold">{a}</p>)}<label className="flex items-center gap-2 pt-1"><input type="checkbox" checked={okAviso} onChange={e => setOkAviso(e.target.checked)} className="w-5 h-5" />Revisé y sí es el SOAT correcto de esta unidad</label></div> : null;
  const actual = v.docs && v.docs[d.key] && v.docs[d.key] !== 'NA' ? v.docs[d.key] : '';
  const [fecha, setFecha] = useState(''); const [costo, setCosto] = useState(''); const [lugar, setLugar] = useState(''); const [foto, setFoto] = useState(null); const [err, setErr] = useState('');
  const [corr, setCorr] = useState(false); const [motivo, setMotivo] = useState(''); const [pasoRT, setPasoRT] = useState('');
  const pieza = (CATEGORIAS['Documentos/Carrocería/Auxilio'].find(x => x[0] === d.key) || [d.key, d.nombre])[1];
  const subirActual = async () => {
    if (paso) return setErr('Espere a que termine de leer el SOAT.');
    const e = validarDocArchivo({ file, emision, vence: actual }); if (e) return setErr(e);
    if (avisos.length && !okAviso) return setErr('Revise el aviso en rojo y marque la casilla si el SOAT es correcto.');
    setBusy(true); setErr('');
    try { const docArchivo = await subirDocArchivo(v, d.key, file, emision, actual); setBusy(false); onSubirActual({ id: uid(), tipo: 'ajuste', placa: v.placa, conductor: v.conductor, fecha: new Date().toISOString(), descripcion: `${d.nombre} subido a Drive · emisión ${fCorta(emision + 'T12:00')} · vence ${fCorta(actual + 'T12:00')}`, docArchivo, docEmision: emision }); }
    catch (x) { setBusy(false); setErr(x.message || String(x)); }
  };
  const submit = async () => {
    if (busy) return;
    if (corr) { const r = corregirDocFecha(v, d.key, d.nombre, fecha, motivo); if (r.error) return setErr(r.error); return onCorregir(r); }
    if (!fecha) return setErr('Indique la nueva fecha de vencimiento.');
    if (actual && fecha <= actual) return setErr(`La nueva fecha debe ser posterior al vencimiento actual (${fCorta(actual + 'T12:00')}).`);
    if (costo !== '' && !(Number(costo) >= 0)) return setErr('Costo inválido.');
    if (conArchivo && paso) return setErr('Espere a que termine de leer el SOAT.');
    if (conArchivo) { const e = validarDocArchivo({ file, emision, vence: fecha }); if (e) return setErr(e); }
    if (conArchivo && avisos.length && !okAviso) return setErr('Revise el aviso en rojo y marque la casilla si el SOAT es correcto.');
    let docArchivo = null;
    if (conArchivo) { setBusy(true); setErr(''); try { docArchivo = await subirDocArchivo(v, d.key, file, emision, fecha); } catch (e) { setBusy(false); return setErr(e.message || String(e)); } setBusy(false); }
    onSave({ ...(docArchivo ? { docArchivo, docEmision: emision } : {}), id: uid(), tipo: 'mantenimiento', placa: v.placa, conductor: v.conductor, fecha: new Date().toISOString(), km: v.kmActual, categoria: 'Documentos/Carrocería/Auxilio', pieza, piezaKey: null, posicion: '', costo: Number(costo) || 0, taller: lugar.trim(), foto, frecuencia: null, docKey: d.key, docFecha: fecha, ...(d.key === 'citv' && pasoRT ? { docRevision: pasoRT } : {}), descripcion: (d.key === 'citv' && pasoRT ? `Pasó la revisión el ${fCorta(pasoRT + 'T12:00')} · ` : '') + (actual ? `Vencía el ${fCorta(actual + 'T12:00')}` : 'Primer registro de este documento'), estado: 'registrado' });
  };
  return (
    <Sheet title={`${corr ? 'Corregir' : 'Actualizar'} ${d.nombre} · ${v.placa}`} onClose={onClose} icon={RefreshCw}>
      {modo === 'subir' && !corr ? <>
      <p className="text-sm text-slate-600">Suba el {d.nombre} que ya está vigente (vence el <b>{fCorta(actual + 'T12:00')}</b>). No cambia la fecha ni suma gasto.</p>
      <ArchivoDocInput file={file} onChange={elegirArchivo} paso={paso} />
      <LeidoInfo />
      <Field label="Fecha de emisión (inicio de vigencia, «Desde»)"><input type="date" value={emision} max={actual} onChange={e => { setEmision(e.target.value); setErr(''); }} className={inputCls} /></Field>
      <Avisos />
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={subirActual} disabled={busy}><Upload className="w-5 h-5" />{busy ? 'Subiendo a Drive…' : 'Subir a Drive'}</Btn>
      <button type="button" onClick={() => { setModo('renovar'); setErr(''); }} className="w-full min-h-[44px] text-sm font-semibold underline text-slate-600">Volver: es un SOAT nuevo</button>
      </> : corr ? <>
      <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">Use esto solo si la fecha que figura está mal (por ejemplo, se cargó mal del Excel). No es una renovación: no suma gasto. En el historial quedan la fecha anterior y el motivo.</div>
      <p className="text-sm text-slate-600">Fecha que figura ahora: <b>{fCorta(actual + 'T12:00')}</b>.</p>
      <Field label="Fecha correcta de vencimiento" hint="Puede ser anterior a la actual, incluso ya vencida."><input type="date" value={fecha} onChange={e => { setFecha(e.target.value); setErr(''); }} className={inputCls} /></Field>
      {fecha && fecha < dayKey(Date.now()) && <p className="text-sm font-semibold text-red-800">Con esta fecha el documento queda VENCIDO y la unidad pasa a rojo.</p>}
      <Field label="Motivo de la corrección"><input value={motivo} onChange={e => { setMotivo(e.target.value); setErr(''); }} className={inputCls} placeholder="Ej.: error al importar el Excel" /></Field>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />Guardar corrección</Btn>
      <button type="button" onClick={() => { setCorr(false); setFecha(''); setErr(''); }} className="w-full min-h-[44px] text-sm font-semibold underline text-slate-600">Volver: ya tengo el documento nuevo</button>
      </> : <>
      <p className="text-sm text-slate-600">Úselo cuando ya tenga el documento nuevo en mano. {actual ? <>Vencimiento actual: <b>{fCorta(actual + 'T12:00')}</b>.</> : 'Aún no tiene fecha registrada.'}</p>
      {d.key === 'citv' && <Field label="Pasó la revisión el (opcional)" hint={`Calcula el vencimiento: ${v.uso === 'servicio' ? '6 meses después (servicio)' : '1 año después (particular)'}.`}><input type="date" value={pasoRT} max={dayKey(Date.now())} onChange={e => { setPasoRT(e.target.value); if (e.target.value) setFecha(venceRT(e.target.value, v.uso)); setErr(''); }} className={inputCls} /></Field>}
      <Field label="Nueva fecha de vencimiento" hint={d.key === 'citv' ? `Esta unidad es de uso ${v.uso === 'servicio' ? 'servicio: la revisión técnica es cada 6 meses' : 'particular: la revisión técnica es cada año'}.` : undefined}><input type="date" value={fecha} onChange={e => setFecha(e.target.value)} className={inputCls} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Costo (opcional)"><input inputMode="decimal" value={costo} onChange={e => setCosto(e.target.value.replace(/[^\d.]/g, ''))} className={inputCls} placeholder="S/" /></Field>
        <Field label="Dónde se tramitó (opcional)"><input value={lugar} onChange={e => setLugar(e.target.value)} className={inputCls} placeholder={d.key === 'soat' ? 'Aseguradora' : 'Centro / taller'} /></Field>
      </div>
      {conArchivo ? <>
      <Field label="Fecha de emisión (inicio de vigencia, «Desde»)"><input type="date" value={emision} onChange={e => { setEmision(e.target.value); setErr(''); }} className={inputCls} /></Field>
      <ArchivoDocInput file={file} onChange={elegirArchivo} paso={paso} />
      <LeidoInfo />
      <Avisos />
      </> : <PhotoInput label="Foto del documento (opcional)" value={foto} onChange={setFoto} />}
      <p className="text-xs text-slate-500">Queda en el historial del vehículo y, si pone un costo, se suma a sus gastos.</p>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit} disabled={busy}><Check className="w-5 h-5" />{busy ? 'Subiendo a Drive…' : 'Guardar nueva fecha'}</Btn>
      {conArchivo && actual && onSubirActual && <button type="button" onClick={() => { setModo('subir'); setErr(''); }} className="w-full min-h-[44px] text-sm font-semibold underline text-[#a87a1c]">¿Solo quiere subir el SOAT vigente? Subir SOAT actual</button>}
      {actual && onCorregir && <button type="button" onClick={() => { setCorr(true); setFecha(''); setErr(''); }} className="w-full min-h-[44px] text-sm font-semibold underline text-[#a87a1c]">¿La fecha actual está mal? Corregir fecha</button>}
      </>}
    </Sheet>
  );
}
const fotoUrls = {};
function useFotoUrl(path) {
  const [url, setUrl] = useState(path ? fotoUrls[path] || null : null);
  useEffect(() => {
    if (!path || !sb) { setUrl(null); return; }
    if (fotoUrls[path]) { setUrl(fotoUrls[path]); return; }
    let vivo = true;
    sb.storage.from('vehiculos').createSignedUrl(path, 6 * 3600).then(({ data }) => { if (vivo && data && data.signedUrl) { fotoUrls[path] = data.signedUrl; setUrl(data.signedUrl); } }).catch(() => {});
    return () => { vivo = false; };
  }, [path]);
  return url;
}
function comprimirBlob(file, max = 1280, q = 0.8) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); c.toBlob(b => b ? res(b) : rej(new Error('blob')), 'image/jpeg', q); }; img.onerror = rej; img.src = fr.result; };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}
const VISTAS = [['frente', 'Frente'], ['atras', 'Atrás'], ['izq', 'Lado izquierdo'], ['der', 'Lado derecho'], ['interior', 'Interior'], ['tablero', 'Tablero / KM']];
const fotoPrincipal = v => { const fs = v.fotos || {}; const k = ['frente', ...VISTAS.map(x => x[0])].find(k => fs[k]); return k ? [k, fs[k]] : null; };
async function subirVista(placa, vista, file) {
  const ts = Date.now();
  const [full, thumb] = await Promise.all([comprimirBlob(file, 1280, 0.78), comprimirBlob(file, 400, 0.7)]);
  const p = `${placa}/${vista}-${ts}.jpg`, t = `${placa}/${vista}-${ts}-m.jpg`;
  for (const [path, blob] of [[p, full], [t, thumb]]) { const { error } = await sb.storage.from('vehiculos').upload(path, blob, { contentType: 'image/jpeg', upsert: false }); if (error) throw error; }
  return { p, t, f: new Date(ts).toISOString(), kb: Math.round((full.size + thumb.size) / 1024) };
}
function FotoMini({ v, esGer, onClick }) {
  const pr = fotoPrincipal(v); const url = useFotoUrl(pr && pr[1].t);
  if (!pr && !esGer) return null;
  return (
    <button onClick={onClick} aria-label={pr ? 'Ver fotos del vehículo' : 'Agregar fotos del vehículo'} className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 border-[#c9962b]/60 bg-zinc-900 flex items-center justify-center">
      {pr ? (url ? <img src={url} alt={`Foto de ${v.placa}`} className="w-full h-full object-cover" /> : <Car className="w-7 h-7 text-zinc-500" />) : <span className="flex flex-col items-center text-[11px] text-zinc-300 leading-tight"><Camera className="w-6 h-6 text-[#e3b54a] mb-0.5" />Agregar foto</span>}
    </button>
  );
}
function MiniVista({ foto, label }) {
  const url = useFotoUrl(foto && foto.t);
  return url ? <img src={url} alt={label} loading="lazy" className="w-full h-full object-cover" /> : <Car className="w-7 h-7 text-slate-300" />;
}
function GaleriaFotos({ v, esGer, onAbrir }) {
  const fs = v.fotos || {}; const n = VISTAS.filter(([k]) => fs[k]).length;
  if (!n && !esGer) return null;
  return (
    <section>
      <h3 className="font-display font-extrabold text-lg mb-2 flex items-center gap-2"><Camera className="w-5 h-5 text-[#a87a1c]" />Fotos del vehículo <span className="text-sm font-sans font-semibold text-slate-500">{n} de {VISTAS.length}</span></h3>
      <div className="grid grid-cols-3 gap-2">
        {VISTAS.map(([k, label]) => fs[k] ? (
          <button key={k} onClick={() => onAbrir(k)} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border-2 border-slate-200 flex items-center justify-center">
            <MiniVista foto={fs[k]} label={`${label} de ${v.placa}`} />
            <span className="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[11px] font-semibold px-1.5 py-0.5 text-left truncate">{label}</span>
          </button>
        ) : esGer ? (
          <button key={k} onClick={() => onAbrir(k)} className="h-16 sm:h-20 rounded-xl border-2 border-dashed border-slate-300 bg-white hover:border-slate-500 text-slate-500 text-xs font-semibold flex flex-col items-center justify-center gap-1 px-1 text-center"><Camera className="w-5 h-5" />{label}</button>
        ) : (
          <div key={k} className="aspect-[4/3] rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-400 text-xs flex items-center justify-center text-center px-1">{label}<br />sin foto</div>
        ))}
      </div>
    </section>
  );
}
function VisorFotos({ v, vista, esGer, online, onClose, onCambio }) {
  const [k, setK] = useState(vista); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const fs = v.fotos || {}; const foto = fs[k]; const label = (VISTAS.find(x => x[0] === k) || [k, k])[1];
  const url = useFotoUrl(foto && foto.p);
  const idx = VISTAS.findIndex(x => x[0] === k);
  const mover = d => { setErr(''); setK(VISTAS[(idx + d + VISTAS.length) % VISTAS.length][0]); };
  const subir = async file => {
    if (!file) return; if (!online || !sb) return setErr('Necesita conexión a internet para subir la foto.');
    setBusy(true); setErr('');
    try { const obj = await subirVista(v.placa, k, file); onCambio(k, obj, foto || null); }
    catch (e) { setErr('No se pudo subir la foto. Intente de nuevo.'); } finally { setBusy(false); }
  };
  return (
    <Sheet title={`${label} · ${v.placa}`} onClose={onClose} icon={Camera}>
      <div className="relative rounded-xl bg-slate-100 min-h-[220px] flex items-center justify-center overflow-hidden">
        {foto ? (url ? <img src={url} alt={`${label} de ${v.placa}`} className="w-full max-h-[60vh] object-contain" /> : <p className="text-slate-600">Cargando foto…</p>) : <p className="text-slate-600 p-6 text-center">Aún no hay foto de esta vista.</p>}
        <button onClick={() => mover(-1)} aria-label="Vista anterior" className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center"><ChevronLeft className="w-6 h-6" /></button>
        <button onClick={() => mover(1)} aria-label="Vista siguiente" className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center"><ChevronRight className="w-6 h-6" /></button>
      </div>
      <div className="flex flex-wrap gap-1.5 pb-1">{VISTAS.map(([kk, l]) => <button key={kk} onClick={() => { setErr(''); setK(kk); }} className={`shrink-0 min-h-[40px] px-3 rounded-full text-sm font-semibold border-2 ${kk === k ? 'bg-black text-[#ecc35e] border-black' : fs[kk] ? 'bg-white border-slate-300' : 'bg-white border-dashed border-slate-300 text-slate-400'}`}>{l}</button>)}</div>
      {foto && foto.f && <p className="text-sm text-slate-600">Tomada o subida el {fCorta(foto.f)}.</p>}
      {esGer && <label className={`min-h-[52px] rounded-xl border-2 border-dashed border-slate-400 flex items-center justify-center gap-2 font-semibold text-slate-700 cursor-pointer bg-slate-50 ${busy ? 'opacity-60' : ''}`}>
        <Camera className="w-5 h-5" />{busy ? 'Subiendo…' : foto ? `Cambiar foto (${label.toLowerCase()})` : `Tomar o subir foto (${label.toLowerCase()})`}
        <input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={e => { subir(e.target.files && e.target.files[0]); e.target.value = ''; }} />
      </label>}
      {esGer && foto && <button onClick={() => onCambio(k, null, foto)} className="w-full min-h-[44px] text-red-700 font-semibold inline-flex items-center justify-center gap-1"><Trash2 className="w-4 h-4" />Quitar esta foto</button>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
    </Sheet>
  );
}

/* ====================== CONTRATOS DIGITALES (módulo en prueba) ====================== */
const MESES_C = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS_MAY = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];
const UN_L = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE', 'DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISÉIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE', 'VEINTE', 'VEINTIUNO', 'VEINTIDÓS', 'VEINTITRÉS', 'VEINTICUATRO', 'VEINTICINCO', 'VEINTISÉIS', 'VEINTISIETE', 'VEINTIOCHO', 'VEINTINUEVE'];
const DEC_L = ['', '', '', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
const CEN_L = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];
const menor1000L = n => { if (n === 100) return 'CIEN'; const c = Math.floor(n / 100), r = n % 100; let t = CEN_L[c]; if (r) { const s = r < 30 ? UN_L[r] : DEC_L[Math.floor(r / 10)] + (r % 10 ? ' Y ' + UN_L[r % 10] : ''); t = (t ? t + ' ' : '') + s; } return t; };
const enLetras = n => { n = Math.round(Number(n) || 0); if (n === 0) return 'CERO'; const m = Math.floor(n / 1000), r = n % 1000; let t = ''; if (m) t = m === 1 ? 'MIL' : menor1000L(m) + ' MIL'; if (r) t = (t ? t + ' ' : '') + menor1000L(r); return t.replace(/VEINTIUNO MIL/, 'VEINTIÚN MIL').replace(/UNO MIL/, 'UN MIL'); };
const fechaISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sumarMeses = (iso, n) => { const [y, mo, dd] = String(iso).split('-').map(Number); return new Date(y, mo - 1 + n, dd); };
const esISO = f => /^\d{4}-\d{2}-\d{2}$/.test(String(f || ''));
// Fecha de corte (pedido del Sr. Oscar): el contrato por meses termina en la fecha de corte más cercana que quede al menos 1 mes después del inicio.
const corteParaInicio = (cortes, inicio) => { if (!esISO(inicio) || !Array.isArray(cortes)) return null; const min = fechaISO(sumarMeses(inicio, 1)); return cortes.filter(f => esISO(f) && f >= min).sort()[0] || null; };
const plazoHasta = (inicio, fin) => { let m = 0; while (m < 600 && fechaISO(sumarMeses(inicio, m + 1)) <= fin) m++; const [y, mo, dd] = fin.split('-').map(Number); const dias = Math.round((new Date(y, mo - 1, dd, 12) - new Date(sumarMeses(inicio, m).setHours(12))) / 864e5); return { m, dias }; };
const plazoCorteTxt = (inicio, fin) => { const { m, dias } = plazoHasta(inicio, fin); return `${m} ${m === 1 ? 'mes' : 'meses'}${dias ? ` y ${dias} ${dias === 1 ? 'día' : 'días'}` : ''}`; };
const conCorte = c => !!(c && c.unidad !== 'dias' && esISO(c.finCorte));
const finDeContrato = c => { if (conCorte(c)) { const [a, b, e] = c.finCorte.split('-').map(Number); return new Date(a, b - 1, e); } const [y, mo, dd] = String(c.inicio).split('-').map(Number); return c.unidad === 'dias' ? new Date(y, mo - 1, dd + Number(c.plazo)) : new Date(y, mo - 1 + Number(c.plazo), dd); };
const plazoUnidad = c => conCorte(c) ? (() => { const { m, dias } = plazoHasta(c.inicio, c.finCorte); return (m === 1 ? 'MES' : 'MESES') + (dias ? ` Y ${dias} ${dias === 1 ? 'DÍA' : 'DÍAS'}` : ''); })() : c.unidad === 'dias' ? (Number(c.plazo) === 1 ? 'DÍA' : 'DÍAS') : (Number(c.plazo) === 1 ? 'MES' : 'MESES');
const fLargaMay = d => `${d.getDate()} DE ${MESES_C[d.getMonth()].toUpperCase()} DEL ${d.getFullYear()}`;
const arrendadorTxt = a => a.tipo === 'persona' ? `don(ña) ${a.nombre}, identificado con D.N.I. N.º ${a.doc}, con domicilio en ${a.domicilio}` : `${a.nombre}, identificado con RUC N° ${a.doc}, con domicilio fiscal en ${a.domicilio}`;
const firmanteArr = a => a.tipo === 'persona' ? a.nombre : [a.rep, a.cargo].filter(Boolean).join(' · ') || a.nombre;
/* Datos que van al texto, a partir de la foto del contrato (snap) */
/* Documento de identidad del conductor (15 dic): DNI, carné de extranjería, CPP o pasaporte. El número va en c.dni (así lo leen las demás partes). */
const TIPOS_DOC = [['dni', 'DNI'], ['ce', 'Carné de extranjería'], ['cpp', 'CPP (Permiso Temporal de Permanencia)'], ['pas', 'Pasaporte']];
const DOC_TXT = { dni: 'D.N.I', ce: 'Carné de Extranjería', cpp: 'Carné de Permiso Temporal de Permanencia (CPP)', pas: 'Pasaporte' };
const DOC_CORTO = { dni: 'DNI', ce: 'CE', cpp: 'CPP', pas: 'Pasaporte' };
const tipoDocDe = c => (c && DOC_TXT[c.tipoDoc]) ? c.tipoDoc : 'dni';
const limpiarDoc = (tipo, x) => tipo === 'dni' ? String(x || '').replace(/\D/g, '').slice(0, 8) : String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
const docValido = (tipo, x) => tipo === 'dni' ? /^\d{8}$/.test(x) : /^[A-Z0-9]{6,12}$/.test(x);
const docError = tipo => tipo === 'dni' ? 'El DNI debe tener 8 dígitos.' : `El número de ${DOC_CORTO[tipo] === 'Pasaporte' ? 'pasaporte' : DOC_CORTO[tipo]} debe tener de 6 a 12 letras o números.`;
const docEtiqueta = c => `${DOC_CORTO[tipoDocDe(c)]} ${c.dni}`;
const mismoDoc = (a, b) => String(a == null ? '' : a).toUpperCase().replace(/[^A-Z0-9]/g, '') === String(b == null ? '' : b).toUpperCase().replace(/[^A-Z0-9]/g, '');
if (typeof window !== 'undefined') window.__pruebaRT = { venceRT: (...a) => venceRT(...a) };
if (typeof window !== 'undefined') window.__pruebaGar = { impresa: c => garImpresa(c), dec17: c => clausulasContrato(datosTexto({ u: {}, arr: { tipo: 'empresa', nombre: 'X', doc: '1' }, c: { inicio: '2026-12-17', plazo: 6, unidad: 'meses', dia: 2, renta: 70, nombre: 'A B', dni: '1', ...c }, km: 1 })).find(x => x[0] === 'DÉCIMO SÉTIMO')[1] };
if (typeof window !== 'undefined') window.__pruebaCorte = { corte: (...a) => corteParaInicio(...a), plazoTxt: (...a) => plazoCorteTxt(...a), fin: c => fechaISO(finDeContrato(c)), sexto: c => clausulasContrato(datosTexto({ u: {}, arr: { tipo: 'empresa', nombre: 'X', doc: '1' }, c, km: 1 })).find(x => x[0] === 'SEXTO')[1] };
if (typeof window !== 'undefined') window.__pruebaDoc = { limpiarDoc: (...a) => limpiarDoc(...a), docValido: (...a) => docValido(...a), mismoDoc: (...a) => mismoDoc(...a), texto: c => clausulasContrato(datosTexto({ u: {}, arr: { tipo: 'empresa', nombre: 'X', doc: '1' }, c, km: 1 }))[0][1] };
function TipoDocSelect({ value, onChange, className }) {
  return <select aria-label="Tipo de documento" value={value} onChange={e => onChange(e.target.value)} className={className || inputCls}>{TIPOS_DOC.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>;
}

function datosTexto(s) {
  const c = s.c, ini = new Date(c.inicio + 'T12:00:00'), renta = Number(c.renta) || 0;
  const mes = MESES_C[ini.getMonth()];
  return {
    u: s.u, arrendador: arrendadorTxt(s.arr),
    nombre: String(c.nombre || '').toUpperCase(), dni: c.dni, docTxt: DOC_TXT[tipoDocDe(c)], civil: c.civil, domicilio: String(c.domicilio || '').toUpperCase(), cel: c.cel, ref: c.ref || '—', refRel: c.refRel || '—',
    renta, rentaL: enLetras(renta), garantia: garImpresa(c), garantiaL: enLetras(garImpresa(c)), plazo: conCorte(c) ? plazoHasta(c.inicio, c.finCorte).m : c.plazo, plazoU: plazoUnidad(c), fin: fLargaMay(finDeContrato(c)),
    pen3: renta * 3, pen3L: enLetras(renta * 3), pen2: renta * 2, pen2L: enLetras(renta * 2), km: fmt(s.km), dia: DIAS_MAY[Number(c.dia)], horario: c.horario,
    lugarFecha: `En señal de conformidad las partes suscriben este documento en la ciudad de LIMA, CALLAO ${ini.getDate() === 1 ? 'al 1 día' : 'a los ' + ini.getDate() + ' días'} del mes de ${mes.charAt(0).toUpperCase() + mes.slice(1)} de ${ini.getFullYear()}.`,
  };
}
function clausulasContrato(d) {
  const V = k => String(d[k] == null ? '' : d[k]); const U = t => String(t == null ? '' : t); const u = d.u;
  return [
    ['', `Consté por el presente documento el contrato de arrendamiento que celebran de una parte ${U(d.arrendador)}, a quien en lo sucesivo se denominará EL ARRENDADOR; y de otra parte don ${V('nombre')}, identificado con ${d.docTxt || 'D.N.I'} N.º ${V('dni')} de estado civil ${V('civil')} y con domicilio en ${V('domicilio')} con número telefónico ${V('cel')}, y con número de referencia ${V('ref')} (${V('refRel')}), a quien en lo sucesivo se denominará EL ARRENDATARIO, en los términos siguientes:`],
    ['PRIMERO', `EL ARRENDADOR es propietario del vehículo usado, marca ${U(u.marca)}, modelo ${U(u.modelo)}, año de fabricación ${U(u.anio)}, de color ${U(u.color)}, N.º de motor ${U(u.motor)}, N.º de serie ${U(u.serie)} y con placa de rodaje N.º ${U(u.placa)}.`],
    ['SEGUNDO', 'EL ARRENDADOR deja constancia que el vehículo a que se refiere la cláusula anterior se encuentra en buen estado de funcionamiento mecánico y conservación de carrocería, pintura y accesorios, sin mayor desgaste que el producido por el uso normal y ordinario.'],
    ['TERCERO', 'Por el presente contrato, EL ARRENDADOR se obliga a ceder el uso del bien descrito en la cláusula primera en favor de EL ARRENDATARIO, a título de arrendamiento. Por su parte, EL ARRENDATARIO se obliga a pagar al ARRENDADOR el monto de la renta pactada en la cláusula siguiente, en la forma y oportunidad convenidas.'],
    ['CUARTO', `Las partes acuerdan que el monto de la renta que pagará EL ARRENDATARIO en calidad de contraprestación por el uso del bien, asciende a la suma de S/. ${V('renta')} (${V('rentaL')} SOLES) DIARIOS, cantidad que será cancelada en dinero, en la forma y oportunidad a que se refiere la cláusula siguiente.`],
    ['QUINTO', `La forma de pago de la renta será DIARIO que EL ARRENDATARIO pagará, en calidad de transferencia o depósito bancario a la cuenta de EL ARRENDADOR; así mismo todos los días ${V('dia')} de cada semana, en el horario de ${V('horario')} pasará una inspección de manera presencial en el punto establecido por EL ARRENDADOR, para verificar el mantenimiento y el buen uso del vehículo en mención, en caso de inconcurrencia injustificada será causal anulación del contrato.`],
    ['SEXTO', `Las partes convienen fijar un plazo de duración determinada para el presente contrato, el cual será de ${V('plazo')} ${V('plazoU')} que se computarán a partir de la fecha de suscripción de este documento hasta el día ${V('fin')}; fecha en la que EL ARRENDATARIO está obligado a devolver el bien arrendado.`],
    ['SÉTIMO', 'EL ARRENDADOR se obliga a entregar el bien objeto de la prestación a su cargo en la fecha de suscripción de este documento, sin más constancia que las firmas de las partes puestas en él. Esta obligación se verificará con la entrega física del vehículo, las llaves y la tarjeta de propiedad del mismo.'],
    ['OCTAVO', 'EL ARRENDATARIO se obliga a pagar puntualmente el monto de la renta, en la forma ya pactado, así mismo la asistencia a su inspección de forma puntual, con sujeción a lo convenido en las cláusulas cuarta y quinta. Por tal motivo en caso de incumplir cualquiera de estas dos cláusulas, EL ARRENDADOR tiene la potestad de disolver este contrato de forma definitiva, inmediata e irrevocable.'],
    ['NOVENO', 'EL ARRENDATARIO se obliga destinar el bien arrendado única y exclusivamente para uso o transporte particular y/o taxi aplicativo(ejecutivo). En consecuencia, queda establecido que EL ARRENDATARIO es la única persona autorizada para conducir el vehículo, sin poder emplearlo para transporte de carga, servicio de taxi (prohibido uso de letreros, pegatinas o casquetes de taxi), colectivo o análogo, por tal motivo, se considerará una causal de disolución de este contrato de forma definitiva, inmediata e irrevocable y la garantía tendrá una retención de 6 MESES.'],
    ['DÉCIMO', `Las partes acuerdan que EL ARRENDATARIO no podrá exceder el recorrido de 1400 kilómetros semanales. En caso se exceda el recorrido establecido, se le cobrará un adicional a la cuenta de 0.50 soles por kilómetro. Durante todo el plazo del contrato, dejando constancia que a la fecha el kilometraje del vehículo es de ${V('km')} km. Asimismo, queda convenido que EL ARRENDATARIO no podrá conducir ni trasladar el vehículo fuera de los límites geográficos de la provincia de Lima.\nAhora bien, si constatamos que el bien arrendado, está fuera de los límites establecidos dentro de Lima Metropolitana y Callao, que comprende desde ANCÓN hasta LURÍN, será una causal de disolución de este contrato de forma definitiva, inmediata e irrevocable.`],
    ['DÉCIMO PRIMERO', 'De otro lado, EL ARRENDADOR está obligado a efectuar por cuenta y costo propio las reparaciones y mantenimientos que sean necesarios para conservar el vehículo en el mismo estado en que fue entregado, en cuyo caso deberá optar por repuestos de calidad y servicio de primera categoría, considerando que si el vehículo tiene algún daño o perjuicio (incluye soportes de motor, transmisión o algún desperfecto de la suspensión), ocasionado por EL ARRENDATARIO, este será quien deberá asumir los costos propios de dicha reparación.'],
    ['DÉCIMO SEGUNDO', 'Así también, EL ARRENDATARIO queda prohibido de introducir mejoras, cambios o alteraciones internas y/o externas en el bien arrendado y sus accesorios, sin el consentimiento expreso y por escrito de EL ARRENDADOR.'],
    ['DÉCIMO TERCERO', 'Queda entendido que mientras el vehículo se encuentre en posesión de EL ARRENDATARIO, éste responderá en forma exclusiva y excluyente por los daños causados a terceras personas que viajen o no en el interior del vehículo; por los daños causados a la propiedad privada o pública; así como por las trasgresiones al reglamento de tránsito vigente en el país.'],
    ['DÉCIMO CUARTO', 'EL ARRENDATARIO no podrá ceder a terceros el bien materia del presente contrato bajo ningún título, ni subarrendarlo, ni ceder su posición contractual, por tal motivo, se considerará una causal de disolución de este contrato de forma definitiva e irrevocable y la garantía tendrá una retención de 6 MESES, salvo que cuente con el consentimiento expreso y por escrito de EL ARRENDADOR, en cuyo caso se suscribirán los documentos que fueren necesarios.'],
    ['DÉCIMO QUINTO', 'EL ARRENDATARIO se obliga a devolver el bien arrendado en la fecha de vencimiento del plazo estipulado en la cláusula sexta de este contrato. Una vez efectuada la devolución EL ARRENDADOR no responderá por el deterioro, destrucción, pérdida o sustracción de los bienes y valores de cualquier especie, de propiedad de EL ARRENDATARIO o de terceros, dejados al interior del vehículo.'],
    ['DÉCIMO SEXTO', 'En caso de evidenciar el consumo de bebidas alcohólicas y/o drogas en el interior o exterior del vehículo por parte de EL ARRENDATARIO, se considera una falta muy grave y perjudicial hacia EL ARRENDADOR y el bien arrendado, por tal motivo, será una causal de disolución de este contrato de manera definitiva, inmediata e irrevocable.'],
    ['DÉCIMO SÉTIMO', `En la fecha de suscripción del presente documento EL ARRENDATARIO entrega a EL ARRENDADOR la suma de S/. ${V('garantia')} (${V('garantiaL')} SOLES), En calidad de depósito, en garantía del absoluto cumplimiento de todas las obligaciones asumidas en virtud de este contrato.\nEl mencionado depósito en garantía le será devuelto a EL ARRENDATARIO, sin intereses o rentas, cuarenta y cinco días hábiles después de haber verificado si no cuenta con papeletas, el estado de conservación y funcionamiento del bien arrendado.`],
    ['DÉCIMO OCTAVO', 'En caso de recibir alguna papeleta de cualquier índole, EL ARRENDATARIO asumirá dicha responsabilidad de pago, por tal motivo, en caso de no pagar la infracción o papeleta en un plazo de diez días o lo pactado de forma expresa y por escrito con EL ARRENDADOR, así mismo EL ARRENDADOR tendrá la potestad de pagar dicha infracción o papeleta de la garantía de EL ARRENDATARIO, y por consecuencia se disolverá el contrato de forma definitiva, inmediata e irrevocable.'],
    ['DÉCIMO NOVENO', 'Los únicos días que se reconocerá como día libre de pago hacia EL ARRENDATARIO, será el día 25 de diciembre (navidad) y su cumpleaños (contar con doce meses mínimos arrendando la unidad, para acceder a este beneficio).'],
    ['VIGÉSIMO', `En caso EL ARRENDATARIO, devolviera el bien arrendado (vehículo en mención), notificar a EL ARRENDADOR, con cinco días de anticipación, de lo contrario se le cobrará una penalidad de S/. ${V('pen3')} (${V('pen3L')} SOLES), equivalente a tres días de alquiler. En caso de que el conductor decida dejar una deuda pendiente y solicite que esta sea descontada de su garantía, se aplicará una penalidad adicional s/${V('pen2')} (${V('pen2L')} SOLES) equivalente a dos días de alquiler. la cual será descontada también de la garantía correspondiente.`],
    ['VIGÉSIMO PRIMERO', 'Las partes dejan establecido que el depósito en garantía a que se refiere la cláusula décimo sétimo, no podrá ser destinado a cubrir el pago de la renta de ningún periodo, y sólo se emplea para cubrir los eventuales daños ocasionados al bien arrendado. Asimismo, conforme al inciso 1ro. Del artículo 1883º del Código Civil, se deja constancia que el fiador hace expresa renuncia al derecho de excusión, por lo que, para la ejecución de la garantía, no será necesario el requerimiento previo de los bienes de EL ARRENDATARIO.'],
    ['VIGÉSIMO SEGUNDO', 'Las partes acuerdan que todos los gastos y tributos que origine la celebración y ejecución de este contrato, serán asumidos por ambas en forma equivalente.'],
    ['VIGÉSIMO TERCERO', 'Todo litigio o controversia, derivados o relacionados con este acto jurídico, será resuelto mediante arbitraje, de conformidad con los Reglamentos Arbitrales del Centro de Arbitraje de la Cámara de Comercio de Lima, a cuyas normas, administración y decisión se someten las partes en forma incondicional, declarando conocerlas y aceptarlas en su integridad.'],
    ['VIGÉSIMO CUARTO', 'Para la validez de todas las comunicaciones y notificaciones a las partes, con motivo de la ejecución de este contrato, ambas señalan como sus respectivos domicilios los indicados en la introducción de este documento. El cambio de domicilio de cualquiera de las partes surtirá efecto desde la fecha de comunicación de dicho cambio a la otra parte, por cualquier medio escrito.'],
    ['VIGÉSIMO QUINTO', 'EL ARRENDATARIO se obliga a estacionar el vehículo exclusivamente en una cochera segura, cerrada o vigilada, que garantice su adecuada custodia cuando el vehículo no se encuentre en uso. El incumplimiento de esta obligación será considerado un incumplimiento grave de las obligaciones contractuales y facultará a EL ARRENDADOR a resolver el presente contrato de pleno derecho, sin perjuicio de las acciones legales que correspondan. Asimismo, en caso de incumplimiento, EL ARRENDADOR quedará facultado para retener el íntegro del depósito en garantía como compensación por los riesgos y perjuicios ocasionados, sin perjuicio de exigir el pago de los daños y perjuicios adicionales que excedan el monto de la garantía, de corresponder.'],
    ['VIGÉSIMO SEXTO', 'En lo previsto por las partes en el presente contrato, ambas se someten a lo establecido por las normas del Código Civil y demás del sistema jurídico que resulten aplicables.'],
    ['VIGÉSIMO SÉTIMO', `Las partes declaran que celebran el presente contrato por medios electrónicos y lo suscriben mediante firma electrónica, conforme al artículo 141 y 141-A del Código Civil y a la Ley N.º 27269, Ley de Firmas y Certificados Digitales, otorgándole la misma validez y eficacia que a su firma manuscrita. EL ARRENDATARIO declara haber leído íntegramente el contrato antes de aceptarlo y reconoce como propios los datos y la firma registrados en la constancia electrónica que forma parte integrante de este documento.`, true],
    // Borrador pendiente de revisión del abogado (protección de datos personales, Ley 29733)
    ['VIGÉSIMO OCTAVO', `EL ARRENDATARIO autoriza a EL ARRENDADOR, como titular del banco de datos${/PAJOR/i.test(String(d.arrendador)) ? '' : ', y a PAJOR S.A.C., como encargada de la administración de la flota,'} a tratar sus datos personales conforme a la Ley N.º 29733, Ley de Protección de Datos Personales, y su Reglamento aprobado por Decreto Supremo N.º 016-2024-JUS. Los datos tratados son: nombres, documento de identidad, domicilio, teléfono, licencia de conducir, firma, huella dactilar, resultados de la consulta de su récord de conductor, papeletas e infracciones, y las fotografías y videos del vehículo tomados en su entrega y devolución, en los que podría aparecer su imagen o su voz. Las finalidades son: identificarlo; celebrar, ejecutar y acreditar el presente contrato; registrar la entrega y devolución del vehículo; atender y asignar papeletas e infracciones; gestionar cobros; y cumplir obligaciones legales o requerimientos de autoridad. Los datos se almacenan en servicios tecnológicos contratados para tal fin, con servidores ubicados fuera del Perú, lo que EL ARRENDATARIO acepta como transferencia internacional; solo se comunicarán a autoridades cuando la ley lo exija. Se conservarán durante la vigencia del contrato y hasta cinco (5) años después de su término. EL ARRENDATARIO podrá ejercer sus derechos de acceso, rectificación, cancelación y oposición mediante solicitud escrita dirigida al domicilio de EL ARRENDADOR señalado en este contrato. Asimismo, autoriza de forma expresa el registro de su huella dactilar, dato sensible, con la única finalidad de identificarlo y acreditar su firma en el presente contrato y sus anexos.`, true],
  ];
}

const TITULO_CONTRATO = 'ARRENDAMIENTO DE BIEN MUEBLE (VEHÍCULO)';
const textoContrato = s => { const d = datosTexto(s); return [TITULO_CONTRATO, ...clausulasContrato(d).map(([t, x]) => (t ? t + '\n' : '') + x), d.lugarFecha].join('\n\n'); };
async function sha256Hex(txt) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; } }
const cargarScriptUna = (() => { const m = {}; return url => m[url] || (m[url] = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = url; sc.onload = res; sc.onerror = () => { delete m[url]; rej(new Error('No se pudo cargar ' + url)); }; document.head.appendChild(sc); })); })();
const fichaVacia = v => ({ motor: '', serie: '', horario: '8 am a 12 pm', arr: { tipo: 'empresa', nombre: '', doc: '', domicilio: '', rep: '', cargo: 'GERENTE GENERAL' }, archivos: [], ...(v.ficha || {}), arr: { tipo: 'empresa', nombre: '', doc: '', domicilio: '', rep: '', cargo: 'GERENTE GENERAL', ...((v.ficha || {}).arr || {}) } });
const fichaFaltan = (v, f) => [!v.marca && 'marca', !v.modelo && 'modelo', !v.anio && 'año', !v.color && 'color', !f.motor && 'N.º de motor', !f.serie && 'N.º de serie', !f.arr.nombre && 'nombre del arrendador', !f.arr.doc && (f.arr.tipo === 'persona' ? 'DNI' : 'RUC') + ' del arrendador', !f.arr.domicilio && 'domicilio del arrendador'].filter(Boolean);

/* Lee un contrato .docx y saca los datos fijos de la unidad */
async function leerDocxContrato(file) {
  await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  const zip = await window.JSZip.loadAsync(file);
  const xml = await zip.file('word/document.xml').async('string');
  const txt = xml.replace(/<w:tab\/>/g, ' ').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/[  ]+/g, ' ');
  return extraerFicha(txt);
}
function extraerFicha(txt) {
  const t = txt.replace(/\s+/g, ' ');
  const m = (re, i = 1) => { const x = t.match(re); return x ? x[i].trim().replace(/[.,;]+$/, '') : ''; };
  const r = {
    marca: m(/marca\s+([^,]+?),\s*modelo/i), modelo: m(/modelo\s+([^,]+?),\s*año/i), anio: m(/año de fabricaci[oó]n\s+(\d{4})/i), color: m(/de color\s+([^,]+?),\s*N/i),
    motor: m(/motor\s+([A-Z0-9\-]{5,})/i), serie: m(/serie\s+([A-Z0-9\-]{5,})/i), placa: m(/placa de rodaje\s*N?\.?\s*[º°o]?\s*([A-Z0-9]{3}-?[A-Z0-9]{3})/i).toUpperCase(),
    horario: m(/en el horario de\s+(.+?)\s+pasar[áa]/i),
  };
  const parte = m(/celebran de una parte\s+(.+?),?\s+a quien en lo sucesivo se denominar[áa] EL ARRENDADOR/i);
  const arr = { tipo: 'empresa', nombre: '', doc: '', domicilio: '', rep: '', cargo: 'GERENTE GENERAL' };
  if (parte) {
    const ruc = parte.match(/R\.?U\.?C\.?\s*N?\s*[°º.]?\s*(\d{11})/i), dni = parte.match(/D\.?N\.?I\.?\s*N?\s*\.?\s*[°º]?\s*(\d{8})/i);
    arr.tipo = ruc ? 'empresa' : 'persona'; arr.doc = ruc ? ruc[1] : dni ? dni[1] : '';
    arr.nombre = parte.replace(/^(don|doña|don\(ña\)|la empresa|el señor|la señora)\s+/i, '').split(/,\s*(identificad|con RUC|con D\.?N\.?I|RUC)/i)[0].trim();
    const dom = parte.match(/domicilio(?: fiscal)?\s+en\s+(.+?)(?:,\s*(?:debidamente|representad|de estado civil)|$)/i); arr.domicilio = dom ? dom[1].trim().replace(/[.,;]+$/, '') : '';
    const rep = parte.match(/representad[oa] por(?: su [a-záéíóú ]+?)?\s+(?:don|doña)?\s*([A-ZÁÉÍÓÚÑ. ]{6,})/); if (rep) arr.rep = rep[1].trim();
  }
  return { ...r, arr };
}

/* Firma con el dedo o el mouse */
function FirmaPad({ onChange, alto = 170, valor = null, titulo = 'Firma' }) {
  const ref = useRef(null); const [vacio, setVacio] = useState(!valor); const [grande, setGrande] = useState(false); const dim = useRef(null);
  useEffect(() => {
    const c = ref.current; const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1; dim.current = r;
    c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineWidth = 2.6; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#111';
    let dib = false, mov = 0; const p = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    c.onpointerdown = e => { e.preventDefault(); if (e.pointerType === 'touch') { setGrande(true); return; } try { c.setPointerCapture(e.pointerId); } catch (_) {} dib = true; const [a, b] = p(e); x.beginPath(); x.moveTo(a, b); };
    c.onpointermove = e => { if (!dib) return; const [a, b] = p(e); x.lineTo(a, b); x.stroke(); mov++; };
    c.onpointerup = c.onpointercancel = () => { if (!dib) return; dib = false; if (mov > 6) { setVacio(false); onChange(recortarFirma(c) || c.toDataURL('image/png')); } };
    if (valor) dibujarContenida(x, valor, r.width, r.height);
  }, []);
  const borrar = () => { const c = ref.current; c.getContext('2d').clearRect(0, 0, c.width, c.height); setVacio(true); onChange(null); };
  return (
    <div>
      <div className="papel relative rounded-xl border-2 border-slate-400 bg-white">
        <canvas ref={ref} style={{ height: alto, touchAction: 'none' }} className="w-full block rounded-xl" aria-label="Recuadro para firmar" />
        {vacio && <span className="absolute inset-0 flex items-center justify-center text-slate-400 pointer-events-none">{esTactil() ? 'Toque aquí para firmar en pantalla completa' : 'Firme aquí con el dedo o el mouse'}</span>}
        <span className="absolute left-4 right-4 bottom-8 border-b border-dashed border-slate-300 pointer-events-none" />
        <button type="button" onClick={() => setGrande(true)} aria-label="Firmar en pantalla completa" title="Firmar en pantalla completa" className="absolute top-1 right-1 w-10 h-10 rounded-lg bg-white/90 border border-slate-300 inline-flex items-center justify-center text-slate-700"><Maximize className="w-5 h-5" /></button>
      </div>
      <button type="button" onClick={borrar} className="mt-1 min-h-[44px] px-3 text-sm font-semibold text-slate-600 underline">Borrar y firmar de nuevo</button>
      {grande && <FirmaPantalla titulo={titulo} onCancelar={() => setGrande(false)} onListo={img => { setGrande(false); const c = ref.current, r = dim.current; dibujarContenida(c.getContext('2d'), img, r.width, r.height); setVacio(false); onChange(img); }} />}
    </div>
  );
}

/* Pantalla completa (no se cierra tocando afuera, para no perder firmas) */
function Pantalla({ titulo, sub, onClose, children, pie, ancho, placa }) {
  useEffect(() => { document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);
  return (
    <div className="fixed inset-0 z-50 bg-[#f2f2f0] flex flex-col" role="dialog" aria-modal="true" aria-label={titulo} onKeyDown={avanzarConEnter}>
      <div className="bg-black text-white border-b-2 border-[#c9962b] px-4 py-3 flex items-center gap-3">
        {placa ? <Plate placa={placa} big /> : <FileText className="w-6 h-6 text-[#e3b54a] shrink-0" />}
        <div className="flex-1 min-w-0"><h2 className="font-display font-extrabold text-base sm:text-lg leading-tight line-clamp-2 sm:line-clamp-none sm:truncate">{sinCortarPlaca(titulo)}</h2>{sub && <p className={`${placa ? 'text-sm text-white font-semibold' : 'text-xs text-zinc-300'} truncate`}>{sub}</p>}</div>
        <button onClick={onClose} className="min-h-[44px] px-3 rounded-lg bg-zinc-800 font-semibold text-sm">Cerrar</button>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain"><div className={`${ancho ? 'max-w-6xl' : 'max-w-3xl'} mx-auto p-4 space-y-4`}>{children}</div></div>
      {pie && <div className="bg-white border-t-2 border-slate-200 p-3"><div className={`${ancho ? 'max-w-6xl' : 'max-w-3xl'} mx-auto`}>{pie}</div></div>}
    </div>
  );
}
/* ---------- Avisos por WhatsApp (23 dic 2026, en las dos bases; cada base tiene sus textos y sus marcas) ----------
   Mensajes listos con los datos de cada unidad (se pueden cambiar antes de enviar) y lista de a quiénes les toca cada aviso.
   La página arma el texto y abre WhatsApp; enviar siempre lo hace la persona. */
const DIAS_AVISO = 15; // documentos y contratos: con cuántos días de anticipación se avisa
const MENSAJES_WA = [
  { k: 'revhoy', t: 'Revisión de hoy', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC. Le recordamos que hoy, {hoy}, le toca traer la unidad {placa} a su revisión. Horario: {horario}. Gracias por su puntualidad.' },
  { k: 'revatr', t: 'Revisión atrasada', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC. La unidad {placa} tiene su revisión pendiente. Por favor, coordine con nosotros para traerla lo antes posible. Gracias.' },
  { k: 'doc', t: 'Documento por vencer', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC. Le informamos sobre los documentos de la unidad {placa}: {documentos}. Por favor, coordine con nosotros para traer la unidad. Gracias.' },
  { k: 'contrato', t: 'Contrato por vencer', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC. Su contrato de la unidad {placa} {contrato}. Por favor, coordine con nosotros para ver su renovación. Gracias.' },
  { k: 'papeleta', t: 'Papeleta pendiente', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC. La unidad {placa} tiene papeletas pendientes a su nombre: {papeletas}. Por favor, comuníquese con nosotros para coordinar el pago. Gracias.' },
  { k: 'libre', t: 'Mensaje libre', txt: 'Buen día, {nombre}. Le saludamos de PAJOR SAC sobre la unidad {placa}. ' },
];
const DATOS_WA = [['nombre', 'primer nombre del conductor'], ['placa', 'placa de la unidad'], ['hoy', 'día y fecha de hoy'], ['horario', 'horario de inspección'], ['documentos', 'documentos por vencer o vencidos'], ['contrato', 'cuándo vence su contrato'], ['papeletas', 'sus papeletas pendientes']];
const capital = s => String(s || '').toLowerCase().replace(/(^|[\s-])\p{L}/gu, x => x.toUpperCase());
const fDia = d => new Date(d).toLocaleDateString('es-PE', { day: 'numeric', month: 'long' });
const venceTxt = (dias, fecha) => dias < 0 ? `venció el ${fDia(fecha)}` : dias === 0 ? 'vence hoy' : `vence el ${fDia(fecha)}`;
// Contrato abierto de ESTE conductor (nunca el de otra persona: su celular no debe recibir el aviso)
const ctDelConductor = (v, contratos) => { const hoy = fechaISO(new Date()); return (contratos || []).filter(c => c.placa === v.placa && c.estado === 'firmado' && c.inicio <= hoy && norm(c.conductor || (c.datos && c.datos.c && c.datos.c.nombre)) === norm(v.conductor)).sort((x, y) => String(y.inicio).localeCompare(String(x.inicio)))[0] || null; };
const celValido = tel => { const d = telDigits(tel); return d.length >= 10 && d.length <= 15 ? tel : ''; };
function datosAviso(v, a, contratos) {
  const ct = ctDelConductor(v, contratos); const hoy = new Date();
  const docs = a.docs.filter(d => !d.na && d.fecha && d.dias != null && d.dias <= DIAS_AVISO);
  // Vence = el fin más lejano de sus contratos firmados: si ya renovó (aunque empiece después), no se le avisa
  const fines = (contratos || []).filter(c => c.placa === v.placa && c.estado === 'firmado' && c.fin && norm(c.conductor || (c.datos && c.datos.c && c.datos.c.nombre)) === norm(v.conductor)).map(c => c.fin).sort();
  const ctFin = fines.length ? new Date(fines[fines.length - 1] + 'T12:00') : null; const ctDias = ctFin ? Math.round((startOfDay(ctFin) - startOfDay(hoy)) / DAY) : null;
  const paps = a.recs.filter(r => r.tipo === 'papeleta' && !r.anulado && r.estadoPapeleta === 'Pendiente de pago' && norm((r.responsable && r.responsable.nombre) || r.conductor) === norm(v.conductor));
  return {
    cel: celValido(celConductor(v, ct)),
    toca: { revhoy: a.tocaHoy, revatr: !a.tocaHoy && (a.diasDesdeRev == null || a.diasDesdeRev > 7), doc: docs.length > 0, contrato: ctDias != null && ctDias <= DIAS_AVISO, papeleta: paps.length > 0, libre: true },
    datos: {
      nombre: capital(nombreCorto(v.conductor)), placa: v.placa, hoy: hoy.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''),
      horario: (ct && ct.datos && ct.datos.c && ct.datos.c.horario) || (v.ficha && v.ficha.horario) || '8 am a 12 pm',
      documentos: docs.map(d => `${d.nombre} (${venceTxt(d.dias, d.fecha)})`).join(', '), contrato: ctFin ? venceTxt(ctDias, ctFin) : '',
      papeletas: paps.map(r => `${r.entidad && r.entidad !== 'Otra' ? r.entidad + ' ' : ''}${soles(r.monto)} del ${fDia(r.fecha)}`).join(', '),
    },
  };
}
const armarAviso = (txt, datos) => String(txt || '').replace(/\{(\w+)\}/g, (x, k) => datos[k] != null && datos[k] !== '' ? datos[k] : DATOS_WA.some(d => d[0] === k) ? '____' : x);
// Los textos y las marcas van en ajustes_app: un renglón por aviso (dos personas a la vez no se pisan) y cada cambio guarda el valor anterior
async function cargarAvisos() {
  const desde = fechaISO(new Date(Date.now() - 30 * DAY));
  const [m, h] = await Promise.all([sb.from('ajustes_app').select('*').eq('clave', 'mensajes_wa').maybeSingle(), sb.from('ajustes_app').select('*').like('clave', 'aviso_wa:%').gte('clave', 'aviso_wa:' + desde).order('clave', { ascending: false })]);
  if (m.error) throw m.error; if (h.error) throw h.error;
  return { textos: (m.data && m.data.valor) || {}, avisos: (h.data || []).map(r => ({ clave: r.clave, ...r.valor })).filter(x => !x.anulado) };
}
const quienSoy = acceso => (acceso && (acceso.nombre || aUsuario(acceso.email || ''))) || '';
async function guardarAjuste(clave, valor, acceso) { const { error } = await sb.from('ajustes_app').upsert({ clave, valor, actualizado_por: quienSoy(acceso), updated_at: new Date().toISOString() }); if (error) throw error; }
function useAvisos(acceso, toast) {
  const [x, setX] = useState(null); const [falla, setFalla] = useState(false);
  const cargar = () => cargarAvisos().then(r => { setX(r); setFalla(false); }, () => setFalla(true));
  useEffect(() => { if (sb) cargar(); else setFalla(true); }, []);
  const texto = k => (x && x.textos[k]) || MENSAJES_WA.find(m => m.k === k).txt;
  const marcar = async (v, k, anulado) => {
    const dia = fechaISO(new Date()); const clave = `aviso_wa:${dia}:${k}:${v.placa}`; const valor = { dia, motivo: k, placa: v.placa, conductor: v.conductor, por: quienSoy(acceso), hora: hhmm(Date.now()), ...(anulado ? { anulado: true } : {}) };
    setX(p => p && ({ ...p, avisos: [...p.avisos.filter(z => z.clave !== clave), ...(anulado ? [] : [{ clave, ...valor }])] }));
    try { await guardarAjuste(clave, valor, acceso); } catch (e) { toast('No se pudo guardar la marca de avisado. Revise su conexión.'); cargar(); }
  };
  const ultimo = (v, k) => ((x && x.avisos) || []).filter(z => z.placa === v.placa && z.motivo === k && norm(z.conductor) === norm(v.conductor)).sort((p, q) => String(q.dia).localeCompare(String(p.dia)))[0] || null;
  const guardarTexto = async (k, txt) => { const f = await cargarAvisos(); const textos = { ...f.textos }; if (txt) textos[k] = txt; else delete textos[k]; await guardarAjuste('mensajes_wa', textos, acceso); setX({ ...f, textos }); }; // relee antes de guardar: no pisa el texto que otro cambió
  return { listo: !!x, falla, cargar, texto, propio: k => !!(x && x.textos[k]), marcar, ultimo, guardarTexto };
}
const avisadoTxt = u => !u ? '' : u.dia === fechaISO(new Date()) ? `Avisado hoy por ${u.por || '—'} · ${u.hora}` : `Último aviso: ${fCorta(u.dia + 'T12:00')} · ${u.por || '—'}`;
const BtnWa = ({ cel, texto, onEnviar, children, className = '' }) => <a href={waLink(cel, texto)} target="pajor_whatsapp" onClick={onEnviar} className={`min-h-[44px] px-4 rounded-lg bg-[#1fa855] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 ${className}`}><MessageCircle className="w-4 h-4" />{children}</a>;
function EditarMensajeListo({ m, av, toast, onListo }) {
  const [txt, setTxt] = useState(av.texto(m.k)); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const raros = [...txt.matchAll(/\{([^}]*)\}/g)].map(x => x[1]).filter(k => !DATOS_WA.some(d => d[0] === k));
  const guardar = async t => { if (t && !t.trim()) return setErr('El mensaje no puede quedar vacío.'); if (t && raros.length) return setErr(`No existe el dato {${raros[0]}}. Use los de la lista.`); setBusy(true); setErr(''); try { await av.guardarTexto(m.k, t && t.trim() !== m.txt.trim() ? t : null); toast(t ? 'Mensaje guardado para todos' : 'Volvió el mensaje original'); onListo(); } catch (e) { setErr('No se pudo guardar. Revise su conexión.'); setBusy(false); } };
  return (
    <div className="rounded-xl border-2 border-[#c9962b] bg-[#fbf6e9] p-3 space-y-2" data-t="editar-mensaje">
      <Field label={`Mensaje listo: ${m.t}`}><textarea value={txt} onChange={e => setTxt(e.target.value)} rows={5} className={inputCls + ' py-2 h-auto'} /></Field>
      <p className="text-xs text-slate-700">Lo que va entre llaves cambia solo en cada conductor. Toque para agregar:</p>
      <div className="flex flex-wrap gap-1.5">{DATOS_WA.map(([k, d]) => <button key={k} type="button" title={d} onClick={() => setTxt(t => `${t.replace(/\s$/, '')} {${k}}`)} className="min-h-[36px] px-2.5 rounded-full border border-slate-300 bg-white text-xs font-semibold">{`{${k}}`}</button>)}</div>
      {err && <p className="text-sm text-red-700 font-semibold">{err}</p>}
      <div className="flex flex-wrap gap-2"><Btn onClick={() => guardar(txt)} disabled={busy}>{busy ? 'Guardando…' : 'Guardar para todos'}</Btn><Btn variant="ghost" onClick={onListo}>Cancelar</Btn>{av.propio(m.k) && <button type="button" onClick={() => guardar(null)} disabled={busy} className="min-h-[44px] px-2 text-sm underline">Volver al original</button>}</div>
    </div>);
}
// Desde la ficha: un mensaje para el conductor de esta unidad
function MensajeConductorSheet({ v, a, contratos, acceso, toast, onClose }) {
  const av = useAvisos(acceso, toast); const D = useMemo(() => datosAviso(v, a, contratos), [v, a, contratos]);
  const orden = [...MENSAJES_WA].sort((x, y) => (D.toca[y.k] && y.k !== 'libre' ? 1 : 0) - (D.toca[x.k] && x.k !== 'libre' ? 1 : 0));
  const [k, setK] = useState(() => orden[0] && D.toca[orden[0].k] ? orden[0].k : 'libre'); const [txt, setTxt] = useState(null); const u = av.ultimo(v, k);
  const listo = armarAviso(av.texto(k), D.datos); const final = txt == null ? listo : txt;
  return (
    <Sheet title={`Mensaje al conductor · ${v.placa}`} icon={MessageCircle} onClose={onClose}>
      <p className="text-sm text-slate-700">Para <b>{v.conductor}</b>{D.cel ? ` · ${D.cel}` : ''}. Elija un mensaje y cámbielo si hace falta.</p>
      <div className="flex flex-wrap gap-2" data-t="motivos">{orden.map(m => <button key={m.k} type="button" aria-pressed={k === m.k} onClick={() => { setK(m.k); setTxt(null); }} className={`min-h-[40px] px-3 rounded-full text-sm font-semibold border ${k === m.k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{m.t}{m.k !== 'libre' && D.toca[m.k] ? ' · le toca' : ''}</button>)}</div>
      <Field label="Mensaje"><textarea value={final} onChange={e => setTxt(e.target.value)} rows={7} className={inputCls + ' py-2 h-auto'} /></Field>
      {/____/.test(final) && <p className="text-sm rounded-xl bg-amber-50 border-2 border-amber-300 p-2 text-amber-950">Este conductor no tiene ese dato: complete o borre lo que dice «____».</p>}
      {u && <p className="text-sm font-semibold text-emerald-800">✓ {avisadoTxt(u)}</p>}
      {!D.cel ? <p className="text-sm rounded-xl bg-amber-50 border-2 border-amber-300 p-3 text-amber-950"><b>Falta el celular del conductor.</b> Agréguelo con el lápiz de «Editar vehículo».</p>
        : !final.trim() || /____/.test(final) ? <Btn className="w-full" disabled>Abrir WhatsApp</Btn> : <BtnWa cel={D.cel} texto={final} className="w-full min-h-[52px] text-base" onEnviar={() => { av.marcar(v, k); onClose(); }}>Abrir WhatsApp</BtnWa>}
    </Sheet>);
}
// Desde Inicio: a quiénes les toca cada aviso, con su propio mensaje
function AvisarConductores({ data, contratos, acceso, online, toast, onOpen, onClose }) {
  const av = useAvisos(acceso, toast); const [k, setK] = useState(null); const [editar, setEditar] = useState(false); const [ver, setVer] = useState(null); const [cambios, setCambios] = useState({}); const [q, setQ] = useState('');
  const filas = useMemo(() => data.filter(d => d.v.conductor).map(({ v, a }) => ({ v, D: datosAviso(v, a, contratos) })).sort((x, y) => x.v.placa.localeCompare(y.v.placa)), [data, contratos]);
  const n = m => filas.filter(f => f.D.toca[m]).length; const sel = k || (MENSAJES_WA.find(m => m.k !== 'libre' && n(m.k)) || MENSAJES_WA[0]).k; const M = MENSAJES_WA.find(m => m.k === sel);
  const nq = norm(q).replace(/-/g, ''); const toca = filas.filter(f => f.D.toca[sel] && (!nq || norm(f.v.placa + ' ' + f.v.conductor).replace(/-/g, '').includes(nq)));
  const hoyAv = f => { const u = av.ultimo(f.v, sel); return u && u.dia === fechaISO(new Date()) ? u : null; };
  const con = toca.filter(f => f.D.cel), faltan = con.filter(f => !hoyAv(f)), hechos = con.filter(hoyAv), sin = toca.filter(f => !f.D.cel);
  const id = f => sel + ':' + f.v.placa; const texto = f => cambios[id(f)] != null ? cambios[id(f)] : armarAviso(av.texto(sel), f.D.datos);
  const fila = f => { const u = av.ultimo(f.v, sel), hoy = hoyAv(f), t = texto(f), abierto = ver === id(f); return (
    <div key={f.v.placa} data-t="aviso" className={`rounded-xl border-2 p-3 space-y-2 ${hoy ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
      <div className="flex flex-wrap items-center gap-2"><Plate placa={f.v.placa} /><div className="flex-1 min-w-[150px]"><p className="font-semibold text-sm">{f.v.conductor}</p>{u && <p className={`text-xs font-semibold ${hoy ? 'text-emerald-800' : 'text-slate-500'}`}>{hoy ? '✓ ' : ''}{avisadoTxt(u)}</p>}</div>
        {hoy ? <button onClick={() => av.marcar(f.v, sel, true)} className="min-h-[44px] px-2 text-sm underline">No lo envié</button> : t.trim() && !/____/.test(t) && <BtnWa cel={f.D.cel} texto={t} onEnviar={() => av.marcar(f.v, sel)}>Enviar</BtnWa>}</div>
      {abierto ? <textarea aria-label={`Mensaje para ${f.v.placa}`} value={t} onChange={e => setCambios(c => ({ ...c, [id(f)]: e.target.value }))} rows={5} className={inputCls + ' py-2 h-auto text-sm'} /> : <button onClick={() => setVer(id(f))} className="block w-full text-left text-sm text-slate-600 line-clamp-2">{t} <span className="font-semibold text-[#7a5612] underline">Cambiar</span></button>}
      {/____/.test(t) && <p className="text-xs font-semibold text-amber-800">Falta un dato: complete o borre lo que dice «____».</p>}
    </div>); };
  return (
    <Pantalla titulo="Avisar a conductores" sub="Cada uno recibe su propio mensaje" onClose={onClose}>
      {!online && <p className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-sm font-semibold">Sin internet: no se puede ver quién ya fue avisado.</p>}
      {av.falla && <p className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-sm">No se pudo cargar quién ya fue avisado. <button onClick={av.cargar} className="underline font-semibold">Reintentar</button></p>}
      <div className="flex flex-wrap gap-2" data-t="motivos">{MENSAJES_WA.map(m => <button key={m.k} aria-pressed={sel === m.k} onClick={() => { setK(m.k); setEditar(false); setVer(null); }} className={`min-h-[44px] px-3 rounded-full text-sm font-semibold border ${sel === m.k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{m.t} ({n(m.k)})</button>)}</div>
      {editar ? <EditarMensajeListo key={sel} m={M} av={av} toast={toast} onListo={() => setEditar(false)} />
        : <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm text-slate-700" data-t="resumen-avisos">{toca.length === 0 ? 'Hoy no hay a quién avisar por este motivo.' : <><b>{faltan.length}</b> por avisar · <b>{hechos.length}</b> avisado{hechos.length === 1 ? '' : 's'} hoy{sin.length ? <> · <b className="text-amber-800">{sin.length} sin celular</b></> : ''}</>}</p><button onClick={() => setEditar(true)} disabled={!av.listo} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1.5 disabled:opacity-50"><PenLine className="w-4 h-4" />Cambiar mensaje listo</button></div>}
      {filas.length > 12 && <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar placa o conductor" aria-label="Buscar placa o conductor" className={inputCls} />}
      {faltan.length > 0 && <p className="text-xs text-slate-500">Al tocar «Enviar» se abre WhatsApp con el mensaje escrito; allí toque enviar y vuelva por el siguiente.</p>}
      <div className="space-y-2">{faltan.map(fila)}</div>
      {hechos.length > 0 && <><h3 className="font-semibold text-sm text-slate-600 pt-2">Ya avisados hoy</h3><div className="space-y-2">{hechos.map(fila)}</div></>}
      {sin.length > 0 && <section className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 space-y-1" data-t="sin-celular"><h3 className="font-semibold text-amber-950">Falta su celular ({sin.length})</h3><p className="text-sm text-amber-950">Toque la unidad y agréguelo con el lápiz de «Editar vehículo».</p>{sin.map(f => <button key={f.v.placa} onClick={() => onOpen(f.v.placa)} className="w-full text-left min-h-[44px] flex items-center gap-2"><Plate placa={f.v.placa} /><span className="text-sm font-semibold underline">{f.v.conductor}</span></button>)}</section>}
    </Pantalla>);
}

/* ---------- Enlaces temporales para el conductor (página pública contrato.html) ---------- */
const nuevoToken = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join('');
const urlEnlace = token => `${location.origin}/contrato.html?t=${token}${BASE.sfx ? '&b=' + BASE_ID : ''}`;
window.__pajorBase = { id: BASE_ID, url: SB_URL, claves: [CACHE_KEY, OUTBOX_KEY, ACCESO_KEY, STORE_KEY], urlEnlace }; // para revisar qué base está activa
async function crearEnlace(ct, tipo, expira) {
  const token = nuevoToken(); const email = ((await sb.auth.getUser()).data.user || {}).email || '';
  const { error } = await sb.from('contrato_enlaces').insert({ token, contrato_id: ct.id, tipo, expira, creado_por: email });
  if (error) throw error;
  return { token, url: urlEnlace(token), expira };
}
const finDeDiaLima = iso => new Date(`${iso}T23:59:00-05:00`).toISOString();
// Copia firmada: reutiliza el enlace vigente o crea uno nuevo que dura 7 días (el PDF lleva DNI y licencia: si se reenvía, que no quede abierto mucho tiempo)
async function enviarCopiaConductor(ct, toast) {
  const c = { ...ct.datos.c, ...(ct.cob && ct.cob.celActual ? { cel: ct.cob.celActual.cel } : {}) }; if (!c.cel) return toast('El contrato no tiene celular del conductor.'); // usa el celular actualizado si lo hay
  const ventana = window.open('', '_blank');
  try {
    const { data: ya } = await sb.from('contrato_enlaces').select('token, expira').eq('contrato_id', ct.id).eq('tipo', 'copia').gt('expira', new Date().toISOString()).order('creado', { ascending: false }).limit(1);
    const e = ya && ya[0] ? { token: ya[0].token, url: urlEnlace(ya[0].token) } : await crearEnlace(ct, 'copia', finDeDiaLima(fechaISO(new Date(Date.now() + 7 * DAY))));
    const txt = `Hola ${c.nombre.split(' ')[0]}, le saludamos de PAJOR SAC. Aquí puede ver y descargar su contrato firmado de la unidad ${ct.placa} (${ct.codigo}):\n${e.url}\n\nDescargue el PDF y guárdelo en su celular: el enlace funciona 7 días. Si lo necesita después, pídalo en la oficina.`;
    if (ventana) ventana.location.href = waLink(c.cel, txt); else window.open(waLink(c.cel, txt), '_blank');
  } catch (err) { if (ventana) ventana.close(); toast('No se pudo crear el enlace: ' + (err.message || err)); }
}

/* ---------- Historial de la unidad para el conductor (página pública unidad.html, solo lectura) ---------- */
const urlUnidad = token => `${location.origin}/unidad.html?t=${token}${BASE.sfx ? '&b=' + BASE_ID : ''}`;
const nombreCorto = n => String(n || '').trim().split(/\s+/)[0] || '';
const mismoNombre = (x, y) => norm(x).replace(/\s+/g, ' ').trim() === norm(y).replace(/\s+/g, ' ').trim();
// celular del contrato del conductor (el actualizado si lo hay); si no, el de la unidad
const celConductor = (v, ct) => (ct && ((ct.cob && ct.cob.celActual && ct.cob.celActual.cel) || (ct.datos && ct.datos.c && ct.datos.c.cel))) || v.telefono || '';
async function enlacesUnidad(v) {
  const { data, error } = await sb.from('unidad_enlaces').select('token, conductor, abierto, anulado, creado').eq('placa', v.placa).order('creado', { ascending: false });
  if (error) throw error;
  return (data || []).filter(e => !e.anulado && mismoNombre(e.conductor, v.conductor));
}
// reutiliza el enlace vigente del conductor o crea uno
async function enlaceUnidad(v) {
  const ya = await enlacesUnidad(v); if (ya[0]) return urlUnidad(ya[0].token);
  const token = nuevoToken(); const email = ((await sb.auth.getUser()).data.user || {}).email || '';
  const { error } = await sb.from('unidad_enlaces').insert({ token, placa: v.placa, conductor: v.conductor, creado_por: email });
  if (error) throw error;
  return urlUnidad(token);
}
const txtHistorial = (v, url) => `Hola ${nombreCorto(v.conductor)}, te saludamos de PAJOR SAC. En este enlace puedes ver cómo está tu unidad ${v.placa}: qué se le hizo, qué le toca y cuándo vencen sus documentos:\n${url}\n\nEs personal, no lo compartas.`;
const txtAviso = (v, url, pieza) => `Hola ${nombreCorto(v.conductor)}, registramos un trabajo en tu unidad ${v.placa}${pieza ? ': ' + pieza : ''}. Míralo aquí, junto con lo que viene:\n${url}`;
async function enviarHistorial(v, cel, texto, toast) {
  const ventana = window.open('', '_blank'); // se abre antes de esperar al servidor para que el celular no la bloquee
  try {
    const url = await enlaceUnidad(v);
    if (ventana) ventana.location.href = waLink(cel, texto(url)); else window.open(waLink(cel, texto(url)), '_blank');
    return true;
  } catch (err) { if (ventana) ventana.close(); toast('No se pudo crear el enlace: ' + (err.message || err)); return false; }
}
function HistorialConductorSheet({ v, cel, online, toast, onClose }) {
  const [enlaces, setEnlaces] = useState(null); const [ocupado, setOcupado] = useState(false); const [confirmar, setConfirmar] = useState(false); const [fallo, setFallo] = useState('');
  const cargar = () => enlacesUnidad(v).then(setEnlaces, e => setFallo(e.message || String(e)));
  useEffect(() => { if (online && sb) cargar(); }, [online]);
  const actual = enlaces && enlaces[0];
  const hacer = async fn => { setOcupado(true); try { await fn(); await cargar(); } finally { setOcupado(false); } };
  const anular = () => hacer(async () => {
    const email = ((await sb.auth.getUser()).data.user || {}).email || '';
    const { error } = await sb.from('unidad_enlaces').update({ anulado: new Date().toISOString(), anulado_por: email }).eq('placa', v.placa).is('anulado', null);
    if (error) return toast('No se pudo anular: ' + error.message);
    setConfirmar(false); toast('Enlace anulado: ya no se puede abrir');
  });
  return (
    <Sheet title="Historial para el conductor" icon={History} onClose={onClose}>
      <p className="text-sm text-slate-600"><b>{v.conductor}</b> podrá ver en su celular el estado de la unidad <b>{v.placa}</b>: mantenimientos, lo que le toca, documentos, vencimiento de contrato, sus revisiones y sus papeletas. <b>Solo lectura, sin costos.</b> El enlace deja de funcionar si cambia el conductor.</p>
      <p className="text-xs text-slate-500">Lo que se escribe en el detalle de un mantenimiento también lo verá: no ponga ahí precios ni nombres.</p>
      {!online || !sb ? <p className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-sm font-semibold">Necesita internet para crear o anular el enlace.</p> : <>
        {fallo && <p className="rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm">No se pudo consultar: {fallo}</p>}
        {actual && <p className="text-sm text-slate-700" data-estado-enlace="">{actual.abierto ? `El conductor ya lo abrió (primera vez: ${fCorta(actual.abierto)}).` : 'Enlace creado; todavía no lo ha abierto.'}</p>}
        {cel ? <Btn variant="green" className="w-full" disabled={ocupado} onClick={() => hacer(() => enviarHistorial(v, cel, url => txtHistorial(v, url), toast))}><MessageCircle className="w-5 h-5" />Enviar por WhatsApp</Btn> : <p className="text-sm font-semibold text-amber-800">No hay celular registrado: copie el enlace y envíelo usted.</p>}
        <Btn variant="ghost" className="w-full" disabled={ocupado} onClick={() => hacer(async () => { try { const url = await enlaceUnidad(v); toast((await copiar(url)) ? 'Enlace copiado' : 'No se pudo copiar'); } catch (e) { toast('No se pudo crear el enlace: ' + (e.message || e)); } })}><Copy className="w-5 h-5" />Copiar enlace</Btn>
        {actual && (confirmar ? <div className="rounded-xl border-2 border-red-300 bg-red-50 p-3 space-y-2"><p className="text-sm font-semibold">El conductor ya no podrá abrirlo. ¿Anular?</p><div className="grid grid-cols-2 gap-2"><Btn variant="ghost" onClick={() => setConfirmar(false)}>No</Btn><Btn variant="red" disabled={ocupado} onClick={anular}>Sí, anular</Btn></div></div>
          : <button onClick={() => setConfirmar(true)} className="w-full min-h-[44px] text-red-700 font-semibold text-sm">Anular enlace</button>)}
      </>}
    </Sheet>
  );
}

const TextoContrato = ({ texto, alto = '55vh' }) => (
  <div className="bg-white rounded-xl border-2 border-slate-200 p-4 overflow-y-auto" style={{ maxHeight: alto, fontFamily: 'Georgia, "Times New Roman", serif' }}>
    {texto.split('\n\n').map((p, i) => i === 0 ? <p key={i} className="text-center font-bold underline mb-3">{p}</p> : <p key={i} className="text-[15px] leading-relaxed text-justify mb-2 whitespace-pre-line">{/^[A-ZÉÍÓÚ ]+\n/.test(p) ? <><b>{p.split('\n')[0]}</b>{'\n' + p.split('\n').slice(1).join('\n')}</> : p}</p>)}
  </div>
);

/* ---------- PDF del contrato firmado ---------- */
/* Orden: 4 hojas de contrato (márgenes del modelo en Word) · Anexo 1 DNI · Anexo 2 licencia · (checklist, se agrega al entregar) · constancia al final */
const PDF_C = { MT: 25.8, MB: 26.7, ML: 30.0, MR: 30.1, HOJAS: 4 };
// 'A' = título de cada cláusula en su propia línea (como el Word) · 'B' = título al inicio del párrafo
const ESTILO_CONTRATO = 'A';
// Del más parecido al Word al más compacto: [letra pt, espacio entre párrafos pt, interlineado]
const AJUSTES_CONTRATO = ESTILO_CONTRATO === 'A'
  ? [[11, 10, 1.08], [11, 8, 1.0], [10.5, 10, 1.0], [10.5, 8, 1.0], [10, 10, 1.0], [10, 8, 1.0], [10, 6, 1.0], [9.5, 6, 1.0]]
  : [[11, 12, 1.08], [11, 12, 1.0], [11, 10, 1.0], [10.5, 12, 1.08], [10.5, 10, 1.0], [10, 10, 1.0], [10, 6, 1.0]];
const PT = 0.352778; // mm por punto
let fuenteContratoP = null;
async function prepararPdf() {
  await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  if (!fuenteContratoP) fuenteContratoP = Promise.all(['Regular', 'Bold'].map(async w => {
    const r = await fetch(`fonts/Carlito-${w}.ttf`); if (!r.ok) throw new Error('fuente');
    const b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return [w, btoa(s)];
  })).catch(e => { fuenteContratoP = null; throw e; });
  return fuenteContratoP;
}
function nuevoDoc(fuentes) {
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  fuentes.forEach(([w, b64]) => { doc.addFileToVFS(`Carlito-${w}.ttf`, b64); doc.addFont(`Carlito-${w}.ttf`, 'Carlito', w === 'Bold' ? 'bold' : 'normal'); });
  doc.setFont('Carlito', 'normal'); return doc;
}
// Escribe el contrato con justificado propio (permite negritas dentro del párrafo). Devuelve el documento.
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
const aDataUrl = blob => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); });
const medirImg = url => new Promise(res => { const im = new Image(); im.onload = () => res([im.width, im.height]); im.onerror = () => res([4, 3]); im.src = url; });
async function bajarDoc(path) { try { const { data, error } = await sb.storage.from('contratos').download(path); if (error || !data) return null; const url = await aDataUrl(data); return { url, dim: await medirImg(url) }; } catch (e) { return null; } }
// Pone una imagen dentro de una caja, sin deformarla y centrada
// Pone una firma (o huella) sin deformarla: la encoge hasta caber en w×h, centrada y apoyada abajo (sobre la línea de firma)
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
  return pieContrato(doc, ct, hojas).output('blob');
}

/* Copia en Google Drive (cuenta limataxiexpress) a través de la función segura "drive" */
async function subirDrive(accion, extra = {}) {
  const { data, error } = await sb.functions.invoke('drive', { body: { accion, ...extra } });
  if (error) { let m = 'No se pudo guardar en Google Drive'; try { const j = await error.context.json(); m = j.error || m; } catch (e) {} throw new Error(m); }
  return data;
}
const DriveEstado = ({ c, onSubir }) => c.drive && c.drive.espera
  ? <span className="min-h-[40px] px-2 inline-flex items-center gap-1 text-sm text-slate-600">Esperando checklist y video: luego va a Drive completo</span>
  : c.drive && c.drive.url
  ? <a href={c.drive.url} target="_blank" rel="noopener" className="min-h-[40px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 underline"><Check className="w-4 h-4" />En Drive</a>
  : <button onClick={onSubir} className="min-h-[40px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-amber-800 underline">Subir a Drive</button>;
async function verArchivoContrato(path, toast) {
  const w = window.open('', '_blank');
  const { data, error } = await sb.storage.from('contratos').createSignedUrl(path, 600);
  if (error || !data) { if (w) w.close(); toast('No se pudo abrir el archivo'); return; }
  if (w) w.location.href = data.signedUrl; else window.location.href = data.signedUrl;
}

/* ---------- Ficha contractual (datos fijos de la unidad) ---------- */
function FichaForm({ v, onClose, onSave, toast, online }) {
  const ini = fichaVacia(v);
  const [f, setF] = useState({ marca: v.marca || '', modelo: v.modelo || '', anio: v.anio ? String(v.anio) : '', color: v.color || '', motor: ini.motor, serie: ini.serie, horario: ini.horario, arr: ini.arr });
  const [archivos, setArchivos] = useState(ini.archivos || []); const [busy, setBusy] = useState(''); const [aviso, setAviso] = useState(''); const [err, setErr] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value }); const setA = k => e => setF({ ...f, arr: { ...f.arr, [k]: e.target.value } });
  const subir = async file => {
    if (!file) return; if (!online || !sb) return setErr('Necesita conexión a internet para subir el contrato.');
    const esDocx = /\.docx$/i.test(file.name), esPdf = /\.pdf$/i.test(file.name);
    if (!esDocx && !esPdf) return setErr('Suba el contrato en Word (.docx) o PDF.');
    setErr(''); setAviso(''); setBusy('Subiendo…');
    try {
      const path = `${v.placa}/original-${Date.now()}.${esDocx ? 'docx' : 'pdf'}`;
      const { error } = await sb.storage.from('contratos').upload(path, file, { contentType: file.type || (esDocx ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf') });
      if (error) throw error;
      const reg = { p: path, nombre: file.name, f: new Date().toISOString() };
      setArchivos(x => [...x, reg]);
      subirDrive('original', { path, nombre: `${v.placa} - ${file.name}` }).then(d => setArchivos(x => x.map(a => a.p === path ? { ...a, drive: d.drive.url } : a))).catch(() => {});
      if (esDocx) {
        setBusy('Leyendo el contrato…');
        const r = await leerDocxContrato(file);
        const llenar = (a, b) => b ? b : a;
        setF(x => ({ ...x, marca: llenar(x.marca, r.marca), modelo: llenar(x.modelo, r.modelo), anio: llenar(x.anio, r.anio), color: llenar(x.color, r.color), motor: llenar(x.motor, r.motor), serie: llenar(x.serie, r.serie), horario: llenar(x.horario, r.horario), arr: { ...x.arr, tipo: r.arr.nombre ? r.arr.tipo : x.arr.tipo, nombre: llenar(x.arr.nombre, r.arr.nombre), doc: llenar(x.arr.doc, r.arr.doc), domicilio: llenar(x.arr.domicilio, r.arr.domicilio), rep: llenar(x.arr.rep, r.arr.rep) } }));
        const halló = [r.marca, r.modelo, r.anio, r.color, r.motor, r.serie, r.arr.nombre, r.arr.doc, r.arr.domicilio].filter(Boolean).length;
        setAviso(`${r.placa && normPlaca(r.placa) !== v.placa ? `Atención: el contrato dice placa ${r.placa}, no ${v.placa}. ` : ''}Se completaron ${halló} de 9 datos desde el contrato. Revíselos antes de guardar.`);
      } else setAviso('PDF guardado. Los PDF escaneados no se pueden leer automáticamente: complete los datos a mano.');
    } catch (e) { setErr('No se pudo subir o leer el archivo. Intente de nuevo.'); } finally { setBusy(''); }
  };
  const quitar = async a => { setArchivos(x => x.filter(y => y.p !== a.p)); if (sb) sb.storage.from('contratos').remove([a.p]).catch(() => {}); };
  const guardar = () => {
    if (f.anio && !/^\d{4}$/.test(f.anio)) return setErr('Año inválido.');
    if (f.arr.doc && !(f.arr.tipo === 'persona' ? /^\d{8}$/ : /^\d{11}$/).test(f.arr.doc)) return setErr(f.arr.tipo === 'persona' ? 'El DNI del arrendador debe tener 8 dígitos.' : 'El RUC del arrendador debe tener 11 dígitos.');
    onSave({ marca: f.marca.trim(), modelo: f.modelo.trim(), anio: f.anio ? Number(f.anio) : v.anio, color: f.color.trim(), ficha: { ...(v.ficha || {}), motor: f.motor.trim().toUpperCase(), serie: f.serie.trim().toUpperCase(), horario: f.horario.trim(), arr: { ...f.arr, nombre: f.arr.nombre.trim(), doc: f.arr.doc.trim(), domicilio: f.arr.domicilio.trim(), rep: f.arr.rep.trim(), cargo: f.arr.cargo.trim() }, archivos } });
  };
  return (
    <Sheet title={`Ficha contractual · ${v.placa}`} onClose={onClose} icon={FileText}>
      <p className="text-sm text-slate-600">Datos que no cambian entre contratos. Suba el contrato de esta unidad en Word (.docx) y la app completa los datos sola; usted solo los revisa.</p>
      <label className={`min-h-[56px] rounded-xl border-2 border-dashed border-[#c9962b] bg-amber-50 flex items-center justify-center gap-2 font-semibold cursor-pointer ${busy ? 'opacity-60' : ''}`}>
        <FileText className="w-5 h-5 text-[#a87a1c]" />{busy || 'Subir contrato de la unidad (.docx o .pdf)'}
        <input type="file" accept=".docx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" disabled={!!busy} onChange={e => { subir(e.target.files && e.target.files[0]); e.target.value = ''; }} />
      </label>
      {aviso && <p className="rounded-xl bg-amber-50 border-2 border-amber-300 p-3 text-sm text-amber-950">{aviso}</p>}
      {archivos.length > 0 && <ul className="space-y-1">{archivos.map(a => <li key={a.p} className="flex items-center gap-2 text-sm"><FileText className="w-4 h-4 text-slate-500 shrink-0" /><button type="button" onClick={() => verArchivoContrato(a.p, toast)} className="flex-1 text-left underline truncate min-h-[40px]">{a.nombre}</button><span className="text-xs text-slate-500">{fCorta(a.f)}</span><button type="button" onClick={() => quitar(a)} aria-label={`Quitar ${a.nombre}`} className="w-10 h-10 rounded-lg text-red-700 flex items-center justify-center"><Trash2 className="w-4 h-4" /></button></li>)}</ul>}
      <h3 className="font-display font-extrabold">Vehículo</h3>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Marca"><input value={f.marca} onChange={set('marca')} className={inputCls} /></Field>
        <Field label="Modelo"><input value={f.modelo} onChange={set('modelo')} className={inputCls} /></Field>
        <Field label="Año de fabricación"><input inputMode="numeric" maxLength={4} value={f.anio} onChange={set('anio')} className={inputCls} /></Field>
        <Field label="Color"><input value={f.color} onChange={set('color')} className={inputCls} /></Field>
        <Field label="N.º de motor"><input value={f.motor} onChange={set('motor')} className={inputCls + ' uppercase'} /></Field>
        <Field label="N.º de serie"><input value={f.serie} onChange={set('serie')} className={inputCls + ' uppercase'} /></Field>
      </div>
      <Field label="Horario de inspección (por defecto)"><input value={f.horario} onChange={set('horario')} className={inputCls} placeholder="8 am a 12 pm" /></Field>
      <h3 className="font-display font-extrabold">Arrendador (a nombre de quien está el contrato)</h3>
      <div className="grid grid-cols-2 gap-2">{[['empresa', 'Empresa (RUC)'], ['persona', 'Persona (DNI)']].map(([k, l]) => <button key={k} type="button" onClick={() => setF({ ...f, arr: { ...f.arr, tipo: k } })} aria-pressed={f.arr.tipo === k} className={`min-h-[48px] rounded-xl border-2 font-semibold ${f.arr.tipo === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
      <Field label={f.arr.tipo === 'persona' ? 'Nombre completo' : 'Razón social'}><input value={f.arr.nombre} onChange={setA('nombre')} className={inputCls} placeholder={f.arr.tipo === 'persona' ? 'OSCAR MINAYA …' : 'PAJOR SAC'} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label={f.arr.tipo === 'persona' ? 'DNI' : 'RUC'}><input inputMode="numeric" value={f.arr.doc} onChange={e => setF({ ...f, arr: { ...f.arr, doc: e.target.value.replace(/\D/g, '').slice(0, f.arr.tipo === 'persona' ? 8 : 11) } })} className={inputCls} /></Field>
        <Field label="Domicilio"><input value={f.arr.domicilio} onChange={setA('domicilio')} className={inputCls} /></Field>
      </div>
      {f.arr.tipo === 'empresa' && <div className="grid grid-cols-2 gap-3">
        <Field label="Representante que firma"><input value={f.arr.rep} onChange={setA('rep')} className={inputCls} placeholder="JORGE A. MINAYA GUTIÉRREZ" /></Field>
        <Field label="Cargo"><input value={f.arr.cargo} onChange={setA('cargo')} className={inputCls} /></Field>
      </div>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={guardar}><Check className="w-5 h-5" />Guardar ficha</Btn>
    </Sheet>
  );
}

const MOTIVOS_FIN = ['Devolvió la unidad antes del plazo (decisión del conductor)', 'Terminó el plazo del contrato y no renovó', 'Cambio de unidad', 'Falla mecánica / unidad a taller', 'Choque, accidente o robo', 'Problema de salud, familiar o personal del conductor', 'Abandonó la unidad', 'Resolución por incumplimiento del contrato (decisión de la empresa)', 'Acuerdo entre las partes', 'Otro'];
// Termina el contrato en la base (no se borra: queda 'terminado' con fecha/motivo/KM), anota el ajuste en el historial y avisa a Drive.
// Desde el 15 dic, cuando corresponde checklist de devolución, esto se llama recién AL GUARDAR esa checklist.
async function cerrarContrato(ct, t, quitarCond, v, api, alFinal) {
  const sinCond = quitarCond && (!v.conductor || norm(ct.conductor || (ct.datos && ct.datos.c && ct.datos.c.nombre)) === norm(v.conductor)); // si la unidad ya la maneja otra persona, no se le quita
  const { error } = await sb.from('contratos').update({ estado: 'terminado', terminado: t }).eq('id', ct.id); if (error) throw error;
  const patch = {}; if (t.km > v.kmActual) patch.kmActual = t.km; if (sinCond) { patch.conductor = ''; patch.telefono = ''; }
  api.editVehicle(v.placa, { conductor: sinCond ? '' : v.conductor, ...patch }, `Contrato ${ct.codigo} terminado el ${fCorta(t.fecha + 'T12:00')}: ${t.motivo}${t.nota ? '. ' + t.nota : ''}${t.sinChecklist ? `. Sin checklist de devolución: ${t.sinChecklist}` : ''}${t.danos ? `. Daños a cargo del conductor: ${t.danos.detalle} (${t.danos.modo === 'monto' ? 'S/ ' + t.danos.monto : 'monto por valorar'})` : ''}${t.parada ? `. Unidad parada desde el ${fCorta(t.parada.desde + 'T12:00')}${t.parada.hasta ? ' hasta el ' + fCorta(t.parada.hasta + 'T12:00') : ''} (${t.parada.motivo})` : ''}${sinCond ? '. Unidad sin conductor.' : ''}`, t.km > v.kmActual ? t.km : undefined);
  subirDrive('termino', { id: ct.id }).catch(() => {}).finally(() => alFinal && alFinal());
}

// Renta vigente de un contrato en una fecha: la del contrato o el último cambio hecho en Editar vehículo (guardado aparte en c.cob.tarifas)
const rentaVigente = (ct, dia) => { let r = Number(ct.datos && ct.datos.c && ct.datos.c.renta) || 0; ((ct.cob && ct.cob.tarifas) || []).filter(t => !t.anulado && t.desde <= dia).sort((a, b) => String(a.desde).localeCompare(String(b.desde)) || String(a.registrado).localeCompare(String(b.registrado))).forEach(t => r = Number(t.monto)); return r; };
const MOTIVOS_PARADA = ['En taller (reparación o mantenimiento)', 'Sin conductor (esperando contrato nuevo)', 'Trámites, documentos o revisión técnica', 'Retenida (depósito, policía u otro)', 'Otro'];
// Unidades paradas: contrato terminado con "unidad parada" sin fecha de salida. Se cierra sola si se firma un contrato nuevo en esa placa.
function paradaDe(placa, contratos) {
  const mios = (contratos || []).filter(c => c.placa === placa && (c.estado === 'firmado' || c.estado === 'terminado')).sort((a, b) => String(a.inicio).localeCompare(String(b.inicio)) || String(a.created_at).localeCompare(String(b.created_at)));
  const out = [];
  mios.forEach(c => { const p = c.terminado && c.terminado.parada; if (!p) return;
    const sig = mios.find(x => x !== c && x.inicio >= p.desde && String(x.created_at) > String(c.created_at));
    const hasta = p.hasta || (sig ? addDias(sig.inicio, -1) : null);
    out.push({ ct: c, placa, desde: p.desde, hasta, motivo: p.motivo, abierta: !hasta, sola: !p.hasta && !!sig }); });
  return out;
}
const addDias = (f, n) => { const d = new Date(f + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diasEntre = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
// 23 dic: cierre de emergencia (Jefferson): si el conductor deja la unidad un día no laborable, se puede terminar sin checklist; queda anotado por qué
const MOTIVOS_SIN_CHECK = ['Fue un día no laborable', 'El conductor dejó la unidad sin esperar la revisión', 'La unidad se recuperó sin el conductor', 'Otro'];
// 24 dic 2026: daños a cargo del conductor. Con checklist se pregunta al final, cuando ya se vio la unidad; sin checklist, en el formulario de cierre
const danosError = d => !d.modo ? 'Responda si hay daños o reparación a cargo del conductor.' : d.modo === 'no' ? '' : !String(d.detalle || '').trim() ? 'Describa los daños o la reparación a cargo del conductor.' : d.modo === 'monto' && !(Number(d.monto) > 0) ? 'Escriba el monto de los daños, o elija "por valorar".' : '';
const danosDato = d => d.modo && d.modo !== 'no' ? { modo: d.modo, monto: d.modo === 'monto' ? Number(d.monto) : null, detalle: String(d.detalle).trim() } : null;
const difsTxt = difs => difs.map(d => `${d.l}: ${CK_EST[d.antes] ? CK_EST[d.antes][0] : d.antes} → ${CK_EST[d.ahora] ? CK_EST[d.ahora][0] : d.ahora}${d.nota ? ` (${d.nota})` : ''}`).join('; ');
function PreguntaDanos({ d, onChange, nota }) {
  return (
      <div className="rounded-xl border-2 border-slate-300 bg-white p-3 space-y-2" data-t="danos">
        <p className="font-semibold">¿Hay daños o reparación a cargo del conductor?</p>
        {nota}
        <div className="grid grid-cols-3 gap-2">{[['no', 'No'], ['monto', 'Sí, con monto'], ['valorar', 'Sí, por valorar']].map(([k, t]) => <button key={k} type="button" aria-pressed={d.modo === k} onClick={() => onChange({ ...d, modo: k })} className={`min-h-[44px] rounded-lg border-2 text-sm font-semibold ${d.modo === k ? 'border-[#c9962b] bg-[#fbf6e9]' : 'border-slate-300'}`}>{t}</button>)}</div>
        {d.modo && d.modo !== 'no' && <Field label="¿Qué se dañó o qué hay que reparar?"><textarea rows={2} value={d.detalle} onChange={e => onChange({ ...d, detalle: e.target.value, tocado: true })} className={inputCls + ' py-2 h-auto'} placeholder="Ej.: parachoque trasero, falla de embrague por mal uso" /></Field>}
        {d.modo === 'monto' && <Field label="Monto (S/)"><input inputMode="decimal" value={d.monto} onChange={e => onChange({ ...d, monto: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls} /></Field>}
        {d.modo && d.modo !== 'no' && <p className="text-xs text-slate-600">{d.modo === 'valorar' ? 'Pasa a Cobranzas como deuda "monto por definir": avisa hasta que se registre el monto (se puede hacer días después).' : 'Pasa a Cobranzas como deuda extra del conductor.'} Si solo es desgaste normal o falla que no es su culpa, elija "No".</p>}
      </div>
  );
}
// Lo que el conductor deja pendiente al irse: papeletas (de cualquier unidad: son suyas, no del carro) y la garantía que entregó
const papsDe = (records, nombre) => (records || []).filter(r => papPendiente(r) && norm((r.responsable && r.responsable.nombre) || r.conductor) === norm(nombre)).sort((x, y) => new Date(y.fecha) - new Date(x.fecha));
function PendientesAlIrse({ ct, records }) {
  const c = (ct.datos && ct.datos.c) || {}; const paps = papsDe(records, ct.conductor || c.nombre); const tot = Number(c.garantia) || 0, gar = garImpresa(c);
  return (
    <div className={`rounded-xl border-2 p-3 text-sm space-y-1 ${paps.length ? 'border-red-300 bg-red-50 text-red-900' : 'border-slate-200 bg-slate-50 text-slate-700'}`} data-t="pendientes-cierre">
      <p className="font-semibold">Antes de cerrar, revise:</p>
      {paps.length ? <><p><b>{paps.length} papeleta{paps.length === 1 ? '' : 's'} pendiente{paps.length === 1 ? '' : 's'}</b> a su nombre · {soles(paps.reduce((a, r) => a + (Number(r.monto) || 0), 0))}</p>
        <ul>{paps.slice(0, 6).map(r => <li key={r.id}>• {r.entidad || 'Sin entidad'} · {soles(r.monto)} · {fCorta(r.fecha)}{r.placa !== ct.placa ? ` · unidad ${r.placa}` : ''}{r.estadoPapeleta === 'En descargo' ? ' · en descargo' : ''}{papRepTxt(r) ? ` · ${papRepTxt(r)}` : ''}</li>)}{paps.length > 6 && <li>y {paps.length - 6} más</li>}</ul></> : <p>Sin papeletas pendientes registradas a su nombre.</p>}
      <p>{c.garantia == null || c.garantia === '' ? 'El contrato no tiene dato de garantía.' : tot === 0 ? 'Contrato sin garantía.' : <>Garantía entregada al firmar: <b>{soles(gar)}</b>{gar < tot ? <> de {soles(tot)} (lo que completó después se ve en Cobranzas)</> : ''}.</>}</p>
    </div>
  );
}
function TerminarForm({ records, v, ct, onClose, onDone, toast, conChecklist: puedeChecklist }) {
  const hoy = fechaISO(new Date());
  const [emerg, setEmergRaw] = useState(false); const [porQue, setPorQue] = useState(''); const [porQueOtro, setPorQueOtro] = useState(''); const conChecklist = puedeChecklist && !emerg;
  const kmFicha = String(v.kmActual || ''); const setEmerg = x => { setEmergRaw(x); setErr(''); setKm(k => x && k === kmFicha ? '' : !x && k === '' ? kmFicha : k); }; // sin checklist no se da por bueno el KM de la ficha
  const [fecha, setFecha] = useState(hoy); const [motivo, setMotivo] = useState(MOTIVOS_FIN[0]); const [otro, setOtro] = useState(''); const [km, setKm] = useState(String(v.kmActual || ''));
  const [nota, setNota] = useState(''); const [sinCond, setSinCond] = useState(true); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const [danos, setDanos] = useState('no'); const [dMonto, setDMonto] = useState(''); const [dDet, setDDet] = useState('');
  const [parada, setParada] = useState(false); const [pDesde, setPDesde] = useState(''); const [pHasta, setPHasta] = useState(''); const [pMot, setPMot] = useState(MOTIVOS_PARADA[0]);
  const guardar = async () => {
    if (!fecha || fecha < ct.inicio || fecha > hoy) return setErr(`La fecha debe estar entre el ${fCorta(ct.inicio + 'T12:00')} y hoy.`);
    if (motivo === 'Otro' && !otro.trim()) return setErr('Describa el motivo.');
    if (emerg && !porQue) return setErr('Elija por qué no se hizo la checklist.');
    if (emerg && porQue === 'Otro' && !porQueOtro.trim()) return setErr('Escriba por qué no se hizo la checklist.');
    if (!emerg && (km === '' || !(Number(km) >= 0))) return setErr('Indique el KM con que devolvió la unidad.');
    const dd = { modo: danos, monto: dMonto, detalle: dDet }; if (!conChecklist && danosError(dd)) return setErr(danosError(dd));
    const pd = pDesde || fecha;
    if (parada && (pd < fecha || pd > hoy)) return setErr('La unidad parada debe empezar desde el día en que la dejó (o después) y no después de hoy.');
    if (parada && pHasta && (pHasta < pd || pHasta > hoy)) return setErr('Revise el "hasta" de la unidad parada (no antes del "desde" ni después de hoy).');
    setErr(''); setBusy(true);
    try {
      const email = (await sb.auth.getUser()).data.user.email;
      const t = { fecha, motivo: motivo === 'Otro' ? otro.trim() : motivo, km: km === '' ? null : Number(km), nota: nota.trim(), por: email, registrado: new Date().toISOString() };
      if (emerg) t.sinChecklist = porQue === 'Otro' ? porQueOtro.trim() : porQue;
      if (!conChecklist && danosDato(dd)) t.danos = danosDato(dd);
      if (parada) t.parada = { desde: pd, hasta: pHasta || null, motivo: pMot };
      await onDone(t, sinCond, emerg);
    } catch (e) { setErr('No se pudo guardar. Revise su conexión e intente de nuevo.'); setBusy(false); }
  };
  return (
    <Sheet title={`Terminar contrato · ${v.placa}`} onClose={onClose} icon={FileText}>
      <p className="text-sm text-slate-700">{ct.fin < hoy ? <>El contrato de <b>{ct.conductor}</b> venció el {fCorta(ct.fin + 'T12:00')} sin renovarse. Use esto cuando entrega la unidad.</> : <>Use esto cuando <b>{ct.conductor}</b> deja la unidad antes del {fCorta(ct.fin + 'T12:00')}.</>} El contrato <b>no se borra</b>: queda en el historial como terminado, con su PDF, y la unidad queda lista para un contrato nuevo.</p>
      <PendientesAlIrse ct={ct} records={records} />
      {puedeChecklist && <div className="rounded-xl border-2 border-slate-300 p-3 space-y-2" data-t="modo-cierre">
        <p className="font-semibold">¿Cómo se cierra?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{[[false, 'Con checklist', 'Lo normal: se revisa la unidad'], [true, 'Sin checklist', 'Solo en caso de emergencia']].map(([k, t, d]) => <button key={t} type="button" aria-pressed={emerg === k} onClick={() => setEmerg(k)} className={`min-h-[56px] px-3 py-2 rounded-lg border-2 text-left text-sm ${emerg === k ? 'border-[#c9962b] bg-[#fbf6e9]' : 'border-slate-300'}`}><b className="block">{t}</b><span className="text-slate-600">{d}</span></button>)}</div>
        {emerg && <Field label="¿Por qué no se hizo la checklist?"><select value={porQue} onChange={e => setPorQue(e.target.value)} className={inputCls}><option value="">Elija…</option>{MOTIVOS_SIN_CHECK.map(m => <option key={m}>{m}</option>)}</select></Field>}
        {emerg && porQue === 'Otro' && <Field label="Explique por qué"><input value={porQueOtro} onChange={e => setPorQueOtro(e.target.value)} className={inputCls} /></Field>}
      </div>}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Fecha en que dejó la unidad"><input type="date" value={fecha} max={hoy} min={ct.inicio} onChange={e => setFecha(e.target.value)} className={inputCls} /></Field>
        <Field label={emerg ? 'KM al devolverla (si lo sabe)' : 'KM al devolverla'}><input inputMode="numeric" value={km} onChange={e => setKm(e.target.value.replace(/\D/g, ''))} className={inputCls} /></Field>
      </div>
      <Field label="Motivo"><select value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls}>{MOTIVOS_FIN.map(m => <option key={m}>{m}</option>)}</select></Field>
      {motivo === 'Otro' && <Field label="¿Cuál?"><input value={otro} onChange={e => setOtro(e.target.value)} className={inputCls} /></Field>}
      {conChecklist ? <p className="text-sm rounded-xl bg-slate-50 border-2 border-slate-200 p-3 text-slate-700" data-t="danos-despues"><b>Los daños se preguntan al final de la checklist</b>, con las diferencias ya escritas.</p> : <PreguntaDanos d={{ modo: danos, monto: dMonto, detalle: dDet }} onChange={x => { setDanos(x.modo); setDMonto(x.monto); setDDet(x.detalle); }} />}
      <div className="rounded-xl border-2 border-slate-300 p-3 space-y-2" data-t="parada">
        <label className="flex gap-3 items-start cursor-pointer"><input type="checkbox" checked={parada} onChange={e => setParada(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span><b>La unidad queda parada</b> (no trabaja por unos días)</span></label>
        {parada && <>
          <Field label="¿Por qué?"><select value={pMot} onChange={e => setPMot(e.target.value)} className={inputCls}>{MOTIVOS_PARADA.map(m => <option key={m}>{m}</option>)}</select></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Desde"><input type="date" value={pDesde || fecha} min={fecha} max={hoy} onChange={e => setPDesde(e.target.value)} className={inputCls} /></Field>
            <Field label="Hasta (si ya se sabe)"><input type="date" value={pHasta} min={pDesde || fecha} max={hoy} onChange={e => setPHasta(e.target.value)} className={inputCls} /></Field>
          </div>
          <p className="text-xs text-slate-600">Queda como registro en la ficha del vehículo y en Inicio. Si no pone "hasta", se cierra cuando marque que volvió a trabajar o cuando se firme un contrato nuevo en esta placa. No se le cobra a nadie.</p>
        </>}
      </div>
      <Field label="Observaciones (garantía, deudas, estado de la unidad…)"><textarea value={nota} onChange={e => setNota(e.target.value)} rows={3} className={inputCls + ' py-2 h-auto'} placeholder="Ej.: se retiene la garantía por papeleta pendiente" /></Field>
      <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={sinCond} onChange={e => setSinCond(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span>Dejar la unidad <b>sin conductor</b> hasta el próximo contrato</span></label>
      {conChecklist && <p className="text-sm rounded-xl bg-sky-50 border-2 border-sky-300 p-3 text-sky-950">Sigue la <b>checklist de devolución</b> (comparada con la de entrega). <b>El contrato se termina recién al guardarla.</b> Si la cierra sin guardar, el contrato sigue vigente.</p>}
      {emerg && <p className="text-sm rounded-xl bg-amber-50 border-2 border-amber-300 p-3 text-amber-950">El contrato se termina <b>al instante</b> y queda anotado que fue <b>sin checklist</b>. No habrá fotos ni firma del estado en que devolvió la unidad.</p>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={guardar} disabled={busy}>{busy ? 'Guardando…' : conChecklist ? 'Continuar a la checklist de devolución' : emerg ? 'Terminar sin checklist' : 'Terminar contrato'}</Btn>
    </Sheet>
  );
}

/* ---------- Contrato anterior: firmado en papel antes de usar la app. Se registra una sola vez, sin derrotero (sin firma, checklist ni video) ---------- */
const esSubido = c => !!(c && c.datos && c.datos.origen === 'subido');
// Paso 5 (17 dic): papel escaneado del contrato anterior: el que se subió al registrarlo o el que se subió después (fila ctr:, el contrato firmado no se toca)
const papelDe = c => (c && c.datos && c.datos.archivo) || (c && c.cob && c.cob.papel) || null;
// "Deuda al arranque" de un contrato en papel: una línea por concepto, cada una su propia deuda en Cobranzas. Las papeletas se registran en la flota (con su detalle).
const ARR_CONCEPTOS = [['renta', 'Renta atrasada', 'Se paga primero, lo más antiguo antes'], ['danos', 'Daños', 'Choques o daños a la unidad'], ['prestamo', 'Préstamo', 'Dinero que Pajor le prestó o adelantó'], ['otros', 'Otros', 'Cualquier otra deuda (explique en la nota)']];
const arrNombre = k => (ARR_CONCEPTOS.find(x => x[0] === k) || [k, k])[1];
const nuevoIdArr = () => 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
async function huellaTexto(t) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return 'sin-huella-' + Date.now(); } }
// Lee la fila ctr:<id> de cobranzas, aplica el cambio y la guarda (lo agregado después de firmar vive ahí; así se corrige sin tocar el contrato)
async function cambiarFilaCtr(ct, fn) {
  const email = (await sb.auth.getUser()).data.user.email; const idc = 'ctr:' + ct.id; const ahora = new Date().toISOString();
  const { data: fila, error: e1 } = await sb.from('cobranzas').select('datos').eq('id', idc).maybeSingle(); if (e1) throw e1;
  const p0 = (fila && fila.datos) || {}; const datos = { ...p0, contrato: ct.codigo, placa: ct.placa, ...fn(p0, email, ahora) };
  const { error: e2 } = await sb.from('cobranzas').upsert({ id: idc, datos, por: email, actualizado: ahora }); if (e2) throw e2; return datos;
}
// Lee una fecha escrita en el contrato: "15 de mayo de 2026", "15 días del mes de Mayo de 2026" o "15/05/2026"
function fechaDeTexto(t) {
  const s = norm(t).replace(/setiembre/g, 'septiembre');
  let m = s.match(/(\d{1,2})\s*(?:dias?\s+)?(?:del?\s+)?(?:mes\s+de\s+)?(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\s*(?:de[l]?\s+)?(?:ano\s+)?(\d{4})/);
  let d, mo, y;
  if (m) { d = +m[1]; mo = MESES_C.indexOf(m[2]) + 1; y = +m[3]; }
  else { m = s.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/); if (!m) return ''; d = +m[1]; mo = +m[2]; y = +m[3]; }
  if (!(d >= 1 && d <= 31 && mo >= 1 && mo <= 12 && y >= 2000)) return '';
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
// Saca los datos del conductor de un contrato Word con el formato de PAJOR
function extraerConductor(txt) {
  const t = String(txt || '').replace(/\s+/g, ' ');
  const m = (re, i = 1) => { const x = t.match(re); return x ? x[i].trim().replace(/[.,;]+$/, '') : ''; };
  const parte = m(/de otra parte\s+(?:don|doña|don\(ña\)|el señor|la señora|señor|señora)?\s*(.+?)\s*,?\s*a quien en lo sucesivo se denominar[áa] EL ARRENDATARIO/i) || m(/de otra parte\s+(.{10,400}?)EL ARRENDATARIO/i);
  const r = { nombre: '', dni: '', domicilio: '', cel: '', renta: '', garantia: '', inicio: '', fin: '', dia: null };
  if (parte) {
    r.nombre = parte.split(/,|\s+identificad|\s+con D\.?N\.?I/i)[0].replace(/^(don|doña|señor|señora)\s+/i, '').trim().toUpperCase();
    const dni = parte.match(/D\.?\s*N\.?\s*I\.?\s*(?:N\.?\s*[°º.]?\s*)?[:\s]*(\d{8})/i); if (dni) r.dni = dni[1];
    const dom = parte.match(/domicilio\s+(?:en\s+)?(.+?)(?:,?\s*con n[úu]mero|,?\s*celular|,?\s*tel[ée]fono|,?\s*y con|$)/i); if (dom) r.domicilio = dom[1].trim().replace(/[.,;]+$/, '').toUpperCase();
    const cel = parte.match(/(?:n[úu]mero telef[óo]nico|celular|tel[ée]fono)\s*(?:N\.?\s*[°º]?\s*)?[:\s]*(9\d{2}\s?\d{3}\s?\d{3})/i); if (cel) r.cel = cel[1].replace(/\s/g, '');
  }
  const renta = t.match(/asciende a la suma de\s*S\/\.?\s*(\d+(?:[.,]\d{1,2})?)/i) || t.match(/renta[^.]{0,200}?S\/\.?\s*(\d+(?:[.,]\d{1,2})?)/i); if (renta) r.renta = renta[1].replace(',', '.');
  const gar = t.match(/entrega a EL ARRENDADOR la suma de\s*S\/\.?\s*(\d+(?:[.,]\d{1,2})?)/i) || t.match(/garant[íi]a[^.]{0,80}?S\/\.?\s*(\d+(?:[.,]\d{1,2})?)/i); if (gar) r.garantia = gar[1].replace(',', '.');
  const fin = t.match(/hasta el d[íi]a\s+(.{6,40}?\d{4})/i); if (fin) r.fin = fechaDeTexto(fin[1]);
  const lugar = t.match(/(?:a los|al)\s+(\d{1,2}\s+d[íi]as?\s+del\s+mes\s+de\s+[a-záéíóú]+\s+(?:de[l]?\s+)?\d{4})/i); if (lugar) r.inicio = fechaDeTexto(lugar[1]);
  const dia = t.match(/todos los d[íi]as\s+(lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado|domingo)/i); if (dia) r.dia = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'].indexOf(norm(dia[1]));
  return r;
}
async function textoDocx(file) {
  await cargarScriptUna('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  const zip = await window.JSZip.loadAsync(file);
  const xml = await zip.file('word/document.xml').async('string');
  return xml.replace(/<w:tab\/>/g, ' ').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}
const ARCH_MAX = 20 * 1024 * 1024;
async function sha256Archivo(file) { try { const b = await crypto.subtle.digest('SHA-256', await file.arrayBuffer()); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return ''; } }
// Se ofrece solo si la unidad nunca tuvo un contrato en papel registrado y no tiene uno firmado en curso
const puedeRegistrarAnterior = (placa, todos) => !(todos || []).some(x => x.placa === placa && (x.estado === 'firmado' || esSubido(x)));
function ContratoAnteriorForm({ v, todos, api, onClose, onDone, toast }) {
  const hoy = fechaISO(new Date()); const f = fichaVacia(v);
  const [c, setC] = useState({ nombre: v.conductor ? String(v.conductor).toUpperCase() : '', dni: '', cel: v.telefono || '', domicilio: '', renta: '', garantia: '', garEntrega: '', libre: 'dom', nac: '', inicio: '', fin: '', dia: v.diaRevision == null ? '' : String(v.diaRevision) });
  const [lineas, setLineas] = useState(() => Object.fromEntries(ARR_CONCEPTOS.map(([k]) => [k, { monto: '', nota: '' }]))); const [desde, setDesde] = useState(hoy); const [sinPapel, setSinPapel] = useState(false); const [enlace, setEnlace] = useState('');
  const [arch, setArch] = useState(null); const [aviso, setAviso] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState('');
  const [ponerCond, setPonerCond] = useState(true);
  const set = k => e => setC({ ...c, [k]: e.target.value });
  const elegir = async file => {
    if (!file) return;
    const ext = (file.name.match(/\.([a-z0-9]+)$/i) || [])[1] || ''; const e = ext.toLowerCase();
    if (!['pdf', 'docx', 'jpg', 'jpeg', 'png', 'webp'].includes(e)) return setErr('Suba el contrato en PDF, Word (.docx) o foto (JPG o PNG).');
    if (file.size > ARCH_MAX) return setErr('El archivo pesa más de 20 MB. Redúzcalo o escanéelo en menor calidad.');
    setErr(''); setAviso(''); setArch({ file, nombre: file.name, ext: e });
    if (e === 'docx') {
      setBusy('Leyendo el contrato…');
      try {
        const r = extraerConductor(await textoDocx(file));
        const ll = (a, b) => b !== '' && b != null ? String(b) : a;
        setC(x => ({ ...x, nombre: ll(x.nombre, r.nombre), dni: ll(x.dni, r.dni), cel: r.cel ? '+51' + r.cel : x.cel, domicilio: ll(x.domicilio, r.domicilio), renta: ll(x.renta, r.renta), garantia: ll(x.garantia, r.garantia), inicio: ll(x.inicio, r.inicio), fin: ll(x.fin, r.fin), dia: r.dia != null && r.dia >= 0 ? String(r.dia) : x.dia }));
        const n = [r.nombre, r.dni, r.cel, r.domicilio, r.renta, r.garantia, r.inicio, r.fin].filter(Boolean).length;
        setAviso(`Se completaron ${n} de 8 datos desde el Word. Revíselos con el contrato antes de guardar.`);
      } catch (x) { setAviso('No se pudo leer el Word: complete los datos a mano.'); }
      setBusy('');
    } else setAviso('Los PDF y fotos no se pueden leer solos: complete los datos mirando el contrato.');
  };
  const validar = () => {
    if (!arch && !sinPapel) return 'Suba el archivo del contrato firmado, o marque «No tengo el contrato escaneado».';
    if (String(c.nombre).trim().split(/\s+/).length < 2) return 'Escriba el nombre completo del conductor.';
    if (!docValido(tipoDocDe(c), c.dni)) return docError(tipoDocDe(c));
    if (c.cel && telError(c.cel)) return telError(c.cel);
    if (!(Number(c.renta) > 0)) return 'Indique la renta diaria del contrato.';
    if (c.garantia === '' || !(Number(c.garantia) >= 0)) return 'Indique la garantía del contrato (0 si no hay).';
    if (c.garEntrega !== '' && !(Number(c.garEntrega) >= 0 && Number(c.garEntrega) <= Number(c.garantia))) return 'Lo entregado de garantía no puede ser mayor que la garantía del contrato.';
    if (!c.inicio) return 'Indique la fecha de inicio del contrato.';
    if (c.inicio > hoy) return 'La fecha de inicio no puede ser futura: este registro es para contratos ya firmados.';
    if (!c.fin || c.fin <= c.inicio) return 'La fecha de fin debe ser posterior al inicio.';
    if (c.nac && !(c.nac < hoy && c.nac > '1930-01-01')) return 'Revise la fecha de nacimiento.';
    if (!desde || desde > hoy || desde < c.inicio) return 'Revise «Cobranzas cobra la renta desde»: entre el inicio del contrato y hoy.';
    for (const [k, nom] of ARR_CONCEPTOS) { const l = lineas[k]; if (l.monto !== '' && !(Number(l.monto) > 0)) return `${nom}: escriba un monto mayor que 0, o déjelo vacío.`; if (l.monto === '' && l.nota.trim()) return `${nom}: falta el monto (o borre la nota).`; }
    if (enlace && !/^https:\/\//i.test(enlace.trim())) return 'El enlace de Drive debe empezar con https://';
    if (!puedeRegistrarAnterior(v.placa, todos)) return 'Esta unidad ya tiene un contrato registrado en la app. El contrato anterior se registra una sola vez por unidad.';
    const otro = (todos || []).find(x => x.estado === 'firmado' && x.datos && x.datos.c && mismoDoc(x.datos.c.dni, c.dni));
    if (otro) return `El ${DOC_CORTO[tipoDocDe(c)]} ${c.dni} ya tiene un contrato vigente en la unidad ${otro.placa} (${otro.codigo}). Termine ese contrato primero.`;
    return '';
  };
  const guardar = async () => {
    const e = validar(); if (e) return setErr(e); setErr(''); setBusy('Subiendo el contrato…');
    try {
      const email = (await sb.auth.getUser()).data.user.email;
      const path = arch ? `${v.placa}/anterior-${Date.now()}.${arch.ext}` : '';
      const tipo = !arch ? '' : arch.file.type || (arch.ext === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : arch.ext === 'pdf' ? 'application/pdf' : 'image/' + (arch.ext === 'jpg' ? 'jpeg' : arch.ext));
      if (arch) { const up = await sb.storage.from('contratos').upload(path, arch.file, { contentType: tipo }); if (up.error) throw up.error; }
      setBusy('Guardando…');
      const huella = arch ? await sha256Archivo(arch.file) : '';
      const meses = Math.max(1, Math.round((new Date(c.fin + 'T12:00') - new Date(c.inicio + 'T12:00')) / (30.44 * DAY)));
      const ahora = new Date().toISOString(); const nombre = String(c.nombre).trim().replace(/\s+/g, ' ').toUpperCase();
      const cc = { nombre, dni: c.dni, ...(tipoDocDe(c) !== 'dni' ? { tipoDoc: tipoDocDe(c) } : {}), civil: '', domicilio: String(c.domicilio || '').trim().toUpperCase(), cel: c.cel || '', ref: '', refRel: '', renta: Number(c.renta), garantia: Number(c.garantia), ...(c.garEntrega !== '' ? { garEntrega: Number(c.garEntrega) } : {}), libre: c.libre, ...(c.nac ? { nac: c.nac } : {}), plazo: meses, unidad: 'meses', inicio: c.inicio, dia: c.dia === '' ? (v.diaRevision == null ? 2 : v.diaRevision) : Number(c.dia), horario: f.horario };
      const datos = { origen: 'subido', u: { placa: v.placa, marca: v.marca, modelo: v.modelo, anio: v.anio, color: v.color, motor: f.motor, serie: f.serie }, arr: f.arr, c: cc, km: v.kmActual, docs: {}, ...(arch ? { archivo: { p: path, nombre: arch.nombre, tipo, sha256: huella } } : { sinPapel: true }), ...(enlace.trim() ? { driveEnlace: enlace.trim() } : {}), registro: { por: email, fecha: ahora } };
      const pref = `ANT-${v.placa}-${c.inicio.replace(/-/g, '')}`; const n = (todos || []).filter(x => x.codigo && x.codigo.startsWith(pref)).length + 1;
      const ins = await sb.from('contratos').insert({ placa: v.placa, codigo: `${pref}-${String(n).padStart(2, '0')}`, estado: 'borrador', datos, inicio: c.inicio, fin: c.fin }).select().single(); if (ins.error) throw ins.error;
      const marca = { subido: true, por: email, fecha: ahora, nota: 'Firmado en papel antes de usar la app' };
      const texto = `CONTRATO ANTERIOR FIRMADO EN PAPEL (registrado en la app)\n\nConductor: ${nombre} · ${docEtiqueta(c)}\nUnidad: ${v.placa}\nVigencia: ${fCorta(c.inicio + 'T12:00')} al ${fCorta(c.fin + 'T12:00')}\nRenta diaria: S/ ${Number(c.renta)} · Garantía: S/ ${Number(c.garantia)}\n${arch ? `Archivo: ${arch.nombre} (SHA-256 ${huella})` : 'Sin contrato escaneado (falta el papel)'}\nRegistrado por ${email} el ${new Date(ahora).toLocaleString('es-PE', { timeZone: 'America/Lima' })}`;
      const fir = await sb.from('contratos').update({ estado: 'firmado', texto, hash: huella || await huellaTexto(texto), firma_arrendador: marca, firma_arrendatario: marca, drive: { omitido: true, motivo: 'El contrato en papel ya está en Drive' } }).eq('id', ins.data.id).select().single();
      if (fir.error) { await sb.from('contratos').delete().eq('id', ins.data.id); throw fir.error; }
      if (ponerCond && norm(nombre) !== norm(v.conductor)) api.editVehicle(v.placa, { conductor: nombre, ...(c.cel ? { telefono: c.cel } : {}) }, `Contrato anterior registrado (${fir.data.codigo}): ${nombre} queda como conductor actual.`);
      // Deuda al arranque (paso 5): se guarda aparte del contrato (fila ctr:), así cada línea se puede corregir o anular después, con motivo
      const ls = ARR_CONCEPTOS.filter(([k]) => lineas[k].monto !== '').map(([k]) => ({ id: nuevoIdArr(), concepto: k, monto: Math.round(Number(lineas[k].monto) * 100) / 100, nota: lineas[k].nota.trim(), por: email, registrado: ahora }));
      try { await cambiarFilaCtr(fir.data, () => ({ arranque: { desde, lineas: ls, por: email, registrado: ahora, hist: [] } })); }
      catch (x) { toast('El contrato se guardó, pero la deuda al arranque NO. Ábrala en el contrato y vuelva a anotarla.'); }
      onDone(fir.data);
    } catch (x) { setErr('No se pudo guardar: ' + ((x && x.message) || 'revise su conexión') + '. Intente de nuevo.'); setBusy(''); }
  };
  const nombreDistinto = c.nombre.trim() && v.conductor && norm(c.nombre.trim()) !== norm(v.conductor);
  return (
    <Sheet title={`Registrar contrato anterior · ${v.placa}`} onClose={onClose} icon={FileText}>
      <p className="text-sm text-slate-600">Para el conductor que ya tiene un <b>contrato firmado en papel</b> de antes de usar la app. Se registra una sola vez: no pide firmas, checklist ni video, y no se vuelve a subir a Drive. Los contratos nuevos y las renovaciones siguen el proceso normal.</p>
      <label className={`min-h-[56px] rounded-xl border-2 border-dashed border-[#c9962b] bg-amber-50 flex items-center justify-center gap-2 font-semibold cursor-pointer px-3 text-center ${busy || sinPapel ? 'opacity-60' : ''}`}>
        <FileText className="w-5 h-5 text-[#a87a1c] shrink-0" />{arch ? `Archivo: ${arch.nombre} (cambiar)` : 'Subir el contrato firmado (PDF, Word o foto)'}
        <input type="file" data-prueba="anterior-archivo" accept=".pdf,.docx,.jpg,.jpeg,.png,.webp,application/pdf,image/*,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" disabled={!!busy} onChange={e => { elegir(e.target.files && e.target.files[0]); e.target.value = ''; }} />
      </label>
      {!arch && <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer" data-t="sin-papel"><input type="checkbox" checked={sinPapel} onChange={e => setSinPapel(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span className="text-sm">No tengo el contrato escaneado (o no hay papel). Queda marcado <b>«Falta el papel»</b> y se puede subir después.</span></label>}
      {aviso && <p className="rounded-xl bg-amber-50 border-2 border-amber-300 p-3 text-sm text-amber-950">{aviso}</p>}
      <h3 className="font-display font-extrabold">Conductor</h3>
      <Field label="Nombre completo"><input value={c.nombre} onChange={set('nombre')} className={inputCls + ' uppercase'} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tipo de documento"><TipoDocSelect value={tipoDocDe(c)} onChange={t => setC({ ...c, tipoDoc: t, dni: limpiarDoc(t, c.dni) })} /></Field>
        <Field label={'N.º de ' + DOC_CORTO[tipoDocDe(c)]}><input inputMode={tipoDocDe(c) === 'dni' ? 'numeric' : 'text'} value={c.dni} onChange={e => setC({ ...c, dni: limpiarDoc(tipoDocDe(c), e.target.value) })} className={inputCls + ' uppercase'} /></Field>
        <Field label="Fecha de nacimiento (opcional)"><input type="date" value={c.nac} max={hoy} onChange={set('nac')} className={inputCls} /></Field>
      </div>
      <Field label="Celular (opcional)"><PhoneInput value={c.cel} onChange={t => setC(x => ({ ...x, cel: t }))} /></Field>
      <Field label="Domicilio (opcional)"><input value={c.domicilio} onChange={set('domicilio')} className={inputCls + ' uppercase'} /></Field>
      <h3 className="font-display font-extrabold">Lo que dice el contrato</h3>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Inicio"><input type="date" value={c.inicio} max={hoy} onChange={set('inicio')} className={inputCls} /></Field>
        <Field label="Fin"><input type="date" value={c.fin} min={c.inicio || undefined} onChange={set('fin')} className={inputCls} /></Field>
        <Field label="Renta diaria (S/)"><input inputMode="decimal" value={c.renta} onChange={e => setC({ ...c, renta: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls} /></Field>
        <Field label="Garantía del contrato (S/)"><input inputMode="decimal" value={c.garantia} onChange={e => setC({ ...c, garantia: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls} /></Field>
      </div>
      <Field label="¿Cuánto entregó de garantía? (vacío = completa)" hint="Si dio menos de lo que dice el contrato, escriba lo que entregó. Se puede corregir después."><input inputMode="decimal" value={c.garEntrega} onChange={e => setC({ ...c, garEntrega: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls} placeholder={c.garantia || ''} /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Día de revisión"><select value={c.dia} onChange={set('dia')} className={inputCls}><option value="">—</option>{DIAS_SEM.map((d, i) => <option key={i} value={String(i)}>{d}</option>)}</select></Field>
        <Field label="Día libre de la semana"><select value={c.libre} onChange={set('libre')} className={inputCls}><option value="dom">Domingo</option><option value="sab">Sábado</option></select></Field>
      </div>
      <section className="rounded-xl border-2 border-slate-300 p-3 space-y-3" data-t="arranque-form">
        <h3 className="font-display font-extrabold">Deuda al arranque</h3>
        <p className="text-sm text-slate-600">Lo que el conductor debe <b>hasta antes</b> del día en que Cobranzas empieza a cobrarle. Deje vacío lo que no debe. Cada línea queda como su propia deuda y se puede corregir después.</p>
        <Field label="Cobranzas cobra la renta diaria desde" hint="Normalmente hoy. Lo de antes va en «Renta atrasada»."><input type="date" value={desde} min={c.inicio || undefined} max={hoy} onChange={e => setDesde(e.target.value)} className={inputCls} /></Field>
        {ARR_CONCEPTOS.map(([k, nom, ayuda]) => <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2" data-arr={k}>
          <Field label={`${nom} (S/)`} hint={ayuda}><input inputMode="decimal" value={lineas[k].monto} onChange={e => setLineas({ ...lineas, [k]: { ...lineas[k], monto: e.target.value.replace(/[^\d.]/g, '') } })} className={inputCls} placeholder="0" /></Field>
          <Field label="Nota"><input value={lineas[k].nota} onChange={e => setLineas({ ...lineas, [k]: { ...lineas[k], nota: e.target.value } })} className={inputCls} placeholder={k === 'renta' ? 'Ej.: 3 días de noviembre' : 'Detalle'} /></Field>
        </div>)}
        <p className="text-sm rounded-lg bg-slate-50 border border-slate-200 p-2"><b>Papeletas:</b> no van aquí. Después de registrar el contrato, anote cada papeleta pendiente en la ficha de la unidad (Registrar › Papeleta), con su fecha, entidad y reparto: así se lleva su detalle y su pago a la entidad.</p>
      </section>
      <h3 className="font-display font-extrabold">Opcional</h3>
      <Field label="Enlace de la carpeta en Drive (opcional)"><input value={enlace} onChange={e => setEnlace(e.target.value)} className={inputCls} placeholder="https://drive.google.com/…" /></Field>
      {nombreDistinto && <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={ponerCond} onChange={e => setPonerCond(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span>La unidad figura con «{v.conductor}». Poner a <b>{c.nombre.trim().toUpperCase()}</b> como conductor actual.</span></label>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={guardar} disabled={!!busy}>{busy || 'Registrar contrato anterior'}</Btn>
    </Sheet>
  );
}

/* ---------- Pestaña Contrato del vehículo ---------- */
// Paso 5: subir después el papel de un contrato anterior registrado sin él (se guarda en la fila ctr:, el contrato firmado no cambia)
function SubirPapel({ ct, toast, online, onListo }) {
  const [busy, setBusy] = useState(false);
  const subir = async file => {
    if (!file) return; const e = ((file.name.match(/\.([a-z0-9]+)$/i) || [])[1] || '').toLowerCase();
    if (!['pdf', 'docx', 'jpg', 'jpeg', 'png', 'webp'].includes(e)) return toast('Suba el contrato en PDF, Word (.docx) o foto (JPG o PNG).');
    if (file.size > ARCH_MAX) return toast('El archivo pesa más de 20 MB.'); if (!online) return toast('Necesita conexión a internet.');
    setBusy(true);
    try {
      const path = `${ct.placa}/anterior-${Date.now()}.${e}`; const tipo = file.type || (e === 'pdf' ? 'application/pdf' : e === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'image/' + (e === 'jpg' ? 'jpeg' : e));
      const up = await sb.storage.from('contratos').upload(path, file, { contentType: tipo }); if (up.error) throw up.error;
      const sha256 = await sha256Archivo(file);
      await cambiarFilaCtr(ct, (p0, email, ahora) => ({ papel: { p: path, nombre: file.name, tipo, sha256, por: email, fecha: ahora }, ...(p0.papel ? { papelesAntes: [...(p0.papelesAntes || []), p0.papel] } : {}) }));
      toast('Papel del contrato subido'); onListo && onListo();
    } catch (x) { toast('No se pudo subir (revise su conexión).'); } finally { setBusy(false); }
  };
  return <label className={`min-h-[44px] px-3 rounded-lg bg-amber-100 border-2 border-amber-400 text-amber-950 font-semibold text-sm inline-flex items-center gap-1 cursor-pointer ${busy ? 'opacity-60' : ''}`} data-t="subir-papel"><FileText className="w-4 h-4" />{busy ? 'Subiendo…' : 'Falta el papel · Subirlo'}<input type="file" data-prueba="subir-papel" accept=".pdf,.docx,.jpg,.jpeg,.png,.webp,application/pdf,image/*" className="sr-only" disabled={busy} onChange={ev => { subir(ev.target.files && ev.target.files[0]); ev.target.value = ''; }} /></label>;
}
// Paso 5: "Deuda al arranque" ya registrada: ver, corregir (con motivo), anular (con motivo, nunca se borra) y agregar líneas; cambiar desde cuándo cobra
function DeudaArranque({ ct, toast, online, onListo }) {
  const A = (ct.cob && ct.cob.arranque) || null; const lineas = (A && A.lineas) || []; const hoy = fechaISO(new Date());
  const desde0 = (A && A.desde) || (ct.datos && ct.datos.deudaInicial && ct.datos.deudaInicial.fecha) || String(ct.created_at || '').slice(0, 10) || ct.inicio;
  const [ed, setEd] = useState(null); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [verHist, setVerHist] = useState(false);
  const abrir = x => { setErr(''); setEd(x); };
  const guardar = async () => {
    const x = ed; if (!online) return setErr('Necesita conexión a internet.');
    if (x.modo !== 'anular' && x.modo !== 'desde' && !(Number(x.monto) > 0)) return setErr('Escriba un monto mayor que 0.');
    if (x.modo === 'desde' && (!x.desde || x.desde > hoy || x.desde < ct.inicio)) return setErr('La fecha debe estar entre el inicio del contrato y hoy.');
    if (x.modo !== 'nueva' && !String(x.motivo || '').trim()) return setErr('Escriba el motivo.');
    if (x.modo === 'corregir') { const l = lineas.find(y => y.id === x.id); if (l && Number(x.monto) === Number(l.monto) && String(x.nota || '').trim() === String(l.nota || '')) return setErr('No cambió nada.'); }
    if (x.modo === 'desde' && x.desde === desde0) return setErr('No cambió nada.');
    setErr(''); setBusy(true);
    try {
      await cambiarFilaCtr(ct, (p0, email, ahora) => {
        const a0 = p0.arranque || { desde: desde0, lineas: [], por: email, registrado: ahora, hist: [] }; const ls = [...(a0.lineas || [])]; const h = [...(a0.hist || [])]; let desde = a0.desde || desde0;
        const mot = String(x.motivo || '').trim();
        if (x.modo === 'nueva') { const l = { id: nuevoIdArr(), concepto: x.concepto, monto: Math.round(Number(x.monto) * 100) / 100, nota: String(x.nota || '').trim(), por: email, registrado: ahora }; ls.push(l); h.push({ tipo: 'Agregada', linea: l.id, concepto: l.concepto, despues: { monto: l.monto, nota: l.nota }, motivo: mot, por: email, cuando: ahora }); }
        if (x.modo === 'corregir') { const i = ls.findIndex(y => y.id === x.id); const antes = { monto: ls[i].monto, nota: ls[i].nota }; ls[i] = { ...ls[i], monto: Math.round(Number(x.monto) * 100) / 100, nota: String(x.nota || '').trim(), corregidoPor: email, corregidoEn: ahora }; h.push({ tipo: 'Corregida', linea: x.id, concepto: ls[i].concepto, antes, despues: { monto: ls[i].monto, nota: ls[i].nota }, motivo: mot, por: email, cuando: ahora }); }
        if (x.modo === 'anular') { const i = ls.findIndex(y => y.id === x.id); ls[i] = { ...ls[i], anulado: { motivo: mot, por: email, cuando: ahora } }; h.push({ tipo: 'Anulada', linea: x.id, concepto: ls[i].concepto, antes: { monto: ls[i].monto, nota: ls[i].nota }, motivo: mot, por: email, cuando: ahora }); }
        if (x.modo === 'desde') { h.push({ tipo: 'Cambió desde cuándo cobra', antes: { desde }, despues: { desde: x.desde }, motivo: mot, por: email, cuando: ahora }); desde = x.desde; }
        return { arranque: { ...a0, desde, lineas: ls, hist: h } };
      });
      setEd(null); toast('Deuda al arranque guardada'); onListo && onListo();
    } catch (e) { setErr('No se pudo guardar (revise su conexión).'); } finally { setBusy(false); }
  };
  const vivas = lineas.filter(l => !l.anulado); const total = vivas.reduce((s, l) => s + Number(l.monto || 0), 0);
  return (
    <section className="rounded-2xl border-2 border-slate-200 bg-white p-4 space-y-2" data-t="arranque">
      <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display font-extrabold">Deuda al arranque</h3><span className="text-sm font-semibold">{vivas.length ? `Total ${soles(total)}` : 'Sin deuda anotada'}</span></div>
      <p className="text-sm text-slate-600">Cobranzas cobra la renta diaria desde el <b>{fCorta(desde0 + 'T12:00')}</b>. <button onClick={() => abrir({ modo: 'desde', desde: desde0, motivo: '' })} className="underline font-semibold min-h-[40px]">Cambiar</button></p>
      {lineas.length > 0 && <div className="divide-y border rounded-xl">{lineas.map(l => <div key={l.id} className={`p-2 flex flex-wrap items-center gap-2 text-sm ${l.anulado ? 'opacity-60' : ''}`} data-linea={l.concepto}>
        <div className="flex-1 min-w-[150px]"><p className={l.anulado ? 'line-through' : ''}><b>{arrNombre(l.concepto)}</b> · {soles(l.monto)}{l.nota ? ` · ${l.nota}` : ''}</p>{l.anulado && <p className="text-xs text-red-800">Anulada: {l.anulado.motivo}</p>}{l.corregidoEn && !l.anulado && <p className="text-xs text-amber-800">Corregida</p>}</div>
        {!l.anulado && <><button onClick={() => abrir({ modo: 'corregir', id: l.id, concepto: l.concepto, monto: String(l.monto), nota: l.nota || '', motivo: '' })} title="Corregir" aria-label="Corregir" className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#a87a1c]"><PenLine className="w-5 h-5" /></button><button onClick={() => abrir({ modo: 'anular', id: l.id, concepto: l.concepto, motivo: '' })} className="min-h-[40px] px-2 underline text-red-800 font-semibold">Anular</button></>}
      </div>)}</div>}
      <button onClick={() => abrir({ modo: 'nueva', concepto: 'renta', monto: '', nota: '', motivo: '' })} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1"><Plus className="w-4 h-4" />Agregar línea</button>
      {A && (A.hist || []).length > 0 && <div><button onClick={() => setVerHist(!verHist)} className="text-sm underline min-h-[40px]">{verHist ? 'Ocultar historial' : `Ver historial (${A.hist.length})`}</button>
        {verHist && <ul className="text-xs text-slate-600 space-y-1">{A.hist.slice().reverse().map((h, i) => <li key={i}>{new Date(h.cuando).toLocaleString('es-PE', { timeZone: 'America/Lima' })} · {h.por} · <b>{h.tipo}</b>{h.concepto ? ` ${arrNombre(h.concepto)}` : ''}{h.antes && h.antes.monto != null ? ` · antes ${soles(h.antes.monto)}` : ''}{h.despues && h.despues.monto != null ? ` · ahora ${soles(h.despues.monto)}` : ''}{h.antes && h.antes.desde ? ` · de ${fCorta(h.antes.desde + 'T12:00')} a ${fCorta(h.despues.desde + 'T12:00')}` : ''}{h.motivo ? ` · ${h.motivo}` : ''}</li>)}</ul>}</div>}
      {ed && <Sheet title={ed.modo === 'nueva' ? 'Agregar deuda al arranque' : ed.modo === 'corregir' ? `Corregir · ${arrNombre(ed.concepto)}` : ed.modo === 'anular' ? `Anular · ${arrNombre(ed.concepto)}` : 'Desde cuándo cobra Cobranzas'} onClose={() => setEd(null)} icon={FileText}>
        {ed.modo === 'nueva' && <Field label="Concepto"><select value={ed.concepto} onChange={e => setEd({ ...ed, concepto: e.target.value })} className={inputCls}>{ARR_CONCEPTOS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></Field>}
        {(ed.modo === 'nueva' || ed.modo === 'corregir') && <><Field label="Monto (S/)"><input inputMode="decimal" value={ed.monto} onChange={e => setEd({ ...ed, monto: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls} /></Field><Field label="Nota"><input value={ed.nota} onChange={e => setEd({ ...ed, nota: e.target.value })} className={inputCls} /></Field></>}
        {ed.modo === 'desde' && <Field label="Cobranzas cobra la renta diaria desde"><input type="date" value={ed.desde} min={ct.inicio} max={hoy} onChange={e => setEd({ ...ed, desde: e.target.value })} className={inputCls} /></Field>}
        {ed.modo === 'anular' && <p className="text-sm text-slate-600">La línea no se borra: queda tachada con su motivo y su deuda se anula en Cobranzas.</p>}
        <Field label={ed.modo === 'nueva' ? 'Motivo (opcional)' : 'Motivo (obligatorio)'}><input value={ed.motivo} onChange={e => setEd({ ...ed, motivo: e.target.value })} className={inputCls} placeholder="Ej.: error de tipeo" /></Field>
        {err && <p className="text-red-700 font-semibold">{err}</p>}
        <Btn className="w-full" onClick={guardar} disabled={busy}>{busy ? 'Guardando…' : 'Guardar'}</Btn>
      </Sheet>}
    </section>);
}
function ContratoTab({ v, api, online, toast, contratos, recargar, hist, onActa, records, abrirRenovar, onRenovarAbierto, abrirTerminar, onTerminarAbierto, abrirAnterior, onAnteriorAbierto }) {
  const [ficha, setFicha] = useState(false); const [flujo, setFlujo] = useState(null); const [terminar, setTerminar] = useState(null); const [anterior, setAnterior] = useState(false);
  const f = fichaVacia(v); const faltan = fichaFaltan(v, f);
  const hoy = fechaISO(new Date());
  const mios = (contratos || []).filter(c => c.placa === v.placa).sort((a, b) => String(b.inicio || '').localeCompare(String(a.inicio || '')) || String(b.created_at).localeCompare(String(a.created_at)));
  const vigente = mios.find(c => c.estado === 'firmado' && c.inicio <= hoy && c.fin >= hoy) || mios.find(c => c.estado === 'firmado' && c.inicio > hoy);
  const ultimoFirmado = mios.find(c => c.estado === 'firmado' || c.estado === 'terminado');
  useEffect(() => { if (!abrirAnterior || !contratos) return; onAnteriorAbierto && onAnteriorAbierto(); if (!vigente && puedeRegistrarAnterior(v.placa, contratos)) { if (online) setAnterior(true); else toast('Necesita conexión a internet.'); } }, [abrirAnterior, contratos]);
  useEffect(() => { if (!abrirTerminar) return; onTerminarAbierto && onTerminarAbierto(); const aT = vigente || (ultimoFirmado && ultimoFirmado.estado === 'firmado' ? ultimoFirmado : null); if (aT) { if (online) setTerminar(aT); else toast('Necesita conexión a internet.'); } }, [abrirTerminar]);
  const yaDevolvioDe = ct => (hist || []).some(r => !r.anulado && r.tipo === 'entrega' && r.modo === 'devolucion' && norm(r.conductor) === norm(ct.conductor) && dayKey(r.fecha) >= ct.inicio);
  const borradores = mios.filter(c => c.estado === 'borrador');
  const diasFin = c => Math.round((new Date(c.fin + 'T12:00') - new Date(hoy + 'T12:00')) / DAY);
  const abierto = ctsAbiertos(mios)[0] || null; const [ocupada, setOcupada] = useState(false);
  const nuevo = renov => { if (!online) return toast('Necesita conexión a internet para trabajar con contratos.'); if (!renov && abierto) return setOcupada(true); if (faltan.length) return toast('Primero complete la ficha contractual.'); setFlujo({ renov }); };
  useEffect(() => { if (!abrirRenovar) return; onRenovarAbierto && onRenovarAbierto(); const x = vigente || (ultimoFirmado && ultimoFirmado.estado === 'firmado' ? ultimoFirmado : null); if (x) nuevo(x); }, [abrirRenovar]); // desde el aviso de contrato por vencer del Resumen
  const borrar = async c => { if (!window.confirm(`¿Borrar el borrador ${c.codigo}? Esta acción no se puede deshacer.`)) return; const { error } = await sb.from('contratos').delete().eq('id', c.id); if (error) toast('No se pudo borrar'); else { toast('Borrador borrado'); recargar(); } };
  const regenerar = async c => { try { toast('Generando PDF…'); const { data } = await sb.from('contratos').select('*').eq('id', c.id).single(); const blob = await pdfContrato(data); const path = `${c.placa}/${c.codigo}.pdf`; const up = await sb.storage.from('contratos').upload(path, blob, { contentType: 'application/pdf', upsert: false }); if (up.error && !/exists/i.test(up.error.message || '')) throw up.error; await sb.from('contratos').update({ pdf_path: path }).eq('id', c.id); toast('PDF listo. Guardando en Drive…'); await aDrive(c); } catch (e) { toast('No se pudo generar el PDF'); } };
  const aDrive = async c => { try { await subirDrive('contrato', { id: c.id }); toast('Guardado en Google Drive'); } catch (e) { toast(e.message); } recargar(); };
  const probarDrive = async () => { try { const d = await subirDrive('ping'); toast('Conexión con Google Drive correcta'); if (d.carpeta) window.open(d.carpeta, '_blank', 'noopener'); } catch (e) { toast(e.message); } };
  const [probando, setProbando] = useState(false);
  const pruebaDrive = async () => {
    if (!online) return toast('Necesita conexión a internet.');
    const w = window.open('about:blank', '_blank'); setProbando(true); toast('Enviando PDF de prueba a Google Drive…');
    try { const d = await subirDrive('prueba', { placa: v.placa }); toast('PDF de prueba guardado en Drive'); if (w) w.location.href = d.carpeta; else window.open(d.carpeta, '_blank', 'noopener'); }
    catch (e) { if (w) w.close(); toast(e.message); } finally { setProbando(false); }
  };
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-3 text-amber-950 text-sm flex gap-2"><AlertTriangle className="w-5 h-5 shrink-0" /><p><b>Módulo en prueba.</b> Ya puede cargar la ficha y el contrato de cada unidad. Antes de firmar contratos reales con conductores, falta la revisión del abogado de la cláusula de firma electrónica y de la autorización para usar la huella.</p></div>
      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2"><h3 className="font-display font-extrabold text-lg flex items-center gap-2"><FileText className="w-5 h-5 text-[#a87a1c]" />Ficha contractual</h3>{faltan.length ? <button onClick={() => setFicha(true)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Completar</button> : <BtnLapiz nombre="Editar ficha contractual" oscuro onClick={() => setFicha(true)} />}</div>
          {faltan.length > 0 && <p className="text-sm rounded-lg bg-red-50 border border-red-200 text-red-800 p-2">Falta: {faltan.join(', ')}.</p>}
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
            {[['Vehículo', `${v.marca} ${v.modelo} ${v.anio || ''}`], ['Color', v.color], ['N.º de motor', f.motor], ['N.º de serie', f.serie], ['Arrendador', f.arr.nombre], [f.arr.tipo === 'persona' ? 'DNI' : 'RUC', f.arr.doc], ['Domicilio', f.arr.domicilio], ['Firma por', f.arr.tipo === 'persona' ? f.arr.nombre : [f.arr.rep, f.arr.cargo].filter(Boolean).join(' · ')], ['Inspección', `${DIAS_SEM[v.diaRevision] || '—'} · ${f.horario}`]].map(([k, val]) => <React.Fragment key={k}><dt className="text-slate-500">{k}</dt><dd className="font-semibold break-words">{val || '—'}</dd></React.Fragment>)}
          </dl>
          <AvisoFirmaDueno arr={f.arr} placa={v.placa} toast={toast} />
          {(f.archivos || []).length > 0 && <div className="pt-1"><p className="text-xs text-slate-500 mb-1">Contrato original de la unidad</p>{f.archivos.map(x => <button key={x.p} onClick={() => verArchivoContrato(x.p, toast)} className="block text-sm underline min-h-[36px] text-left">{x.nombre}</button>)}</div>}
        </section>
        <section className="space-y-3">
          {vigente && vigente.inicio <= hoy && norm(vigente.conductor) !== norm(v.conductor) && <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-3 text-sm text-red-900"><b>No coincide:</b> la unidad figura con «{v.conductor || 'sin conductor'}», pero el contrato vigente es de <b>{vigente.conductor}</b>. Si {vigente.conductor.split(' ')[0]} ya devolvió la unidad, use «El conductor deja la unidad» para terminar el contrato.</div>}
          {vigente ? (
            <div className={`rounded-2xl border-2 p-4 ${diasFin(vigente) <= 15 ? 'border-amber-400 bg-amber-50' : 'border-emerald-300 bg-emerald-50'}`}>
              <div className="flex items-start justify-between gap-2"><div><p className="text-xs font-semibold text-slate-600">Contrato vigente</p><p className="font-display font-extrabold text-lg">{vigente.conductor}</p><p className="text-sm text-slate-700">{fCorta(vigente.inicio + 'T12:00')} → {fCorta(vigente.fin + 'T12:00')} · {vigente.codigo}</p>{esSubido(vigente) && <p className="text-xs font-semibold text-slate-600">Contrato en papel (firmado antes de la app)</p>}</div><Pill estado={diasFin(vigente) < 0 ? 'rojo' : diasFin(vigente) <= 15 ? 'ambar' : 'verde'}>{vigente.inicio > hoy ? 'Aún no empieza' : diasFin(vigente) === 0 ? 'Vence hoy' : `Vence en ${diasFin(vigente)} d`}</Pill></div>
              <div className="flex flex-wrap gap-2 mt-3">
                {vigente.firma_arrendatario && vigente.firma_arrendatario.firmaPendiente && !vigente.firma_arrendatario.img ? <span className="min-h-[44px] px-3 rounded-lg bg-amber-100 border-2 border-amber-300 text-amber-900 font-semibold text-sm inline-flex items-center">Falta la firma del conductor: se toma del checklist de entrega</span> : esSubido(vigente) && !papelDe(vigente) ? <SubirPapel ct={vigente} toast={toast} online={online} onListo={recargar} /> : esSubido(vigente) ? <button onClick={() => verArchivoContrato(papelDe(vigente).p, toast)} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1"><FileText className="w-4 h-4" />Ver contrato en papel</button> : vigente.pdf_path ? <button onClick={() => verArchivoContrato(vigente.pdf_path, toast)} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm inline-flex items-center gap-1"><FileText className="w-4 h-4" />Ver PDF firmado</button> : <button onClick={() => regenerar(vigente)} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-slate-300 font-semibold text-sm">Generar PDF</button>}
                {vigente.pdf_path && <DriveEstado c={vigente} onSubir={() => aDrive(vigente)} />}
                {vigente.pdf_path && !(vigente.drive && vigente.drive.espera) && vigente.datos && vigente.datos.c && vigente.datos.c.cel && <button onClick={() => online ? enviarCopiaConductor(vigente, toast) : toast('Necesita conexión a internet.')} className="min-h-[44px] px-3 rounded-lg bg-[#1fa855] text-white font-semibold text-sm inline-flex items-center gap-1"><Smartphone className="w-4 h-4" />Enviar copia al conductor</button>}
                <button onClick={() => nuevo(vigente)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm inline-flex items-center gap-1"><RefreshCw className="w-4 h-4" />Renovar contrato</button>
                <button onClick={() => online ? setTerminar(vigente) : toast('Necesita conexión a internet.')} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-red-300 text-red-800 font-semibold text-sm">El conductor deja la unidad</button>
              </div>
            </div>
          ) : <div className="rounded-2xl border-2 border-slate-200 bg-white p-4"><p className="font-semibold">Sin contrato vigente registrado en la app.</p>{ultimoFirmado && <p className="text-sm text-slate-600 mt-1">{ultimoFirmado.estado === 'terminado' ? `El último (${ultimoFirmado.conductor}) terminó el ${fCorta(ultimoFirmado.terminado.fecha + 'T12:00')}: ${ultimoFirmado.terminado.motivo.toLowerCase()}.` : `El último (${ultimoFirmado.conductor}) venció el ${fCorta(ultimoFirmado.fin + 'T12:00')}.`}</p>}{ultimoFirmado && ultimoFirmado.estado === 'firmado' && <div className="mt-2 flex flex-wrap gap-2"><button onClick={() => nuevo(ultimoFirmado)} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Renovar el último</button><button onClick={() => online ? setTerminar(ultimoFirmado) : toast('Necesita conexión a internet.')} className="min-h-[44px] px-3 rounded-lg bg-white border-2 border-red-300 text-red-800 font-semibold text-sm">El conductor deja la unidad</button></div>}</div>}
          {vigente && vigente.estado === 'firmado' && (faltaCob(vigente) || {}).libre && <DatosCobranzas ct={vigente} toast={toast} onListo={recargar} />}
          {vigente && esSubido(vigente) && <DeudaArranque ct={vigente} toast={toast} online={online} onListo={recargar} />}
          <Btn className="w-full" onClick={() => nuevo(null)}><Plus className="w-5 h-5" />Nuevo contrato (nuevo conductor)</Btn>
          {!vigente && puedeRegistrarAnterior(v.placa, contratos) && <button onClick={() => online ? setAnterior(true) : toast('Necesita conexión a internet.')} className="w-full min-h-[48px] px-3 rounded-xl bg-white border-2 border-[#c9962b] text-[#7a5612] font-semibold text-sm inline-flex items-center justify-center gap-2"><FileText className="w-4 h-4" />Registrar contrato anterior (firmado en papel)</button>}
          {!online && <p className="text-sm text-slate-600">Sin conexión: los contratos necesitan internet.</p>}
          <details className="rounded-xl border border-slate-200 px-3"><summary className="min-h-[44px] flex items-center text-sm font-semibold text-slate-500 cursor-pointer">Pruebas de Google Drive</summary><div className="flex flex-wrap gap-x-4 pb-2"><button onClick={probarDrive} className="min-h-[40px] text-sm font-semibold text-[#a87a1c] underline">Probar conexión con Google Drive</button><button onClick={pruebaDrive} disabled={probando} className="min-h-[40px] text-sm font-semibold text-[#a87a1c] underline disabled:opacity-50">{probando ? 'Enviando prueba…' : `Enviar PDF de prueba a la carpeta de ${v.placa}`}</button></div></details>
          {borradores.length > 0 && <div className="bg-white rounded-2xl border-2 border-slate-200 divide-y">{borradores.map(c => <div key={c.id} className="p-3 flex flex-wrap items-center gap-2"><div className="flex-1 min-w-[160px]"><p className="font-semibold">{c.conductor || 'Sin nombre'} <span className="text-xs font-normal text-slate-500">· borrador sin firmar</span></p><p className="text-xs text-slate-500">{c.codigo}</p></div><button onClick={() => setFlujo({ id: c.id })} className="min-h-[44px] px-3 rounded-lg bg-black text-[#ecc35e] font-semibold text-sm">Continuar</button><button onClick={() => borrar(c)} className="min-h-[44px] px-3 rounded-lg text-red-700 font-semibold text-sm">Borrar</button></div>)}</div>}
          {mios.filter(c => c.estado !== 'borrador' && c !== vigente).length > 0 && <div><h4 className="font-semibold text-sm text-slate-600 mb-1">Contratos anteriores</h4><div className="bg-white rounded-2xl border-2 border-slate-200 divide-y">{mios.filter(c => c.estado !== 'borrador' && c !== vigente).map(c => <div key={c.id} className="p-3 flex items-center gap-2 text-sm"><div className="flex-1"><p className="font-semibold">{c.conductor}</p><p className="text-xs text-slate-500">{fCorta(c.inicio + 'T12:00')} → {fCorta(c.fin + 'T12:00')} · {c.codigo}</p>{c.estado === 'terminado' && c.terminado && <p className="text-xs text-red-800 font-semibold">Terminado el {fCorta(c.terminado.fecha + 'T12:00')} · {c.terminado.motivo}{c.terminado.nota ? ` · ${c.terminado.nota}` : ''}{c.terminado.sinChecklist ? ` · Sin checklist: ${c.terminado.sinChecklist}` : ''}</p>}</div>{esSubido(c) ? (papelDe(c) ? <button onClick={() => verArchivoContrato(papelDe(c).p, toast)} className="min-h-[40px] px-2 underline font-semibold">En papel</button> : <span className="text-xs font-semibold text-amber-800">Falta el papel</span>) : c.pdf_path ? <><button onClick={() => verArchivoContrato(c.pdf_path, toast)} className="min-h-[40px] px-2 underline font-semibold">PDF</button><DriveEstado c={c} onSubir={() => aDrive(c)} /></> : <button onClick={() => regenerar(c)} className="min-h-[40px] px-2 underline">Generar PDF</button>}</div>)}</div></div>}
        </section>
      </div>
      {ocupada && abierto && <Sheet title="Primero cierre el contrato anterior" icon={AlertTriangle} onClose={() => setOcupada(false)}>
        <p>La unidad {v.placa} todavía tiene abierto el contrato de <b>{abierto.conductor || abierto.datos.c.nombre}</b> ({abierto.codigo}, hasta el {fCorta(abierto.fin + 'T12:00')}).</p>
        <p className="text-sm text-slate-600">Si esa persona ya no maneja la unidad, ciérrelo con su motivo y la checklist de devolución (o sin checklist, si fue una emergencia). Si sigue la misma persona, renuévelo.</p>
        <Btn className="w-full" onClick={() => { setOcupada(false); setTerminar(abierto); }}>El conductor deja la unidad</Btn>
        <Btn variant="ghost" className="w-full" onClick={() => { setOcupada(false); nuevo(abierto); }}><RefreshCw className="w-5 h-5" />Es la misma persona: renovar</Btn>
      </Sheet>}
      {terminar && <TerminarForm records={records} v={v} ct={terminar} toast={toast} conChecklist={!!onActa && !yaDevolvioDe(terminar)} onClose={() => setTerminar(null)} onDone={async (t, sinCond, sinCheck) => {
        const ctT = terminar;
        if (!sinCheck && onActa && !yaDevolvioDe(ctT)) { setTerminar(null); onActa({ modo: 'devolucion', conductor: ctT.conductor, km: t.km, fecha: t.fecha, contrato: ctT.codigo, mantenerConductor: true, terminar: { ct: ctT, t, sinCond } }); return; }
        await cerrarContrato(ctT, t, sinCond, v, api, recargar); setTerminar(null); toast('Contrato terminado'); }} />}
      {anterior && <ContratoAnteriorForm v={v} todos={contratos} api={api} toast={toast} onClose={() => setAnterior(false)} onDone={ct => { setAnterior(false); toast(`Contrato anterior registrado (${ct.codigo})`); recargar(); }} />}
      {ficha && <FichaForm v={v} online={online} toast={toast} onClose={() => setFicha(false)} onSave={patch => { api.editVehicle(v.placa, patch); setFicha(false); toast('Ficha guardada'); }} />}
      {flujo && <FlujoContrato v={v} api={api} toast={toast} renov={flujo.renov} id={flujo.id} contratos={mios} todos={contratos || []} records={records || []} onClose={() => { setFlujo(null); recargar(); }} onActa={onActa ? () => { setFlujo(null); recargar(); onActa({ modo: 'entrega' }); } : null} />}
    </div>
  );
}

/* ---------- Flujo: datos → firma del arrendador → firma del conductor → listo ---------- */
const DOCS_COND = [['dniA', 'DNI · frente'], ['dniR', 'DNI · reverso'], ['licA', 'Licencia · frente'], ['licR', 'Licencia · reverso']];
const JUNTAS_MAX = 4;
const faltaDocCond = d => Array.isArray(d.juntas) ? (!d.juntas.length ? 'Suba las hojas escaneadas con el DNI y la licencia.' : !d.juntasOk ? 'Confirme que en las hojas se ven el DNI y la licencia (frente y reverso).' : '') : !(d.dniHoja || (d.dniA && d.dniR)) ? 'Falta el DNI (frente y reverso, o una hoja escaneada).' : !(d.licHoja || (d.licA && d.licR)) ? 'Falta la licencia (frente y reverso, o la licencia electrónica).' : '';
window.__pruebaAnterior = { extraerConductor, fechaDeTexto, faltaDocCond }; // solo para las pruebas automáticas
function DocsConductor({ docs, setDocs, placa, dni, toast }) {
  const [mDni, setMDni] = useState(docs.dniHoja ? 'hoja' : 'fotos'); const [mLic, setMLic] = useState(docs.licHoja ? 'hoja' : 'fotos');
  const cambiar = (set, val, quitar) => { set(val); setDocs(d => { const n = { ...d }; quitar.forEach(k => delete n[k]); return n; }); };
  const Tog = ({ val, set, ops, quitar }) => <div className="grid grid-cols-2 gap-2">{ops.map(([k, l]) => <button key={k} type="button" onClick={() => k !== val && cambiar(set, k, quitar[k])} className={`min-h-[48px] rounded-xl border-2 px-2 text-sm font-semibold ${val === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>;
  const F = (k, l, hoja) => <DocFoto key={k} label={l} hoja={hoja} path={docs[k]} placa={placa} clave={`${dni || 'sin-dni'}-${k}`} toast={toast} onChange={pth => setDocs(d => ({ ...d, [k]: pth }))} />;
  const juntas = Array.isArray(docs.juntas);
  const modo = m => { if (m === 'juntas' && !juntas) setDocs(d => { const n = { ...d, juntas: [] }; ['dniA', 'dniR', 'dniHoja', 'licA', 'licR', 'licHoja'].forEach(k => delete n[k]); return n; }); if (m === 'separados' && juntas) setDocs(d => { const n = { ...d }; delete n.juntas; delete n.juntasOk; return n; }); };
  const Modo = <div className="grid grid-cols-2 gap-2">{[['separados', 'Cada documento por separado'], ['juntas', 'Hojas con DNI y licencia juntos']].map(([k, l]) => <button key={k} type="button" aria-pressed={(k === 'juntas') === juntas} onClick={() => modo(k)} className={`min-h-[48px] rounded-xl border-2 px-2 text-sm font-semibold ${(k === 'juntas') === juntas ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>;
  if (juntas) return (
    <div className="space-y-4">
      {Modo}
      <HojasJuntas docs={docs} setDocs={setDocs} placa={placa} dni={dni} toast={toast} />
    </div>
  );
  return (
    <div className="space-y-4">
      {Modo}
      <div className="space-y-2"><p className="font-semibold">DNI</p>
        <Tog val={mDni} set={setMDni} ops={[['fotos', 'Fotos: frente y reverso'], ['hoja', 'Una hoja escaneada']]} quitar={{ fotos: ['dniHoja'], hoja: ['dniA', 'dniR'] }} />
        {mDni === 'fotos' ? <div className="grid grid-cols-2 gap-3">{F('dniA', 'Frente')}{F('dniR', 'Reverso')}</div> : F('dniHoja', 'Hoja con los dos lados (foto o PDF)', true)}
      </div>
      <div className="space-y-2"><p className="font-semibold">Licencia de conducir</p>
        <Tog val={mLic} set={setMLic} ops={[['fotos', 'Física: frente y reverso'], ['hoja', 'Electrónica (hoja completa)']]} quitar={{ fotos: ['licHoja'], hoja: ['licA', 'licR'] }} />
        {mLic === 'fotos' ? <div className="grid grid-cols-2 gap-3">{F('licA', 'Frente')}{F('licR', 'Reverso')}</div> : F('licHoja', 'Licencia electrónica del MTC (foto, captura o PDF)', true)}
      </div>
    </div>
  );
}
const MTC_LINKS = [['Licencia, puntos y papeletas (MTC)', 'https://licencias.mtc.gob.pe/'], ['Récord del conductor (MTC)', 'https://recordconductor.mtc.gob.pe/']];
// Hojas escaneadas donde vienen juntos el DNI y la licencia (por ejemplo: una hoja con los frentes y otra con los reversos)
function HojasJuntas({ docs, setDocs, placa, dni, toast }) {
  const hojas = docs.juntas || []; const [prev, setPrev] = useState({}); const [busy, setBusy] = useState('');
  const subir = async files => {
    const lista = Array.from(files || []); if (!lista.length) return;
    let libres = JUNTAS_MAX - hojas.length; if (libres <= 0) return toast(`Máximo ${JUNTAS_MAX} hojas.`);
    setBusy('Subiendo…'); let sobran = 0;
    try {
      for (const f of lista) {
        if (libres <= 0) { sobran++; continue; }
        const { hojas: imgs, total } = await archivoAImagenes(f, 1900, libres); if (total > imgs.length) sobran += total - imgs.length;
        for (const data of imgs) {
          const blob = await (await fetch(data)).blob();
          const pth = `${placa}/docs/${dni || 'sin-dni'}-juntas-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`;
          const up = await sb.storage.from('contratos').upload(pth, blob, { contentType: 'image/jpeg', upsert: false }); if (up.error) throw up.error;
          setPrev(p => ({ ...p, [pth]: data })); setDocs(d => ({ ...d, juntas: [...(d.juntas || []), pth], juntasOk: false })); libres--;
        }
      }
      if (sobran) toast(`Se guardaron ${JUNTAS_MAX} hojas como máximo; ${sobran} no se agregaron.`);
    } catch (e) { toast('No se pudo subir. Revise la conexión.'); }
    setBusy('');
  };
  const quitar = p => setDocs(d => ({ ...d, juntas: (d.juntas || []).filter(x => x !== p), juntasOk: false }));
  const mover = (i, k) => setDocs(d => { const a = [...(d.juntas || [])]; const j = i + k; if (j < 0 || j >= a.length) return d; [a[i], a[j]] = [a[j], a[i]]; return { ...d, juntas: a }; });
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">Suba las hojas tal como están escaneadas (por ejemplo, una con los frentes del DNI y la licencia, y otra con los reversos). Puede ser un PDF de varias páginas o fotos. Cada hoja va completa al contrato, en este orden.</p>
      {hojas.length > 0 && <div className="grid grid-cols-2 gap-3">{hojas.map((p, i) => <div key={p} className="space-y-1">
        <span className="block text-sm font-semibold text-slate-700">Hoja {i + 1}</span>
        <div className="h-44 rounded-xl border-2 border-emerald-400 bg-emerald-50 overflow-hidden flex items-center justify-center">{prev[p] ? <img src={prev[p]} alt={`Hoja ${i + 1}`} className="w-full h-full object-contain" /> : <span className="text-emerald-800 font-semibold text-sm">✓ Hoja cargada</span>}</div>
        <div className="flex flex-wrap gap-x-3 text-xs"><button type="button" onClick={() => verArchivoContrato(p, toast)} className="underline text-[#a87a1c] min-h-[32px]">Ver</button>{i > 0 && <button type="button" onClick={() => mover(i, -1)} className="underline min-h-[32px]">Subir</button>}{i < hojas.length - 1 && <button type="button" onClick={() => mover(i, 1)} className="underline min-h-[32px]">Bajar</button>}<button type="button" onClick={() => quitar(p)} className="underline text-red-700 min-h-[32px]">Quitar</button></div>
      </div>)}</div>}
      {hojas.length < JUNTAS_MAX && <label className={`min-h-[56px] rounded-xl border-2 border-dashed border-slate-400 bg-slate-50 flex items-center justify-center gap-2 font-semibold cursor-pointer text-sm px-3 text-center ${busy ? 'opacity-60' : ''}`}>
        <Camera className="w-5 h-5" />{busy || (hojas.length ? 'Agregar otra hoja (foto o PDF)' : 'Subir las hojas escaneadas (PDF o fotos)')}
        <input type="file" data-prueba="hojas-juntas" multiple accept="image/*,application/pdf" className="sr-only" disabled={!!busy} onChange={e => { subir(e.target.files); e.target.value = ''; }} />
      </label>}
      {hojas.length > 0 && <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={!!docs.juntasOk} onChange={e => setDocs(d => ({ ...d, juntasOk: e.target.checked }))} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span>Revisé las hojas: se ven <b>el DNI</b> y <b>la licencia</b>, por los dos lados, y se leen bien.</span></label>}
    </div>
  );
}
function DocFoto({ label, path, placa, clave, onChange, toast, hoja }) {
  const [prev, setPrev] = useState(null); const [busy, setBusy] = useState(false);
  const elegir = async f => {
    if (!f) return; setBusy(true);
    try {
      const data = await archivoAImagen(f, hoja ? 1900 : 1400); setPrev(data);
      const blob = await (await fetch(data)).blob();
      const pth = `${placa}/docs/${clave}-${Date.now()}.jpg`;
      const up = await sb.storage.from('contratos').upload(pth, blob, { contentType: 'image/jpeg', upsert: false }); if (up.error) throw up.error;
      onChange(pth);
    } catch (e) { setPrev(null); toast('No se pudo subir la foto. Revise la conexión.'); }
    setBusy(false);
  };
  return (
    <div>
      <span className="block text-sm font-semibold text-slate-700 mb-1">{label}</span>
      <label className={`relative flex items-center justify-center rounded-xl border-2 ${path ? 'border-emerald-400 bg-emerald-50' : 'border-dashed border-slate-400 bg-slate-50'} ${hoja ? 'h-44' : 'h-28'} cursor-pointer overflow-hidden`}>
        {prev ? <img src={prev} alt={label} className="w-full h-full object-cover" /> : path ? <span className="text-emerald-800 font-semibold text-sm text-center px-2">✓ Foto cargada<br /><span className="font-normal underline">toque para cambiarla</span></span> : <span className="text-slate-600 text-sm font-semibold inline-flex items-center gap-1"><Camera className="w-5 h-5" />{busy ? 'Subiendo…' : hoja ? 'Subir foto o PDF' : 'Tomar foto'}</span>}
        {busy && <span className="absolute inset-0 bg-white/70 flex items-center justify-center text-sm font-semibold">Subiendo…</span>}
        <input type="file" accept={hoja ? 'image/*,application/pdf' : 'image/*'} {...(hoja ? {} : { capture: 'environment' })} className="sr-only" onChange={e => elegir(e.target.files && e.target.files[0])} />
      </label>
      {path && <button type="button" onClick={() => verArchivoContrato(path, toast)} className="text-xs underline text-[#a87a1c] min-h-[32px]">Ver</button>}
    </div>
  );
}

// 23 dic 2026 (Jefferson): un conductor no puede tener contrato sin terminar en dos unidades a la vez. Si cambia de unidad, primero se termina el anterior.
// Un contrato firmado cuenta como abierto hasta que se termina, salvo que la misma persona lo haya renovado en esa unidad (manda el último).
const docCt = x => (x.datos && x.datos.c && x.datos.c.dni) || '';
const ctsAbiertos = lista => (lista || []).filter(x => x.estado === 'firmado' && !lista.some(y => y !== x && y.placa === x.placa && (y.estado === 'firmado' || y.estado === 'terminado') && mismoDoc(docCt(y), docCt(x)) && String(y.inicio) > String(x.inicio)));
const ctEnOtraUnidad = (lista, placa, doc) => String(doc || '').trim() ? ctsAbiertos(lista).find(x => x.placa !== placa && mismoDoc(docCt(x), doc)) || null : null;
// Y una unidad no puede tener dos conductores con contrato abierto (BPF-642)
const ctDeOtroConductor = (lista, placa, doc) => ctsAbiertos(lista).find(x => x.placa === placa && !mismoDoc(docCt(x), doc)) || null;
const otroConductorTxt = ct => `La unidad ${ct.placa} todavía tiene abierto el contrato de ${ct.datos.c.nombre} (${ct.codigo}). Primero termínelo en Contrato → «El conductor deja la unidad».`;
const otraUnidadTxt = (ct, tipo) => `Este conductor (${DOC_CORTO[tipo]} ${ct.datos.c.dni}) todavía tiene un contrato sin terminar en la unidad ${ct.placa} (${ct.codigo}). Primero termínelo: ficha de ${ct.placa} → Contrato → «El conductor deja la unidad».`;
// 24 dic 2026 (pedido de Jefferson): conductor que ya estuvo → su contrato nuevo (misma u otra unidad) se rellena con sus datos y las fotos de su documento y licencia.
// Nunca se copian la firma, la huella ni las condiciones (renta, garantía, plazo, inicio, día y horario de inspección): son de cada contrato.
const CAMPOS_COND = ['nombre', 'civil', 'domicilio', 'cel', 'ref', 'refRel', 'nac', 'libre'];
const COND_VACIO = { nombre: '', civil: 'soltero', domicilio: '', cel: '', ref: '', refRel: '', nac: '', libre: '' };
const claveCond = x => docCt(x).toUpperCase().replace(/[^A-Z0-9]/g, '') || norm((x.datos && x.datos.c && x.datos.c.nombre) || '');
function datosConductorPrevio(cts, doc) { // cts: del más nuevo al más antiguo; cada dato sale del contrato más nuevo que lo tenga
  const c = {};
  CAMPOS_COND.forEach(k => { for (const x of cts) { const val = (k === 'cel' && x.cob && x.cob.celActual && x.cob.celActual.cel) || cobC(x)[k]; if (val) { c[k] = val; break; } } });
  const docsDe = x => (x.datos && x.datos.docs) || {};
  const todo = cts.find(x => mismoDoc(docCt(x), doc) && !faltaDocCond(docsDe(x)));
  const lic = todo || cts.find(x => !docsDe(x).juntas && (docsDe(x).licHoja || (docsDe(x).licA && docsDe(x).licR))); // cambió de documento: solo sirve la licencia
  const docs = todo ? { ...docsDe(todo) } : lic ? Object.fromEntries(['licHoja', 'licA', 'licR'].filter(k => docsDe(lic)[k]).map(k => [k, docsDe(lic)[k]])) : {};
  const subida = /-(\d{13})\.\w+"/.exec(JSON.stringify(docs));
  return { c, docs, de: { codigo: cts[0].codigo, placa: cts[0].placa, doc: docCt(cts[0]), para: doc, fotos: todo ? 'todo' : lic ? 'licencia' : '', ...(lic ? { fotosDe: lic.codigo, fotosFecha: subida ? fechaISO(new Date(Number(subida[1]))) : lic.inicio } : {}) } };
}
function VerificarConductor({ placa, dniIni, tipoIni, renov, todos, records, toast, valor, onSeguir }) {
  const [tipo, setTipo] = useState(tipoIni || 'dni'); const [dni, setDni] = useState(dniIni || ''); const ok = docValido(tipo, dni);
  const [f, setF] = useState(() => valor || { licencia: '', categoria: '', puntos: '', papeletas: '', nota: '', captura: null });
  const [err, setErr] = useState(''); const [confirmar, setConfirmar] = useState(false);
  const previos = useMemo(() => (todos || []).filter(x => x.datos && x.datos.c && x.estado !== 'borrador').sort((a, b) => String(b.inicio).localeCompare(String(a.inicio))), [todos]);
  const [usar, setUsar] = useState(true); const [busca, setBusca] = useState(''); const [antes, setAntes] = useState(null); const [garAntes, setGarAntes] = useState(null); // antes: persona elegida por nombre porque cambió de documento
  const directos = ok ? previos.filter(x => mismoDoc(x.datos.c.dni, dni)) : [];
  const cts = directos.length ? directos : ok && antes ? previos.filter(x => claveCond(x) === antes) : [];
  const porNombre = norm(busca).trim().length >= 3 ? previos.filter((x, i) => norm(busca).trim().split(/\s+/).every(p => norm(x.datos.c.nombre || '').includes(p)) && previos.findIndex(y => claveCond(y) === claveCond(x)) === i).slice(0, 5) : [];
  const docAntes = cts[0] && !mismoDoc(docCt(cts[0]), dni) ? docCt(cts[0]) : '';
  useEffect(() => { setGarAntes(null); if (!docAntes) return; let vivo = true; garantiaPorDevolver(docAntes).then(g => vivo && setGarAntes(g)); return () => { vivo = false; }; }, [docAntes]);
  const nombre = cts[0] ? cts[0].datos.c.nombre : ''; const otra = ok ? ctEnOtraUnidad(todos, placa, dni) || ctEnOtraUnidad(todos, placa, docAntes) : null;
  const paps = nombre ? (records || []).filter(r => r.tipo === 'papeleta' && !r.anulado && norm(r.conductor) === norm(nombre)) : [];
  const papPend = paps.filter(papPendiente);
  const devs = nombre ? (records || []).filter(r => r.tipo === 'entrega' && r.modo === 'devolucion' && !r.anulado && norm(r.conductor) === norm(nombre)) : [];
  const abrir = async url => { const c = await copiar(dni); toast(c ? `${DOC_CORTO[tipo]} ${dni} copiado: péguelo en la página del MTC (elija allá el tipo de documento)` : 'Abra la página y escriba el número de documento'); window.open(url, '_blank', 'noopener'); };
  const seguir = forzar => {
    if (!ok) return setErr(docError(tipo));
    if (otra) return setErr(otraUnidadTxt(otra, tipo));
    if (!f.licencia) return setErr('Indique el estado de la licencia según el MTC.');
    if (!f.papeletas) return setErr('Indique si tiene papeletas impagas.');
    if (!forzar && (f.licencia !== 'Vigente' || f.papeletas === 'Sí' || Number(f.puntos) >= 50)) return setConfirmar(true);
    onSeguir({ ...f, dni, ...(tipo !== 'dni' ? { tipoDoc: tipo } : {}), fecha: new Date().toISOString() }, dni, tipo, !renov && usar && cts.length ? datosConductorPrevio(cts, dni) : null);
  };
  const B = (val, sel, set) => <button key={val} type="button" onClick={() => { set(val); setErr(''); }} className={`min-h-[48px] px-3 rounded-xl border-2 font-semibold text-sm ${sel === val ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{val}</button>;
  return (
    <div className="space-y-4">
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
        <h3 className="font-display font-extrabold text-lg">1. Documento del conductor</h3>
        <TipoDocSelect value={tipo} onChange={t => { setTipo(t); setDni(limpiarDoc(t, dni)); setAntes(null); setErr(''); }} />
        <input aria-label={'N.º de ' + DOC_CORTO[tipo]} inputMode={tipo === 'dni' ? 'numeric' : 'text'} value={dni} onChange={e => { setDni(limpiarDoc(tipo, e.target.value)); setAntes(null); setErr(''); }} className={inputCls + ' text-2xl font-display font-extrabold tracking-widest uppercase'} placeholder={tipo === 'dni' ? '00000000' : 'Letras y números'} />
        {renov && <p className="text-sm text-slate-600">Renovación: conviene revisar de nuevo su licencia y récord.</p>}
      </section>
      {ok && <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-2">
        <h3 className="font-display font-extrabold text-lg">2. Su historial en Pajor</h3>
        {!cts.length ? <>
          <p className="text-slate-600">Sin contratos anteriores con este documento en la app.</p>
          {!renov && <div className="space-y-2" data-t="buscar-nombre">
            <Field label="¿Ya estuvo con otro documento (por ejemplo, CPP)? Búsquelo por nombre"><input value={busca} onChange={e => setBusca(e.target.value)} className={inputCls} placeholder="Nombre o apellido" autoComplete="off" /></Field>
            {porNombre.map(x => <button key={claveCond(x)} type="button" onClick={() => { setAntes(claveCond(x)); setBusca(''); setUsar(true); }} className="w-full text-left min-h-[48px] rounded-xl border-2 border-slate-300 bg-white px-3 py-2 text-sm"><b>{x.datos.c.nombre}</b><br />{DOC_CORTO[tipoDocDe(x.datos.c)]} {docCt(x) || '—'} · {x.placa}</button>)}
            {norm(busca).trim().length >= 3 && !porNombre.length && <p className="text-sm text-slate-600">No hay nadie con ese nombre en los contratos de esta base.</p>}
          </div>}
        </> : <>
          <p className="font-semibold">{nombre}</p>
          {docAntes && <p className="text-sm rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-950 p-2">Antes usaba el documento <b>{docAntes}</b>. Confirme que es la misma persona. <button type="button" onClick={() => setAntes(null)} className="underline font-semibold">No es</button></p>}
          {garAntes && <p className="text-sm rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-950 p-2">Tiene <b>{soles(garAntes.monto)}</b> de garantía por devolver con su documento anterior. Aquí no se descuenta sola: véalo en Cobranzas.</p>}
          {!renov && !otra && <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-emerald-300 bg-emerald-50 text-emerald-900 cursor-pointer" data-t="usar-datos"><input type="checkbox" checked={usar} onChange={e => setUsar(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span className="text-sm"><b>Ya estuvo con nosotros: usar sus datos.</b> Se rellenan sus datos y las fotos de su documento y licencia. La firma y la huella se toman de nuevo.</span></label>}
          {otra && <p role="alert" className="rounded-xl border-2 border-red-300 bg-red-50 p-3 text-sm font-semibold text-red-900">{otraUnidadTxt(otra, tipo)} Si ya lo terminaron desde otro equipo, actualice la página.</p>}
          {cts.map(x => <p key={x.id} className="text-sm">{x.placa} · {fCorta(x.inicio + 'T12:00')} → {x.terminado ? `terminó el ${fCorta(x.terminado.fecha + 'T12:00')} (${x.terminado.motivo})${x.terminado.nota ? ' · ' + x.terminado.nota : ''}` : `${fCorta(x.fin + 'T12:00')}${x.estado === 'firmado' ? ' · vigente' : ''}`}</p>)}
          <p className="text-sm">Papeletas asignadas: <b>{paps.length}</b>{papPend.length ? <span className="text-red-700 font-semibold"> · {papPend.length} pendiente{papPend.length === 1 ? '' : 's'} ({soles(papPend.reduce((a, r) => a + (Number(r.monto) || 0), 0))})</span> : ''}</p>
          {devs.map(d => <p key={d.id} className="text-sm">Devolución {d.placa} {fCorta(d.fecha)}: {d.checklist && d.checklist.diferencias && d.checklist.diferencias.length ? <span className="text-red-700">{d.checklist.diferencias.map(x => x.l).join(', ')}</span> : 'sin diferencias registradas'}</p>)}
        </>}
      </section>}
      {ok && <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
        <h3 className="font-display font-extrabold text-lg">3. Consulta en el MTC</h3>
        <p className="text-sm text-slate-600">El botón copia el número de documento y abre la página oficial. Péguelo, escriba el código de verificación y anote aquí lo que salga. Si puede, tome una captura de pantalla.</p>
        <div className="grid sm:grid-cols-2 gap-2">{MTC_LINKS.map(([l, u]) => <button key={u} type="button" onClick={() => abrir(u)} className="min-h-[52px] rounded-xl border-2 border-[#c9962b] bg-[#fbf6e9] font-semibold px-3 inline-flex items-center justify-center gap-2"><ExternalLink className="w-4 h-4" />{l}</button>)}</div>
        <div><span className="block text-sm font-semibold text-slate-700 mb-1">Licencia</span><div className="flex flex-wrap gap-2">{['Vigente', 'Vencida', 'Suspendida', 'Cancelada', 'No tiene'].map(x => B(x, f.licencia, val => setF({ ...f, licencia: val })))}</div></div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Categoría"><select value={f.categoria} onChange={e => setF({ ...f, categoria: e.target.value })} className={inputCls}><option value="">—</option>{['A-I', 'A-IIa', 'A-IIb', 'A-IIIa', 'A-IIIb', 'A-IIIc'].map(x => <option key={x}>{x}</option>)}</select></Field>
          <Field label="Puntos acumulados"><input inputMode="numeric" value={f.puntos} onChange={e => setF({ ...f, puntos: e.target.value.replace(/\D/g, '').slice(0, 3) })} className={inputCls} placeholder="0" /></Field>
        </div>
        <div><span className="block text-sm font-semibold text-slate-700 mb-1">Papeletas impagas</span><div className="flex flex-wrap gap-2">{['No', 'Sí'].map(x => B(x, f.papeletas, val => setF({ ...f, papeletas: val })))}</div></div>
        <Field label="Nota (opcional)"><input value={f.nota} onChange={e => setF({ ...f, nota: e.target.value })} className={inputCls} placeholder="Ej.: 2 papeletas leves del 2025" /></Field>
        <PhotoInput label="Captura de la consulta (opcional)" value={f.captura} onChange={x => setF({ ...f, captura: x })} />
      </section>}
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={() => seguir(false)}>Siguiente: datos del contrato →</Btn>
      {confirmar && <ConfirmBox title="Revise antes de seguir" text={<>{f.licencia !== 'Vigente' && <p>La licencia figura como <b>{f.licencia.toLowerCase()}</b>.</p>}{f.papeletas === 'Sí' && <p>Tiene papeletas impagas.</p>}{Number(f.puntos) >= 50 && <p>Tiene {f.puntos} puntos acumulados (con 100 se suspende la licencia).</p>}<p className="mt-2">¿Continuar igual con el contrato?</p></>} yes="Continuar igual" onNo={() => setConfirmar(false)} onYes={() => { setConfirmar(false); seguir(true); }} />}
    </div>
  );
}

// Paso 1 de Cobranzas (16 dic 2026): garantía que Cobranzas aún debe devolver a este documento (conductor liquidado que vuelve antes del plazo).
// Hasta que la pestaña Cobranzas esté en uso, la tabla está vacía y no muestra nada.
async function garantiaPorDevolver(dni) {
  try { const { data } = await sb.from('cobranzas').select('id,datos').like('id', 'uni:%'); const us = (data || []).map(r => r.datos);
    const l = us.filter(u => u && u.dni === dni && u.retiro && u.retiro.garDev && u.retiro.garDev.monto > 0.004 && !u.retiro.garDev.devuelta);
    return l.length ? { monto: Math.round(l.reduce((a, u) => a + u.retiro.garDev.monto, 0) * 100) / 100, placa: l.map(u => u.placa).join(', '), uids: l.map(u => u.id) } : null;
  } catch (e) { return null; }
}
// Datos que Cobranzas necesita de cada contrato vigente: día libre (obligatorio) y fecha de nacimiento (si se sabe)
// Día libre y nacimiento de un contrato: los del contrato o, si se completaron después de firmar, los guardados aparte (c.cob)
const cobC = c => ({ ...((c && c.datos && c.datos.c) || {}), ...Object.fromEntries(['libre', 'nac'].filter(k => c && c.cob && c.cob[k]).map(k => [k, c.cob[k]])) });
const faltaCob = c => { if (!(c && c.datos && c.datos.c)) return null; const d = cobC(c); return { libre: !d.libre, nac: !d.nac }; };
function DatosCobranzas({ ct, toast, onListo, compacto }) {
  const d = cobC(ct); const [libre, setLibre] = useState(d.libre || ''); const [nac, setNac] = useState(d.nac || ''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const hoy = fechaISO(new Date());
  const guardar = async () => {
    if (!libre) return setErr('Elija el día libre semanal.'); if (nac && !(nac < hoy && nac > '1930-01-01')) return setErr('Revise la fecha de nacimiento.');
    setErr(''); setBusy(true);
    try {
      const email = (await sb.auth.getUser()).data.user.email;
      // Se guarda aparte (fila ctr:<id> de cobranzas): la base no deja cambiar un contrato firmado, y así debe ser.
      const idc = 'ctr:' + ct.id; const { data: fila, error: e1 } = await sb.from('cobranzas').select('datos').eq('id', idc).maybeSingle(); if (e1) throw e1;
      const p0 = (fila && fila.datos) || {}; const c0 = cobC(ct); const ahora = new Date().toISOString();
      const datos = { ...p0, contrato: ct.codigo, placa: ct.placa, libre, ...(nac ? { nac } : {}), hist: [...(p0.hist || []), { antes: { libre: c0.libre || null, nac: c0.nac || null }, libre, nac: nac || null, por: email, cuando: ahora }] };
      const { error: e2 } = await sb.from('cobranzas').upsert({ id: idc, datos, por: email, actualizado: ahora }); if (e2) throw e2;
      toast && toast('Datos para Cobranzas guardados'); onListo && onListo();
    } catch (e) { setErr('No se pudo guardar (revise su conexión).'); } finally { setBusy(false); }
  };
  return (
    <div className={'rounded-xl border-2 border-amber-300 bg-amber-50 p-3 space-y-2' + (compacto ? '' : '')} data-t="datos-cob">
      {!compacto && <p className="text-sm font-semibold text-amber-950">Faltan datos para Cobranzas</p>}
      <div className="grid grid-cols-2 gap-2">
        <Field label="Día libre semanal"><select value={libre} onChange={e => setLibre(e.target.value)} className={inputCls}><option value="">Elija…</option><option value="dom">Domingo</option><option value="sab">Sábado</option></select></Field>
        <Field label="Fecha de nacimiento (si se sabe)"><input type="date" value={nac} max={hoy} onChange={e => setNac(e.target.value)} className={inputCls} /></Field>
      </div>
      <p className="text-xs text-slate-600">Se guardan aparte, ligados a este contrato (el contrato firmado y su PDF no cambian). El día libre no se cobra; el cumpleaños es día libre desde su primer año con PAJOR.</p>
      {err && <p className="text-red-700 font-semibold text-sm">{err}</p>}
      <Btn className="w-full" onClick={guardar} disabled={busy}>{busy ? 'Guardando…' : 'Guardar datos para Cobranzas'}</Btn>
    </div>);
}
function DatosCobranzasPendientes({ contratos, onOpen, toast, recargar }) {
  const hoy = fechaISO(new Date());
  const l = (contratos || []).filter(c => c.estado === 'firmado' && c.inicio <= hoy && (faltaCob(c) || {}).libre).sort((a, b) => String(a.placa).localeCompare(String(b.placa)));
  const sinNac = (contratos || []).filter(c => c.estado === 'firmado' && c.inicio <= hoy && !(faltaCob(c) || {}).libre && (faltaCob(c) || {}).nac).length;
  const [abierto, setAbierto] = useState(null);
  return (
    <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3" data-t="datos-cob-lista">
      <h2 className="font-display font-extrabold text-lg flex items-center gap-2"><FileText className="w-5 h-5 text-[#a87a1c]" />Datos para Cobranzas</h2>
      {l.length ? <p className="text-sm text-slate-700"><b>{l.length}</b> contrato(s) vigente(s) sin día libre. Complételos antes de empezar con Cobranzas.</p> : <p className="text-sm text-slate-700">Todos los contratos vigentes tienen su día libre.</p>}
      {sinNac > 0 && <p className="text-xs text-slate-500">{sinNac} contrato(s) sin fecha de nacimiento (si no se sabe, no pasa nada: solo no tendrá libre el día de su cumpleaños).</p>}
      <div className="divide-y border-2 border-slate-200 rounded-xl empty:hidden">{l.map(c => <div key={c.id} className="p-2 space-y-2">
        <button onClick={() => setAbierto(abierto === c.id ? null : c.id)} className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left"><span><span className="font-semibold">{c.placa}</span> · {c.conductor}</span><span className="text-sm text-[#a87a1c] font-semibold">{abierto === c.id ? 'Cerrar' : 'Completar'}</span></button>
        {abierto === c.id && <DatosCobranzas ct={c} toast={toast} compacto onListo={() => { setAbierto(null); recargar && recargar(); }} />}
      </div>)}</div>
    </section>);
}
// 24 dic 2026: al renovar se parte de los datos al día, no de los del papel anterior. Día de inspección: el de la ficha (se pudo cambiar después de firmar).
// Garantía: lo que ya tiene en depósito. Si el contrato anterior decía menos que lo acordado, no se repite ese monto: se pregunta si ya la completó (garPrev).
function garantiaAlRenovar(c) {
  const x = { ...c }; delete x.garAnt; delete x.garEntrega; delete x.garPrev; delete x.garComp;
  const tot = Number(c.garantia) || 0, hay = garImpresa(c); if (hay < tot) x.garPrev = { monto: hay, total: tot }; return x;
}
// 24 dic 2026: documentos de la unidad vencidos (o que vencen en 15 días), avisados ANTES de firmar y no recién en la checklist. No frena: a veces se renuevan el mismo día
function DocsUnidadAviso({ v, records }) {
  const docs = useMemo(() => analizar(v, records || []).docs.filter(d => !d.na && !d.auto && !d.pendienteRT), [v, records]);
  const mal = docs.filter(d => d.dias == null || d.dias < 0), pronto = docs.filter(d => d.dias != null && d.dias >= 0 && d.dias <= DIAS_AVISO); if (!mal.length && !pronto.length) return null;
  return (
    <div className={`rounded-xl border-2 p-3 text-sm ${mal.length ? 'bg-red-50 border-red-300 text-red-900' : 'bg-amber-50 border-amber-300 text-amber-950'}`} data-t="docs-unidad">
      <p className="font-semibold">{mal.length ? 'Antes de firmar: la unidad no tiene todo al día' : 'La unidad tiene documentos por vencer'}</p>
      <ul>{[...mal, ...pronto].map(d => <li key={d.key}>• <b>{d.nombre}</b>: {d.dias == null ? 'sin fecha registrada' : d.dias < 0 ? `vencido desde el ${fCorta(d.fecha)}` : d.dias === 0 ? 'vence hoy' : `vence el ${fCorta(d.fecha)}`}</li>)}</ul>
      {mal.length > 0 && <p className="mt-1">Renuévelo o corrija su fecha en el Resumen del vehículo. Puede seguir con el contrato.</p>}
    </div>
  );
}
function FlujoContrato({ v, api, toast, renov, id, contratos, todos, records, onClose, onActa }) {
  const [nuevoCond, setNuevoCond] = useState(false);
  const f = fichaVacia(v);
  // Renovación: toma lo último guardado aparte (día libre, nacimiento, celular nuevo y renta vigente al terminar), no solo lo del contrato anterior
  const diaFicha = v.diaRevision != null && v.diaRevision !== '' ? Number(v.diaRevision) : null;
  const base = renov && renov.datos ? { ...garantiaAlRenovar(cobC(renov)), ...(diaFicha != null ? { dia: diaFicha } : {}), ...(renov.cob && renov.cob.celActual ? { cel: renov.cob.celActual.cel } : {}), ...(renov.cob && renov.cob.tarifas ? { renta: rentaVigente(renov, renov.fin) } : {}) } : null;
  const iniC = base ? { ...base, inicio: renov.fin, copiadoDe: undefined } : { nombre: '', dni: '', civil: 'soltero', domicilio: '', cel: '', ref: '', refRel: '', renta: '', garantia: '1000', plazo: 6, unidad: 'meses', inicio: fechaISO(new Date()), dia: v.diaRevision == null ? 2 : v.diaRevision, horario: f.horario };
  const [paso, setPaso] = useState(id ? 'cargando' : 'verificar'); const [row, setRow] = useState(null);
  const [verif, setVerif] = useState(null); const [docs, setDocs] = useState(() => (renov && renov.datos && renov.datos.docs) || {});
  const [c, setC] = useState(iniC); const [err, setErr] = useState(''); const [busy, setBusy] = useState('');
  const [cortes, setCortes] = useState(null);
  useEffect(() => { cargarCortes().then(setCortes); }, []);
  // Fecha de corte: solo en contratos por meses y mientras se llenan los datos (después el texto queda fijo).
  const corteSug = cortes ? corteParaInicio(cortes.fechas, c.inicio) : null;
  useEffect(() => {
    if (paso !== 'datos' || !cortes) return;
    const fc = c.unidad !== 'dias' && c.usarCorte !== false ? corteSug : null;
    if ((fc || null) === (c.finCorte || null) && (!fc || Number(c.plazo) === plazoHasta(c.inicio, fc).m)) return;
    setC(x => { const y = { ...x }; if (fc) { y.finCorte = fc; y.plazo = plazoHasta(x.inicio, fc).m; } else delete y.finCorte; return y; });
  }, [paso, cortes, corteSug, c.inicio, c.unidad, c.usarCorte, c.finCorte, c.plazo]);
  useEffect(() => { if (renov || !/^[A-Za-z0-9]{6,12}$/.test(String(c.dni || ''))) { if (c.garAnt) setC(p => ({ ...p, garAnt: null })); return; }
    let vivo = true; garantiaPorDevolver(c.dni).then(g => { if (vivo) setC(p => ({ ...p, garAnt: g })); }); return () => { vivo = false; }; }, [c.dni, !!renov]);
  const garUsa = c.garAnt ? Math.min(c.garAnt.monto, Number(c.garantia) || 0) : 0; const garFalta = Math.max(0, (Number(c.garantia) || 0) - garUsa);
  const esRenov = !!(renov || (row && row.renueva)); const diaAntes = renov && renov.datos && renov.datos.c && renov.datos.c.dia !== '' && renov.datos.c.dia != null ? Number(renov.datos.c.dia) : null;
  const responderGar = si => { setErr(''); setC(x => { const y = { ...x, garComp: si ? 'si' : 'no' }; if (si) delete y.garEntrega; else y.garEntrega = String(x.garPrev.monto); return y; }); };
  const [firmaA, setFirmaA] = useState(null); const [nombreA, setNombreA] = useState(firmanteArr(f.arr));
  const [guardada, setGuardada] = useState(null); const [aMano, setAMano] = useState(false); const [guardarFirma, setGuardarFirma] = useState(false); const [tablaFirmas, setTablaFirmas] = useState(false);
  useEffect(() => { if (paso === 'arrendador' && row) cargarFirmasDueno().then(fs => { setTablaFirmas(true); setGuardada(firmaGuardadaDe(fs, row.datos.arr)); }).catch(() => {}); }, [paso, row && row.id]);
  const [dniConf, setDniConf] = useState(''); const [acepto, setAcepto] = useState(false); const [huella, setHuella] = useState(null); const [firmaC, setFirmaC] = useState(null); const [abierto, setAbierto] = useState(null);
  const [huellaModo, setHuellaModo] = useState('foto'); const [firmaDonde, setFirmaDonde] = useState('celular'); const [firmaCEsc, setFirmaCEsc] = useState(false);
  const esNuevoCond = !!(row && row.datos && row.datos.c && String(row.datos.c.nombre).toUpperCase() !== String(v.conductor || '').toUpperCase());
  const firmaEnCel = esNuevoCond && firmaDonde === 'celular';
  const TEXTO_ACEPTA = 'He leído íntegramente el contrato y acepto sus términos y condiciones. Reconozco que mi firma electrónica tiene la misma validez que mi firma manuscrita.';
  const TEXTO_HUELLA = 'Autorizo de forma expresa el registro de mi huella dactilar, con la única finalidad de identificarme y acreditar mi firma en este contrato y sus anexos.';
  const [autHuella, setAutHuella] = useState(false);
  // Lectura en el celular del conductor: enlace temporal (24 h, un solo uso) enviado por WhatsApp
  const [lectura, setLectura] = useState(null); const [enl, setEnl] = useState(null); const [rem, setRem] = useState(null);
  const remoto = lectura === 'celular' && !!rem;
  useEffect(() => { if (!row || !['entregar', 'conductor'].includes(paso) || lectura) return;
    sb.from('contrato_enlaces').select('token, expira, usado, datos').eq('contrato_id', row.id).eq('tipo', 'aceptar').order('creado', { ascending: false }).limit(1).then(({ data }) => {
      const e = data && data[0]; if (!e) return;
      if (e.usado && e.datos && e.datos.hash && e.datos.hash !== row.hash) return; // aceptó un texto anterior (se corrigieron los datos): no cuenta
      if (e.usado) { setEnl({ token: e.token, url: urlEnlace(e.token), expira: e.expira }); setRem(e.datos); setLectura('celular'); setPaso('conductor'); }
      else if (new Date(e.expira).getTime() > Date.now()) { setEnl({ token: e.token, url: urlEnlace(e.token), expira: e.expira }); setLectura('celular'); setPaso('conductor'); }
    }); }, [row && row.id, paso]);
  useEffect(() => { if (!enl || rem || paso !== 'conductor') return; let vivo = true;
    const mirar = () => sb.from('contrato_enlaces').select('usado, datos').eq('token', enl.token).maybeSingle().then(({ data }) => { if (vivo && data && data.usado) { setRem(data.datos); toast(`${row.datos.c.nombre.split(' ')[0]} aceptó el contrato desde su celular`); } });
    mirar(); const iv = setInterval(mirar, 4000); return () => { vivo = false; clearInterval(iv); }; }, [enl && enl.token, !!rem, paso]);
  const mensajeEnlace = e => `Hola ${row.datos.c.nombre.split(' ')[0]}, le saludamos de PAJOR SAC. Lea su contrato de la unidad ${v.placa} y acéptelo desde su celular en este enlace:\n${e.url}\n\nEl enlace vence en 24 horas y sirve una sola vez.`;
  const enviarEnlace = async (nuevo = false) => {
    if (!row.datos.c.cel) return setErr('El contrato no tiene el celular del conductor.');
    const ventana = window.open('', '_blank'); setErr('');
    try {
      let e = enl;
      if (!e || nuevo || new Date(e.expira).getTime() < Date.now()) {
        if (e && nuevo) await sb.from('contrato_enlaces').update({ expira: new Date().toISOString() }).eq('token', e.token).is('usado', null);
        e = await crearEnlace(row, 'aceptar', new Date(Date.now() + DAY).toISOString()); setEnl(e); setRem(null);
      }
      setLectura('celular'); setPaso('conductor');
      if (ventana) ventana.location.href = waLink(row.datos.c.cel, mensajeEnlace(e)); else window.open(waLink(row.datos.c.cel, mensajeEnlace(e)), '_blank');
    } catch (x) { if (ventana) ventana.close(); setErr('No se pudo crear el enlace: ' + (x.message || x)); }
  };
  useEffect(() => { if (!id) return; sb.from('contratos').select('*').eq('id', id).single().then(({ data }) => { if (!data) { toast('No se encontró el borrador'); onClose(); return; } setRow(data); setC(data.datos.c); setVerif(data.datos.verif || null); setDocs(data.datos.docs || {}); setPaso(data.firma_arrendador ? 'entregar' : 'datos'); }); }, []);
  useEffect(() => { if (paso === 'conductor' && !abierto) setAbierto(new Date().toISOString()); }, [paso]);
  const snap = () => ({ u: { placa: v.placa, marca: v.marca, modelo: v.modelo, anio: v.anio, color: v.color, motor: f.motor, serie: f.serie }, arr: f.arr, c: { ...c, nombre: c.nombre.trim().toUpperCase(), domicilio: c.domicilio.trim().toUpperCase(), renta: Number(c.renta), garantia: Number(c.garantia), plazo: Number(c.plazo), dia: Number(c.dia) }, km: v.kmActual, ...(verif ? { verif } : {}), docs });
  const s = row ? row.datos : snap();
  const texto = useMemo(() => { try { return textoContrato(row ? row.datos : snap()); } catch (e) { return ''; } }, [row, c]);
  const set = k => e => setC({ ...c, [k]: e.target.value });
  // Rellena con los datos de su contrato anterior. Si se vuelve a «Verificar» con la misma persona no pisa lo ya corregido; si es otra, no queda nada de la anterior.
  const rellenar = (previo, dni) => {
    if (renov) return; const de = c.copiadoDe;
    if (previo) { if (de && de.codigo === previo.de.codigo && mismoDoc(de.para, dni)) return; setC(x => ({ ...x, ...COND_VACIO, ...previo.c, copiadoDe: previo.de })); if (de || Object.keys(previo.docs).length) setDocs(previo.docs); }
    else if (de) { setC(x => { const y = { ...x, ...COND_VACIO }; delete y.copiadoDe; return y; }); setDocs({}); }
  };
  const validar = () => {
    if (c.nombre.trim().split(/\s+/).length < 2) return 'Escriba el nombre completo del conductor.';
    if (!docValido(tipoDocDe(c), c.dni)) return docError(tipoDocDe(c));
    const otra = ctEnOtraUnidad(todos, v.placa, c.dni) || (c.copiadoDe && ctEnOtraUnidad(todos, v.placa, c.copiadoDe.doc)); if (otra) return otraUnidadTxt(otra, tipoDocDe(c));
    const ocupa = ctDeOtroConductor(todos, v.placa, c.dni); if (ocupa) return otroConductorTxt(ocupa);
    if (!c.domicilio.trim()) return 'Falta el domicilio.';
    if (!c.cel || telError(c.cel)) return telError(c.cel) || 'Falta el celular.';
    if (c.ref && telError(c.ref)) return 'Celular de referencia: ' + telError(c.ref);
    if (!(Number(c.renta) > 0)) return 'Indique la renta diaria.';
    if (c.garantia === '' || !(Number(c.garantia) >= 0)) return 'Indique la garantía (0 si no hay).';
    if (c.garPrev && Number(c.garantia) > 0 && !c.garComp) return 'Responda si el conductor ya completó su garantía.';
    if (c.garPrev && c.garComp === 'no' && Number(c.garantia) > 0 && (c.garEntrega == null || c.garEntrega === '' || Number(c.garEntrega) >= Number(c.garantia))) return 'Marcó que todavía le falta garantía: escriba cuánto tiene entregado hasta hoy, o marque «Sí, está completa».';
    if (c.garEntrega != null && c.garEntrega !== '' && !(Number(c.garEntrega) >= 0 && Number(c.garEntrega) <= Math.max(0, (Number(c.garantia) || 0) - (c.garAnt ? Math.min(c.garAnt.monto, Number(c.garantia) || 0) : 0)))) return 'Indique bien cuánto entrega hoy de la garantía: no puede ser más de lo que falta.';
    if (!(Number(c.plazo) > 0)) return 'Indique el plazo.';
    if (!c.inicio) return 'Indique la fecha de inicio.';
    if (!String(c.horario).trim()) return 'Indique el horario de inspección.';
    const faltaDoc = faltaDocCond(docs); if (faltaDoc) return faltaDoc;
    if (!c.libre) return 'Elija el día libre semanal del conductor.'; if (!c.nac) return 'Indique la fecha de nacimiento del conductor.'; // datos que usa Cobranzas (16 dic)
    if (!(c.nac < fechaISO(new Date()) && c.nac > '1930-01-01')) return 'Revise la fecha de nacimiento.';
    return '';
  };
  const guardarBorrador = async () => {
    const e = validar(); if (e) return setErr(e); setErr(''); setBusy('Guardando…');
    try {
      const sn = snap(); const fin = fechaISO(finDeContrato(sn.c));
      if (row) { const { data, error } = await sb.from('contratos').update({ datos: sn, inicio: sn.c.inicio, fin }).eq('id', row.id).select().single(); if (error) throw error; setRow(data); }
      else {
        const pref = `CTR-${v.placa}-${sn.c.inicio.replace(/-/g, '')}`; const n = contratos.filter(x => x.codigo && x.codigo.startsWith(pref)).length + 1;
        const { data, error } = await sb.from('contratos').insert({ placa: v.placa, codigo: `${pref}-${String(n).padStart(2, '0')}`, estado: 'borrador', datos: sn, inicio: sn.c.inicio, fin, renueva: renov ? renov.codigo : null }).select().single(); if (error) throw error; setRow(data);
      }
      setPaso('arrendador');
    } catch (e) { setErr('No se pudo guardar. Revise su conexión e intente de nuevo.'); } finally { setBusy(''); }
  };
  const firmarArrendador = async (conGuardada) => {
    const img = conGuardada ? guardada.img : firmaA;
    if (!img) return setErr('Falta la firma.'); if (!nombreA.trim()) return setErr('Indique quién firma.'); setErr(''); setBusy('Guardando firma…');
    try {
      const t = textoContrato(row.datos); const h = await sha256Hex(t);
      const fa = { img, ...(conGuardada ? { guardada: { id: guardada.id, fecha: guardada.created_at, firmante: guardada.firmante } } : {}), nombre: nombreA.trim(), fecha: new Date().toISOString(), ua: navigator.userAgent, email: (await sb.auth.getUser()).data.user.email };
      const { data, error } = await sb.from('contratos').update({ texto: t, hash: h, firma_arrendador: fa }).eq('id', row.id).select().single(); if (error) throw error;
      setRow(data); setPaso('entregar');
      if (!conGuardada && guardarFirma && !guardada) {
        const a = row.datos.arr; const quien = nombreA.trim().split(' · ')[0].toUpperCase();
        const aut = `Yo, ${quien}, autorizo que esta firma se use como mi firma${a.tipo === 'persona' ? '' : `, en representación de ${a.nombre}`}, en los contratos de arrendamiento de sus unidades que se registren en esta aplicación.`;
        const r = await sb.from('firmas_dueno').insert({ doc: docLimpio(a.doc), dueno: a.nombre, firmante: quien, img, autoriza: aut });
        toast(r.error ? 'El contrato quedó firmado, pero no se pudo guardar la firma para después.' : `Firma de ${a.nombre} guardada para sus próximos contratos.`);
      }
    } catch (e) { setErr('No se pudo guardar la firma. Intente de nuevo.'); } finally { setBusy(''); }
  };
  // 17 dic 2026 (pedido de Jefferson, BRQ-040): mientras el conductor no firme, se puede volver a corregir los datos.
  // Se quita la firma del arrendador y el texto (el contrato sigue en borrador), y se anulan los enlaces enviados: hay que firmar y enviar otra vez.
  const [volver, setVolver] = useState(false);
  const corregirTrasFirma = async () => {
    if (!row || row.estado !== 'borrador') return; setErr(''); setBusy('Volviendo a los datos…');
    try {
      const ahora = new Date().toISOString(); const email = ((await sb.auth.getUser()).data.user || {}).email || '';
      const r1 = await sb.from('contrato_enlaces').update({ expira: ahora }).eq('contrato_id', row.id).eq('tipo', 'aceptar'); if (r1.error) throw r1.error;
      const hist = [...(row.datos.firmasAnuladas || []), { en: ahora, por: email, firmante: row.firma_arrendador ? row.firma_arrendador.nombre : '', hash: row.hash, motivo: 'Corregir datos antes de la firma del conductor' }];
      const { data, error } = await sb.from('contratos').update({ texto: null, hash: null, firma_arrendador: null, datos: { ...row.datos, firmasAnuladas: hist } }).eq('id', row.id).eq('estado', 'borrador').select().single(); if (error) throw error;
      setRow(data); setEnl(null); setRem(null); setLectura(null); setFirmaA(null); setDniConf(''); setAcepto(false); setVolver(false); setPaso('datos');
      toast('Corrija los datos. Luego se firma otra vez y se envía un enlace nuevo.');
    } catch (e) { setErr('No se pudo volver a los datos. Revise su conexión e intente de nuevo.'); } finally { setBusy(''); }
  };
  const VolverDatos = ({ oscuro }) => !row || row.estado !== 'borrador' ? null : volver
    ? <div className={`rounded-xl border-2 p-3 text-sm space-y-2 text-left ${oscuro ? 'border-amber-400 bg-zinc-900 text-amber-100' : 'border-amber-400 bg-amber-50 text-amber-950'}`}>
        <p><b>¿Corregir los datos del contrato?</b> Se quitará la firma del arrendador y el enlace que se envió al conductor dejará de servir. Después de corregir hay que firmar otra vez y enviarle un enlace nuevo.</p>
        <div className="flex gap-2"><Btn className="flex-1" onClick={corregirTrasFirma} disabled={!!busy}>Sí, corregir datos</Btn><Btn variant="ghost" className="flex-1" onClick={() => setVolver(false)}>Cancelar</Btn></div>
      </div>
    : <button type="button" onClick={() => setVolver(true)} className={`w-full min-h-[44px] text-sm font-semibold underline ${oscuro ? 'text-zinc-300' : 'text-slate-600'}`}>← Corregir datos del contrato (monto, garantía, fechas…)</button>;
  const firmarConductor = async () => {
    // Si aceptó en su celular, el DNI ya se confirmó allá (no se muestra la casilla aquí): se compara el DNI que escribió en el celular
    const docF = DOC_CORTO[tipoDocDe(row.datos.c)];
    if (!mismoDoc(remoto ? rem.dni : dniConf, row.datos.c.dni)) return setErr(remoto ? `El ${docF} que escribió en el celular no coincide con el del contrato. Envíele un enlace nuevo.` : `El ${docF} no coincide con el del contrato.`);
    if (!remoto && !acepto) return setErr('Debe marcar la casilla de aceptación.'); if (!remoto && !autHuella) return setErr('Debe marcar la autorización para registrar la huella.'); if (remoto && rem.hash && rem.hash !== row.hash) return setErr('El texto del contrato cambió después de que el conductor lo aceptó. Envíele un enlace nuevo.'); if (!huella) return setErr('Falta la huella dactilar.'); if (!firmaC && !firmaEnCel) return setErr('Falta la firma.');
    setErr(''); setBusy('Firmando…');
    try {
      // se vuelve a mirar en la base: el borrador pudo quedar abierto mientras firmaba en otra unidad
      const vig = await sb.from('contratos').select('placa, codigo, estado, inicio, datos').in('estado', ['firmado', 'terminado']); if (vig.error) throw vig.error;
      const cop = row.datos.c.copiadoDe; const otra = ctEnOtraUnidad(vig.data, v.placa, row.datos.c.dni) || (cop && ctEnOtraUnidad(vig.data, v.placa, cop.doc)); if (otra) return setErr(otraUnidadTxt(otra, tipoDocDe(row.datos.c)));
      const ocupa = ctDeOtroConductor(vig.data, v.placa, row.datos.c.dni); if (ocupa) return setErr(otroConductorTxt(ocupa));
      const h = await sha256Hex(row.texto); if (h !== row.hash) throw new Error('hash');
      const subidaPor = !firmaEnCel && firmaCEsc ? { por: ((await sb.auth.getUser()).data.user || {}).email || '', fecha: new Date().toISOString() } : null;
      const fc = { img: firmaEnCel ? null : firmaC, ...(firmaEnCel ? { firmaPendiente: 'checklist' } : {}), ...(subidaPor ? { firma_subida: subidaPor } : {}), huella, huella_modo: huellaModo, acepta: true, texto_acepta: TEXTO_ACEPTA, texto_huella: TEXTO_HUELLA, ...(remoto
        ? { dni: rem.dni, abierto: rem.abierto, fecha: rem.fecha, ua: firmaEnCel ? rem.ua : `${rem.ua} (aceptó en su celular) | ${navigator.userAgent} (firmó en este equipo)`, lugar: 'De forma presencial, en las oficinas del arrendador; leyó y aceptó el contrato desde su propio celular (enlace enviado por WhatsApp)', aceptoCelular: { enlace: enl.token.slice(0, 8), fecha: rem.fecha, ua: rem.ua, huellaRegistrada: new Date().toISOString() } }
        : { dni: dniConf, abierto, fecha: new Date().toISOString(), ua: navigator.userAgent, lugar: 'De forma presencial, en las oficinas del arrendador' }) };
      const { data, error } = await sb.from('contratos').update({ firma_arrendatario: fc, estado: 'firmado' }).eq('id', row.id).select().single(); if (error) throw error;
      setRow(data); setPaso('listo'); setBusy(firmaEnCel ? 'Guardando…' : 'Generando el PDF…');
      if (firmaEnCel) { const espera = { ...(data.drive || {}), espera: 'checklist' }; await sb.from('contratos').update({ drive: espera }).eq('id', data.id); setRow(x => ({ ...x, drive: espera })); }
      else try { const blob = await pdfContrato(data); const path = `${v.placa}/${data.codigo}.pdf`; const up = await sb.storage.from('contratos').upload(path, blob, { contentType: 'application/pdf', upsert: false }); if (up.error) throw up.error; const r2 = await sb.from('contratos').update({ pdf_path: path }).eq('id', data.id).select().single(); if (r2.data) setRow(r2.data);
        if (data.datos.c.nombre !== String(v.conductor || '').toUpperCase()) {
          // conductor nuevo: el contrato va a Drive junto con la checklist de entrega, en un solo PDF
          const espera = { ...(data.drive || {}), espera: 'checklist' }; await sb.from('contratos').update({ drive: espera }).eq('id', data.id); setRow(x => ({ ...x, drive: espera }));
        } else { setBusy('Guardando en Google Drive…'); try { const dr = await subirDrive('contrato', { id: data.id }); setRow(x => ({ ...x, drive: dr.drive })); } catch (e) { setRow(x => ({ ...x, driveError: e.message })); } } } catch (e) { toast('El contrato quedó firmado, pero el PDF no se generó. Use "Generar PDF".'); }
      const cc = data.datos.c; const patch = {};
      if (cc.nombre !== String(v.conductor || '').toUpperCase()) patch.conductor = cc.nombre;
      if (cc.cel && cc.cel !== v.telefono) patch.telefono = cc.cel;
      if (Number(cc.dia) !== v.diaRevision) patch.diaRevision = Number(cc.dia);
      if (Object.keys(patch).length) api.editVehicle(v.placa, { conductor: v.conductor, ...patch }, `Datos actualizados por el contrato ${data.codigo}`, undefined,
        patch.conductor ? { actaPendiente: { contrato: data.codigo, conductor: cc.nombre, telefono: cc.cel || '', conductorAnterior: v.conductor || '', ...(firmaEnCel ? { firmaEnChecklist: true } : {}) } } : undefined);
      setNuevoCond(!!patch.conductor);
    } catch (e) { setErr(e.message === 'hash' ? 'El texto del contrato cambió desde que firmó el arrendador. No se puede firmar.' : 'No se pudo completar la firma. Revise la conexión e intente de nuevo.'); } finally { setBusy(''); }
  };
  const cerrar = () => { if ((paso === 'arrendador' && firmaA) || (paso === 'conductor' && (firmaC || huella))) { if (!window.confirm('¿Salir? Se perderá la firma que aún no guardó. El borrador queda guardado.')) return; } onClose(); };
  const finTxt = (() => { try { return fLargaMay(finDeContrato(c)); } catch (e) { return '—'; } })();
  const titulo = renov ? `Renovar contrato · ${v.placa}` : `Nuevo contrato · ${v.placa}`;
  const arriba = useRef(null); // cada paso empieza desde arriba (si no, no se ve el aviso de que se copiaron los datos)
  useEffect(() => { const z = arriba.current && arriba.current.closest('.overflow-y-auto'); if (z) z.scrollTop = 0; }, [paso]);
  const PASOS_F = [['verificar', 'Verificar'], ['datos', 'Datos'], ['arrendador', 'Firma Pajor'], ['conductor', 'Firma conductor'], ['listo', 'Listo']];
  const idx = { verificar: 0, datos: 1, arrendador: 2, entregar: 3, conductor: 3, listo: 4, cargando: 1 }[paso];
  return (
    <Pantalla titulo={titulo} sub={row ? row.codigo : 'Borrador nuevo'} onClose={cerrar}
      pie={busy ? <p className="text-center font-semibold py-3">{busy}</p> : err ? <p className="text-red-700 font-semibold text-center py-2">{err}</p> : null}>
      <ol ref={arriba} className="flex gap-1">{PASOS_F.map(([k, l], i) => <li key={k} className={`flex-1 text-center text-xs font-semibold py-2 rounded-lg ${i === idx ? 'bg-black text-[#ecc35e]' : i < idx ? 'bg-emerald-100 text-emerald-800' : 'bg-white text-slate-500 border border-slate-200'}`}>{i + 1}. {l}</li>)}</ol>
      {paso === 'cargando' && <p className="text-center text-slate-600 py-10">Cargando borrador…</p>}
      {(paso === 'verificar' || paso === 'arrendador') && <DocsUnidadAviso v={v} records={records} />}
      {paso === 'verificar' && <VerificarConductor placa={v.placa} dniIni={c.dni} tipoIni={tipoDocDe(c)} renov={renov} todos={todos} records={records} toast={toast} valor={verif}
        onSeguir={(vf, dni, tipo, previo) => { setVerif(vf); if ((dni && dni !== c.dni) || tipo !== tipoDocDe(c)) setC(x => ({ ...x, dni, tipoDoc: tipo })); rellenar(previo, dni); setErr(''); setPaso('datos'); }} />}
      {paso === 'datos' && <>
        {verif && <div className={`rounded-xl border-2 p-3 text-sm ${verif.licencia === 'Vigente' ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`}>Verificación: licencia <b>{verif.licencia}</b>{verif.categoria ? ' · ' + verif.categoria : ''}{verif.puntos !== '' && verif.puntos != null ? ` · ${verif.puntos} puntos` : ''} · papeletas impagas: <b>{verif.papeletas}</b> <button onClick={() => { setErr(''); setPaso('verificar'); }} className="underline text-[#a87a1c] font-semibold ml-1">cambiar</button></div>}
        {renov && <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3 text-sm text-emerald-900">Renovación de <b>{renov.codigo}</b>: se copiaron los datos del conductor y el nuevo plazo empieza el {fCorta(renov.fin + 'T12:00')}, cuando vence el anterior. Revise renta, garantía y plazo.</div>}
        {!renov && c.copiadoDe && <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-3 text-sm text-emerald-900" data-t="copiado"><b>Ya estuvo con nosotros:</b> se copiaron sus datos de {c.copiadoDe.codigo} ({c.copiadoDe.placa}). Confirme con el conductor su domicilio, celular y referencia. <button type="button" onClick={() => rellenar(null)} className="underline font-semibold">Empezar en blanco</button>{!mismoDoc(c.dni, c.copiadoDe.para) && <p className="mt-2 font-semibold text-red-700">Cambió el número de documento: revise que los datos y las fotos sean de la misma persona.</p>}</div>}
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <h3 className="font-display font-extrabold">Arrendatario (conductor)</h3>
          <Field label="Nombre completo"><input value={c.nombre} onChange={set('nombre')} className={inputCls + ' uppercase'} autoComplete="off" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tipo de documento"><TipoDocSelect value={tipoDocDe(c)} onChange={t => setC({ ...c, tipoDoc: t, dni: limpiarDoc(t, c.dni) })} /></Field>
            <Field label={'N.º de ' + DOC_CORTO[tipoDocDe(c)]}><input inputMode={tipoDocDe(c) === 'dni' ? 'numeric' : 'text'} value={c.dni} onChange={e => setC({ ...c, dni: limpiarDoc(tipoDocDe(c), e.target.value) })} className={inputCls + ' uppercase'} /></Field>
            <Field label="Estado civil"><select value={c.civil} onChange={set('civil')} className={inputCls}>{['soltero', 'casado', 'conviviente', 'divorciado', 'viudo'].map(x => <option key={x}>{x}</option>)}</select></Field>
          </div>
          <Field label="Domicilio"><input value={c.domicilio} onChange={set('domicilio')} className={inputCls + ' uppercase'} /></Field>
          <Field label="Celular"><PhoneInput value={c.cel} onChange={t => setC(x => ({ ...x, cel: t }))} /></Field>
          <Field label="Celular de referencia"><PhoneInput value={c.ref} onChange={t => setC(x => ({ ...x, ref: t }))} /></Field>
          <Field label="Referencia (parentesco y nombre)"><input value={c.refRel} onChange={set('refRel')} className={inputCls} placeholder="hermano Luis" /></Field>
        </section>
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <h3 className="font-display font-extrabold">{tipoDocDe(c) === 'dni' ? 'DNI' : DOC_CORTO[tipoDocDe(c)]} y licencia del conductor</h3>
          <p className="text-sm text-slate-600">Fotos o escaneos legibles. Van como anexos del contrato (una hoja para el DNI y otra para la licencia) y se guardan con él en Google Drive.{renov && renov.datos && renov.datos.docs ? ' Se copiaron las del contrato anterior; cámbielas si renovó algún documento.' : ''}</p>
          {!renov && c.copiadoDe && <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-950" data-t="fotos-copiadas">{c.copiadoDe.fotos ? <>{c.copiadoDe.fotos === 'todo' ? 'Se copiaron las fotos' : 'Se copió solo la licencia'} de {c.copiadoDe.fotosDe}, del <b>{fCorta(c.copiadoDe.fotosFecha + 'T12:00')}</b>. Compruebe que la licencia siga vigente y cambie lo que haya renovado.</> : 'Sus contratos anteriores no tienen estas fotos en la página: súbalas ahora.'}</p>}
          <DocsConductor docs={docs} setDocs={setDocs} placa={v.placa} dni={c.dni} toast={toast} />
        </section>
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <h3 className="font-display font-extrabold">Condiciones</h3>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Renta diaria (S/)"><input inputMode="decimal" value={c.renta} onChange={e => setC({ ...c, renta: e.target.value.replace(/[^\d]/g, '') })} className={inputCls} /></Field>
            <div className="col-span-2 grid grid-cols-2 gap-3" data-t="gar-entrega">
              {c.garAnt && Number(c.garantia) > 0 && <p className="col-span-2 text-sm rounded-lg bg-amber-50 border border-amber-300 text-amber-950 p-2">Este conductor tiene <b>{soles(c.garAnt.monto)}</b> de garantía por devolver (de {c.garAnt.placa}). Se toma para este contrato: {garUsa < c.garAnt.monto ? <>se usan {soles(garUsa)} y {soles(c.garAnt.monto - garUsa)} siguen por devolver.</> : <>solo debe completar <b>{soles(garFalta)}</b>.</>}</p>}
              {c.garPrev && Number(c.garantia) > 0 && <div className="col-span-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 p-2 space-y-2" data-t="gar-renovar">
                <p className="text-sm">Al firmar el contrato anterior entregó <b>{soles(c.garPrev.monto)}</b> de <b>{soles(c.garPrev.total)}</b> de garantía. <b>¿Ya la completó?</b></p>
                <div className="grid grid-cols-2 gap-2">{[[true, 'Sí, está completa'], [false, 'Todavía le falta']].map(([k, l]) => <button key={l} type="button" aria-pressed={c.garComp === (k ? 'si' : 'no')} onClick={() => responderGar(k)} className={`min-h-[44px] rounded-lg border-2 px-2 text-sm font-semibold ${c.garComp === (k ? 'si' : 'no') ? 'bg-black text-[#ecc35e] border-black' : 'bg-white text-slate-900 border-slate-300'}`}>{l}</button>)}</div>
              </div>}
              <Field label={esRenov ? 'Garantía que ya tiene entregada (S/) · va en el contrato' : c.garAnt ? 'Garantía que entrega hoy (S/)' : 'Garantía que entrega hoy (S/) · va en el contrato'} hint={esRenov ? 'Vacío = la garantía está completa.' : c.garAnt && garUsa > 0 ? `En el contrato irá ${soles(garImpresa(c))}: ${soles(garUsa)} de su contrato anterior + lo que entrega hoy.` : 'Vacío = entrega la garantía completa.'}><input inputMode="decimal" value={c.garEntrega == null ? '' : c.garEntrega} placeholder={String(garFalta)} disabled={!(Number(c.garantia) > 0)} onChange={e => setC({ ...c, garEntrega: e.target.value.replace(/[^\d.]/g, '') })} className={inputCls + ' disabled:bg-slate-100'} /></Field>
              <Field label="Garantía completa acordada (S/)"><input inputMode="decimal" value={c.garantia} onChange={e => setC({ ...c, garantia: e.target.value.replace(/[^\d]/g, '') })} className={inputCls} /></Field>
              {Number(c.garantia) > 0 && c.garEntrega != null && c.garEntrega !== '' && Number(c.garEntrega) < garFalta && <p className="col-span-2 text-sm font-semibold text-amber-800">Faltan {soles(garFalta - Number(c.garEntrega))}: {esRenov ? 'esa deuda sigue en Cobranzas desde su contrato anterior; no se cobra dos veces.' : 'pasará a Cobranzas como deuda extra "Garantía por completar".'}</p>}
              {renov && renov.datos && Number(c.garantia) > (Number(renov.datos.c.garantia) || 0) && <p className="col-span-2 text-sm font-semibold text-amber-800">La garantía acordada sube de {soles(Number(renov.datos.c.garantia) || 0)} a {soles(Number(c.garantia))}. Cobranzas no cobra sola esa diferencia: anótela allá.</p>}
            </div>
            <Field label="Día libre semanal (para Cobranzas)"><select value={c.libre || ''} onChange={e => setC({ ...c, libre: e.target.value })} className={inputCls}><option value="">Elija…</option><option value="dom">Domingo</option><option value="sab">Sábado</option></select></Field>
            <Field label="Fecha de nacimiento del conductor"><input type="date" value={c.nac || ''} max={fechaISO(new Date())} onChange={e => setC({ ...c, nac: e.target.value })} className={inputCls} /></Field>
            <Field label="Plazo"><input inputMode="numeric" value={c.plazo} disabled={conCorte(c)} onChange={e => setC({ ...c, plazo: e.target.value.replace(/\D/g, '').slice(0, 4) })} className={inputCls + (conCorte(c) ? ' bg-slate-100 text-slate-500' : '')} /></Field>
            <Field label="En"><select value={c.unidad} onChange={set('unidad')} className={inputCls}><option value="meses">Meses</option><option value="dias">Días</option></select></Field>
            <Field label="Fecha de inicio (firma)"><input type="date" value={c.inicio} onChange={set('inicio')} className={inputCls} /></Field>
            <Field label="Día de inspección"><select value={c.dia} onChange={set('dia')} className={inputCls}>{DIAS_SEM.map((x, i) => <option key={i} value={i}>{x}</option>)}</select></Field>
          </div>
          {renov && diaFicha != null && diaAntes != null && diaAntes !== diaFicha && <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-950" data-t="dia-renovar">Día de inspección: se puso <b>{DIAS_SEM[diaFicha]}</b>, el de la ficha. El contrato anterior decía {DIAS_SEM[diaAntes]}. Cámbielo si no es correcto.</p>}
          {c.unidad !== 'dias' && cortes && (corteSug
            ? <label className={`flex items-start gap-3 rounded-xl border-2 p-3 cursor-pointer ${conCorte(c) ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200'}`}><input type="checkbox" className="w-5 h-5 mt-0.5" checked={c.usarCorte !== false} onChange={e => setC({ ...c, usarCorte: e.target.checked })} />
                <span className="text-sm"><b>Terminar en la fecha de corte: {fCorta(corteSug + 'T12:00')}</b><br />{c.usarCorte !== false ? <>Plazo: {plazoCorteTxt(c.inicio, corteSug)}. Así lo dirá el contrato.</> : <>Desmarcado: el contrato usa el plazo escrito arriba (solo para casos especiales).</>}</span></label>
            : <p className="text-sm rounded-lg bg-amber-50 border border-amber-300 p-2 text-amber-900">{cortes.falla ? 'No se pudieron cargar las fechas de corte (revise la conexión): se usa el plazo escrito.' : 'No hay una fecha de corte al menos 1 mes después del inicio. Se usa el plazo escrito. Puede agregarla en Más → Fechas de corte.'}</p>)}
          <Field label="Horario de inspección"><input value={c.horario} onChange={set('horario')} className={inputCls} /></Field>
          <p className="text-sm text-slate-600">Vence el <b>{finTxt}</b>{Number(c.renta) > 0 ? <> · penalidades S/ {Number(c.renta) * 3} y S/ {Number(c.renta) * 2}</> : null} · KM al entregar: {fmt(v.kmActual)}</p>
        </section>
        <details className="bg-white rounded-2xl border-2 border-slate-200 p-3"><summary className="font-semibold cursor-pointer min-h-[40px] flex items-center">Ver el contrato completo con estos datos</summary><div className="mt-2"><TextoContrato texto={texto} /></div></details>
        <Btn className="w-full text-lg" onClick={guardarBorrador} disabled={!!busy}>Siguiente: firma de {f.arr.nombre || 'Pajor'} →</Btn>
      </>}
      {paso === 'arrendador' && row && <>
        <p className="text-slate-700">Firma quien representa al arrendador. Al firmar, el texto del contrato queda fijo: ya no se puede cambiar.</p>
        <TextoContrato texto={texto} alto="40vh" />
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
          <Field label="Nombre de quien firma"><input value={nombreA} onChange={e => setNombreA(e.target.value)} className={inputCls} /></Field>
          {guardada && !aMano ? <div className="space-y-2">
            <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3 flex items-center gap-3"><img src={guardada.img} alt="Firma guardada" className="h-16 bg-white rounded border" /><p className="text-sm text-emerald-900">Firma guardada de <b>{guardada.firmante}</b> ({fCorta(guardada.created_at)}). Se usará en este contrato.</p></div>
            <button type="button" onClick={() => setAMano(true)} className="text-sm underline text-slate-600 min-h-[40px]">Firmar a mano esta vez</button>
          </div> : <><FirmaPad onChange={setFirmaA} titulo={`Firma del arrendador: ${nombreA || ''}`} />
            {!guardada && tablaFirmas && docLimpio(row.datos.arr.doc) && <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={guardarFirma} onChange={e => setGuardarFirma(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span className="text-sm"><b>Dueño nuevo.</b> Guardar esta firma para los próximos contratos de {row.datos.arr.nombre}. Quien firma autoriza que su firma se use en los contratos de las unidades de este dueño.</span></label>}</>}
        </section>
        <div className="flex gap-2"><Btn variant="ghost" onClick={() => setPaso('datos')}>← Corregir datos</Btn>{guardada && !aMano
          ? <Btn className="flex-1" onClick={() => firmarArrendador(true)} disabled={!!busy}>Firmar con la firma guardada</Btn>
          : <Btn className="flex-1" onClick={() => firmarArrendador(false)} disabled={!!busy || !firmaA}>Firmar como arrendador</Btn>}</div>
      </>}
      {paso === 'entregar' && <div className="bg-black text-white rounded-2xl p-6 text-center space-y-4">
        <Check className="w-12 h-12 text-emerald-400 mx-auto" />
        <p className="font-display font-extrabold text-xl">Firma del arrendador guardada</p>
        <p className="text-zinc-300">Ahora <b className="text-white">{row && row.datos.c.nombre}</b> debe leer y aceptar su contrato. Lo ideal es que lo haga <b className="text-white">en su propio celular</b>.</p>
        {row && row.datos.c.cel ? <Btn className="w-full text-lg" onClick={() => enviarEnlace()} disabled={!!busy}><Smartphone className="w-5 h-5" />Enviar a su celular por WhatsApp</Btn> : <p className="text-amber-300 text-sm">El contrato no tiene celular: corrija los datos para enviarle el enlace.</p>}
        {row && row.datos.c.cel && <p className="text-xs text-zinc-400">Se enviará a {row.datos.c.cel}. El enlace vence en 24 horas y sirve una sola vez.</p>}
        <button type="button" onClick={() => { setLectura('aqui'); setPaso('conductor'); }} className="w-full min-h-[48px] rounded-xl border-2 border-zinc-600 text-zinc-200 font-semibold">Si no tiene celular con WhatsApp: leer aquí, en este equipo</button>
        <VolverDatos oscuro />
        {err && <p className="text-red-300 font-semibold">{err}</p>}
      </div>}
      {paso === 'conductor' && row && lectura === 'celular' && !rem && <div className="space-y-3">
        <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 text-center space-y-2">
          <Smartphone className="w-12 h-12 text-[#a87a1c] mx-auto" />
          <p className="font-display font-extrabold text-xl">Esperando a {row.datos.c.nombre.split(' ')[0]}…</p>
          <p className="text-slate-700">Debe abrir el enlace en su celular, leer el contrato, escribir su número de documento y marcar las 2 casillas. Esta pantalla se actualiza sola.</p>
          {enl && <p className="text-xs text-slate-500">Enviado a {row.datos.c.cel} · vence el {new Date(enl.expira).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Lima' })}</p>}
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          <Btn variant="ghost" onClick={() => enviarEnlace()}><Smartphone className="w-5 h-5" />Volver a enviar por WhatsApp</Btn>
          <Btn variant="ghost" onClick={async () => toast((await copiar(enl ? enl.url : '')) ? 'Enlace copiado' : 'No se pudo copiar')}><Copy className="w-5 h-5" />Copiar el enlace</Btn>
          <Btn variant="ghost" onClick={() => enviarEnlace(true)}><RefreshCw className="w-5 h-5" />Enviar un enlace nuevo</Btn>
          <Btn variant="ghost" onClick={() => setLectura('aqui')}>Mejor leerlo aquí, en este equipo</Btn>
        </div>
        <VolverDatos />
        {err && <p className="text-red-700 font-semibold">{err}</p>}
      </div>}
      {paso === 'conductor' && row && (lectura !== 'celular' || rem) && <>
        {remoto ? <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex gap-3 items-start"><Check className="w-8 h-8 text-emerald-600 shrink-0" /><div><p className="font-display font-extrabold text-lg">{row.datos.c.nombre.split(' ')[0]} aceptó el contrato desde su celular</p><p className="text-sm text-slate-700">{new Date(rem.fecha).toLocaleString('es-PE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Lima' })} · DNI confirmado · marcó la aceptación y la autorización de huella. Ahora registre su huella{firmaEnCel ? '' : ' y su firma'}.</p></div></div>
        : <><p className="font-display font-extrabold text-lg">Hola {row.datos.c.nombre.split(' ')[0]}, lea su contrato completo:</p>
        <TextoContrato texto={row.texto} alto="45vh" /></>}
        <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-4">
          {!remoto && <><Field label={`Escriba su ${DOC_CORTO[tipoDocDe(row.datos.c)]} para confirmar`}><input inputMode={tipoDocDe(row.datos.c) === 'dni' ? 'numeric' : 'text'} value={dniConf} onChange={e => setDniConf(limpiarDoc(tipoDocDe(row.datos.c), e.target.value))} className={inputCls + ' uppercase'} placeholder={tipoDocDe(row.datos.c) === 'dni' ? '8 dígitos' : 'Letras y números'} autoComplete="off" /></Field>
          {dniConf.length >= String(row.datos.c.dni).length && !mismoDoc(dniConf, row.datos.c.dni) && <p className="text-red-700 font-semibold -mt-2">El {DOC_CORTO[tipoDocDe(row.datos.c)]} no coincide con el del contrato.</p>}
          <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={acepto} onChange={e => setAcepto(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span>He leído íntegramente el contrato y <b>acepto sus términos y condiciones</b>. Reconozco que mi firma electrónica tiene la misma validez que mi firma manuscrita.</span></label>
          <label className="flex gap-3 items-start p-3 rounded-xl border-2 border-slate-300 cursor-pointer"><input type="checkbox" checked={autHuella} onChange={e => setAutHuella(e.target.checked)} className="w-6 h-6 mt-0.5 shrink-0 accent-[#c9962b]" /><span><b>Autorizo de forma expresa</b> el registro de mi huella dactilar, con la única finalidad de identificarme y acreditar mi firma en este contrato y sus anexos.</span></label></>}
          <div className="space-y-2"><LectorHuella onCaptura={u => { setHuella(u); setHuellaModo('lector'); }} /><PhotoInput label={ES_WINDOWS ? 'O, sin lector: suba el escaneo o una foto de cerca de la huella del índice derecho' : 'Huella dactilar (índice derecho): suba el escaneo o una foto de cerca'} value={huella} onChange={u => { setHuella(u); setHuellaModo('foto'); }} /></div>
          {esNuevoCond && <div className="space-y-2"><span className="block text-sm font-semibold text-slate-700">¿Dónde firma el conductor?</span>
            <div className="grid sm:grid-cols-2 gap-2">{[['celular', 'En el celular, al final del checklist', 'Su firma del checklist se pone en el contrato'], ['aqui', 'Aquí, en este equipo', 'Firma ahora en el recuadro']].map(([k, t, d]) => <button key={k} type="button" onClick={() => setFirmaDonde(k)} className={`text-left rounded-xl border-2 p-3 min-h-[64px] ${firmaDonde === k ? 'border-black bg-black text-white' : 'border-slate-300 bg-white'}`}><span className="block font-semibold">{t}</span><span className={`block text-xs ${firmaDonde === k ? 'text-zinc-300' : 'text-slate-500'}`}>{d}</span></button>)}</div></div>}
          {firmaEnCel ? <p className="text-sm rounded-xl bg-amber-50 border-2 border-amber-300 p-3">El conductor firmará en el celular, al final del checklist de entrega. Esa firma se colocará en su espacio del contrato, y recién entonces el contrato completo (con anexos, checklist y constancia) se guardará en Google Drive.</p>
            : <div className="space-y-2"><span className="block text-sm font-semibold text-slate-700">Su firma</span>
              <div className="grid grid-cols-2 gap-2">{[[false, 'Firmar en pantalla'], [true, 'Subir firma escaneada']].map(([k, l]) => <button key={l} type="button" aria-pressed={firmaCEsc === k} onClick={() => { if (firmaCEsc !== k) { setFirmaCEsc(k); setFirmaC(null); } }} className={`min-h-[44px] rounded-xl border-2 px-2 text-sm font-semibold ${firmaCEsc === k ? 'bg-black text-[#ecc35e] border-black' : 'bg-white border-slate-300'}`}>{l}</button>)}</div>
              {firmaCEsc ? <><FirmaEscaneada onChange={setFirmaC} /><p className="text-xs text-slate-600">La firma escaneada se pondrá sola en el checklist de entrega de esta unidad. El contrato registrará que fue subida, por quién y cuándo.</p></> : <FirmaPad onChange={setFirmaC} titulo={`Firma de ${row.datos.c.nombre}`} />}</div>}
        </section>
        <Btn className="w-full text-lg" onClick={firmarConductor} disabled={!!busy || (!remoto && (!mismoDoc(dniConf, row.datos.c.dni) || !acepto || !autHuella)) || !huella || (!firmaC && !firmaEnCel)}>{firmaEnCel ? 'Aceptar contrato y continuar en el celular' : 'Firmar contrato'}</Btn>
        <VolverDatos />
      </>}
      {paso === 'listo' && row && <div className="space-y-4">
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 text-center"><Check className="w-12 h-12 text-emerald-600 mx-auto" /><p className="font-display font-extrabold text-xl mt-2">{row.firma_arrendatario && row.firma_arrendatario.firmaPendiente && !row.firma_arrendatario.img ? 'Contrato aceptado' : 'Contrato firmado'}</p><p className="text-slate-700">{row.codigo} · {row.datos.c.nombre}</p><p className="text-sm text-slate-600 mt-1">Vigente del {fCorta(row.inicio + 'T12:00')} al {fCorta(row.fin + 'T12:00')}</p></div>
        {row.pdf_path ? <Btn className="w-full" onClick={() => verArchivoContrato(row.pdf_path, toast)}><FileText className="w-5 h-5" />Ver PDF firmado</Btn> : !busy && !(row.firma_arrendatario && row.firma_arrendatario.firmaPendiente) && <p className="text-center text-sm text-slate-600">El PDF se puede generar desde la pestaña Contrato.</p>}
        {row.drive && row.drive.espera && !row.drive.url ? <p className="text-center text-sm text-slate-700">Se guardará en Google Drive <b>junto con la checklist de entrega</b>, en un solo PDF: contrato + DNI y licencia + checklist + constancia.{row.firma_arrendatario && row.firma_arrendatario.firmaPendiente ? ' La firma del conductor se toma del checklist.' : ''}</p> : row.drive && row.drive.url ? <a href={row.drive.url} target="_blank" rel="noopener" className="block text-center font-semibold text-emerald-700 underline min-h-[44px] py-2">✓ Guardado en Google Drive · abrir</a> : row.driveError ? <p className="text-center text-sm text-amber-800">No se guardó en Drive ({row.driveError}). Puede reintentar desde la pestaña Contrato con "Subir a Drive".</p> : null}
        {nuevoCond && (() => { const ent = (records || []).filter(r => r.tipo === 'entrega' && !r.anulado && r.modo !== 'devolucion' && r.contrato === row.codigo).pop(); const listo = ent && entregaCompleta(ent); return listo
          ? <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4 text-center"><p className="font-display font-extrabold text-xl text-emerald-800">✓ Vehículo entregado</p><p className="text-sm text-slate-700">{v.placa} a {row.datos.c.nombre} · checklist y video completos.</p></div>
          : <div className="rounded-2xl border-2 border-[#c9962b] bg-[#fbf6e9] p-4 space-y-3">
            <p className="font-semibold">Falta: checklist{row.firma_arrendatario && row.firma_arrendatario.firmaPendiente ? ', firma del conductor' : ''} y video, junto al vehículo</p>
            <p className="text-sm font-semibold flex flex-wrap gap-x-4"><span className="text-emerald-700">✓ Contrato</span><span className={ent ? 'text-emerald-700' : 'text-slate-500'}>{ent ? '✓' : '○'} Checklist</span><span className="text-slate-500">○ Video</span></p>
            <p className="text-sm text-slate-700"><b>En el celular:</b> Inicio → <b>Entregas en curso</b> → {v.placa} → Continuar. Esta pantalla se actualiza sola y avisará cuando el vehículo quede entregado. Puede cerrarla sin problema: el avance queda guardado.</p>
            {onActa && <Btn variant="ghost" className="w-full" onClick={onActa}><ArrowLeftRight className="w-5 h-5" />Hacer el checklist en este equipo</Btn>}
          </div>; })()}
        {row.pdf_path && !(row.drive && row.drive.espera) && row.datos.c.cel && <Btn variant="ghost" className="w-full" onClick={() => enviarCopiaConductor(row, toast)}><Smartphone className="w-5 h-5" />Enviar su copia firmada por WhatsApp</Btn>}
        {nuevoCond ? <Btn className="w-full text-lg" onClick={onClose}><ArrowLeftRight className="w-5 h-5" />Continuar en el celular</Btn> : <Btn variant="ghost" className="w-full" onClick={onClose}>Terminar</Btn>}
      </div>}
    </Pantalla>
  );
}

function EditForm({ v, onClose, onSave, onDelete, onCorregirPlaca, ctPlaca, recargarContratos, toast }) {
  // 16 dic (decidido por Jefferson): con contrato vigente, el conductor y su celular vienen del contrato (no se escriben a mano)
  // y la renta diaria se cambia aquí, con fecha "desde": se guarda aparte del contrato firmado (fila ctr: de cobranzas, tarifas) y Cobranzas la toma sola.
  const rentaHoy = ctPlaca ? rentaVigente(ctPlaca, fechaISO(new Date())) : null;
  const [celNuevo, setCelNuevo] = useState(null); /* null = no se cambia el celular */ const [rNueva, setRNueva] = useState(''); const [rDesde, setRDesde] = useState(fechaISO(new Date())); const [rMotivo, setRMotivo] = useState('');
  const [f, setF] = useState({ marca: v.marca, modelo: v.modelo, anio: String(v.anio || ''), color: v.color || '', propietario: v.propietario || '', tarjeta: v.tarjeta || '', conductor: v.conductor, telefono: v.telefono || '', diaRevision: v.diaRevision == null ? '' : String(v.diaRevision), uso: v.uso || 'particular', km: String(v.kmActual), ...Object.fromEntries(DOC_KEYS.map(k => [k, (v.docs || {})[k] || ''])), rtManual: esFechaISO((v.docs || {}).citv), rtPaso: '' });
  const [comps, setComps] = useState(Object.entries(v.componentes || {}).map(([key, c]) => ({ key, nombre: c.nombre, frecuencia: c.frecuencia ? String(c.frecuencia) : '', tN: c.tiempo && c.tiempo.n ? String(c.tiempo.n) : '', tU: c.tiempo && c.tiempo.u ? c.tiempo.u : 'meses', ultimoKm: String(c.ultimoKm), ultimaFecha: c.ultimaFecha })));
  const [motivo, setMotivo] = useState(''); const [err, setErr] = useState(''); const [del, setDel] = useState(false); const [corPlaca, setCorPlaca] = useState(false); const [motivoDocs, setMotivoDocs] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const docsAtras = docsRetrocedidos(v.docs, f);
  const setC = (i, k, val) => setComps(comps.map((c, j) => j === i ? { ...c, [k]: k === 'tU' ? val : val.replace(/\D/g, '') } : c));
  const kmN = Number(f.km); const kmCambio = f.km !== String(v.kmActual);
  const submit = async () => {
    if (!f.marca.trim() || !f.modelo.trim()) return setErr('Marca y modelo son obligatorios.');
    const rN = Number(rNueva); const cambiaRenta = !!ctPlaca && rNueva !== '' && rN !== rentaHoy;
    const cambiaCel = !!ctPlaca && celNuevo != null && celNuevo.trim() !== (v.telefono || '');
    if (cambiaCel && (telError(celNuevo) || !celNuevo.trim())) return setErr(telError(celNuevo) || 'Escriba el celular nuevo.');
    if (cambiaRenta) {
      if (!(rN > 0)) return setErr('Escriba la renta diaria nueva (en soles).');
      if (!rDesde || rDesde < ctPlaca.inicio) return setErr(`La renta nueva debe empezar desde el ${fCorta(ctPlaca.inicio + 'T12:00')} (inicio del contrato) o después.`);
      if (rMotivo.trim().length < 3) return setErr('Indique el motivo del cambio de renta.');
    }
    if (f.km === '' || isNaN(kmN)) return setErr('KM inválido.');
    if (kmCambio && !motivo.trim()) return setErr('Indique el motivo de la corrección de KM.');
    if (telError(f.telefono)) return setErr(telError(f.telefono));
    if (docsAtras.length && motivoDocs.trim().length < 3) return setErr('Indique el motivo de la corrección de fechas de documentos.');
    if (comps.some(c => (!(Number(c.frecuencia) > 0) && !(Number(c.tN) > 0)) || c.ultimoKm === '')) return setErr('Cada componente necesita una frecuencia en km o en tiempo, y su último KM.');
    const componentes = Object.fromEntries(comps.map(c => { const o = v.componentes[c.key]; const cambioKm = Number(c.ultimoKm) !== o.ultimoKm; return [c.key, { nombre: c.nombre, frecuencia: Number(c.frecuencia) || 0, ...(Number(c.tN) > 0 ? { tiempo: { n: Number(c.tN), u: c.tU } } : {}), ultimoKm: Number(c.ultimoKm), ultimaFecha: cambioKm ? new Date().toISOString() : c.ultimaFecha }]; }));
    if (rtNoAplica(f.anio, f.uso) && f.rtManual && !esFechaISO(f.citv)) return setErr('Revisión técnica: escriba cuándo vence (o cuándo la pasó), o marque «No aplica».');
    const docs = Object.fromEntries(DOC_KEYS.map(k => [k, k === 'citv' ? citvFinal(f) : f[k]]));
    const patch = { uso: f.uso, marca: f.marca.trim(), modelo: f.modelo.trim(), anio: Number(f.anio) || '', color: f.color.trim(), propietario: f.propietario.trim(), tarjeta: f.tarjeta.trim(), conductor: f.conductor.trim(), telefono: f.telefono.trim(), diaRevision: f.diaRevision === '' ? '' : Number(f.diaRevision), kmActual: kmN, docs, componentes };
    const cambios = [];
    if (patch.conductor !== v.conductor) cambios.push(`Conductor: ${v.conductor} → ${patch.conductor}`);
    if (patch.telefono !== (v.telefono || '')) cambios.push('Celular actualizado');
    if (patch.propietario !== (v.propietario || '')) cambios.push(`Propietario: ${patch.propietario || 'sin dato'}`);
    if (patch.tarjeta !== (v.tarjeta || '')) cambios.push(`Tarjeta de propiedad: ${patch.tarjeta || 'sin dato'}`);
    if (String(patch.diaRevision) !== String(v.diaRevision ?? '')) cambios.push(`Día de revisión: ${patch.diaRevision === '' ? 'sin definir' : DIAS_SEM[patch.diaRevision]}`);
    if (f.uso !== (v.uso || 'particular')) cambios.push(`Uso: ${f.uso === 'servicio' ? 'servicio (taxi)' : 'particular'}`);
    if (kmCambio) cambios.push(`KM corregido: ${fmt(v.kmActual)} → ${fmt(kmN)} (${motivo.trim()})`);
    DOCS.forEach(([k, n]) => { const antes = (v.docs || {})[k] || ''; if (antes !== docs[k]) cambios.push(docs[k] === 'NA' ? `${n}: no aplica` : docsAtras.includes(k) ? `${n}: corregido, vencía ${antes} → vence ${docs[k] || 'sin fecha'}` : `${n}: vence ${docs[k] || 'sin fecha'}`); });
    if (docsAtras.length) cambios.push(`Motivo de la corrección de fechas: ${motivoDocs.trim()}`);
    comps.forEach(c => { const o = v.componentes[c.key]; if ((Number(c.frecuencia) || 0) !== (o.frecuencia || 0)) cambios.push(`${c.nombre}: cada ${fmt(c.frecuencia || 0)} km`); const tViejo = o.tiempo ? `${o.tiempo.n}${o.tiempo.u}` : ''; const tNuevo = Number(c.tN) > 0 ? `${Number(c.tN)}${c.tU}` : ''; if (tViejo !== tNuevo) cambios.push(`${c.nombre}: ${tNuevo ? 'o cada ' + tiempoTxt({ n: Number(c.tN), u: c.tU }) : 'sin control por tiempo'}`); if (Number(c.ultimoKm) !== o.ultimoKm) cambios.push(`${c.nombre}: último cambio a ${fmt(c.ultimoKm)} km`); });
    if (patch.marca !== v.marca || patch.modelo !== v.modelo || String(patch.anio) !== String(v.anio)) cambios.push(`Vehículo: ${patch.marca} ${patch.modelo} ${patch.anio}`);
    if (cambiaRenta || cambiaCel) {
      try {
        const email = (await sb.auth.getUser()).data.user.email;
        // Se guarda aparte (fila ctr:<id> de cobranzas): la base no deja cambiar un contrato firmado, y así debe ser.
        const idc = 'ctr:' + ctPlaca.id; const { data: fila, error: e1 } = await sb.from('cobranzas').select('datos').eq('id', idc).maybeSingle(); if (e1) throw e1;
        const p0 = (fila && fila.datos) || {}; const ahora = new Date().toISOString(); const datos = { ...p0, contrato: ctPlaca.codigo, placa: ctPlaca.placa };
        if (cambiaRenta) datos.tarifas = [...(p0.tarifas || []), { monto: rN, desde: rDesde, motivo: rMotivo.trim(), antes: rentaHoy, por: email, registrado: ahora }];
        if (cambiaCel) datos.celActual = { cel: celNuevo.trim(), antes: (p0.celActual && p0.celActual.cel) || (ctPlaca.datos && ctPlaca.datos.c && ctPlaca.datos.c.cel) || v.telefono || '', por: email, registrado: ahora, hist: [...((p0.celActual && p0.celActual.hist) || []), ...(p0.celActual ? [{ cel: p0.celActual.cel, por: p0.celActual.por, registrado: p0.celActual.registrado }] : [])] };
        const { error: e2 } = await sb.from('cobranzas').upsert({ id: idc, datos, por: email, actualizado: ahora }); if (e2) throw e2;
        if (cambiaRenta) cambios.push(`Renta diaria: ${soles(rentaHoy)} → ${soles(rN)} desde el ${fCorta(rDesde + 'T12:00')} (${rMotivo.trim()}) · contrato ${ctPlaca.codigo}`);
        if (cambiaCel) cambios.push(`Celular del conductor actualizado (contrato ${ctPlaca.codigo})`);
        recargarContratos && recargarContratos();
      } catch (e) { return setErr('No se pudo guardar (revise su conexión). No se guardó nada.'); }
    }
    if (ctPlaca) { patch.conductor = v.conductor; patch.telefono = cambiaCel ? celNuevo.trim() : (v.telefono || ''); }
    onSave(patch, cambios.join(' · '), kmCambio ? kmN : null);
  };
  return (
    <Sheet title={`Editar ${v.placa}`} onClose={onClose} icon={Settings2}>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Marca"><input value={f.marca} onChange={set('marca')} className={inputCls} /></Field>
        <Field label="Modelo"><input value={f.modelo} onChange={set('modelo')} className={inputCls} /></Field>
        <Field label="Año"><input inputMode="numeric" value={f.anio} onChange={set('anio')} className={inputCls} /></Field>
        <Field label="KM actual"><input inputMode="numeric" value={f.km} onChange={e => setF({ ...f, km: e.target.value.replace(/\D/g, '') })} className={inputCls} /></Field>
      </div>
      {kmCambio && <Field label="Motivo de la corrección de KM" hint="Queda registrado en el historial."><input value={motivo} onChange={e => setMotivo(e.target.value)} className={inputCls} placeholder="Ej. error de digitación" /></Field>}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Field label="Color"><input value={f.color} onChange={set('color')} className={inputCls} /></Field>
        <Field label="Propietario"><input value={f.propietario} onChange={set('propietario')} className={inputCls} /></Field>
        <Field label="Tarjeta de propiedad a nombre de"><input value={f.tarjeta} onChange={set('tarjeta')} className={inputCls} /></Field>
      </div>
      {ctPlaca ? <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-3 space-y-1" data-t="cond-contrato">
        <p className="text-sm"><span className="text-slate-500">Conductor:</span> <b>{v.conductor || ctPlaca.conductor}</b>{v.telefono ? <> · <span className="text-slate-500">Celular:</span> {v.telefono}</> : null}</p>
        <p className="text-xs text-slate-600">Vienen del contrato {ctPlaca.codigo}, por eso no se escriben aquí. Para cambiar de conductor: pestaña Contrato › «El conductor deja la unidad» y luego un contrato nuevo.</p>
        {celNuevo == null ? <button type="button" onClick={() => setCelNuevo(v.telefono || '')} className="min-h-[40px] text-sm font-semibold text-[#a87a1c] underline">Actualizar celular (el conductor cambió de número)</button>
          : <Field label="Celular nuevo del conductor (WhatsApp)" hint="Se guarda en la ficha y aparte del contrato (con quién y cuándo); Cobranzas lo usa para los mensajes. El contrato firmado y su PDF no cambian."><PhoneInput value={celNuevo} onChange={setCelNuevo} /></Field>}
      </div> : <>
      <Field label="Conductor asignado" hint="El cambio queda en el historial."><input value={f.conductor} onChange={set('conductor')} className={inputCls} /></Field>
      <Field label="Celular del conductor (WhatsApp)"><PhoneInput value={f.telefono} onChange={t => setF({ ...f, telefono: t })} /></Field></>}
      {ctPlaca && <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3 space-y-2" data-t="renta">
        <p className="text-sm font-semibold">Renta diaria: {soles(rentaHoy)} <span className="font-normal text-slate-600">(la usa Cobranzas)</span></p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Renta nueva (S/)"><input inputMode="decimal" value={rNueva} placeholder={String(rentaHoy || '')} onChange={e => setRNueva(e.target.value.replace(/[^\d.]/g, ''))} className={inputCls} /></Field>
          <Field label="Desde"><input type="date" value={rDesde} min={ctPlaca.inicio} onChange={e => setRDesde(e.target.value)} className={inputCls} /></Field>
        </div>
        {rNueva !== '' && Number(rNueva) !== rentaHoy && <Field label="Motivo del cambio de renta"><input value={rMotivo} onChange={e => setRMotivo(e.target.value)} className={inputCls} placeholder="Ej.: acuerdo con el conductor" /></Field>}
        <p className="text-xs text-slate-600">Vacío = no cambia. Cobranzas cobra la renta nueva desde esa fecha (si es una fecha pasada, recalcula esos días). El texto del contrato firmado no cambia.</p>
      </div>}
      <Field label="Uso según tarjeta de propiedad" hint={f.uso === 'servicio' ? 'Revisión técnica desde el 3.er año y luego cada 6 meses.' : 'Revisión técnica desde el 4.º año y luego cada año.'}><select value={f.uso} onChange={set('uso')} className={inputCls}><option value="particular">Particular</option><option value="servicio">Servicio (taxi, carga, etc.)</option></select></Field>
      <Field label="Día de revisión según contrato"><select value={f.diaRevision} onChange={set('diaRevision')} className={inputCls}><option value="">Sin definir</option>{[1, 2, 3, 4, 5, 6, 0].map(d => <option key={d} value={d}>{DIAS_SEM[d]}</option>)}</select></Field>
      <div>
        <span className="block text-sm font-semibold text-slate-700 mb-2">Vencimiento de documentos</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DOCS.map(([k, n]) => { if (k === 'citv') return <CampoRT key={k} f={f} setF={setF} etiqueta={n} />; const pr = null; const auto = k === 'citv' && !!rtNoAplica(f.anio, f.uso); const na = auto || f[k] === 'NA'; return <Field key={k} label={n} hint={k === 'citv' && pr ? (auto ? `No aplica automáticamente: su primera revisión técnica es en ${pr}.` : `Primera revisión técnica: ${pr}; luego ${reglaRT(f.uso).txt}.`) : undefined}><div className="flex items-center gap-2"><input type="date" value={na ? '' : f[k]} disabled={na} onChange={set(k)} className={inputCls + ' disabled:bg-slate-100 disabled:text-slate-400'} /><label className="shrink-0 text-xs font-semibold text-slate-600 inline-flex items-center gap-1 min-h-[44px]"><input type="checkbox" className="w-5 h-5" checked={na} disabled={auto} onChange={e => setF({ ...f, [k]: e.target.checked ? 'NA' : '' })} />No aplica</label></div></Field>; })}
        </div>
      </div>
      {docsAtras.length > 0 && <Field label="Motivo de la corrección de fechas" hint="Va a poner una fecha anterior a la que figura. El motivo y la fecha de antes quedan en el historial."><input value={motivoDocs} onChange={e => setMotivoDocs(e.target.value)} className={inputCls} placeholder="Ej.: error al importar el Excel" /></Field>}
      <div>
        <span className="block text-sm font-semibold text-slate-700 mb-1">Componentes de esta unidad</span>
        <p className="text-xs text-slate-500 mb-2">Las frecuencias aplican solo a {v.placa}. Si pone km y tiempo, avisa con lo que ocurra primero.</p>
        <div className="space-y-2">
          {comps.map((c, i) => (
            <div key={c.key} className="rounded-xl border border-slate-200 p-2">
              <p className="font-semibold text-sm mb-1">{c.nombre}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <label className="text-xs text-slate-600">Cada (km)<input inputMode="numeric" value={c.frecuencia} onChange={e => setC(i, 'frecuencia', e.target.value)} className={inputCls + ' mt-1'} placeholder="—" /></label>
                <label className="text-xs text-slate-600">o cada (tiempo)<span className="flex gap-1 mt-1"><input inputMode="numeric" value={c.tN} onChange={e => setC(i, 'tN', e.target.value)} className={inputCls + ' min-w-0'} placeholder="—" /><select value={c.tU} onChange={e => setC(i, 'tU', e.target.value)} className={inputCls + ' w-auto px-2'}><option value="meses">meses</option><option value="dias">días</option></select></span></label>
                <label className="text-xs text-slate-600 col-span-2 sm:col-span-1">Último cambio (km)<input inputMode="numeric" value={c.ultimoKm} onChange={e => setC(i, 'ultimoKm', e.target.value)} className={inputCls + ' mt-1'} /></label>
              </div>
            </div>
          ))}
        </div>
      </div>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Check className="w-5 h-5" />Guardar cambios</Btn>
      <button onClick={() => setDel(true)} className="w-full min-h-[44px] text-red-700 font-semibold inline-flex items-center justify-center gap-1"><Trash2 className="w-4 h-4" />Retirar vehículo de la flota</button>
      {onCorregirPlaca && <button onClick={() => setCorPlaca(true)} className="w-full min-h-[44px] text-slate-700 font-semibold inline-flex items-center justify-center gap-1 underline">Corregir placa (si se escribió mal)</button>}
      {del && <RetirarBox v={v} onNo={() => setDel(false)} onYes={onDelete} />}
      {corPlaca && <CorregirPlacaBox v={v} onNo={() => setCorPlaca(false)} onYes={onCorregirPlaca} />}
    </Sheet>
  );
}

/* ---------- Tarjeta de propiedad (TIVe de SUNARP o foto de la tarjeta física): lee el código de barras y el texto para llenar el alta ---------- */
// Código PDF417 de la TIVe: !zona!sede!PLACA!partida!DUA!título!fecha!condición!…!n.º!MARCA!MOTOR!VIN!SERIE
function datosCodigoTarjeta(txt) {
  const p = String(txt || '').split('!').map(x => x.trim());
  if (p.length < 15 || !/^[A-Z0-9]{5,7}$/.test(p[3] || '')) return null;
  const pl = p[3].replace(/^([A-Z0-9]{3})([A-Z0-9]{3})$/, '$1-$2');
  return { placa: pl, partida: p[4] || '', marca: p[11] || '', motor: p[12] || '', vin: p[13] || '', serie: p[14] || p[13] || '' };
}
// Texto leído de la imagen (puede traer errores de lectura): se toma lo que se reconozca y el usuario revisa
function datosTextoTarjeta(txt) {
  const L = String(txt || '').split(/\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const val = re => { for (const l of L) { const m = l.match(re); if (m && m[1] && m[1].trim()) return m[1].trim(); } return ''; };
  const limpia = t => t.replace(/[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ .\-\/]/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
  const r = {
    marca: limpia(val(/\bMarca\s*[:;.,1]?\s*(.+?)(?:\s+A[ñn]o\b|$)/i)),
    modelo: limpia(val(/(?<!A[ñn]o\s{0,3})\bMod[oe]l[oe]\s*[:;.,1i]?\s*(.+?)(?:\s+A[ñn]o\b|\s+Versi|$)/i)),
    color: limpia(val(/\bColou?r(?:es)?\s*[:;.,1]?\s*([A-Za-zÁÉÍÓÚÑáéíóúñ ]+?)(?:\s+A[ñn]o\b|\s+N[úu]m|$)/i)),
    anio: val(/A[ñn]o\s*(?:de Modelo|Modelo|Mod\.?|Fab\w*\.?|de Fab\w*)?\s*[:;.,1]?\s*((?:19|20)\d{2})\b/i),
    motor: limpia(val(/N[úu]mero de Motor\s*[^A-Za-z0-9]*\s*([A-Z0-9]{6,})/i) || val(/\bMotor\s*[:;.,£]?\s*([A-Z0-9]{6,})/i)),
    serie: limpia(val(/N[úu]mero de Serie\s*[:;.,]?\s*([A-Z0-9]{8,})/i) || val(/\bSerie\s*[:;.,]?\s*([A-Z0-9]{8,})/i)),
    categoria: limpia(val(/Categor[íi]a\s*[:;.,]?\s*([A-Z0-9]{1,3})\b/i)),
  };
  const pl = String(txt || '').match(/\b([A-Z0-9]{3})-(\d{3})\b/); r.placa = pl ? `${pl[1]}-${pl[2]}` : '';
  // Consulta Vehicular de SUNARP: "PLACA VIGENTE: ADQ376" / "Nº PLACA: ADQ376" (sin guion); nunca la "PLACA ANTERIOR"
  if (!r.placa) { const pv = val(/PLACA VIGENTE\s*[:;.]?\s*([A-Z0-9]{3}-?[A-Z0-9]{3})\b/i) || val(/^\S{0,3}\s*PLACA\s*[:;.]\s*([A-Z0-9]{3}-?[A-Z0-9]{3})\b/i); if (pv) r.placa = normPlaca(pv); }
  // Propietario(s): en la misma línea o en la siguiente
  const ip = L.findIndex(l => /^PROPIETARIO/i.test(l));
  if (ip >= 0) { const mismo = L[ip].replace(/^PROPIETARIO\S*\s*[:;.]?\s*/i, ''); const prop = mismo || L[ip + 1] || ''; if (prop && !/^\d{1,2}\/\d{1,2}\/\d{4}/.test(prop)) r.propietario = prop.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9 ,.&\-]/g, '').replace(/\s+/g, ' ').trim().toUpperCase(); }
  r.consulta = /Consulta\s*Vehicular|DATOS DEL VEH[ÍI]CULO|PLACA VIGENTE/i.test(String(txt || ''));
  return r;
}
// Junta las dos lecturas: el código de barras es exacto y manda en placa, marca, motor y serie
const unirTarjeta = (cod, tx) => ({ ...tx, ...(cod ? { placa: cod.placa, marca: cod.marca || tx.marca, motor: cod.motor || tx.motor, serie: cod.serie || tx.serie, partida: cod.partida } : {}), porCodigo: !!cod });
async function leerTarjetaPropiedad(file, onPaso) {
  onPaso('Abriendo la tarjeta…');
  const url = await archivoAImagen(file, 2200, true); // PDF sin compresión: el texto se lee mejor
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0);
  let cod = null;
  try {
    onPaso('Buscando el código de barras…');
    await cargarScriptUna('https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js');
    const Z = window.ZXing; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; const lum = new Uint8ClampedArray(c.width * c.height);
    for (let i = 0; i < lum.length; i++) lum[i] = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) | 0;
    const hints = new Map(); hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.PDF_417]); hints.set(Z.DecodeHintType.TRY_HARDER, true);
    cod = datosCodigoTarjeta(new Z.PDF417Reader().decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(lum, c.width, c.height))), hints).getText());
  } catch (e) { cod = null; }
  let tx = {};
  try {
    onPaso('Leyendo el texto (puede tardar unos segundos)…');
    await cargarScriptUna('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
    const esFoto = /^image\//.test(file.type || '') && file.size < 12e6; // la foto original se lee mejor que la copia comprimida
    const w = await window.Tesseract.createWorker('spa'); const { data } = await w.recognize(esFoto ? file : c); await w.terminate();
    tx = datosTextoTarjeta(data.text);
  } catch (e) { if (!cod) throw new Error('No se pudo leer la tarjeta. Pruebe con el PDF de SUNARP o una foto más nítida.'); }
  return unirTarjeta(cod, tx);
}
function TarjetaPropiedadSubir({ onDatos }) {
  const [paso, setPaso] = useState(''); const [aviso, setAviso] = useState(null);
  const elegir = async f => {
    if (!f) return; setAviso(null);
    try { const r = await leerTarjetaPropiedad(f, setPaso); const n = onDatos(r); setAviso({ ok: true, t: `${r.porCodigo ? 'Se leyó el código de barras de la TIVe: placa, marca, motor y serie son exactos. ' : r.consulta ? 'Se leyó la Consulta Vehicular de SUNARP (los datos salen del texto de la imagen). ' : 'No se encontró el código de barras: los datos salen del texto de la imagen y pueden tener errores. '}Se completaron ${n} datos. Revíselos con la tarjeta antes de guardar.` }); }
    catch (e) { setAviso({ ok: false, t: e.message || 'No se pudo leer la tarjeta.' }); }
    setPaso('');
  };
  return (
    <div className="space-y-2">
      <label className={`min-h-[56px] rounded-xl border-2 border-dashed border-[#c9962b] bg-amber-50 flex items-center justify-center gap-2 font-semibold cursor-pointer px-3 text-center ${paso ? 'opacity-60' : ''}`}>
        <FileText className="w-5 h-5 text-[#a87a1c] shrink-0" />{paso || 'Subir tarjeta de propiedad o Consulta Vehicular de SUNARP (PDF o foto) para llenar los datos'}
        <input type="file" data-prueba="tarjeta" accept="application/pdf,image/*" className="sr-only" disabled={!!paso} onChange={e => { elegir(e.target.files && e.target.files[0]); e.target.value = ''; }} />
      </label>
      {aviso && <p className={`rounded-xl border-2 p-3 text-sm ${aviso.ok ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-red-50 border-red-200 text-red-800'}`}>{aviso.t}</p>}
    </div>
  );
}
window.__pruebaTarjeta = { datosCodigoTarjeta, datosTextoTarjeta, unirTarjeta }; // solo para las pruebas automáticas

/* Evita vehículos repetidos: misma placa (activa o retirada), mismo N.º de motor o mismo N.º de serie (VIN) */
const normNum = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
function buscarDuplicado(lista, { placa, motor, serie }) {
  const m = normNum(motor), se = normNum(serie);
  for (const v of lista || []) {
    if (v.placa === placa) return v.activo === false ? `La placa ${placa} fue retirada de la flota. No se puede agregar de nuevo.` : 'Esa placa ya existe.';
  }
  for (const v of lista || []) {
    const fi = v.ficha || {}; const ret = v.activo === false ? ' (retirada de la flota)' : '';
    if (m && normNum(fi.motor) === m) return `Ese N.º de motor ya es de la unidad ${v.placa}${ret}. Revise la placa: puede ser el mismo vehículo.`;
    if (se && normNum(fi.serie) === se) return `Ese N.º de serie (VIN) ya es de la unidad ${v.placa}${ret}. Revise la placa: puede ser el mismo vehículo.`;
  }
  return '';
}
if (typeof window !== 'undefined') window.__pruebaDuplicado = { buscarDuplicado };
function AltaForm({ db, onClose, onSave }) {
  const [f, setF] = useState({ placa: '', marca: '', modelo: '', anio: String(new Date().getFullYear()), color: '', propietario: '', tarjeta: '', motor: '', serie: '', uso: 'particular', km: '', ...Object.fromEntries(DOC_KEYS.map(k => [k, ''])) });
  const desdeTarjeta = r => { setF(x => { const y = { ...x }; [['placa', r.placa], ['marca', r.marca], ['modelo', r.modelo], ['color', r.color], ['anio', r.anio], ['motor', r.motor], ['serie', r.serie], ['propietario', r.propietario]].forEach(([k, val]) => { if (val) y[k] = String(val).toUpperCase(); }); return y; }); return [r.placa, r.marca, r.modelo, r.color, r.anio, r.motor, r.serie, r.propietario].filter(Boolean).length; };
  const [err, setErr] = useState('');
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const [revisando, setRevisando] = useState(false);
  const submit = async () => {
    if (revisando) return;
    const placa = normPlaca(f.placa);
    if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(placa)) return setErr('Placa inválida. Formato: ABC-123.');
    if (!f.marca || !f.modelo) return setErr('Complete marca y modelo.');
    if (f.km === '' || !(Number(f.km) >= 0)) return setErr('Ingrese el KM actual.');
    const dupLocal = buscarDuplicado(db.vehicles, { placa, motor: f.motor, serie: f.serie });
    if (dupLocal) return setErr(dupLocal);
    if (sb) {
      // se revisa en la base (incluye retiradas y lo que otra persona acaba de agregar)
      if (!navigator.onLine) return setErr('Se necesita internet para agregar un vehículo (para revisar que no esté repetido).');
      setRevisando(true); setErr('');
      let r; try { r = await sb.from('vehiculos').select('placa,activo,ficha'); } catch (e) { r = { error: e }; }
      setRevisando(false);
      if (!r || r.error) return setErr('No se pudo revisar si el vehículo ya existe. Revise su internet e intente otra vez.');
      const dup = buscarDuplicado(r.data || [], { placa, motor: f.motor, serie: f.serie });
      if (dup) return setErr(dup);
    }
    if (rtNoAplica(f.anio, f.uso) && f.rtManual && !esFechaISO(f.citv)) return setErr('Revisión técnica: escriba cuándo vence (o cuándo la pasó), o marque «No aplica».');
    const km = Number(f.km); const hoy = new Date().toISOString();
    onSave({ placa, marca: f.marca, modelo: f.modelo, anio: Number(f.anio) || '', color: f.color.trim(), propietario: f.propietario.trim(), tarjeta: f.tarjeta.trim(), conductor: '', telefono: '', diaRevision: '', kmActual: km, ...(f.motor.trim() || f.serie.trim() ? { ficha: { motor: f.motor.trim().toUpperCase(), serie: f.serie.trim().toUpperCase() } } : {}), docs: Object.fromEntries(DOC_KEYS.map(k => [k, k === 'citv' ? citvFinal(f) : f[k]])), uso: f.uso,
      // 15 dic 2026: sin controles de ejemplo (antes se creaban 5 como "recién cambiados" con datos falsos); se agregan con el primer mantenimiento o desde Editar
      componentes: {} });
  };
  return (
    <Sheet title="Agregar vehículo" onClose={onClose} icon={Car}>
      <p className="text-sm text-slate-600">Solo los datos del vehículo. El conductor y el día de revisión se ponen después, con el contrato.</p>
      <TarjetaPropiedadSubir onDatos={desdeTarjeta} />
      <Field label="Placa"><input value={f.placa} onChange={e => setF({ ...f, placa: e.target.value.toUpperCase() })} className={inputCls + ' uppercase font-bold tracking-wider'} placeholder="ABC-123" /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Marca"><input value={f.marca} onChange={set('marca')} className={inputCls} /></Field>
        <Field label="Modelo"><input value={f.modelo} onChange={set('modelo')} className={inputCls} /></Field>
        <Field label="Año"><input inputMode="numeric" value={f.anio} onChange={set('anio')} className={inputCls} /></Field>
        <Field label="KM actual"><input inputMode="numeric" value={f.km} onChange={e => setF({ ...f, km: e.target.value.replace(/\D/g, '') })} className={inputCls} /></Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Field label="Color"><input value={f.color} onChange={set('color')} className={inputCls} /></Field>
        <Field label="Propietario"><input value={f.propietario} onChange={set('propietario')} className={inputCls} /></Field>
        <Field label="Tarjeta de propiedad a nombre de"><input value={f.tarjeta} onChange={set('tarjeta')} className={inputCls} /></Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="N.º de motor"><input value={f.motor} onChange={set('motor')} className={inputCls + ' uppercase'} /></Field>
        <Field label="N.º de serie (VIN)"><input value={f.serie} onChange={set('serie')} className={inputCls + ' uppercase'} /></Field>
      </div>
      <Field label="Uso según tarjeta de propiedad" hint={f.uso === 'servicio' ? 'Revisión técnica desde el 3.er año y luego cada 6 meses.' : 'Revisión técnica desde el 4.º año y luego cada año.'}><select value={f.uso} onChange={set('uso')} className={inputCls}><option value="particular">Particular</option><option value="servicio">Servicio (taxi, carga, etc.)</option></select></Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DOCS.map(([k, n]) => { if (k === 'citv') return <CampoRT key={k} f={f} setF={setF} etiqueta={n} />; const pr = null; return <Field key={k} label={n + ' vence'} hint={pr ? `No aplica automáticamente: su primera revisión técnica es en ${pr}.` : undefined}><input type="date" value={pr ? '' : f[k]} disabled={!!pr} onChange={set(k)} className={inputCls + ' disabled:bg-slate-100 disabled:text-slate-400'} /></Field>; })}
      </div>
      <p className="text-xs text-slate-500">El alta cuenta como primera revisión. Los 5 componentes se crean con sus frecuencias estándar desde el KM actual; ajústelos con Editar vehículo.</p>
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <Btn className="w-full text-lg" onClick={submit}><Plus className="w-5 h-5" />{revisando ? "Revisando que no esté repetido…" : "Agregar a la flota"}</Btn>
    </Sheet>
  );
}

/* ---------- atajos de teclado ---------- */
// "/" o Ctrl+K: buscador de la pestaña (si no tiene, el buscador general de vehículos). Esc: cierra o borra.
// Alt + número: cambia de pestaña. "?": lista de atajos. "/" y "?" no actúan mientras se escribe en una casilla.
// Esc sin nada abierto: vuelve atrás (24 dic 2026). De la ficha a la pantalla de donde se vino; entre pestañas, a la anterior y al final Inicio.
// Si hay algo escrito sin guardar, avisa y pide Esc otra vez.
const PASOS = []; // pestañas visitadas, para volver
const volverAtras = () => window.dispatchEvent(new CustomEvent('pj-volver'));
const useVolver = f => { const r = useRef(f); r.current = f; useEffect(() => { const k = () => r.current(); window.addEventListener('pj-volver', k); return () => window.removeEventListener('pj-volver', k); }, []); };
function useAtajos(setAtajo, avisar) {
  useEffect(() => {
    const visible = el => !!(el && el.offsetParent);
    let escrito = null, aviso = 0, cerro = 0; // última casilla donde se escribió (no cuentan los buscadores ni las ventanas)
    const alEscribir = e => { const t = e.target; if (t && t.matches && t.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=date]):not([type=month]):not([type=file])') && !t.closest('[data-buscador],.sheet')) escrito = t; };
    window.addEventListener('input', alEscribir);
    const alEsc = (e, escribe) => {
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('.sheet,[role=dialog],[role=alertdialog],.fixed.inset-0')) { cerro = Date.now(); return; } // la ventana abierta se cierra sola
      if (Date.now() - cerro < 400) return; // doble toque de Esc al cerrar una ventana: no salir también de la pantalla
      e.preventDefault();
      if (escribe) return escribe.blur();
      if (visible(escrito) && String(escrito.value || '').trim() && Date.now() - aviso > 4000) { aviso = Date.now(); return avisar('Hay algo escrito sin guardar. Presione Esc otra vez para salir.'); }
      escrito = null; aviso = 0; volverAtras();
    };
    const k = e => {
      if (e.defaultPrevented || !document.querySelector('[data-atajo-tab]')) return; // solo dentro de la app (no en el inicio de sesión)
      const t = e.target, escribe = t.closest && t.closest('input,textarea,select,[contenteditable="true"]');
      const hayVentana = !!document.querySelector('.sheet');
      if (e.key === 'Escape') return alEsc(e, escribe);
      const ctrlK = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key || '').toLowerCase() === 'k';
      if (ctrlK || (e.key === '/' && !escribe && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        if (hayVentana) { const b = document.querySelector('.sheet [data-buscador]'); if (b) { b.focus(); b.select(); } return; }
        const b = [...document.querySelectorAll('[data-buscador]')].find(visible);
        if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); b.select(); } else setAtajo('buscar');
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.code === 'KeyR' && !hayVentana) { e.preventDefault(); setAtajo('masiva'); return; }
      if (e.altKey && !e.ctrlKey && !e.metaKey && /^Digit[1-9]$/.test(e.code) && !hayVentana) {
        const tabs = [...document.querySelectorAll('[data-atajo-tab]')].filter(visible), b = tabs[+e.code.slice(5) - 1];
        if (b) { e.preventDefault(); b.click(); }
        return;
      }
      if (e.key === '?' && !escribe && !e.ctrlKey && !e.metaKey && !hayVentana) { e.preventDefault(); setAtajo('ayuda'); }
    };
    window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); window.removeEventListener('input', alEscribir); };
  }, []);
}
function BuscadorGeneral({ db, onOpen, onClose }) {
  const data = useMemo(() => db.vehicles.map(v => ({ v, a: analizar(v, db.records) })), [db]);
  const [q, setQ] = useState(''); const caja = useRef(null);
  useEffect(() => { const f = () => onClose(); const el = caja.current; el && el.addEventListener('pj-cerrar', f); return () => el && el.removeEventListener('pj-cerrar', f); }, []);
  return (
    <Sheet title="Buscar vehículo" icon={Search} onClose={onClose}>
      <div ref={caja} className="min-h-[320px]"><Buscador data={data} onOpen={onOpen} q={q} setQ={setQ} autoFocus /></div>
      <p className="text-sm text-slate-600">Esta pantalla no tiene buscador propio. Escriba placa, conductor, modelo o propietario (sin importar tildes) y pulse Enter para abrir la ficha. Esc cierra.</p>
    </Sheet>
  );
}
function ListaAtajos({ ficha, esGer, onClose }) {
  const tabs = ficha ? ['Resumen', 'Historial', 'Conductores', 'Gastos', ...(esGer ? ['Contrato'] : [])] : TABS_PANEL.map(t => t[1]);
  const filas = [['/ o Ctrl + K', 'Abre el buscador de la pantalla donde está (Vehículos, Gastos, Presupuestos, "¿Quién manejaba?" o la ventana de Revisiones / KM). Si no tiene, abre el buscador general de vehículos.'], ['↑ ↓ y Enter', 'Eligen una sugerencia y la abren.'], ['Esc', 'Cierra la ventana o las sugerencias, o borra la búsqueda. Si no hay nada abierto, vuelve atrás: de la ficha a la pantalla anterior y de una pestaña a la anterior, hasta Inicio.'], ...tabs.map((t, i) => [`Alt + ${i + 1}`, `Ir a ${t}`]), ['Alt + R', 'Abre "Revisiones / KM de la flota" (desde cualquier pantalla)'], ['?', 'Muestra esta lista']];
  return (
    <Sheet title="Atajos de teclado" onClose={onClose}>
      <table className="w-full text-sm"><tbody>{filas.map(([k, d]) => <tr key={k} className="border-b border-slate-100 last:border-0"><td className="py-2 pr-3 align-top nowrap"><kbd className="k">{k}</kbd></td><td className="py-2">{d}</td></tr>)}</tbody></table>
      <p className="text-sm text-slate-600">{ficha ? 'Estos números son de las pestañas de la ficha. En la pantalla principal cambian a las pestañas del menú.' : 'Dentro de la ficha de un vehículo, Alt + número cambia entre sus pestañas.'} "/" y "?" no hacen nada mientras escribe en una casilla; Ctrl + K y Alt + número sí. Solo sirven con teclado (computadora).</p>
      <Btn className="w-full" onClick={onClose}>Listo</Btn>
    </Sheet>
  );
}

/* ---------- app ---------- */
function App() {
  const [session, setSession] = useState(undefined);
  const [acceso, setAcceso] = useState(() => cacheGet(ACCESO_KEY));
  const [db, setDb] = useState(() => cacheGet(CACHE_KEY));
  const [loadErr, setLoadErr] = useState(null);
  const leerHash = () => { const m = window.location.hash.match(/^#\/v\/([A-Za-z0-9-]+)/); return m ? { name: 'vehiculo', placa: decodeURIComponent(m[1]).toUpperCase() } : { name: 'panel' }; };
  const [view, setViewRaw] = useState(leerHash);
  useEffect(() => { const f = () => setViewRaw(leerHash()); window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f); }, []);
  const abrirVehiculo = (placa, foco) => { try { window.history.pushState({ pj: 1 }, '', '#/v/' + placa); } catch (e) {} setViewRaw({ name: 'vehiculo', placa, foco }); window.scrollTo(0, 0); };
  const volverPanel = () => { if (window.history.state && window.history.state.pj) { window.history.back(); } else { try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {} setViewRaw({ name: 'panel' }); } window.scrollTo(0, 0); };
  const [online, setOnline] = useState(navigator.onLine !== false);
  const [msg, setMsg] = useState(null);
  const [clave, setClave] = useState(false);
  const [atajo, setAtajo] = useState(null); // 'buscar' (buscador general) o 'ayuda' (lista de atajos)
  useEffect(() => { if (atajo === 'masiva' && view.name === 'vehiculo') volverPanel(); }, [atajo]);
  const toast = t => { setMsg(t); clearTimeout(window.__pjT); window.__pjT = setTimeout(() => setMsg(null), 3000); };
  useAtajos(setAtajo, toast);
  const [avisos, setAvisos] = useState([]); const vistas = useRef(null);
  useEffect(() => {
    if (!db) return;
    const ok = db.records.filter(r => entregaCompleta(r) && Date.now() - new Date(r.fecha).getTime() < DAY);
    if (!vistas.current) { vistas.current = new Set(ok.map(r => r.id)); return; }
    const nuevas = ok.filter(r => !vistas.current.has(r.id)); nuevas.forEach(r => vistas.current.add(r.id));
    if (nuevas.length) setAvisos(a => [...a, ...nuevas.map(r => ({ id: r.id, placa: r.placa, txt: r.modo === 'devolucion' ? `devuelto por ${r.conductor || ''}` : `entregado a ${r.entregaA || ''}` }))]);
  }, [db && db.records]);
  useEffect(() => { if (!avisos.length) return; const t = setTimeout(() => setAvisos(a => a.slice(1)), 20000); return () => clearTimeout(t); }, [avisos]);
  useEffect(() => {
    if (!sb) { setSession(null); return; }
    sb.auth.getSession().then(({ data }) => setSession(data.session || null)).catch(() => setSession(null));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s || null));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => { const on = () => { setOnline(true); flush(); }, off = () => setOnline(false); window.addEventListener('online', on); window.addEventListener('offline', off); return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); }; }, []);
  const userId = session && session.user && session.user.id;
  useEffect(() => {
    if (!session) return;
    const email = session.user.email;
    if (acceso && acceso.email !== email) { setAcceso(null); setDb(null); cacheDel(CACHE_KEY); }
    sb.rpc('mi_acceso').then(({ data, error }) => { if (error) return; const a = { ...(data && data[0] ? data[0] : { autorizado: false }), email }; setAcceso(a); cacheSet(ACCESO_KEY, a); }).catch(() => {});
  }, [userId]);
  const autorizado = !!(acceso && acceso.autorizado && session && acceso.email === session.user.email);
  const [contratos, setContratos] = useState(null);
  const esGerApp = autorizado; // sin roles: acceso completo
  // Los datos para Cobranzas de un contrato ya firmado (día libre, nacimiento) se guardan aparte en la tabla cobranzas (fila ctr:<id>): el contrato firmado no se toca.
  const recargarContratos = () => { if (!sb || !esGerApp) return; Promise.all([sb.from('contratos').select('id,placa,codigo,estado,inicio,fin,renueva,pdf_path,created_at,datos,terminado,drive'), Promise.resolve(sb.from('cobranzas').select('id,datos').like('id', 'ctr:%')).catch(() => ({ data: [] }))]).then(([{ data, error }, cr]) => { if (error || !data) return; const cob = {}; ((cr && cr.data) || []).forEach(r => { cob[r.id.slice(4)] = r.datos || {}; }); setContratos(data.map(c => ({ ...c, conductor: c.datos && c.datos.c ? c.datos.c.nombre : '', ...(cob[c.id] ? { cob: cob[c.id] } : {}) }))); }); };
  useEffect(() => { if (esGerApp && online) recargarContratos(); }, [esGerApp, online]);
  useEffect(() => {
    if (!autorizado) return;
    let timer = null; let vivo = true;
    const recargar = async () => { try { const d = await cargarTodo(); if (!vivo) return; setDb(aplicarPendientes(d)); setLoadErr(null); } catch (e) { if (vivo) setLoadErr(esErrorRed(e) ? 'offline' : String(e.message || e)); } };
    const programar = () => { clearTimeout(timer); timer = setTimeout(() => { if (!outbox.length && !flushing) recargar(); }, 900); };
    onFlushed = programar;
    onSyncError = (op, e) => toast('No se pudo guardar un cambio: ' + (/row-level security|permission/i.test(e.message || '') ? 'su usuario no tiene permiso para esa acción.' : (e.message || 'error')));
    recargar(); flush();
    const ch = sb.channel('flota').on('postgres_changes', { event: '*', schema: 'public', table: 'vehiculos' }, programar).on('postgres_changes', { event: '*', schema: 'public', table: 'registros' }, programar).subscribe();
    const vis = () => { if (document.visibilityState === 'visible') { flush(); programar(); } };
    document.addEventListener('visibilitychange', vis);
    const iv = setInterval(flush, 30000);
    return () => { vivo = false; clearTimeout(timer); clearInterval(iv); sb.removeChannel(ch); document.removeEventListener('visibilitychange', vis); onFlushed = null; };
  }, [autorizado]);
  useEffect(() => { if (db && autorizado && !cacheSet(CACHE_KEY, db)) cacheSet(CACHE_KEY, { ...db, records: db.records.map(r => r.foto || r.firma ? { ...r, foto: null, firma: null } : r) }); }, [db]);

  const yo = acceso ? acceso.email : '';
  const commit = fn => setDb(prev => { const next = fn(prev); encolar(diffOps(prev, next)); return next; });
  const patchVehicle = (vehicles, placa, patch) => vehicles.map(v => v.placa === placa ? { ...v, ...patch } : v);
  const applyMant = (vehicles, r) => vehicles.map(v => {
    if (v.placa !== r.placa) return v;
    const nv = { ...v, componentes: { ...v.componentes }, docs: { ...v.docs } };
    if ((r.frecuencia || (r.tiempo && r.tiempo.n > 0)) && r.piezaKey) nv.componentes[r.piezaKey] = { nombre: r.pieza, frecuencia: r.frecuencia || 0, ...(r.tiempo && r.tiempo.n > 0 ? { tiempo: r.tiempo } : {}), ultimoKm: r.km, ultimaFecha: r.fecha };
    if (r.docKey && r.docFecha) nv.docs[r.docKey] = r.docFecha;
    if (r.km > nv.kmActual) nv.kmActual = r.km;
    return nv;
  });
  const bumpKm = (vehicles, recs) => vehicles.map(v => { const m = Math.max(v.kmActual, ...recs.filter(r => r.placa === v.placa && typeof r.km === 'number').map(r => r.km)); return m !== v.kmActual ? { ...v, kmActual: m } : v; });
  const firma = r => ({ ...r, registradoPor: yo, registradoEn: new Date().toISOString() });
  const api = {
    addLecturas: recs => commit(d => ({ ...d, records: [...d.records, ...recs.map(firma)], vehicles: bumpKm(d.vehicles, recs) })),
    addRecord: (rec, patch) => commit(d => { const vs = patch ? patchVehicle(d.vehicles, rec.placa, patch) : d.vehicles; return { ...d, records: [...d.records, firma(rec)], vehicles: bumpKm(vs, [rec]) }; }),
    addMant: rec => commit(d => { const v = d.vehicles.find(x => x.placa === rec.placa); const aplica = rec.estado !== 'pendiente'; const r2 = aplica && v ? { ...rec, previo: fotoPrevia(v, rec) } : rec; return { ...d, records: [...d.records, firma(r2)], vehicles: aplica ? applyMant(d.vehicles, rec) : d.vehicles }; }),
    setResponsable: (rec, resp, motivo) => commit(d => ({ ...d, records: d.records.map(r => r.id === rec.id ? { ...r, conductor: resp.nombre, responsable: resp, cambiosResponsable: [...(r.cambiosResponsable || []), { antes: r.conductor || '', despues: resp.nombre, motivo, por: yo, en: new Date().toISOString() }] } : r) })),
    // Pago de papeleta a la entidad (17 dic 2026). Anular deja pagoEntidad en null (no se borra la llave: el servidor une los datos) y guarda el pago en pagosAnulados.
    setPagoEntidad: (rec, pago, motivo) => commit(d => ({ ...d, records: d.records.map(r => { if (r.id !== rec.id) return r; const en = new Date().toISOString(), prev = r.pagoEntidad;
      const sinFoto = x => { const { foto, hist, ...y } = x || {}; return { ...y, ...(foto ? { conFoto: true } : {}) }; };
      if (!pago) return prev ? { ...r, pagoEntidad: null, estadoPapeleta: 'Pendiente de pago', pagosAnulados: [...(r.pagosAnulados || []), { ...sinFoto(prev), anulado: { motivo, por: yo, en } }] } : r;
      return { ...r, estadoPapeleta: 'Pagada', pagoEntidad: { ...pago, por: prev ? prev.por : yo, en: prev ? prev.en : en, ...(prev ? { corregidoPor: yo, corregidoEn: en } : {}), hist: prev ? [...(prev.hist || []), { ...sinFoto(prev), corregido: { motivo, por: yo, en } }] : [] } }; }) })),
    anularRegistro: (rec, motivo, elec = {}) => commit(d => {
      const actual = d.records.find(r => r.id === rec.id); if (!actual || actual.anulado) return d;
      const v = d.vehicles.find(x => x.placa === rec.placa);
      const plan = v ? planAnular(v, d.records, actual) : null;
      const anulado = { motivo, por: yo, en: new Date().toISOString(), ...(elec.nuevo ? { reemplazo: elec.nuevo.id } : {}) };
      const records = d.records.map(r => r.id === rec.id ? { ...r, anulado } : r);
      return { ...d, records: elec.nuevo ? [...records, firma(elec.nuevo)] : records, vehicles: plan ? d.vehicles.map(x => x.placa === rec.placa ? aplicarPlan(x, plan, elec) : x) : d.vehicles };
    }),
    // Corregir (15 dic 2026): el original queda tachado como «Corregido» (anulado con reemplazo) y entra el registro nuevo.
    // Si era un mantenimiento con control, primero se devuelve el control a su estado anterior y luego se aplica el nuevo.
    corregirRegistro: (rec, nuevo, motivo) => commit(d => {
      const actual = d.records.find(r => r.id === rec.id); if (!actual || actual.anulado) return d;
      const v = d.vehicles.find(x => x.placa === rec.placa);
      const plan = v ? planAnular(v, d.records, actual) : null;
      const anulado = { motivo, por: yo, en: new Date().toISOString(), reemplazo: nuevo.id, corregido: true };
      let vehicles = plan ? d.vehicles.map(x => x.placa === rec.placa ? aplicarPlan(x, plan, { comp: 'dejar', doc: 'dejar' }) : x) : d.vehicles;
      let n = nuevo;
      if (mantAplicado(nuevo)) { const v2 = vehicles.find(x => x.placa === nuevo.placa); n = { ...nuevo, previo: fotoPrevia(v2 || {}, nuevo) }; vehicles = applyMant(vehicles, nuevo); }
      const records = [...d.records.map(r => r.id === rec.id ? { ...r, anulado } : r), firma(n)];
      return { ...d, records, vehicles: bumpKm(vehicles, [n]) };
    }),
    setEstado: (rec, estado) => commit(d => ({ ...d, records: d.records.map(r => r.id === rec.id ? { ...r, estado, resueltoEn: new Date().toISOString(), resueltoPor: yo, ...(estado === 'aprobado' ? { previo: fotoPrevia(d.vehicles.find(x => x.placa === rec.placa) || {}, rec) } : {}) } : r), vehicles: estado === 'aprobado' ? applyMant(d.vehicles, rec) : d.vehicles })),
    addVehicle: v => commit(d => ({ ...d, vehicles: [...d.vehicles, v], records: [...d.records, firma({ id: uid(), tipo: 'alta', placa: v.placa, conductor: v.conductor, km: v.kmActual, fecha: new Date().toISOString() })] })),
    editVehicle: (placa, patch, desc, kmRec, extra) => commit(d => ({ ...d, vehicles: patchVehicle(d.vehicles, placa, patch), records: desc ? [...d.records, firma({ id: uid(), tipo: 'ajuste', placa, conductor: patch.conductor, fecha: new Date().toISOString(), descripcion: desc, ...(kmRec != null ? { km: kmRec } : {}), ...(extra || {}) })] : d.records })),
    // Corregir una placa mal escrita: se cambia en el servidor (registros y contratos la siguen por 'on update cascade') y luego aquí, sin cola.
    corregirPlaca: async (vieja, nueva, motivo) => {
      const { data, error } = await sb.from('vehiculos').update({ placa: nueva }).eq('placa', vieja).select('placa'); if (error) throw error; if (!data || !data.length) throw new Error('no se encontró la unidad');
      const ren = x => x.placa === vieja ? { ...x, placa: nueva } : x;
      setDb(d => ({ ...d, vehicles: d.vehicles.map(ren), records: d.records.map(ren), ...(Array.isArray(d.periodos) ? { periodos: d.periodos.map(ren) } : {}) }));
      commit(d => ({ ...d, records: [...d.records, firma({ id: uid(), tipo: 'ajuste', placa: nueva, conductor: (d.vehicles.find(x => x.placa === nueva) || {}).conductor || '', fecha: new Date().toISOString(), descripcion: `Placa corregida: ${vieja} → ${nueva}. Motivo: ${motivo}`, placaCorregida: { antes: vieja, ahora: nueva, motivo } })] }));
    },
    deleteVehicle: (placa, retiro) => commit(d => { const v = d.vehicles.find(x => x.placa === placa); const rec = retiro ? [firma({ id: uid(), tipo: 'ajuste', placa, conductor: v ? v.conductor : '', ...(v && v.kmActual ? { km: v.kmActual } : {}), fecha: new Date().toISOString(), descripcion: `Vehículo retirado de la flota: ${retiro.motivo}${retiro.nota ? ' · ' + retiro.nota : ''}`, retiro: { motivo: retiro.motivo, nota: retiro.nota || '', marca: v ? v.marca : '', modelo: v ? v.modelo : '' } })] : []; return { ...d, vehicles: d.vehicles.filter(x => x.placa !== placa), records: [...d.records, ...rec] }; }),
    salir: async () => { if (outbox.length && !window.__pjSalir) { window.__pjSalir = true; toast(`Hay ${outbox.length} cambio(s) sin enviar. Conéctese a internet antes de salir, o toque Salir otra vez.`); setTimeout(() => { window.__pjSalir = false; }, 6000); return; } outbox = []; saveOutbox(); cacheDel(CACHE_KEY); cacheDel(ACCESO_KEY); setDb(null); setAcceso(null); await sb.auth.signOut(); },
    clave: () => setClave(true),
  };
  const Toast = msg && <div role="status" className="fixed bottom-24 sm:bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-black text-[#ecc35e] px-4 py-3 rounded-xl shadow-lg font-semibold max-w-[92vw] text-center">{msg}</div>;
  const Cargando = ({ texto }) => <div className="hero min-h-[100dvh] text-white flex flex-col items-center justify-center gap-4 px-6 text-center"><img src={LOGO} alt="Pajor" className="w-48" /><p className="text-zinc-300">{texto}</p></div>;
  if (session === undefined) return <Cargando texto="Cargando…" />;
  if (!session) return <>{<Login online={online} />}{Toast}</>;
  if (!acceso || acceso.email !== session.user.email) return <Cargando texto={online ? 'Verificando acceso…' : 'Sin conexión. Conéctese a internet para el primer ingreso.'} />;
  if (!acceso.autorizado) return <NoAutorizado email={session.user.email} />;
  if (!db) return <Cargando texto={loadErr === 'offline' ? 'Sin conexión. Conéctese a internet para descargar los datos por primera vez.' : loadErr ? 'Error al cargar: ' + loadErr : 'Descargando datos de la flota…'} />;
  return (
    <>
      {(view.name === 'panel' || !db.vehicles.some(x => x.placa === view.placa)) && <Panel pedirMasiva={atajo === 'masiva'} onMasiva={() => setAtajo(null)} contratos={contratos} recargarContratos={recargarContratos} db={db} api={api} acceso={acceso} online={online} toast={toast} onExit={api.salir} onOpen={abrirVehiculo} />}
      {view.name === 'vehiculo' && db.vehicles.some(x => x.placa === view.placa) && <Vehiculo key={view.placa} contratos={contratos} recargarContratos={recargarContratos} db={db} placa={view.placa} foco={view.foco} api={api} acceso={acceso} online={online} toast={toast} onBack={volverPanel} />}
      {clave && <CambiarClave onClose={() => setClave(false)} toast={toast} />}
      {atajo === 'buscar' && <BuscadorGeneral db={db} onOpen={p => { setAtajo(null); abrirVehiculo(p); }} onClose={() => setAtajo(null)} />}
      {atajo === 'ayuda' && <ListaAtajos ficha={view.name === 'vehiculo'} esGer={!!(acceso && acceso.autorizado)} onClose={() => setAtajo(null)} />}
      {avisos.length > 0 && <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[70] w-[min(92vw,460px)] space-y-2">{avisos.map(a => <div key={a.id} role="status" className="rounded-2xl bg-emerald-600 text-white shadow-xl p-3 flex items-center gap-3"><Check className="w-7 h-7 shrink-0" /><button className="flex-1 text-left" onClick={() => { setAvisos(x => x.filter(y => y.id !== a.id)); abrirVehiculo(a.placa); }}><p className="font-display font-extrabold text-lg leading-tight">Vehículo {a.placa} {a.txt.startsWith('devuelto') ? 'devuelto' : 'entregado'}</p><p className="text-sm text-emerald-50">{a.txt.replace(/^(entregado a|devuelto por) /, (m) => m)} · checklist y video completos</p></button><button aria-label="Cerrar aviso" onClick={() => setAvisos(x => x.filter(y => y.id !== a.id))} className="w-10 h-10 rounded-lg hover:bg-emerald-700 text-xl">×</button></div>)}</div>}
      {Toast}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
