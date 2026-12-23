import { lamina } from '../../../motor/dibujo.js';
import { pintaMapa } from '../../../motor/mundo.js';

export default {
  titulo: 'El tesoro de los meridianos',
  curso: '5.º y 6.º',
  pagina: () => import('./Tesoro.vue'),
  texto: 'Usa la latitud y la longitud para encontrar tesoros por el mundo.',
  dibujo: lamina('#e9d9b0', d => {
    pintaMapa(d.ctx, 0, 5, 160, '#c2a464');
    for (let i = 1; i < 8; i++)
      d.linea(
        [
          [i * 20, 0],
          [i * 20, 90],
        ],
        'rgba(120,80,30,.35)',
        0.7,
      );
    for (let i = 0; i < 5; i++)
      d.linea(
        [
          [0, 5 + i * 20],
          [160, 5 + i * 20],
        ],
        'rgba(120,80,30,.35)',
        0.7,
      );
    d.linea(
      [
        [0, 45],
        [160, 45],
      ],
      '#b91c1c',
      1.4,
    );
    d.linea(
      [
        [80, 0],
        [80, 90],
      ],
      '#b91c1c',
      1.4,
    );
    d.linea(
      [
        [110, 26],
        [122, 38],
      ],
      '#7f1d1d',
      4.5,
    );
    d.linea(
      [
        [122, 26],
        [110, 38],
      ],
      '#7f1d1d',
      4.5,
    );
  }),
};
