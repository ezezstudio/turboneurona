import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Los sentidos',
  curso: '4.º y 5.º',
  pagina: () => import('./Sentidos.vue'),
  texto: 'Ordena el camino que siguen la luz, el sonido o un olor hasta el cerebro.',
  dibujo: lamina('#f5e9f4', d => {
    d.traza('M18 45Q46 18 74 45Q46 72 18 45z', '#fff', '#334155', 2);
    d.circulo(46, 45, 12, '#0f766e');
    d.circulo(46, 45, 5.5, '#0f172a');
    d.linea(
      [
        [76, 45],
        [100, 45],
      ],
      '#ca8a04',
      4,
    );
    d.traza(
      'M104 48C98 30 116 18 126 26C142 20 154 36 146 50C142 64 126 66 122 58C112 62 104 58 104 48z',
      '#eba3b4',
      '#9f4560',
      1.8,
    );
  }),
};
