import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Fotosíntesis',
  curso: '5.º y 6.º',
  pagina: () => import('./Fotosintesis.vue'),
  texto: 'Dale luz, agua y dióxido de carbono a una planta y cuenta las burbujas de oxígeno.',
  simulador: true,
  dibujo: lamina('#cfe8f6', d => {
    d.circulo(20, 18, 11, '#fbbf24');
    d.linea(
      [
        [34, 26],
        [62, 40],
      ],
      '#fbbf24',
      3,
    );
    d.linea(
      [
        [28, 34],
        [54, 52],
      ],
      '#fbbf24',
      3,
    );
    d.traza('M62 72Q58 28 118 14Q134 62 62 72z', '#3f9142', '#256b2e', 1.5);
    d.traza('M62 72Q86 44 116 18', null, '#256b2e', 1.8);
    for (const [x, y, r] of [
      [134, 28, 5],
      [146, 44, 4],
      [132, 56, 3.4],
      [146, 16, 3],
    ])
      d.circulo(x, y, r, '#fff', { trazo: '#3b82f6', g: 1.2 });
  }),
};
