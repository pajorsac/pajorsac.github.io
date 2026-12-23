// Genera unidad-calc.js: las MISMAS reglas de cálculo de la app (tomadas de src/app.jsx) para la página del conductor (unidad.html).
// Lo llama publicar.sh. Si una regla cambia en la app, la página del conductor la recibe al publicar.
const fs = require('fs'), path = require('path');
let ts; try { ts = require('typescript'); } catch (e) { ts = require(path.join(path.dirname(fs.realpathSync(require('child_process').execSync('which tsc').toString().trim())), '..')); }
const raiz = path.join(__dirname, '..');
const fuente = fs.readFileSync(path.join(raiz, 'src/app.jsx'), 'utf8');
const NOMBRES = ['DAY', 'LIMITE_DIA', 'pad', 'dayKey', 'monthKey', 'startOfDay', 'fmt', 'soles', 'TIEMPO_U', 'tiempoTxt', 'sumarTiempo', 'diasTxt', 'compTxt', 'RT_REGLA', 'reglaRT', 'primeraRT', 'esFechaISO', 'diasDesde', 'COMP_DEF', 'DOCS', 'KM_TIPOS', 'norm', 'lecturasDe', 'esCorte', 'corteTxt', 'conductorDelTramo', 'RANK', 'r2p', 'papParteBase', 'papParte', 'analizar'];
const sf = ts.createSourceFile('app.jsx', fuente, ts.ScriptTarget.ES2019, true, ts.ScriptKind.JSX);
const trozos = {};
// app.jsx va envuelto en un bloque { … }
const sentencias = sf.statements.length === 1 && ts.isBlock(sf.statements[0]) ? sf.statements[0].statements : sf.statements;
sentencias.forEach(st => {
  const nombres = ts.isVariableStatement(st) ? st.declarationList.declarations.map(d => d.name.getText(sf)) : ts.isFunctionDeclaration(st) && st.name ? [st.name.text] : [];
  nombres.forEach(n => { if (NOMBRES.includes(n)) trozos[n] = st.getText(sf); });
});
const faltan = NOMBRES.filter(n => !trozos[n]);
if (faltan.length) { console.error('gen_unidad: no encontré en app.jsx: ' + faltan.join(', ')); process.exit(1); }
const cuerpo = [...new Set(NOMBRES.map(n => trozos[n]))].join('\n');
const iconos = 'const Zap = 0, Droplet = 0, Wind = 0, Disc = 0, Settings2 = 0, Wrench = 0;';
fs.writeFileSync(path.join(raiz, 'unidad-calc.js'), `// GENERADO por srv/gen_unidad.js desde src/app.jsx. No editar a mano.\nwindow.PajorCalc = (function () {\n${iconos}\n${cuerpo}\nreturn { analizar, compTxt, tiempoTxt, norm, fmt, soles, papParte };\n})();\n`);
