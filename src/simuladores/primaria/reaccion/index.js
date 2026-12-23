import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Tiempo de reacción',
  curso: '5.º y 6.º',
  pagina: () => import('./Reaccion.vue'),
  texto: 'Mide tus reflejos, haz varios intentos y calcula la media.',
  dibujo: lamina('#e6f4ea', d => {
    d.circulo(80, 48, 32, '#fff', { trazo: '#334155', g: 3 });
    d.caja(75, 7, 10, 9, '#334155');
    d.linea(
      [
        [80, 48],
        [80, 26],
      ],
      '#15803d',
      3,
    );
    d.linea(
      [
        [80, 48],
        [96, 56],
      ],
      '#334155',
      2.4,
    );
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      d.linea(
        [
          [80 + 27 * Math.cos(a), 48 + 27 * Math.sin(a)],
          [80 + 30 * Math.cos(a), 48 + 30 * Math.sin(a)],
        ],
        '#334155',
        1.6,
      );
    }
    d.circulo(80, 48, 3, '#334155');
  }),
};
