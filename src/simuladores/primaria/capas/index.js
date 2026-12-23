import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Viaje al centro de la Tierra',
  curso: '5.º y 6.º',
  pagina: () => import('./Capas.vue'),
  texto: 'Perfora desde la corteza hasta el núcleo y mira cómo cambia todo.',
  dibujo: lamina('#10131f', d => {
    for (const [r, c] of [
      [80, '#7a5230'],
      [77, '#c2410c'],
      [44, '#f59e0b'],
      [17, '#fef3c7'],
    ])
      d.circulo(80, 92, r, c);
    d.linea(
      [
        [80, 0],
        [80, 44],
      ],
      '#e2e8f0',
      3,
    );
    d.figura(
      [
        [75, 42],
        [85, 42],
        [80, 52],
      ],
      '#e2e8f0',
    );
  }),
};
