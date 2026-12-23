import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Reloj y duración',
  curso: '4.º y 5.º',
  pagina: () => import('./Reloj.vue'),
  texto: 'Mueve las agujas y calcula cuánto tarda un tren.',
  dibujo: lamina('#e6eef5', d => {
    for (const [x, h, m] of [
      [42, 10, 10],
      [118, 11, 45],
    ]) {
      d.circulo(x, 45, 32, '#fff', { trazo: '#334155', g: 4 });
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        d.linea(
          [
            [x + 27 * Math.sin(a), 45 - 27 * Math.cos(a)],
            [x + 24 * Math.sin(a), 45 - 24 * Math.cos(a)],
          ],
          '#334155',
          1.5,
        );
      }
      const A = ((h + m / 60) * Math.PI) / 6,
        B = (m * Math.PI) / 30;
      d.linea(
        [
          [x, 45],
          [x + 14 * Math.sin(A), 45 - 14 * Math.cos(A)],
        ],
        '#334155',
        4,
      );
      d.linea(
        [
          [x, 45],
          [x + 21 * Math.sin(B), 45 - 21 * Math.cos(B)],
        ],
        '#e11d48',
        2.5,
      );
    }
  }),
};
