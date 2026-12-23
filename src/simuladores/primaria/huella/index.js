import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Tu huella ecológica',
  curso: '5.º y 6.º',
  pagina: () => import('./Huella.vue'),
  texto: 'Elige cómo te mueves, qué comes y cómo te lavas, y compara el impacto de cada día.',
  dibujo: lamina('#dff0e2', d => {
    d.traza('M66 78C48 66 52 42 60 30C68 18 92 18 98 32C104 46 92 54 94 66C96 82 78 86 66 78z', '#3f9142');
    [
      [56, 20, 5],
      [66, 12, 5.5],
      [78, 9, 6],
      [91, 12, 6.5],
      [104, 22, 8],
    ].forEach(q => d.circulo(...q, '#3f9142'));
  }),
};
