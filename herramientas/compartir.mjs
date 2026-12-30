/* Hace dos imágenes de public/ a partir de la web ya compilada: npm run compartir
     compartir.png  la que sale al compartir un enlace: la primera página, con el logo más grande
     icono-180.png  el icono al guardar la web en la pantalla de inicio de un móvil */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, abreNavegador, espera } from '../tests/ayuda.mjs';

const navegador = await abreNavegador(1200, 630);
async function fotografia(archivo, width, height) {
  const { data } = await navegador.cdp('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  writeFileSync(join(RAIZ, 'public', archivo), Buffer.from(data, 'base64'));
}
try {
  await navegador.ve(pathToFileURL(join(RAIZ, 'dist-local', 'index.html')).href);
  await navegador.js(`document.head.insertAdjacentHTML('beforeend', \`<style>
    .cabecera { padding: 30px 28px 0; border: 0; }
    .cabecera .marca { font-size: 2.8rem; color: var(--p-primary-color); }
    .inicio { padding-top: 0; }
    .inicio h1, .limpia a, .cursos, .areas, .origen { display: none !important; }
    .limpia { font-size: 1.4rem; }
  </style>\`)`);
  await espera(1500); // que se dibujen las portadas
  await fotografia('compartir.png', 1200, 630);

  await navegador.js(`{
    const logo = document.querySelector('.marca svg');
    document.body.replaceChildren(logo);
    logo.style.cssText = 'position: fixed; left: 12px; top: 44px; width: 156px; height: 92px';
  }`);
  await fotografia('icono-180.png', 180, 180);
} finally {
  await navegador.cierra();
}
