import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Taller de poesía',
  curso: '5.º y 6.º',
  pagina: () => import('./Poesia.vue'),
  texto: 'Escribe versos y mira cuántas sílabas tienen y si riman.',
  dibujo: lamina('#fdf4ff', d => {
    [
      [24, 100],
      [40, 82],
      [56, 100],
      [72, 82],
    ].forEach(([y, w], i) => {
      d.linea(
        [
          [14, y],
          [14 + w, y],
        ],
        '#701a75',
        3,
      );
      d.circulo(136, y, 7.5, i % 2 ? '#c026d3' : '#0369a1');
      d.texto(i % 2 ? 'b' : 'a', 136, y + 1, 11, '#fff');
    });
  }),
};
