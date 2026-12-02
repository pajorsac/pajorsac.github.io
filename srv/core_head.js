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
