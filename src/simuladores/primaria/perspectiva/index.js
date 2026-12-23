import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Taller de perspectiva',
  curso: '6.º',
  pagina: () => import('./Perspectiva.vue'),
  texto: 'Mueve el punto de fuga y mira cómo cambia la calle.',
  dibujo: lamina('#dbeafe', d => {
    d.caja(0, 42, 160, 48, '#c9d6b0');
    d.figura(
      [
        [80, 42],
        [30, 90],
        [130, 90],
      ],
      '#94a3b8',
    );
    d.figura(
      [
        [4, 8],
        [40, 25],
        [40, 63],
        [4, 84],
      ],
      '#f4a261',
      '#7c2d12',
      1.4,
    );
    d.figura(
      [
        [156, 14],
        [118, 28],
        [118, 60],
        [156, 78],
      ],
      '#2a9d8f',
      '#134e4a',
      1.4,
    );
    d.linea(
      [
        [80, 42],
        [4, 8],
      ],
      '#dc2626',
      1,
    );
    d.linea(
      [
        [80, 42],
        [156, 14],
      ],
      '#dc2626',
      1,
    );
    d.circulo(80, 42, 4, '#dc2626');
  }),
};
