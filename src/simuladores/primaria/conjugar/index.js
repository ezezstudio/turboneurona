import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Máquina de conjugar',
  curso: '4.º a 6.º',
  pagina: () => import('./Conjugar.vue'),
  texto: 'Cambia la persona, el tiempo y el modo, y mira cómo cambia la frase.',
  dibujo: lamina('#fff7ed', d => {
    d.caja(14, 28, 40, 34, '#fff', { trazo: '#0369a1', g: 2.5, r: 4 });
    d.caja(60, 28, 86, 34, '#fff', { trazo: '#c2410c', g: 2.5, r: 4 });
    d.texto('yo', 34, 46, 16, '#0369a1');
    d.texto('cant', 90, 46, 17, '#1e293b');
    d.texto('o', 118, 46, 17, '#c2410c');
    d.texto('cantas', 100, 16, 11, '#cbb8a6');
    d.texto('cantaré', 100, 76, 11, '#cbb8a6');
  }),
};
