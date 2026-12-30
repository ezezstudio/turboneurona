import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Engranajes',
  curso: '6.º',
  pagina: () => import('./Engranajes.vue'),
  texto: 'Combina ruedas dentadas y mira cómo cambian la velocidad y el giro.',
  simulador: true,
  dibujo: lamina('#eef3f8', d => {
    const g = (cx, cy, z, r, a, c) => {
      const p = [];
      for (let i = 0; i < z; i++)
        for (const [f, q] of [
          [-0.28, r - 4],
          [-0.16, r + 4],
          [0.16, r + 4],
          [0.28, r - 4],
        ]) {
          const t = a + ((i + f) * 2 * Math.PI) / z;
          p.push([cx + q * Math.cos(t), cy + q * Math.sin(t)]);
        }
      d.figura(p, c, '#334155', 1.5);
      d.circulo(cx, cy, 5, '#fff', { trazo: '#334155' });
    };
    g(56, 45, 16, 32, 0, '#3b82c4');
    g(112, 45, 12, 24, Math.PI + Math.PI / 12, '#e0a52e');
  }),
};
