import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Fuerzas y rozamiento',
  curso: '5.º y 6.º',
  pagina: () => import('./Fuerzas.vue'),
  texto: 'Empuja una caja sobre hielo, madera o arena y mira cuánto cuesta moverla.',
  simulador: true,
  dibujo: lamina('#e6f1fa', d => {
    d.caja(0, 66, 160, 24, '#c99a62');
    d.caja(70, 30, 46, 36, '#d97757', { trazo: '#7c3a22', r: 2 });
    d.linea(
      [
        [18, 48],
        [60, 48],
      ],
      '#1d4ed8',
      5,
    );
    d.linea(
      [
        [50, 39],
        [60, 48],
        [50, 57],
      ],
      '#1d4ed8',
      5,
    );
    d.linea(
      [
        [146, 60],
        [122, 60],
      ],
      '#b91c1c',
      4,
    );
    d.linea(
      [
        [129, 54],
        [122, 60],
        [129, 66],
      ],
      '#b91c1c',
      4,
    );
  }),
};
