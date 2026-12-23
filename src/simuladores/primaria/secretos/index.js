import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Mensajes secretos',
  curso: '5.º y 6.º',
  pagina: () => import('./Secretos.vue'),
  texto: 'Cifra y descifra mensajes con el código César.',
  dibujo: lamina('#1e293b', d => {
    d.circulo(80, 45, 40, '#f8fafc');
    d.circulo(80, 45, 27, '#fbbf24');
    d.circulo(80, 45, 13, '#1e293b');
    const L = 'ABCDEFGHIJKL';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2;
      d.texto(L[i], 80 + 33.5 * Math.cos(a), 45 + 33.5 * Math.sin(a), 9, '#1e293b');
      d.texto(L[(i + 3) % 12], 80 + 20 * Math.cos(a), 45 + 20 * Math.sin(a), 8, '#78350f');
    }
  }),
};
