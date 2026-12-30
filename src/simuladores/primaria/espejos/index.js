import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Luz, espejos y lentes',
  curso: '5.º y 6.º',
  pagina: () => import('./Espejos.vue'),
  texto: 'Gira espejos para llevar un rayo de luz hasta la diana y prueba lentes.',
  simulador: true,
  dibujo: lamina('#0f172a', d => {
    d.linea(
      [
        [0, 66],
        [54, 66],
        [54, 22],
        [140, 22],
      ],
      '#fde047',
      3,
    );
    d.linea(
      [
        [44, 76],
        [64, 56],
      ],
      '#cbd5e1',
      4,
    );
    d.linea(
      [
        [44, 32],
        [64, 12],
      ],
      '#cbd5e1',
      4,
    );
    d.circulo(144, 22, 10, null, { trazo: '#f87171', g: 3 });
    d.circulo(144, 22, 4, '#f87171');
  }),
};
