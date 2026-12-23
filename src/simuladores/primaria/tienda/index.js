import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La tienda',
  curso: '4.º a 6.º',
  pagina: () => import('./Tienda.vue'),
  texto: 'Paga con monedas y billetes, comprueba el cambio y aplica descuentos.',
  dibujo: lamina('#fdeee3', d => {
    for (let i = 0; i < 8; i++) d.caja(i * 20, 0, 20, 18, i % 2 ? '#fff' : '#d9482f');
    for (let i = 0; i < 8; i++) d.circulo(10 + i * 20, 18, 10, i % 2 ? '#fff' : '#d9482f');
    d.caja(10, 44, 66, 34, '#8fc79a', { r: 2, trazo: '#2f6b3d' });
    d.texto('5', 43, 62, 22, '#1d4d29');
    d.circulo(100, 61, 15, '#e6bd4c', { trazo: '#94a3b8', g: 5 });
    d.texto('1', 100, 62, 15, '#5b4300');
    d.circulo(136, 63, 12, '#e6bd4c', { trazo: '#9a7414', g: 1.5 });
    d.texto('50', 136, 64, 10, '#5b4300');
  }),
};
