import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Redes tróficas',
  curso: '5.º y 6.º',
  pagina: () => import('./Redes.vue'),
  texto: 'Une quién se come a quién y descubre qué pasa si falta una especie.',
  dibujo: lamina('#dcebcf', d => {
    const P = { a: [30, 72], b: [80, 74], c: [40, 42], d: [92, 44], e: [134, 58], f: [74, 14], g: [128, 20] };
    for (const [a, b] of ['ac', 'bc', 'bd', 'cf', 'df', 'dg', 'be', 'eg']) d.linea([P[a], P[b]], '#64748b', 1.8);
    for (const [k, c] of Object.entries({
      a: '#3f9142',
      b: '#3f9142',
      c: '#e0a13a',
      d: '#e0a13a',
      e: '#e0a13a',
      f: '#c2410c',
      g: '#7c2d92',
    }))
      d.circulo(...P[k], 9, c, { trazo: '#fff', g: 2 });
  }),
};
