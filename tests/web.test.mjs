/* Lo que ven los buscadores y quien llega por una dirección: los archivos HTML, sus textos y sus enlaces.
   También que la biblioteca de componentes tenga un ejemplo de cada pieza. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { DIST, RAIZ, abreFuentes, abreNavegador, espera, sirve } from './ayuda.mjs';
import { escribe } from '../herramientas/biblioteca.mjs';
import { archivosDe, leeWeb } from '../herramientas/estaticas.mjs';

const carga = await abreFuentes();
const { PAGINAS } = await carga('/src/paginas.js');
const html = ruta => readFileSync(join(DIST, ruta, 'index.html'), 'utf8');

test('no hay dos páginas con la misma dirección, título o descripción', () => {
  for (const dato of ['ruta', 'titulo', 'descripcion']) {
    const valores = PAGINAS.map(p => p[dato]);
    assert.deepEqual(
      valores.filter((v, i) => valores.indexOf(v) !== i),
      [],
      `${dato} repetido`,
    );
  }
});

test('cada página tiene su archivo, con un título principal y texto', () => {
  for (const { ruta } of PAGINAS) {
    const pagina = html(ruta);
    assert.equal(pagina.match(/<h1>/g)?.length, 1, `${ruta}: tiene que haber un h1`);
    assert.doesNotMatch(pagina, /undefined|NaN|\[object/, `${ruta}: hueco en el texto`);
    const texto = pagina.slice(pagina.indexOf('<main>')).replace(/<[^>]+>/g, ' ');
    assert.ok(texto.length > 120, `${ruta}: casi sin texto`);
  }
});

test('todos los enlaces y archivos de cada página existen', () => {
  const rotos = new Set();
  for (const { ruta } of PAGINAS)
    for (const [, destino] of html(ruta).matchAll(/(?:href|src)="([^"]+)"/g)) {
      const { pathname } = new URL(destino, `http://local${ruta}`);
      const archivo = join(DIST, pathname, pathname.endsWith('/') ? 'index.html' : '');
      if (!existsSync(archivo)) rotos.add(`${ruta}: ${destino}`);
    }
  assert.deepEqual([...rotos], []);
});

test('al poner la dirección de la web salen el mapa del sitio y las direcciones canónicas', async () => {
  const web = await leeWeb(RAIZ);
  web.sitio.url = 'https://ejemplo.es/aula/';
  const plantilla = readFileSync(join(DIST, 'index.html'), 'utf8');
  const archivos = archivosDe(plantillaLimpia(plantilla), web);
  const direcciones = [...archivos['sitemap.xml'].matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(direcciones.length, web.PAGINAS.length);
  assert.ok(direcciones.includes('https://ejemplo.es/aula/eso/hooke/'));
  assert.match(archivos['robots.txt'], /Sitemap: https:\/\/ejemplo\.es\/aula\/sitemap\.xml/);
  assert.match(archivos['eso/hooke/index.html'], /rel="canonical" href="https:\/\/ejemplo\.es\/aula\/eso\/hooke\/"/);
  assert.match(archivos['404.html'], /src="\/aula\/assets\//);
});
/* La portada compilada ya tiene su texto: se le quita para volver a tener la plantilla de Vite */
const plantillaLimpia = t =>
  t
    .replace(
      /<title>[^]*<\/script>\n(?=\s*<link rel="icon")/,
      '<title>x</title>\n<meta name="description" content="x">',
    )
    .replace(/<div id="app">[^]*<\/div>(?=\s*<\/body>)/, '<div id="app"></div>');

test('están los iconos y la imagen que sale al compartir un enlace', () => {
  for (const f of ['icono.svg', 'icono-180.png', 'compartir.png']) assert.ok(existsSync(join(DIST, f)), f);
});

test('la licencia y el README llevan los nombres y la dirección de sitio.config.js', async () => {
  const { autor, nombre, url } = (await carga('/sitio.config.js')).default;
  const [aviso, web] = readFileSync(join(RAIZ, 'LICENSE.md'), 'utf8').split('\n');
  assert.equal(aviso, `Required Notice: Copyright ${autor}`);
  assert.equal(web, `Required Notice: ${nombre}, ${url}`);
  const leeme = readFileSync(join(RAIZ, 'README.md'), 'utf8');
  for (const dato of [autor, nombre, url]) assert.ok(leeme.includes(dato), `falta «${dato}» en README.md`);
});

test('docs/COMPONENTES.md está al día y tiene sus imágenes', async () => {
  const doc = readFileSync(join(RAIZ, 'docs/COMPONENTES.md'), 'utf8').replaceAll('\r\n', '\n');
  assert.ok(doc === escribe(await carga('/docs/ejemplos/index.js')), 'ejecuta «npm run biblioteca»');
  for (const [, imagen] of doc.matchAll(/\]\((imagenes\/[^)]+)\)/g))
    assert.ok(existsSync(join(RAIZ, 'docs', imagen)), `falta ${imagen}: ejecuta «npm run biblioteca»`);
});

