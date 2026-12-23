/* «Reportar un fallo», de principio a fin: con un servidor de mentira que apunta lo que recibe. */
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { createServer } from 'vite';
import { RAIZ, abreNavegador, espera } from './ayuda.mjs';

const RUTA = '/api/fallo';
const REPO = 'https://github.com/ejemplo/repo';

/* La web en marcha, con los datos de sitio.config.js que se digan */
async function abreWeb(datos, recibe) {
  const vite = await createServer({
    root: RAIZ,
    logLevel: 'error',
    server: { port: 0, hmr: false, ws: false },
    plugins: [
      {
        name: 'de-prueba',
        enforce: 'pre',
        transform(codigo, id) {
          if (!id.endsWith('/sitio.config.js')) return null;
          return `${codigo.replace('export default', 'const sitio =')}\nexport default { ...sitio, ...${JSON.stringify(datos)} };`;
        },
        configureServer({ middlewares }) {
          middlewares.use(RUTA, (pide, responde) => {
            let cuerpo = '';
            pide.on('data', d => (cuerpo += d));
            pide.on('end', () => {
              responde.statusCode = recibe({ metodo: pide.method, cabeceras: pide.headers, cuerpo });
              responde.end();
            });
          });
        },
      },
    ],
  });
  await vite.listen();
  return { url: vite.resolvedUrls.local[0], cierra: () => vite.close() };
}

describe('reportar un fallo', () => {
  let web, n;
  const recibidos = [];
  let contesta = 204;
  before(async () => {
    n = await abreNavegador(390, 844);
    web = await abreWeb({ recibeAvisos: true, repositorio: REPO }, aviso => {
      recibidos.push(aviso);
      return contesta;
    });
  });
  after(async () => {
    await n.cierra();
    await web.cierra();
  });

  const texto = () => n.js(`document.querySelector('.reportar')?.innerText ?? ''`);
  const pulsa = async nombre => {
    await n.js(
      `[...document.querySelectorAll('.reportar button')].find(b => b.textContent.trim() === '${nombre}').click()`,
    );
    await espera(200);
  };
  const abre = async ruta => {
    await n.ve('about:blank');
    await n.ve(web.url + ruta);
    while (!(await n.js(`!!document.querySelector('.pie')`))) await espera(50);
  };

  test('envía solo la página, el curso y el fallo marcado', { timeout: 30000 }, async () => {
    await abre('eso/hooke/?curso=3');
    await pulsa('Reportar un fallo');
    assert.ok(
      await n.js(`[...document.querySelectorAll('.reportar button')].at(-1).disabled`),
      'sin marcar, no se envía',
    );
    assert.equal(await n.js(`document.querySelectorAll('.reportar :is(input, textarea)').length`), 0);
    await pulsa('Hay un dato mal');
    await pulsa('Enviar');
    assert.equal(recibidos.length, 1);
    const [{ metodo, cabeceras, cuerpo }] = recibidos;
    assert.equal(metodo, 'POST');
    assert.deepEqual(JSON.parse(cuerpo), { pagina: '/eso/hooke/', curso: 3, fallo: 'dato-mal' });
    /* El servidor lo usa para rechazar los avisos que vienen de otra web */
    assert.equal(cabeceras.origin, new URL(web.url).origin);
    assert.equal(cabeceras.cookie, undefined);
    assert.equal(cabeceras.referer, undefined);
    assert.match(await texto(), /Enviado/);
    assert.equal(await n.js('document.documentElement.scrollWidth <= innerWidth'), true, 'se sale de ancho');
  });

  test('si el servidor falla, lo dice y deja repetir', { timeout: 30000 }, async () => {
    contesta = 503;
    await abre('primaria/luna/');
    await pulsa('Reportar un fallo');
    await pulsa('No se entiende');
    await pulsa('Enviar');
    assert.match(await texto(), /No se ha podido enviar/);
    assert.doesNotMatch(await texto(), /Enviado/);
    contesta = 204;
    await pulsa('Enviar');
    assert.match(await texto(), /Enviado/);
  });

  test('el enlace a GitHub avisa de para quién es', { timeout: 30000 }, async () => {
    await abre('primaria/luna/');
    await pulsa('Reportar un fallo');
    assert.match(await texto(), /nivel técnico, no para estudiantes/);
    const enlace = new URL(await n.js(`document.querySelector('.reportar a').href`));
    assert.equal(enlace.origin + enlace.pathname, `${REPO}/issues/new`);
    assert.equal(enlace.searchParams.get('title'), 'Fallo en /primaria/luna/');
  });

  test('los valores son los que acepta el servidor', async () => {
    const { FALLOS } = await import('../src/motor/avisos.js');
    assert.deepEqual(
      FALLOS.map(f => f.id),
      ['no-carga', 'no-responde', 'dato-mal', 'no-se-entiende', 'no-se-ve-bien'],
    );
  });

  test('sin activar en sitio.config.js, no sale', { timeout: 30000 }, async () => {
    const otra = await abreWeb({ recibeAvisos: false, repositorio: REPO }, () => 204);
    try {
      await n.ve(`${otra.url}primaria/luna/`);
      while (!(await n.js(`!!document.querySelector('.pie')`))) await espera(50);
      assert.equal(await texto(), '');
    } finally {
      await otra.cierra();
    }
  });

  test('no sale en las portadas', { timeout: 30000 }, async () => {
    await abre('eso/');
    assert.equal(await texto(), '');
  });
});
