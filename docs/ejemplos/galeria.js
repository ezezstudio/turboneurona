/* Todos los ejemplos funcionando, uno debajo de otro. Solo se ve al trabajar, con «npm run dev»,
   y de aquí salen las imágenes de docs/COMPONENTES.md. No forma parte de la web publicada. */
import { createApp, h } from 'vue';
import { prepara } from '../../src/prepara.js';
import Actividad from '../../src/componentes/Actividad.vue';
import { COMPONENTES, TALLERES, TRAZOS } from './index.js';

/* Las actividades se barajan. Con ?fijo salen siempre igual, para que las imágenes no cambien sin motivo */
if (new URLSearchParams(location.search).has('fijo')) {
  let n = 1;
  Math.random = () => (n = (n * 16807) % 2147483647) / 2147483647;
}

const pieza = ({ imagen }, titulo, contenido) =>
  h('section', { key: imagen }, [h('h2', titulo), h('div', { id: imagen, style: 'padding: 8px' }, [contenido])]);
const dibujo = t => h('svg', { class: 'lienzo grande', viewBox: '0 0 960 200', innerHTML: t.dibujo });

prepara(
  createApp(() =>
    h('main', { class: 'texto' }, [
      TRAZOS.map(t => pieza(t, t.explica, dibujo(t))),
      TALLERES.map(t => pieza(t, `Actividad ${t.tipo}`, h(Actividad, { reto: t.reto }))),
      COMPONENTES.map(c => pieza(c, c.nombre, h(c.ejemplo))),
    ]),
  ),
).mount('#app');
