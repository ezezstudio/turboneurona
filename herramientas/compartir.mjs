/* Hace public/compartir.png, la imagen que sale al compartir un enlace: npm run compartir
   Es una foto de la primera página, con el nombre de la web más grande. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, abreNavegador, espera } from '../tests/ayuda.mjs';

const navegador = await abreNavegador(1200, 630);
try {
  await navegador.ve(pathToFileURL(join(RAIZ, 'dist-local', 'index.html')).href);
  await navegador.js(`document.head.insertAdjacentHTML('beforeend', \`<style>
    .cabecera { padding: 30px 28px 0; border: 0; }
    .cabecera .marca { font-size: 2.8rem; color: var(--p-primary-color); }
    .inicio { padding-top: 0; }
    .inicio h1, .limpia a, .cursos, .areas { display: none !important; }
    .limpia { font-size: 1.4rem; }
  </style>\`)`);
  await espera(1500); // que se dibujen las portadas
  const { data } = await navegador.cdp('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(RAIZ, 'public', 'compartir.png'), Buffer.from(data, 'base64'));
} finally {
  await navegador.cierra();
}
