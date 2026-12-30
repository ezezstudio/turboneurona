import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Construye una ciudad romana',
  curso: '5.º',
  pagina: () => import('./Romana.vue'),
  texto: 'Coloca el foro, las termas y las casas, y trae el agua.',
  simulador: true,
  dibujo: lamina('#dbeafe', d => {
    d.caja(0, 74, 160, 16, '#a3b18a');
    for (let i = 0; i < 5; i++) {
      const x = 6 + i * 31;
      d.caja(x, 30, 31, 44, '#d6b98c', { trazo: '#8a6a3c' });
      d.ctx.fillStyle = '#dbeafe';
      d.ctx.beginPath();
      d.ctx.arc(x + 15.5, 52, 10, Math.PI, 0);
      d.ctx.lineTo(x + 25.5, 74);
      d.ctx.lineTo(x + 5.5, 74);
      d.ctx.fill();
      d.ctx.stroke();
    }
    d.caja(0, 24, 160, 7, '#38bdf8', { trazo: '#8a6a3c' });
  }),
};
