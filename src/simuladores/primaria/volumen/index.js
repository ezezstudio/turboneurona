import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Volumen con cubitos',
  curso: '6.º',
  pagina: () => import('./Volumen.vue'),
  texto: 'Llena cajas con cubitos y descubre una forma rápida de contarlos.',
  dibujo: lamina('#f0f7e9', d => {
    const u = 11,
      P = (x, y, z) => [80 + (x - y) * u * 0.87, 34 + (x + y) * u * 0.5 - z * u];
    for (let z = 0; z < 2; z++)
      for (let x = 0; x < 4; x++)
        for (let y = 0; y < 3; y++) {
          if (z === 1 && x > 1) continue;
          d.figura(
            [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)],
            '#b6dd8c',
            '#3f6212',
            1,
          );
          d.figura(
            [P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)],
            '#84bf4a',
            '#3f6212',
            1,
          );
          d.figura(
            [P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)],
            '#5f9a2c',
            '#3f6212',
            1,
          );
        }
  }),
};
