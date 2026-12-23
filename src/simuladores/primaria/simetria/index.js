import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Simetrías, giros y mosaicos',
  curso: '4.º a 6.º',
  pagina: () => import('./Simetria.vue'),
  texto: 'Pinta en un lado y mira cómo aparece el reflejo.',
  dibujo: lamina('#fff', d => {
    const M = ['00110', '01221', '12332', '12321', '01210', '00121', '01201', '00100'],
      C = ['', '#7c3aed', '#f59e0b', '#e11d48'];
    M.forEach((f, y) =>
      [...f].forEach((c, i) => {
        if (+c) {
          d.caja(70 - 10 * (4 - i) + 0, 5 + y * 10, 10, 10, C[c]);
          d.caja(80 + 10 * (4 - i), 5 + y * 10, 10, 10, C[c]);
        }
      }),
    );
    d.linea(
      [
        [80, 0],
        [80, 90],
      ],
      '#1e293b',
      1.5,
    );
  }),
};
