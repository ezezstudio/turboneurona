import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Efecto invernadero',
  curso: '6.º',
  pagina: () => import('./Invernadero.vue'),
  texto: 'Cambia los gases del aire y mira cómo sube o baja la temperatura de la Tierra.',
  simulador: true,
  dibujo: lamina('#10264a', d => {
    d.circulo(80, 118, 72, '#3f8f5a');
    d.circulo(80, 118, 90, null, { trazo: 'rgba(147,197,253,.55)', g: 12 });
    d.circulo(18, 16, 13, '#fbbf24');
    d.linea(
      [
        [32, 24],
        [66, 44],
      ],
      '#fde047',
      3,
    );
    d.traza('M84 46L100 26L112 46', null, '#f87171', 3);
    d.traza('M62 50L50 12', null, '#f87171', 3);
  }),
};
