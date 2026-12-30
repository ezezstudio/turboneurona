/* Qué se enseña en cada dirección. La lista de páginas está en paginas.js. */
import { h, shallowReactive } from 'vue';
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { PAGINAS, canonicaDe, direccion, estiloDe, tituloDe } from './paginas.js';
import { cargaSimulador } from './simuladores/catalogo.js';
import { ponLetra } from './motor/lienzo.js';
import Inicio from './paginas/Inicio.vue';
import Portada from './paginas/Portada.vue';

/* La carpeta en la que está publicada la web, que no tiene por qué ser la raíz del dominio.
   Se deduce de dónde está el script principal, que siempre va en assets/. */
const guion = document.querySelector('script[src*="/assets/index-"]')?.src;
const base = guion ? new URL('..', guion).pathname : '/';

/* Con doble clic no hay servidor, y la dirección va detrás de una # */
const sinServidor = location.protocol === 'file:';

/* Cada simulador se descarga al abrirlo */
async function componenteDe(id) {
  const { pagina, lab, taller } = await cargaSimulador(id);
  if (pagina) return pagina();
  if (lab) {
    const { default: Laboratorio } = await import('./componentes/Laboratorio.vue');
    return { render: () => h(Laboratorio, { lab }) };
  }
  const { default: Taller } = await import('./componentes/Taller.vue');
  return { render: () => h(Taller, { taller }) };
}
const VISTAS = {
  inicio: () => ({ component: Inicio }),
  nivel: p => ({ component: Portada, props: { nivel: p.nivel } }),
  materia: p => ({ component: Portada, props: { nivel: p.nivel, materia: p.materia } }),
  ayuda: p => ({ component: () => import('./paginas/Ayuda.vue'), props: { nivel: p.nivel } }),
  simulador: p => ({ component: () => componenteDe(p.ficha.id) }),
  colaborar: () => ({ component: () => import('./paginas/Colaborar.vue') }),
  privacidad: () => ({ component: () => import('./paginas/Privacidad.vue') }),
};

export const rutas = createRouter({
  history: sinServidor ? createWebHashHistory() : createWebHistory(base),
  routes: [
    ...PAGINAS.map(pagina => {
      const vista = VISTAS[pagina.tipo](pagina);
      return {
        ...vista,
        path: pagina.ruta,
        meta: { pagina, nivel: pagina.nivel, ficha: pagina.ficha },
      };
    }),
    { path: '/:resto(.*)*', redirect: antigua },
  ],
  scrollBehavior(a, de, guardado) {
    if (a.hash) return { el: a.hash };
    /* Elegir curso cambia la pantalla de una portada; en una actividad, solo la explicación */
    if (de.matched.length && esLaMisma(a, de) && a.meta.ficha) return false;
    return guardado || { top: 0 };
  },
});

/* Simuladores que se han cambiado por otro */
const CAMBIADOS = { '/primaria/madrid': direccion('primaria', 'paisajes') };

/* Direcciones de antes que alguien puede tener guardadas: /luna es ahora /primaria/luna/ */
function antigua({ path, query }) {
  const cambiado = CAMBIADOS[path.replace(/\/$/, '')];
  if (cambiado) return { path: cambiado, query };
  const ahora = direccion('primaria', ...path.split('/'));
  return PAGINAS.some(p => p.ruta === ahora) ? { path: ahora, query } : '/';
}
rutas.beforeEach(({ path, query, hash, meta }) => {
  /* …/#/primaria/luna */
  if (path === '/' && hash.startsWith('#/')) return hash.slice(1);
  /* La materia iba detrás de una interrogación */
  const { materia, ...resto } = query;
  if (materia && (path === '/' || meta.pagina?.tipo === 'nivel'))
    return { path: direccion(meta.nivel ?? 'primaria', materia), query: resto };
  /* Sin la barra del final */
  if (meta.pagina && path !== meta.pagina.ruta) return { path: meta.pagina.ruta, query };
});

/* El curso va detrás de una interrogación: cambia la dirección, pero no la página */
const esLaMisma = (a, de) => a.path === de.path;

/* Con servidor, cada enlace carga la página completa, como en una web normal. Así el registro del servidor cuenta
   todas las visitas, sin código de estadísticas, y siempre se ve la última versión publicada. */
rutas.beforeEach((a, de) => {
  if (sinServidor || !de.matched.length || esLaMisma(a, de)) return;
  location.assign(rutas.resolve(a.fullPath).href);
  return false;
});

/* El estilo del nivel (src/niveles.css). Las pantallas para elegir llevan su fondo.
   Los archivos HTML ya lo traen puesto (herramientas/estaticas.mjs), para que no se vea el cambio al cargar. */
rutas.beforeResolve(({ meta }) => ponLetra(meta.nivel));
rutas.afterEach(({ meta: { nivel, pagina } }) => {
  const { dataset } = document.documentElement;
  delete dataset.nivel;
  delete dataset.elige;
  Object.assign(dataset, estiloDe({ nivel, tipo: pagina.tipo }));
});

/* La cabecera necesita las explicaciones del simulador, para saber qué cursos ofrecer */
rutas.beforeResolve(async ({ meta }) => {
  if (meta.ficha) meta.ficha = await cargaSimulador(meta.ficha.id);
});
/* La última portada que se ha visto de cada nivel, con lo que se había elegido, para volver a ella tal como estaba */
const MEMORIA = 'portadas';
function recuerda() {
  try {
    return JSON.parse(sessionStorage.getItem(MEMORIA)) || {};
  } catch {
    return {};
  }
}
const vistas = shallowReactive(recuerda());
export const portada = nivel => vistas[nivel] ?? { path: direccion(nivel) };

rutas.afterEach(({ path, query, meta: { nivel, pagina } }) => {
  if (['nivel', 'materia'].includes(pagina.tipo)) {
    vistas[nivel] = { path, query };
    try {
      sessionStorage.setItem(MEMORIA, JSON.stringify(vistas));
    } catch {
      /* Hay navegadores que no dejan guardar nada: se vuelve a la portada del nivel */
    }
  }
  document.title = tituloDe(pagina);
  document.querySelector('meta[name=description]')?.setAttribute('content', pagina.descripcion);
  document.querySelector('link[rel=canonical]')?.setAttribute('href', canonicaDe(pagina));
});
