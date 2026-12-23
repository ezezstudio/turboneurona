import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Medidor de ángulos',
  curso: '4.º a 6.º',
  pagina: () => import('./Angulos.vue'),
  texto: 'Abre un ángulo, calcula a ojo cuánto mide y compruébalo.',
  dibujo: lamina('#fdf2f0', d => {
    d.ctx.beginPath();
    d.ctx.arc(80, 72, 52, Math.PI, 0);
    d.ctx.closePath();
    d.ctx.fillStyle = 'rgba(180,210,235,.7)';
    d.ctx.fill();
    d.ctx.strokeStyle = '#5b87ad';
    d.ctx.lineWidth = 1.2;
    d.ctx.stroke();
    for (let g = 0; g <= 180; g += 10) {
      const a = (g * Math.PI) / 180,
        r = g % 30 ? 47 : 43;
      d.linea(
        [
          [80 + 52 * Math.cos(a), 72 - 52 * Math.sin(a)],
          [80 + r * Math.cos(a), 72 - r * Math.sin(a)],
        ],
        '#5b87ad',
        1,
      );
    }
    d.ctx.beginPath();
    d.ctx.moveTo(80, 72);
    d.ctx.arc(80, 72, 20, 0, -Math.PI / 3, true);
    d.ctx.fillStyle = '#f59e7b';
    d.ctx.fill();
    d.linea(
      [
        [142, 72],
        [80, 72],
        [114, 13],
      ],
      '#b4232a',
      3.5,
    );
  }),
};
