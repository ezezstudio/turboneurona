import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'División como reparto',
  curso: '4.º',
  pagina: () => import('./Division.vue'),
  texto: 'Reparte galletas entre platos y descubre qué es el resto.',
  dibujo: lamina('#dff1ee', d => {
    for (const x of [32, 80, 128]) {
      d.circulo(x, 58, 21, '#fff', { trazo: '#7fb5ad', g: 2 });
      for (const [a, b] of [
        [-7, -6],
        [7, -6],
        [-7, 7],
        [7, 7],
      ]) {
        d.circulo(x + a, 58 + b, 5.5, '#c98a4b', { trazo: '#7a4a1e', g: 1 });
      }
    }
    d.circulo(80, 20, 6.5, '#c98a4b', { trazo: '#7a4a1e', g: 1 });
    d.texto('13 : 3', 32, 20, 13, '#134e4a');
  }),
};
