import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Gravedad en otros mundos',
  curso: '5.º y 6.º',
  pagina: () => import('./Gravedad.vue'),
  texto: 'Salta en la Luna, en Marte o en Júpiter y compara con la Tierra.',
  simulador: true,
  dibujo: lamina('#0b1020', d => {
    for (const [x, y] of [
      [20, 14],
      [60, 24],
      [140, 12],
      [112, 30],
      [84, 9],
      [30, 44],
      [150, 46],
    ])
      d.circulo(x, y, 0.8, '#fff');
    d.circulo(132, 24, 11, '#5b9bd5');
    d.circulo(128, 21, 4, '#6ba368');
    d.circulo(80, 190, 126, '#a7a6ab');
    d.circulo(38, 78, 6, '#8f8e94');
    d.circulo(116, 80, 8, '#8f8e94');
    d.traza('M52 66Q74 8 96 66', null, '#fde047', 1.6);
    d.caja(69, 32, 11, 14, '#f8fafc', { r: 3 });
    d.circulo(74.5, 27, 6, '#f8fafc');
    d.caja(71, 24.5, 8, 5, '#f59e0b', { r: 2 });
    d.linea(
      [
        [72, 46],
        [68, 53],
      ],
      '#f8fafc',
      3.5,
    );
    d.linea(
      [
        [77, 46],
        [82, 52],
      ],
      '#f8fafc',
      3.5,
    );
    d.linea(
      [
        [70, 35],
        [62, 30],
      ],
      '#f8fafc',
      3,
    );
    d.linea(
      [
        [79, 35],
        [87, 31],
      ],
      '#f8fafc',
      3,
    );
  }),
};
