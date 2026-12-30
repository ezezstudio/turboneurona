import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Diseña un animal',
  curso: '4.º y 5.º',
  pagina: () => import('./Adaptaciones.vue'),
  texto: 'Elige su piel, sus orejas y sus patas, y mira si sobrevive en el desierto o en el polo.',
  simulador: true,
  dibujo: lamina('#f3d9a4', d => {
    d.caja(80, 0, 80, 90, '#cfe3f0');
    d.caja(0, 66, 80, 24, '#dcb067');
    d.caja(80, 66, 80, 24, '#f8fbfd');
    const b = (x, k, o) => {
      d.figura(
        [
          [x - 5, 42],
          [x - 8 - o, 42 - o * 2],
          [x + 2, 38],
        ],
        k,
        '#475569',
        1,
      );
      d.traza(`M${x - 12} 46a12 11 0 1 0 24 0a12 11 0 1 0 -24 0z`, k, '#475569', 1.2);
      d.traza(`M${x + 2} 58a17 10 0 1 0 34 0a17 10 0 1 0 -34 0z`, k, '#475569', 1.2);
      d.circulo(x - 4, 45, 1.8, '#1e293b');
      d.linea(
        [
          [x + 10, 66],
          [x + 10, 74],
        ],
        k,
        5,
      );
      d.linea(
        [
          [x + 28, 66],
          [x + 28, 74],
        ],
        k,
        5,
      );
    };
    b(26, '#e2a85a', 10);
    b(106, '#fff', 3);
  }),
};
