import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Batalla de coordenadas',
  curso: '4.º a 6.º',
  pagina: () => import('./Coordenadas.vue'),
  texto: 'Encuentra los barcos escondidos usando dos números.',
  dibujo: lamina('#1d5f8f', d => {
    for (let i = 0; i <= 14; i++)
      d.linea(
        [
          [10 + i * 10, 0],
          [10 + i * 10, 90],
        ],
        'rgba(255,255,255,.25)',
        0.6,
      );
    for (let i = 0; i < 9; i++)
      d.linea(
        [
          [0, 5 + i * 10],
          [160, 5 + i * 10],
        ],
        'rgba(255,255,255,.25)',
        0.6,
      );
    d.linea(
      [
        [20, 0],
        [20, 90],
      ],
      '#fff',
      1.8,
    );
    d.linea(
      [
        [0, 75],
        [160, 75],
      ],
      '#fff',
      1.8,
    );
    d.figura(
      [
        [84, 38],
        [126, 38],
        [118, 50],
        [92, 50],
      ],
      '#cbd5e1',
    );
    d.caja(98, 29, 14, 9, '#94a3b8');
    d.circulo(60, 45, 4, '#fff');
    d.linea(
      [
        [60, 75],
        [60, 45],
        [20, 45],
      ],
      '#fde047',
      1.5,
    );
    d.texto('(4, 3)', 60, 33, 11, '#fff');
  }),
};
