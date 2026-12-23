import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Zonas climáticas del mundo',
  curso: '5.º y 6.º',
  pagina: () => import('./Zonas.vue'),
  texto: 'Viaja del ecuador al polo, sube montañas y mira cómo cambia el paisaje.',
  dibujo: lamina('#e2ecf5', d => {
    const c = d.ctx;
    c.save();
    c.beginPath();
    c.arc(80, 45, 38, 0, 7);
    c.clip();
    for (const [y, h, k] of [
      [7, 8, '#eef4fa'],
      [15, 15, '#8fbf8a'],
      [30, 30, '#e7b85a'],
      [60, 15, '#8fbf8a'],
      [75, 8, '#eef4fa'],
    ]) {
      c.fillStyle = k;
      c.fillRect(40, y, 80, h);
    }
    c.restore();
    d.circulo(80, 45, 38, null, { trazo: '#475569', g: 1.5 });
    d.linea(
      [
        [42, 45],
        [118, 45],
      ],
      '#b91c1c',
      1.5,
    );
    d.texto('fría', 138, 13, 9);
    d.texto('templada', 138, 25, 9);
    d.texto('cálida', 138, 45, 9);
  }),
};
