import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Pirámide de población',
  curso: '6.º',
  pagina: () => import('./Piramide.vue'),
  texto: 'Cambia nacimientos, esperanza de vida y migraciones, y mira la forma.',
  simulador: true,
  dibujo: lamina('#f8fafc', d => {
    [30, 34, 42, 52, 58, 50, 42, 36].forEach((w, i) => {
      const y = 80 - i * 9.4;
      const k = [0.55, 0.62, 0.74, 0.9, 1, 0.82, 0.56, 0.3][i];
      d.caja(78 - 58 * k, y - 8, 58 * k, 8, '#2a78d6');
      d.caja(82, y - 8, 58 * k, 8, '#eb6834');
    });
  }),
};
