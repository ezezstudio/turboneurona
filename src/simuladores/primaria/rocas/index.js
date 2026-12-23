import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Laboratorio de rocas y minerales',
  curso: '4.º y 5.º',
  pagina: () => import('./Rocas.vue'),
  texto: 'Raya, moja y prueba piedras misteriosas hasta saber cuáles son.',
  dibujo: lamina('#e6e2da', d => {
    d.figura(
      [
        [18, 66],
        [24, 40],
        [44, 28],
        [62, 42],
        [58, 68],
      ],
      '#d6a5b4',
      '#7a4a58',
      1.5,
    );
    for (const [x, y, c] of [
      [32, 48, '#fff'],
      [44, 40, '#444'],
      [48, 58, '#fff'],
      [36, 60, '#444'],
      [54, 50, '#444'],
    ])
      d.circulo(x, y, 2.6, c);
    d.figura(
      [
        [84, 70],
        [84, 36],
        [92, 22],
        [100, 36],
        [100, 70],
      ],
      '#dff1f7',
      '#6795a8',
      1.5,
    );
    d.figura(
      [
        [98, 70],
        [101, 48],
        [109, 38],
        [116, 50],
        [115, 70],
      ],
      '#c6e5ef',
      '#6795a8',
      1.5,
    );
    d.caja(124, 46, 22, 22, '#d9b13b', { trazo: '#7a5b0c', r: 1 });
    d.figura(
      [
        [124, 46],
        [130, 40],
        [152, 40],
        [146, 46],
      ],
      '#f0d272',
      '#7a5b0c',
      1,
    );
    d.figura(
      [
        [146, 46],
        [152, 40],
        [152, 62],
        [146, 68],
      ],
      '#b58e22',
      '#7a5b0c',
      1,
    );
  }),
};
