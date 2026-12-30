import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Palancas y poleas',
  curso: '5.º y 6.º',
  pagina: () => import('./Palancas.vue'),
  texto: 'Levanta una carga muy pesada con poca fuerza.',
  simulador: true,
  dibujo: lamina('#eef3f8', d => {
    d.caja(0, 76, 160, 14, '#c8b08a');
    d.figura(
      [
        [52, 76],
        [64, 54],
        [76, 76],
      ],
      '#0369a1',
    );
    d.linea(
      [
        [14, 62],
        [150, 40],
      ],
      '#7a5433',
      6,
    );
    d.caja(14, 28, 30, 30, '#6b7280', { trazo: '#374151', r: 2 });
    d.linea(
      [
        [142, 12],
        [142, 34],
      ],
      '#1d4ed8',
      4,
    );
    d.linea(
      [
        [134, 26],
        [142, 34],
        [150, 26],
      ],
      '#1d4ed8',
      4,
    );
  }),
};
