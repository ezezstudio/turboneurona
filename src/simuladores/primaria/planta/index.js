import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Cultiva una planta',
  curso: '4.º',
  pagina: () => import('./Planta.vue'),
  texto: 'Haz un experimento con dos macetas y averigua qué necesita una semilla.',
  simulador: true,
  dibujo: lamina('#dff0e2', d => {
    const m = (x, k) => {
      d.figura(
        [
          [x - 17, 60],
          [x + 17, 60],
          [x + 12, 84],
          [x - 12, 84],
        ],
        '#c2643a',
      );
      d.caja(x - 19, 56, 38, 7, '#a9502b');
      d.linea(
        [
          [x, 56],
          [x, 56 - k],
        ],
        k > 20 ? '#3f9142' : '#c9c25a',
        3,
      );
    };
    m(48, 42);
    m(112, 14);
    d.traza('M48 34Q30 32 28 18Q46 18 48 34z', '#4aa04a');
    d.traza('M48 24Q66 22 70 8Q50 8 48 24z', '#4aa04a');
    d.circulo(48, 12, 7, '#facc15');
    d.traza('M112 44Q102 42 101 36Q111 36 112 44z', '#d9d27a');
  }),
};
