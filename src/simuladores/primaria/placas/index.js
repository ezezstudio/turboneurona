import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Placas, volcanes y terremotos',
  curso: '6.º',
  pagina: () => import('./Placas.vue'),
  texto: 'Empuja o separa las placas de la Tierra y mira qué relieve aparece.',
  simulador: true,
  dibujo: lamina('#a8d3ea', d => {
    d.caja(0, 62, 160, 28, '#d9531e');
    d.figura(
      [
        [0, 42],
        [48, 42],
        [62, 30],
        [72, 34],
        [80, 14],
        [86, 26],
        [96, 20],
        [110, 40],
        [160, 42],
        [160, 64],
        [92, 66],
        [80, 76],
        [68, 66],
        [0, 64],
      ],
      '#8b6a45',
      '#4a3520',
      1.5,
    );
    d.figura(
      [
        [75, 25],
        [80, 14],
        [85, 25],
        [80, 22],
      ],
      '#fff',
    );
    for (const [x, s] of [
      [24, 1],
      [136, -1],
    ]) {
      d.linea(
        [
          [x - 12 * s, 53],
          [x + 12 * s, 53],
        ],
        '#fff',
        3.5,
      );
      d.linea(
        [
          [x + 5 * s, 47],
          [x + 12 * s, 53],
          [x + 5 * s, 59],
        ],
        '#fff',
        3.5,
      );
    }
  }),
};
