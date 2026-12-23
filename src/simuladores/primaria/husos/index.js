import { lamina } from '../../../motor/dibujo.js';
import { pintaMapa } from '../../../motor/mundo.js';

export default {
  titulo: 'Husos horarios',
  curso: '5.º y 6.º',
  pagina: () => import('./Husos.vue'),
  texto: 'Descubre qué hora es ahora mismo en otras partes del mundo.',
  dibujo: lamina('#9ed0ee', d => {
    pintaMapa(d.ctx, 0, 5, 160, '#5d9a5b');
    for (let i = 0; i <= 8; i++)
      d.linea(
        [
          [i * 20, 0],
          [i * 20, 90],
        ],
        'rgba(255,255,255,.7)',
        0.8,
      );
    d.caja(80, 0, 80, 90, 'rgba(10,20,60,.55)');
    d.caja(20, 62, 34, 18, '#fff', { r: 3 });
    d.texto('9:00', 37, 71.5, 12);
    d.caja(108, 62, 38, 18, '#0f172a', { r: 3 });
    d.texto('22:00', 127, 71.5, 12, '#fde68a');
  }),
};
