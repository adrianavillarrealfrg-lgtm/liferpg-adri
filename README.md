LifeRPG – Adri (PWA)
================================

Cómo usar (PC HP - sin instalar):
1) Descomprime el ZIP.
2) Abre `index.html` en tu navegador (Chrome/Edge). Todo se guarda en `localStorage`.

Instalar como App (PWA) en iPhone y PC (requiere hosting https):
A) GitHub Pages (rápido y gratis)
   1. Crea un repositorio nuevo llamado `liferpg-adri`.
   2. Sube el contenido de esta carpeta (incluyendo `index.html`, `app.jsx`, `manifest.json`, `service-worker.js`).
   3. En Settings → Pages, elige desplegar desde la rama `main` (root).
   4. Abre la URL pública. En iPhone Safari: Share → Add to Home Screen. En Chrome (PC): menú → Install app.

B) Netlify / Vercel
   1. Importa el repositorio o sube la carpeta.
   2. Publica y visita la URL. Luego instala como PWA igual que arriba.

Notas:
- iOS solo permite PWA si se sirve por HTTPS y con `manifest.json` + `service-worker.js` válidos.
- Puedes exportar/importar tu progreso desde la app (archivo JSON).
