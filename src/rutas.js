import { shallowReactive } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import { SIMULADORES } from './simuladores/catalogo.js';
import Portada from './paginas/Portada.vue';

/* Rutas con # para que funcione en cualquier alojamiento y sin servidor. */
export const rutas = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Portada },
    ...SIMULADORES.map(s => ({ path: `/${s.id}`, component: s.pagina, meta: { titulo: s.titulo } })),
    { path: '/:resto(.*)*', redirect: '/' },
  ],
  scrollBehavior: (a, de, guardado) => a.path === de.path ? false : guardado || { top: 0 },
});

/* La portada con los últimos filtros, para volver a ella tal como estaba */
const guardada = () => { try { return JSON.parse(sessionStorage.getItem('portada')) || {}; } catch { return {}; } };
export const portada = shallowReactive({ path: '/', query: guardada() });

rutas.afterEach(a => {
  if (a.path === '/') { portada.query = a.query; try { sessionStorage.setItem('portada', JSON.stringify(a.query)); } catch { /* sin memoria */ } }
  document.title = a.meta.titulo ? `${a.meta.titulo} · Simuladores de Primaria` : 'Simuladores de Primaria';
});
