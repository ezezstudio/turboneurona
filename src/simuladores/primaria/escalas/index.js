import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Escalas y planos',
  curso: '6.º',
  pagina: () => import('./Escalas.vue'),
  texto: 'Diseña una habitación en un plano y averigua cuánto mide de verdad.',
  dibujo: lamina('#eaf1f8', d => {
    for (let i = 0; i < 17; i++)
      d.linea(
        [
          [i * 10, 0],
          [i * 10, 90],
        ],
        '#cfdceb',
        0.6,
      );
    for (let i = 0; i < 10; i++)
      d.linea(
        [
          [0, i * 10],
          [160, i * 10],
        ],
        '#cfdceb',
        0.6,
      );
    d.caja(30, 10, 80, 60, '#fff', { trazo: '#1e293b', g: 3 });
    d.caja(33, 13, 40, 18, '#9ec5ee', { trazo: '#334155', r: 1 });
    d.caja(36, 15, 8, 14, '#fff', { r: 1 });
    d.caja(83, 50, 24, 12, '#d9a45b', { trazo: '#334155' });
    d.circulo(60, 53, 11, '#f3c6d0');
    d.texto('1 : 50', 135, 78, 11);
  }),
};
