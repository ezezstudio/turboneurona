import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El presupuesto del ayuntamiento',
  curso: '6.º',
  pagina: () => import('./Presupuesto.vue'),
  texto: 'Reparte el dinero entre los servicios y mira qué pasa en la ciudad.',
  simulador: true,
  dibujo: lamina('#ecfdf5', d => {
    d.figura(
      [
        [36, 34],
        [80, 12],
        [124, 34],
      ],
      '#94a3b8',
      '#475569',
      1.5,
    );
    d.caja(42, 36, 76, 36, '#e2e8f0', { trazo: '#475569' });
    for (const x of [52, 68, 84, 100]) d.caja(x, 40, 8, 32, '#fff', { trazo: '#475569', g: 1 });
    d.caja(32, 72, 96, 8, '#94a3b8', { trazo: '#475569' });
    for (const [x, y] of [
      [18, 74],
      [18, 68],
      [18, 62],
      [142, 74],
      [142, 68],
    ]) {
      d.ctx.beginPath();
      d.ctx.ellipse(x, y, 11, 4.5, 0, 0, 7);
      d.ctx.fillStyle = '#fbbf24';
      d.ctx.fill();
      d.ctx.strokeStyle = '#a16207';
      d.ctx.lineWidth = 1.2;
      d.ctx.stroke();
    }
  }),
};
