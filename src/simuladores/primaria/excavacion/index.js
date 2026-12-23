import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Excavación arqueológica',
  curso: '4.º y 5.º',
  pagina: () => import('./Excavacion.vue'),
  texto: 'Excava capa a capa y descubre de qué época es cada objeto.',
  dibujo: lamina('#dbeafe', d => {
    [
      ['#8a6a45', 30],
      ['#b08a55', 47],
      ['#8f5f3c', 62],
      ['#5f4a3a', 76],
    ].forEach(([c, y]) => d.caja(0, y, 160, 20, c));
    d.caja(62, 30, 40, 40, '#dbeafe');
    d.ctx.fillStyle = '#d97745';
    d.ctx.beginPath();
    d.ctx.ellipse(82, 60, 9, 12, 0, 0, 7);
    d.ctx.fill();
    d.caja(78, 40, 8, 10, '#d97745');
    d.linea(
      [
        [118, 8],
        [100, 34],
      ],
      '#92400e',
      4,
    );
    d.figura(
      [
        [104, 26],
        [94, 34],
        [96, 44],
        [106, 36],
      ],
      '#94a3b8',
      '#475569',
      1.2,
    );
  }),
};
