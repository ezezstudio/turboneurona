import { lamina } from '../../../motor/dibujo.js';
import mapa from '../../../datos/espana.json';

export default {
  titulo: 'Climas de España',
  curso: '5.º y 6.º',
  pagina: () => import('./Climas.vue'),
  texto: 'Compara la temperatura, la lluvia y las plantas de siete lugares.',
  dibujo: lamina('#a9d6f0', d => {
    const c = d.ctx;
    c.save();
    c.translate(26, 5);
    c.scale(0.95, 0.95);
    c.fillStyle = '#f2d08b';
    c.fill(new Path2D(mapa.espana));
    c.fillStyle = '#d6cfbf';
    c.fill(new Path2D(mapa.portugal));
    c.restore();
    for (const [x, y, k] of [
      [47.5, 7.4, '#15803d'],
      [48, 37, '#b45309'],
      [97, 46, '#d97706'],
      [58, 73, '#ca8a04'],
      [32, 60, '#b45309'],
    ])
      d.circulo(26 + x * 0.95, 5 + y * 0.95, 4, k, { trazo: '#fff', g: 1.2 });
  }),
};
