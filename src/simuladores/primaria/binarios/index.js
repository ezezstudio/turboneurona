import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Números binarios',
  curso: '6.º',
  pagina: () => import('./Binarios.vue'),
  texto: 'Enciende bombillas para formar números, letras y dibujos.',
  dibujo: lamina('#1e293b', d => {
    [1, 0, 1, 1, 0].forEach((v, i) => {
      const x = 24 + i * 28;
      d.circulo(x, 36, 11, v ? '#fde047' : '#475569');
      d.caja(x - 5, 46, 10, 8, '#94a3b8');
      d.texto(String(v), x, 72, 15, v ? '#fde047' : '#94a3b8');
    });
  }),
};
