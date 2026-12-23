import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Números negativos',
  curso: '6.º',
  pagina: () => import('./Negativos.vue'),
  texto: 'Sube y baja en ascensor, también por debajo del cero.',
  dibujo: lamina('#cfe6f7', d => {
    d.caja(0, 52, 160, 38, '#a9825c');
    d.caja(48, 8, 64, 76, '#f4f1ea', { trazo: '#64748b' });
    for (let i = 0; i < 7; i++) {
      const n = 4 - i,
        y = 8 + i * 10.9;
      d.linea(
        [
          [48, y],
          [112, y],
        ],
        '#94a3b8',
        0.8,
      );
      d.texto(n < 0 ? `−${-n}` : String(n), 58, y + 6, 7, n < 0 ? '#b91c1c' : '#1e293b');
    }
    d.caja(74, 53, 14, 9.5, '#0369a1');
  }),
};
