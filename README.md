# Pajor SAC · Control de flota

App interna de gestión de flota. Publicada con GitHub Pages en https://pajorsac.github.io

- `index.html`, `app.js`, `sw.js`, `manifest.webmanifest`, íconos y `logo.webp`: sitio publicado.
- `src/app.jsx`: código fuente (JSX). `app.js` se genera compilándolo con `tsc --allowJs --jsx react --target es2019` y reemplazando `__LOGO__` por `/logo.webp`.
- Datos: Supabase (organización Pajor SAC, proyecto pajor-flota), protegidos con inicio de sesión y políticas de seguridad por fila.
