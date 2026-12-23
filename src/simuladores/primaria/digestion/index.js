import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El viaje de un bocado',
  curso: '5.º y 6.º',
  pagina: () => import('./Digestion.vue'),
  texto: 'Acompaña la comida por el aparato digestivo y haz trabajar a cada órgano.',
  dibujo: lamina('#fbe3d6', d => {
    d.circulo(80, 14, 10, '#e8b896');
    d.linea(
      [
        [80, 20],
        [80, 40],
      ],
      '#c2554a',
      4,
    );
    d.traza('M80 38C104 36 106 58 84 58C74 58 76 46 80 38z', '#d9756a', '#9c352b', 1.2);
    d.traza('M82 58C60 60 60 82 100 80M60 84V62H104V84', null, '#a8483e', 4.5);
    d.traza('M70 66Q80 62 92 66T72 72T92 77', null, '#e79a8e', 4);
  }),
};
