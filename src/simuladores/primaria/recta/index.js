import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Recta numérica con zoom',
  curso: '4.º y 5.º',
  pagina: () => import('./Recta.vue'),
  texto: 'Amplía entre dos números y descubre los decimales que hay dentro.',
  dibujo: lamina('#eef6ff', d => {
    d.figura(
      [
        [62, 30],
        [74, 30],
        [146, 62],
        [14, 62],
      ],
      '#cfe3fa',
    );
    for (const [y, x0, x1] of [
      [28, 14, 146],
      [64, 14, 146],
    ]) {
      d.linea(
        [
          [x0, y],
          [x1, y],
        ],
        '#0369a1',
        2.5,
      );
      for (let i = 0; i <= 11; i++)
        d.linea(
          [
            [x0 + i * 12, y - 4],
            [x0 + i * 12, y + 4],
          ],
          '#0369a1',
          2,
        );
    }
    d.texto('3', 62, 15, 13);
    d.texto('4', 74, 15, 13);
    d.texto('3,1', 26, 78, 9);
    d.texto('3,5', 80, 78, 9);
    d.texto('3,9', 134, 78, 9);
  }),
};
