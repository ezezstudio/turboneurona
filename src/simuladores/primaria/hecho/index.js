import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Hecho u opinión?',
  curso: '6.º',
  pagina: () => import('./Hecho.vue'),
  texto: 'Separa lo que se puede comprobar de lo que alguien piensa.',
  dibujo: lamina('#f8fafc', d => {
    d.caja(12, 20, 62, 46, '#0369a1', { r: 5 });
    d.figura(
      [
        [26, 64],
        [40, 64],
        [26, 78],
      ],
      '#0369a1',
    );
    d.caja(86, 20, 62, 46, '#c2410c', { r: 5 });
    d.figura(
      [
        [120, 64],
        [134, 64],
        [134, 78],
      ],
      '#c2410c',
    );
    d.linea(
      [
        [30, 43],
        [40, 53],
        [58, 33],
      ],
      '#fff',
      5,
    );
    d.texto('?', 117, 45, 32, '#fff');
  }),
};
