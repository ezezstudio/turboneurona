import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Red de sinónimos y antónimos',
  curso: '4.º y 5.º',
  pagina: () => import('./Sinonimos.vue'),
  texto: 'Salta de palabra en palabra hasta llegar a la meta.',
  dibujo: lamina('#ecfeff', d => {
    d.linea(
      [
        [38, 28],
        [104, 28],
      ],
      '#0369a1',
      4,
    );
    d.ctx.setLineDash([6, 5]);
    d.linea(
      [
        [112, 34],
        [80, 66],
      ],
      '#c2410c',
      4,
    );
    d.ctx.setLineDash([]);
    for (const [t, x, y] of [
      ['feliz', 34, 28],
      ['alegre', 116, 28],
      ['triste', 80, 68],
    ]) {
      d.caja(x - 26, y - 12, 52, 24, '#fff', { trazo: '#334155', r: 4 });
      d.texto(t, x, y + 1, 14);
    }
  }),
};
