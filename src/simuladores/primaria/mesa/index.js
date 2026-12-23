import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Del campo a la mesa',
  curso: '4.º y 5.º',
  pagina: () => import('./Mesa.vue'),
  texto: 'Ordena el camino de un alimento y mira quién trabaja en él.',
  dibujo: lamina('#fef9e7', d => {
    d.caja(0, 66, 160, 24, '#cbd5e1');
    d.linea(
      [
        [0, 78],
        [160, 78],
      ],
      '#fff',
      2,
    );
    for (let i = 0; i < 6; i++) {
      d.linea(
        [
          [8 + i * 6, 66],
          [8 + i * 6, 44],
        ],
        '#a16207',
        1.6,
      );
      d.ctx.fillStyle = '#e0b84a';
      d.ctx.beginPath();
      d.ctx.ellipse(8 + i * 6, 42, 2.4, 6, 0, 0, 7);
      d.ctx.fill();
    }
    d.caja(56, 36, 36, 30, '#0369a1');
    d.figura(
      [
        [92, 46],
        [104, 46],
        [110, 56],
        [110, 66],
        [92, 66],
      ],
      '#38bdf8',
      '#0c4a6e',
      1.2,
    );
    d.circulo(66, 68, 6, '#1e293b');
    d.circulo(100, 68, 6, '#1e293b');
    d.ctx.fillStyle = '#d99a52';
    d.ctx.beginPath();
    d.ctx.ellipse(136, 56, 19, 10, 0, 0, 7);
    d.ctx.fill();
    for (const x of [128, 136, 144])
      d.linea(
        [
          [x - 3, 52],
          [x + 3, 60],
        ],
        '#8a5a2c',
        1.6,
      );
  }),
};
