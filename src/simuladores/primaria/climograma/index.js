import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Construye un climograma',
  curso: '6.º',
  pagina: () => import('./Construye.vue'),
  texto: 'Coloca las barras de lluvia y la línea de temperatura, y adivina el clima.',
  dibujo: lamina('#f1f5fb', d => {
    d.linea(
      [
        [16, 80],
        [146, 80],
      ],
      '#475569',
      1.5,
    );
    [44, 40, 36, 38, 28, 16, 8, 14, 30, 48, 54, 48].forEach((h, i) => d.caja(20 + i * 10.4, 80 - h, 7.5, h, '#3b82f6'));
    d.linea(
      [28, 30, 34, 38, 46, 56, 63, 62, 52, 42, 33, 29].map((h, i) => [23.7 + i * 10.4, 84 - h]),
      '#dc2626',
      2.5,
    );
  }),
};
