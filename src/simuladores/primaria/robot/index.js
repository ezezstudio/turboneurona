import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Robot programable',
  curso: '4.º a 6.º',
  pagina: () => import('./Robot.vue'),
  texto: 'Encadena órdenes y bucles para que el robot llegue a la meta.',
  simulador: true,
  dibujo: lamina('#eef2f7', d => {
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 4; j++)
        d.caja(20 + i * 20, 5 + j * 20, 19, 19, (i === 2 && j < 3) || (i === 4 && j > 0) ? '#475569' : '#fff');
    d.caja(23, 28, 13, 14, '#0369a1', { r: 3 });
    d.circulo(27, 34, 2, '#fff');
    d.circulo(33, 34, 2, '#fff');
    d.linea(
      [
        [29.5, 28],
        [29.5, 23],
      ],
      '#0369a1',
      1.6,
    );
    d.figura(
      [
        [124, 8],
        [136, 13],
        [124, 18],
      ],
      '#16a34a',
    );
    d.linea(
      [
        [124, 8],
        [124, 23],
      ],
      '#1e293b',
      1.6,
    );
  }),
};
