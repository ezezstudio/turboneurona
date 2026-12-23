import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Cuerpos geométricos',
  curso: '5.º y 6.º',
  pagina: () => import('./Cuerpos.vue'),
  texto: 'Pliega un recortable hasta formar cubos, pirámides, cilindros y conos.',
  dibujo: lamina('#e8f0fb', d => {
    const c = (x, y) => d.caja(x, y, 15, 15, '#7fb2e5', { trazo: '#1e4e79', g: 1.2 });
    c(12, 37);
    c(27, 37);
    c(42, 37);
    c(57, 37);
    c(27, 22);
    c(27, 52);
    d.linea(
      [
        [80, 45],
        [94, 45],
      ],
      '#1e4e79',
      2.5,
    );
    d.linea(
      [
        [89, 40],
        [94, 45],
        [89, 50],
      ],
      '#1e4e79',
      2.5,
    );
    d.figura(
      [
        [106, 34],
        [124, 24],
        [142, 34],
        [124, 44],
      ],
      '#a9cdf0',
      '#1e4e79',
    );
    d.figura(
      [
        [106, 34],
        [124, 44],
        [124, 65],
        [106, 55],
      ],
      '#7fb2e5',
      '#1e4e79',
    );
    d.figura(
      [
        [142, 34],
        [124, 44],
        [124, 65],
        [142, 55],
      ],
      '#5a93cc',
      '#1e4e79',
    );
  }),
};
