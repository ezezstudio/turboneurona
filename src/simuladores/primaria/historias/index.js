import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Historias con caminos',
  curso: '5.º y 6.º',
  pagina: () => import('./Historias.vue'),
  texto: 'Lee un cuento en el que tú eliges, y escribe el tuyo.',
  dibujo: lamina('#f0f9ff', d => {
    d.linea(
      [
        [28, 45],
        [78, 22],
        [130, 14],
      ],
      '#64748b',
      2.5,
    );
    d.linea(
      [
        [78, 22],
        [130, 40],
      ],
      '#64748b',
      2.5,
    );
    d.linea(
      [
        [28, 45],
        [78, 68],
        [130, 72],
      ],
      '#64748b',
      2.5,
    );
    for (const [x, y, c] of [
      [28, 45, '#0369a1'],
      [78, 22, '#fff'],
      [78, 68, '#fff'],
      [130, 14, '#15803d'],
      [130, 40, '#b91c1c'],
      [130, 72, '#15803d'],
    ])
      d.caja(x - 13, y - 9, 26, 18, c, { trazo: '#334155', r: 3 });
  }),
};
