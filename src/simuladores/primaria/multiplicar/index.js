import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Multiplicación con áreas',
  curso: '4.º y 5.º',
  pagina: () => import('./Multiplicar.vue'),
  texto: 'Parte un rectángulo en trozos fáciles para multiplicar números grandes.',
  dibujo: lamina('#fff7ec', d => {
    d.caja(30, 14, 70, 40, '#f6b26b', { trazo: '#7c4a12' });
    d.caja(100, 14, 32, 40, '#9ec5ee', { trazo: '#7c4a12' });
    d.caja(30, 54, 70, 22, '#a9d7a0', { trazo: '#7c4a12' });
    d.caja(100, 54, 32, 22, '#f0a3b5', { trazo: '#7c4a12' });
    d.texto('200', 65, 34, 14);
    d.texto('30', 116, 34, 12);
    d.texto('80', 65, 65, 12);
    d.texto('12', 116, 65, 11);
    d.texto('20', 65, 7, 9);
    d.texto('3', 116, 7, 9);
    d.texto('10', 21, 34, 9);
    d.texto('4', 21, 65, 9);
  }),
};
