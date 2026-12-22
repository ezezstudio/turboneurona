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
  scrollBehavior: () => ({ top: 0 }),
});

rutas.afterEach(a => {
  document.title = a.meta.titulo ? `${a.meta.titulo} · Simuladores de Primaria` : 'Simuladores de Primaria';
});
