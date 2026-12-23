/* Que siga siendo verdad lo que cuenta la página «Privacidad y seguridad» (src/textos/privacidad.js).
   Además, movil.test.mjs comprueba en cada página que no haya cookies ni conexiones a otros servidores. */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { RAIZ } from './ayuda.mjs';

const FUENTES = readdirSync(join(RAIZ, 'src'), { recursive: true })
  .map(f => f.replaceAll('\\', '/'))
  .filter(f => /\.(js|vue)$/.test(f));
const usan = que => FUENTES.filter(f => que.test(readFileSync(join(RAIZ, 'src', f), 'utf8')));

test('solo se guarda en el navegador lo que se cuenta', () => {
  assert.deepEqual(
    usan(/\b(localStorage|sessionStorage|indexedDB)\b/).sort(),
    ['rutas.js', 'simuladores/primaria/historias/Historias.vue'],
    'si se guarda algo más, hay que contarlo en src/textos/privacidad.js y añadirlo aquí',
  );
});
test('no hay cookies, envíos de datos ni permisos', () => {
  /* Lo único que se envía es un aviso de fallo, y solo si alguien lo pulsa: tests/avisos.test.mjs */
  assert.deepEqual(usan(/\bfetch\(/), ['motor/avisos.js']);
  assert.deepEqual(usan(/document\.cookie|cookieStore|sendBeacon|XMLHttpRequest|WebSocket|EventSource/), []);
  assert.deepEqual(usan(/getUserMedia|geolocation|Notification\b|serviceWorker/), []);
});
test('los únicos enlaces a otras webs son los de GitHub y el del estudio', () => {
  assert.deepEqual(usan(/(href|src|action)=["'`]https?:|window\.open\(|<iframe/), []);
  assert.deepEqual(usan(/sitio\.repositorio/).sort(), ['paginas.js', 'paginas/Colaborar.vue', 'textos/privacidad.js']);
  assert.deepEqual(usan(/sitio\.estudio/).sort(), ['componentes/Pie.vue', 'textos/privacidad.js']);
});
