import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Un río, de la montaña al mar',
  curso: '5.º',
  pagina: () => import('./Rio.vue'),
  texto: 'Cambia la pendiente y el agua del río, y mira cómo talla el paisaje.',
  simulador: true,
  dibujo: lamina('#c5e4f6', d => {
    d.figura(
      [
        [0, 90],
        [0, 30],
        [26, 8],
        [48, 34],
        [70, 26],
        [160, 62],
        [160, 90],
      ],
      '#7fa65a',
    );
    d.figura(
      [
        [12, 20],
        [26, 8],
        [37, 21],
        [26, 18],
      ],
      '#fff',
    );
    d.traza('M27 22Q34 38 50 42Q62 46 76 54Q100 60 92 68Q86 76 112 74Q130 72 160 84', null, '#2f7fd1', 6);
    d.figura(
      [
        [136, 90],
        [160, 78],
        [160, 90],
      ],
      '#2f7fd1',
    );
  }),
};
