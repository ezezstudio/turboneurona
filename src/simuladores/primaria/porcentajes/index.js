import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Fracción, decimal y porcentaje',
  curso: '5.º y 6.º',
  pagina: () => import('./Porcentajes.vue'),
  texto: 'Colorea cuadros y mira la misma cantidad escrita de tres maneras.',
  dibujo: lamina('#eefaf3', d => {
    for (let i = 0; i < 100; i++)
      d.caja(12 + (i % 10) * 6.8, 11 + Math.floor(i / 10) * 6.8, 6, 6, i < 25 ? '#15803d' : '#fff', {
        trazo: '#9fcfb3',
        g: 0.6,
      });
    d.texto('25 %', 118, 22, 17, '#14532d');
    d.texto('0,25', 118, 45, 17, '#14532d');
    d.texto('1/4', 118, 68, 17, '#14532d');
  }),
};
