import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Fábrica de palabras',
  curso: '4.º a 6.º',
  pagina: () => import('./Palabras.vue'),
  texto: 'Une prefijos, raíces y sufijos y descubre qué palabras existen.',
  dibujo: lamina('#f0fdf4', d => {
    d.caja(10, 32, 38, 28, '#7c3aed', { r: 3 });
    d.caja(50, 32, 48, 28, '#15803d', { r: 3 });
    d.caja(100, 32, 50, 28, '#c2410c', { r: 3 });
    d.texto('des', 29, 47, 14, '#fff');
    d.texto('leal', 74, 47, 15, '#fff');
    d.texto('tad', 125, 47, 14, '#fff');
  }),
};
