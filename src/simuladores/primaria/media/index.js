import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Gráficos y media',
  curso: '4.º a 6.º',
  pagina: () => import('./Media.vue'),
  texto: 'Cambia los datos, elige un gráfico y mira cómo se mueve la media.',
  dibujo: lamina('#f1f5fb', d => {
    d.linea(
      [
        [16, 78],
        [146, 78],
      ],
      '#475569',
      2,
    );
    [30, 52, 24, 44, 58].forEach((a, i) => d.caja(24 + i * 25, 78 - a, 17, a, '#2a78d6', { r: 1 }));
    d.linea(
      [
        [14, 36.4],
        [148, 36.4],
      ],
      '#e11d48',
      2.5,
    );
  }),
};
