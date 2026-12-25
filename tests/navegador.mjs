/* Abre la web compilada en un navegador y recorre todas las páginas, en ordenador y en móvil.
   En ordenador, además, usa cada simulador: cursos, pestañas, opciones, deslizadores, botones y dibujo.
   Falla si hay un error en la consola, un hueco en los textos, algo que se sale de ancho o un botón demasiado bajo. */
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { after, before, describe, test } from 'node:test';
import { DIST, DIST_LOCAL, NIVELES, abreNavegador, carpetas, sirve } from './ayuda.mjs';

/* Todas las páginas que tienen su archivo en la web compilada: de `dist/eso/hooke/index.html` sale `eso/hooke` */
const RUTAS = readdirSync(DIST, { recursive: true })
  .filter(f => /(^|[\\/])index\.html$/.test(f))
  .map(f => dirname(f).replaceAll('\\', '/').replace(/^\.$/, ''));
const SIMULADORES = new Set(NIVELES.flatMap(n => carpetas(n).map(c => `${n}/${c}`)));
const CPUS = availableParallelism();
const direccion = ruta => (ruta ? `/${ruta}/` : '/');

/* Lo que se ejecuta dentro de la página */
const DENTRO = String.raw`window.P = {
  pausa: ms => new Promise(r => setTimeout(r, ms)),
  async cuando(f, que) { for (let i = 0; i < 200; i++) { if (f()) return; await P.pausa(25); } throw new Error('No aparece: ' + que); },
  ve: e => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0; },
  lista: () => P.cuando(() => document.querySelector('.pie') && document.querySelector('main h1'), 'el título').then(() => P.pausa(120)),
  async va(ruta) {
    location.hash = '#' + ruta;
    await P.cuando(() => location.hash === '#' + ruta, 'la dirección');
    await P.lista();
  },
  mira() {
    const m = [], ancho = document.documentElement.scrollWidth, t = document.querySelector('#app').innerText.match(/.{0,30}(NaN|undefined|\[object).{0,20}/);
    if (ancho > innerWidth + 1) m.push('se sale de ancho: ' + ancho + ' px'); if (t) m.push('hueco en el texto: «' + t[0] + '»');
    document.querySelectorAll('main button').forEach(b => { if (P.ve(b) && b.getBoundingClientRect().height < 40) m.push('botón bajo: «' + b.textContent.trim().slice(0, 30) + '», ' + Math.round(b.getBoundingClientRect().height) + ' px'); });
    return m;
  },
  /* En el móvil, un simulador se entiende sin bajar: la misión se lee entera y se puede pedir la pista y la explicación */
  async mision() {
    const m = [], barra = document.querySelector('.barra-mision'), boton = t => [...document.querySelectorAll('main button')].find(b => b.textContent.trim() === t);
    if (!barra) return ['sin barra de misión'];
    const q = barra.getBoundingClientRect(), r = barra.querySelector('.reto')?.getBoundingClientRect();
    if (!r) return ['misión hecha al entrar'];
    if (r.top < q.top || r.bottom > innerHeight) m.push('la misión no se lee entera');
    if (q.height > innerHeight / 3) m.push('la barra de la misión tapa ' + Math.round(q.height) + ' px');
    if (document.querySelector('.lateral [role=tab]')) m.push('hay pestañas en el móvil');
    boton('Pista').click(); await P.pausa(30); if (!barra.querySelector('.info')) m.push('no sale la pista');
    boton('Explicación').click(); await P.cuando(() => document.querySelector('.panel-explicacion .mas'), 'la explicación');
    if (document.querySelector('.panel-explicacion .mas').innerText.trim().length < 40) m.push('sin explicación');
    return [...m, ...P.mira()];
  },
  async usa() {
    const m = [], toca = async e => { e.click(); await P.pausa(15); }, uno = s => [...document.querySelectorAll(s)].filter(e => P.ve(e) && !e.disabled), ruta = location.hash.split('?')[0];
    const apunta = cuando => P.mira().forEach(t => m.push(t + ' (' + cuando + ')'));
    /* Ninguna misión puede salir hecha */
    const pestanas = uno('.lateral [role=tab]'); if (pestanas.length !== 3) m.push(pestanas.length + ' pestañas');
    await toca(pestanas[2]); const n = uno('.misiones ol button').length;
    for (let i = 0; i < n; i++) { await toca(uno('.misiones ol button')[i]); await toca(pestanas[0]); await toca(pestanas[2]); await P.pausa(30); if (document.querySelector('.misiones .p-message-success')) m.push('misión ' + (i + 1) + ' hecha al entrar'); }
    await toca(uno('.misiones > button')[0]); if (!document.querySelector('.misiones .p-message')) m.push('no sale la pista');
    if (n < 4 || n > 6) m.push(n + ' misiones'); apunta('misiones');
    await toca(pestanas[1]); if (document.querySelector('.mas').innerText.trim().length < 40) m.push('sin explicación');
    for (const c of uno('.cabecera .opciones button')) { await toca(c); apunta('curso ' + c.textContent.trim()); }
    await toca(pestanas[0]);
    /* Cada mando, a sus extremos */
    for (const h of uno('.escena [role=slider]')) for (const k of ['Home', 'End', 'ArrowLeft']) { h.dispatchEvent(new KeyboardEvent('keydown', { code: k, key: k, bubbles: true })); await P.pausa(15); apunta('deslizador, ' + k); }
    /* Cada opción y cada botón. La lista se vuelve a mirar porque al tocar cambian. */
    const hechos = new Set();
    for (let i = 0; i < 40; i++) { const b = uno('.escena button').find(b => !hechos.has(b.textContent.trim() + b.getAttribute('aria-label'))); if (!b) break; const t = b.textContent.trim(); hechos.add(t + b.getAttribute('aria-label')); await toca(b); apunta('botón «' + t.slice(0, 30) + '»'); if (location.hash.split('?')[0] !== ruta) { m.push('el botón «' + t + '» se va de la página'); break; } }
    /* Y el dibujo, en nueve sitios */
    for (const d of uno('.escena canvas, .escena svg').slice(0, 3)) for (let i = 0; i < 9; i++) { const q = d.getBoundingClientRect(), o = { clientX: q.left + q.width * (1 + i % 3 * 2) / 6, clientY: q.top + q.height * (1 + Math.floor(i / 3) * 2) / 6, bubbles: true, pointerId: 1, isPrimary: true, button: 0, buttons: 1 }, e = document.elementFromPoint(o.clientX, o.clientY); const sitio = e && d.contains(e) ? e : d; for (const k of ['pointerdown', 'pointerup']) sitio.dispatchEvent(new PointerEvent(k, o)); sitio.dispatchEvent(new MouseEvent('click', o)); }
    await P.pausa(60); apunta('tras tocar el dibujo');
    return [...new Set(m)].slice(0, 12);
  },
};`;

