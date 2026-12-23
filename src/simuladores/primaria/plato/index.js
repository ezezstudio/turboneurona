import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Un plato saludable',
  curso: '4.º a 6.º',
  pagina: () => import('./Plato.vue'),
  texto: 'Prepara un menú y comprueba si está equilibrado.',
  dibujo: lamina('#eaf3ec', d => {
    const c = d.ctx;
    d.circulo(80, 45, 40, '#fff', { trazo: '#cbd5e1', g: 2 });
    const s = (a, b, k) => {
      c.beginPath();
      c.moveTo(80, 45);
      c.arc(80, 45, 32, a, b);
      c.closePath();
      c.fillStyle = k;
      c.fill();
    };
    s(Math.PI / 2, Math.PI * 1.5, '#4aa04a');
    s(-Math.PI / 2, 0, '#d9a441');
    s(0, Math.PI / 2, '#c2554a');
    d.linea(
      [
        [80, 13],
        [80, 77],
      ],
      '#fff',
      2,
    );
    d.linea(
      [
        [80, 45],
        [112, 45],
      ],
      '#fff',
      2,
    );
    d.linea(
      [
        [24, 18],
        [24, 74],
      ],
      '#94a3b8',
      3,
    );
    d.linea(
      [
        [137, 18],
        [137, 74],
      ],
      '#94a3b8',
      3,
    );
  }),
};
