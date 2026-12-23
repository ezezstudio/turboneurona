import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Caja de ritmos',
  curso: '4.º a 6.º',
  pagina: () => import('./Ritmos.vue'),
  texto: 'Llena compases con figuras musicales y crea tu ritmo.',
  dibujo: lamina('#fdf2f8', d => {
    for (let i = 0; i < 5; i++)
      d.linea(
        [
          [10, 25 + i * 10],
          [150, 25 + i * 10],
        ],
        '#94a3b8',
        1,
      );
    const nota = (x, y, c, llena) => {
      d.ctx.save();
      d.ctx.translate(x, y);
      d.ctx.rotate(-0.35);
      d.ctx.beginPath();
      d.ctx.ellipse(0, 0, 7.5, 5.2, 0, 0, 7);
      d.ctx.fillStyle = llena ? c : '#fdf2f8';
      d.ctx.fill();
      d.ctx.strokeStyle = c;
      d.ctx.lineWidth = 2.4;
      d.ctx.stroke();
      d.ctx.restore();
      d.linea(
        [
          [x + 7, y - 2],
          [x + 7, y - 33],
        ],
        c,
        2.2,
      );
    };
    nota(32, 60, '#9d174d', true);
    nota(66, 50, '#9d174d', false);
    nota(100, 60, '#9d174d', true);
    nota(126, 55, '#9d174d', true);
    d.linea(
      [
        [106, 27],
        [134, 22],
      ],
      '#9d174d',
      5,
    );
  }),
};