/* Reparte las páginas entre `cuantos` navegadores. `prueba(navegador, ruta)` devuelve los avisos de cada una. */
function recorre(nombre, [ancho, alto], cuantos, prueba, antes) {
  describe(nombre, { concurrency: cuantos }, () => {
    const libres = [];
    const todos = [];
    before(async () => {
      const abre = async () => {
        const n = await abreNavegador(ancho, alto);
        await antes?.(n);
        return n;
      };
      todos.push(...(await Promise.all(Array.from({ length: cuantos }, abre))));
      libres.push(...todos);
    });
    after(() => Promise.all(todos.map(n => n.cierra())));
    for (const ruta of RUTAS)
      test(`${ruta || 'inicio'} (${nombre})`, async () => {
        const n = libres.pop();
        try {
          n.errores();
          const avisos = await prueba(n, ruta);
          assert.deepEqual([...avisos, ...n.errores()], []);
        } finally {
          libres.push(n);
        }
      });
  });
}

/* En ordenador, como quien abre la web con doble clic y va de una página a otra, usándolas todas */
export function ordenador() {
  const web = pathToFileURL(join(DIST_LOCAL, 'index.html')).href;
  recorre(
    'ordenador',
    [1366, 768],
    Math.min(8, CPUS),
    async (n, ruta) => {
      await n.js(`P.va('${direccion(ruta)}')`);
      const avisos = await n.js('P.mira()');
      if (SIMULADORES.has(ruta)) {
        avisos.push(...(await n.js('P.usa()')));
        /* Hay errores que saltan al salir */
        await n.js(`P.va('/')`);
      }
      return avisos;
    },
    async n => {
      await n.ve(web);
      await n.js(DENTRO);
    },
  );
}

/* En móvil, como quien llega desde un buscador o desde favoritos: cada página se pide a un servidor por su dirección.
   La web se sirve dentro de una carpeta, que es el caso más difícil. */
export function movil() {
  let servidor;
  before(async () => {
    servidor = await sirve(DIST, '/aula');
  });
  after(() => servidor.cierra());
  recorre('móvil', [390, 844], Math.min(6, CPUS), async (n, ruta) => {
    await n.ve(servidor.url + direccion(ruta));
    await n.js(DENTRO);
    await n.js('P.lista()');
    const avisos = await n.js('P.mira()');
    const donde = await n.js('location.pathname');
    if (donde !== `/aula${direccion(ruta)}`) avisos.push(`acaba en ${donde}`);
    if (SIMULADORES.has(ruta)) avisos.push(...(await n.js('P.mision()')));
    avisos.push(...(await n.js(AJENO)));
    return avisos;
  });
}
/* Lo que promete la página de privacidad: ni cookies, ni nada guardado al entrar, ni conexiones a otros servidores */
const AJENO = `[
  document.cookie && 'usa cookies',
  localStorage.length && 'guarda datos en el navegador',
  ...performance.getEntriesByType('resource').filter(r => new URL(r.name).origin !== location.origin).map(r => 'se conecta a ' + r.name),
].filter(Boolean)`;
