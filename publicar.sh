#!/bin/sh
# Compila src/app.jsx -> app.js y actualiza la versión en index.html (uso interno de desarrollo)
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
cp src/app.jsx "$tmp/app.jsx"
tsc --allowJs --jsx react --target es2019 --module commonjs --outDir "$tmp/out" "$tmp/app.jsx"
sed 's#__LOGO__#/logo.webp#' "$tmp/out/app.js" > app.js
v=$(sha1sum app.js | cut -c1-10)
sed -i -E "s#<script src=\"/app\.js[^\"]*\"></script>#<script src=\"/app.js?v=$v\"></script>#" index.html
n=$(grep -o "pajor-v[0-9]*" sw.js | head -1 | sed 's/pajor-v//'); sed -i "s/pajor-v$n/pajor-v$((n+1))/" sw.js
# Página del conductor: reglas de cálculo tomadas de app.jsx
node srv/gen_unidad.js
u=$(cat unidad-calc.js unidad.js | sha1sum | cut -c1-10)
sed -i -E "s#<script src=\"/unidad-calc\.js[^\"]*\"></script>#<script src=\"/unidad-calc.js?v=$u\"></script>#; s#<script src=\"/unidad\.js[^\"]*\"></script>#<script src=\"/unidad.js?v=$u\"></script>#" unidad.html
# Arte del banner y adornos por fecha (lo usan las dos páginas)
f=$(sha1sum fiestas.js | cut -c1-10)
sed -i -E "s#<script src=\"/fiestas\.js[^\"]*\"></script>#<script src=\"/fiestas.js?v=$f\"></script>#" index.html unidad.html
echo "app.js v=$v"
