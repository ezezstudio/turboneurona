import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Relieve y curvas de nivel',
  curso: '6.º',
  pagina: () => import('./Relieve.vue'),
  texto: 'Modela montañas y mira cómo se dibujan en un mapa.',
  dibujo: lamina('#cfe3b4', d => {
    const c = d.ctx;
    [
      [52, 34, '#c6d99a'],
      [42, 27, '#dfd58a'],
      [31, 19, '#e0b868'],
      [20, 12, '#c98f4e'],
      [9, 5, '#a86c38'],
    ].forEach(([a, b, k]) => {
      c.beginPath();
      c.ellipse(76 - a * 0.1, 45, a, b, -0.3, 0, 7);
      c.fillStyle = k;
      c.fill();
      c.strokeStyle = '#7a4a1e';
      c.lineWidth = 1;
      c.stroke();
    });
    d.texto('400', 72, 44, 8, '#fff');
    d.texto('100', 124, 68, 8, '#5b3a12');
  }),
};