test('la biblioteca enseña todas las piezas', async () => {
  const { COMPONENTES, TALLERES, TRAZOS } = await carga('/docs/ejemplos/index.js');
  const hay = new Set(COMPONENTES.map(c => c.nombre));
  /* Las que forman la propia página, que no se usan sueltas */
  const armazon = [
    'Actividad',
    'BarraMision',
    'Explicacion',
    'Laboratorio',
    'Misiones',
    'NumerosMision',
    'Pie',
    'Logo',
    'LogoEzEz',
    'Portadilla',
    'Reportar',
    'Simulador',
    'Taller',
    'Texto',
  ];
  const piezas = readdirSync(join(RAIZ, 'src/componentes'))
    .filter(f => f.endsWith('.vue'))
    .map(f => f.replace('.vue', ''));
  assert.deepEqual(
    piezas.filter(p => !hay.has(p) && !armazon.includes(p)),
    [],
    'sin ejemplo en docs/ejemplos/componentes',
  );
  for (const { nombre, explica } of COMPONENTES) assert.ok(explica, `${nombre}: falta el comentario que lo explica`);

  const tipos = ['analiza', 'clasifica', 'compone', 'decide', 'ordena', 'responde', 'senala'];
  assert.deepEqual(TALLERES.map(t => t.tipo).sort(), tipos);

  const codigo = TRAZOS.map(t => t.codigo).join('\n');
  const funciones = Object.entries(await carga('/src/motor/trazos.js')).filter(([, f]) => typeof f === 'function');
  assert.deepEqual(
    funciones.map(([n]) => n).filter(n => !new RegExp(`\\b${n}\\(`).test(codigo)),
    [],
    'sin ejemplo en docs/ejemplos/trazos.js',
  );
});

describe('direcciones', () => {
  let servidor, n;
  before(async () => {
    servidor = await sirve(DIST, '/aula');
    n = await abreNavegador(1366, 768);
  });
  after(async () => {
    await n.cierra();
    await servidor.cierra();
  });
  const llega = async desde => {
    await n.ve('about:blank');
    await n.ve(servidor.url + desde);
    while (!(await n.js(`!!document.querySelector('.pie')`))) await espera(25);
    return n.js(`location.href.replace(location.origin + '/aula', '')`);
  };
  for (const [desde, hasta] of [
    ['/#/luna', '/primaria/luna/'],
    ['/#/primaria/madrid', '/primaria/paisajes/'],
    ['/#/eso/hooke?curso=3', '/eso/hooke/?curso=3'],
    ['/eso/?materia=fisica&curso=2', '/eso/fisica/?curso=2'],
    ['/?materia=lengua', '/primaria/lengua/'],
    ['/eso/hooke/?curso=3', '/eso/hooke/?curso=3'],
  ])
    test(`${desde} lleva a ${hasta}`, { timeout: 15000 }, async () => assert.equal(await llega(desde), hasta));

  test('cada enlace pide la página al servidor; elegir curso, no', { timeout: 20000 }, async () => {
    const pulsa = async (selector, texto) => {
      await n.js(`window.anterior = true;
        [...document.querySelectorAll('${selector}')].find(e => e.textContent.includes('${texto}')).click()`);
      await espera(1200);
      return n.js(`(window.anterior ? 'sigue en ' : 'carga ') + location.pathname + location.search`);
    };
    /* Una elección en cada pantalla: curso, asignatura y simulador */
    await llega('/eso/');
    assert.equal(await pulsa('main li a', '3.º'), 'sigue en /aula/eso/?curso=3');
    assert.equal(await pulsa('main li a', 'Física'), 'carga /aula/eso/fisica/?curso=3');
    assert.equal(await pulsa('main a', 'Cambiar de curso'), 'sigue en /aula/eso/fisica/?curso=3&elige=curso');
    assert.equal(await pulsa('main li a', '2.º'), 'sigue en /aula/eso/fisica/?curso=2');
    assert.equal(await pulsa('main a', 'Cambiar de asignatura'), 'carga /aula/eso/?curso=2');
    await llega('/eso/fisica/?curso=3');
    await n.js('scrollTo(0, 300)');
    assert.equal(await pulsa('main li a', 'ley de Hooke'), 'carga /aula/eso/hooke/?curso=3');
    assert.equal(await pulsa('.cabecera .opciones button', '2.º'), 'sigue en /aula/eso/hooke/?curso=2');
    /* «Ver todos» y el botón de atrás llevan a la portada con el curso elegido, y atrás, además, a la misma altura */
    assert.equal(await pulsa('.cabecera a', 'Ver todos'), 'carga /aula/eso/fisica/?curso=3');
    await n.js('history.go(-2)');
    await espera(1500);
    assert.equal(await n.js('location.pathname + location.search'), '/aula/eso/fisica/?curso=3');
    assert.equal(await n.js('Math.round(scrollY)'), 300);
  });

  test('una página descarga solo lo suyo', async () => {
    /* Sin comprimir. Antes de repartir el código eran casi 3.000 kB en todas las páginas */
    const TOPE = 700;
    for (const ruta of ['/', '/eso/', '/eso/hooke/', '/eso/declinaciones/', '/primaria/tienda/']) {
      await n.ve('about:blank');
      await n.ve(servidor.url + ruta);
      await espera(500);
      const kB = await n.js(
        `Math.round(performance.getEntriesByType('resource').filter(r => r.name.endsWith('.js')).reduce((t, r) => t + r.decodedBodySize, 0) / 1000)`,
      );
      assert.ok(kB > 50 && kB < TOPE, `${ruta} descarga ${kB} kB de código`);
    }
  });
});
