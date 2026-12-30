import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Polinización',
  curso: '4.º y 5.º',
  pagina: () => import('./Polinizacion.vue'),
  texto: 'Lleva la abeja de flor en flor y consigue que salgan frutos.',
  simulador: true,
  dibujo: lamina('#d3ecf8', d => {
    d.caja(0, 72, 160, 18, '#6ba368');
    for (const [x, k] of [
      [34, '#f472b6'],
      [124, '#f472b6'],
    ]) {
      d.linea(
        [
          [x, 74],
          [x, 44],
        ],
        '#3f9142',
        3,
      );
      for (let i = 0; i < 6; i++) d.circulo(x + 11 * Math.cos(i * 1.047), 38 + 11 * Math.sin(i * 1.047), 7, k);
      d.circulo(x, 38, 6.5, '#facc15');
    }
    d.traza('M48 30Q78 2 108 28', null, '#64748b', 1.4);
    d.circulo(78, 20, 6, '#fff');
    d.circulo(86, 19, 5, '#fff');
    d.traza('M70 28a11 7 0 1 0 22 0a11 7 0 1 0 -22 0z', '#f5b301', '#3b2a0a', 1.2);
    d.caja(77, 22, 3, 12, '#3b2a0a');
    d.caja(84, 22, 3, 12, '#3b2a0a');
  }),
};
