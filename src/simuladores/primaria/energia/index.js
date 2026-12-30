import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Energía para una ciudad',
  curso: '6.º',
  pagina: () => import('./Energia.vue'),
  texto: 'Reparte sol, viento, agua y gas para que nadie se quede a oscuras.',
  simulador: true,
  dibujo: lamina('#dcecf8', d => {
    d.circulo(26, 20, 11, '#fbbf24');
    d.caja(0, 74, 160, 16, '#6a9b52');
    for (const [x, h] of [
      [96, 34],
      [112, 46],
      [130, 28],
    ]) {
      d.caja(x, 74 - h, 14, h, '#475569');
      for (let y = 78 - h; y < 70; y += 8) {
        d.caja(x + 3, y, 3, 4, '#fde68a');
        d.caja(x + 8, y, 3, 4, '#fde68a');
      }
    }
    d.linea(
      [
        [62, 74],
        [62, 36],
      ],
      '#fff',
      3,
    );
    for (const a of [-1.57, 0.52, 2.6])
      d.linea(
        [
          [62, 36],
          [62 + 20 * Math.cos(a), 36 + 20 * Math.sin(a)],
        ],
        '#fff',
        3.5,
      );
    d.figura(
      [
        [12, 74],
        [20, 58],
        [46, 58],
        [38, 74],
      ],
      '#1e3a8a',
      '#93c5fd',
      1,
    );
  }),
};
