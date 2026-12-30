import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Elecciones en clase',
  curso: '6.º',
  pagina: () => import('./Elecciones.vue'),
  texto: 'Reparte los votos y mira cómo se convierten en escaños.',
  simulador: true,
  dibujo: lamina('#f8fafc', d => {
    const c = ['#2a78d6', '#2a78d6', '#2a78d6', '#1baf7a', '#1baf7a', '#eda100', '#eda100', '#eda100', '#4a3aa7'];
    for (const [r, n] of [
      [62, 9],
      [42, 6],
    ])
      for (let i = 0; i < n; i++) {
        const a = Math.PI - (i * Math.PI) / (n - 1);
        d.circulo(80 + r * Math.cos(a), 78 - r * Math.sin(a), 7.5, c[Math.floor((i * 9) / n)]);
      }
  }),
};
