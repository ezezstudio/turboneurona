import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La balanza de las igualdades',
  curso: '5.º y 6.º',
  pagina: () => import('./Balanza.vue'),
  texto: 'Quita lo mismo de los dos platos hasta saber cuánto pesa la caja.',
  dibujo: lamina('#f6f0e4', d => {
    d.linea(
      [
        [80, 22],
        [80, 78],
      ],
      '#64748b',
      4,
    );
    d.linea(
      [
        [55, 80],
        [105, 80],
      ],
      '#64748b',
      5,
    );
    d.linea(
      [
        [28, 26],
        [132, 26],
      ],
      '#475569',
      4,
    );
    d.circulo(80, 26, 4, '#475569');
    for (const x of [32, 128]) {
      d.linea(
        [
          [x, 27],
          [x - 20, 56],
        ],
        '#94a3b8',
        1,
      );
      d.linea(
        [
          [x, 27],
          [x + 20, 56],
        ],
        '#94a3b8',
        1,
      );
      d.caja(x - 24, 56, 48, 4, '#475569', { r: 2 });
    }
    d.caja(14, 40, 16, 16, '#d97706', { r: 1 });
    d.texto('?', 22, 48.5, 11, '#fff');
    d.circulo(42, 49, 7, '#0369a1');
    d.texto('3', 42, 49.5, 8, '#fff');
    d.circulo(120, 49, 7, '#0369a1');
    d.circulo(136, 49, 7, '#0369a1');
    d.texto('5', 120, 49.5, 8, '#fff');
    d.texto('5', 136, 49.5, 8, '#fff');
  }),
};
