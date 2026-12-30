import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Mezcla de colores',
  curso: '4.º a 6.º',
  pagina: () => import('./Colores.vue'),
  texto: 'Mezcla luces y mezcla pinturas. No sale lo mismo.',
  simulador: true,
  dibujo: lamina('#111827', d => {
    d.ctx.globalCompositeOperation = 'screen';
    d.circulo(80, 32, 25, '#ff0000');
    d.circulo(64, 58, 25, '#00ff00');
    d.circulo(96, 58, 25, '#0000ff');
    d.ctx.globalCompositeOperation = 'source-over';
  }),
};
