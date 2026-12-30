import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Imanes y electroimanes',
  curso: '5.º y 6.º',
  pagina: () => import('./Imanes.vue'),
  texto: 'Acerca dos imanes por sus polos y fabrica un imán que se apaga.',
  simulador: true,
  dibujo: lamina('#e8eef6', d => {
    d.caja(12, 34, 28, 24, '#d62839');
    d.caja(40, 34, 28, 24, '#2563a8');
    d.caja(92, 34, 28, 24, '#d62839');
    d.caja(120, 34, 28, 24, '#2563a8');
    d.texto('N', 26, 47, 13, '#fff');
    d.texto('S', 54, 47, 13, '#fff');
    d.texto('N', 106, 47, 13, '#fff');
    d.texto('S', 134, 47, 13, '#fff');
    for (const s of [22, 14, 6]) {
      d.traza(`M66 ${46 - s}Q80 ${42 - s * 1.5} 94 ${46 - s}`, null, '#64748b', 1.3);
      d.traza(`M66 ${46 + s}Q80 ${50 + s * 1.5} 94 ${46 + s}`, null, '#64748b', 1.3);
    }
  }),
};
