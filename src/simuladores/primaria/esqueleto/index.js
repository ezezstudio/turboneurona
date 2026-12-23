import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Esqueleto y músculos',
  curso: '4.º y 5.º',
  pagina: () => import('./Esqueleto.vue'),
  texto: 'Monta el esqueleto y mueve un brazo con el bíceps y el tríceps.',
  dibujo: lamina('#24405f', d => {
    const h = '#f4ead2';
    d.circulo(80, 17, 11, h);
    d.caja(75, 25, 10, 7, h, { r: 2 });
    d.circulo(76, 16, 2.5, '#24405f');
    d.circulo(84, 16, 2.5, '#24405f');
    d.linea(
      [
        [80, 32],
        [80, 62],
      ],
      h,
      4,
    );
    for (let i = 0; i < 4; i++)
      d.linea(
        [
          [66 + i, 38 + i * 5],
          [94 - i, 38 + i * 5],
        ],
        h,
        2.6,
      );
    d.linea(
      [
        [62, 36],
        [98, 36],
      ],
      h,
      3.4,
    );
    d.linea(
      [
        [62, 36],
        [52, 52],
        [46, 68],
      ],
      h,
      3.6,
    );
    d.linea(
      [
        [98, 36],
        [116, 46],
        [122, 26],
      ],
      h,
      3.6,
    );
    d.figura(
      [
        [68, 60],
        [92, 60],
        [86, 70],
        [74, 70],
      ],
      h,
    );
    d.linea(
      [
        [74, 68],
        [70, 90],
      ],
      h,
      4,
    );
    d.linea(
      [
        [86, 68],
        [90, 90],
      ],
      h,
      4,
    );
  }),
};
