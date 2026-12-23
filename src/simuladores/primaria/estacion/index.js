import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Estación meteorológica',
  curso: '4.º y 5.º',
  pagina: () => import('./Estacion.vue'),
  texto: 'Lee los aparatos, apunta el tiempo y pronostica qué hará mañana.',
  dibujo: lamina('#bfe0f3', d => {
    d.caja(0, 70, 160, 20, '#6ba368');
    d.caja(20, 18, 11, 48, '#fff', { r: 5, trazo: '#475569' });
    d.circulo(25.5, 64, 9, '#dc2626', { trazo: '#475569', g: 1.5 });
    d.caja(23.5, 36, 4, 26, '#dc2626');
    d.caja(56, 34, 22, 40, 'rgba(255,255,255,.7)', { trazo: '#475569' });
    d.caja(57, 56, 20, 17, '#3b82f6');
    d.figura(
      [
        [52, 26],
        [82, 26],
        [78, 34],
        [56, 34],
      ],
      '#94a3b8',
      '#475569',
      1,
    );
    d.linea(
      [
        [120, 74],
        [120, 26],
      ],
      '#475569',
      3,
    );
    d.linea(
      [
        [98, 26],
        [140, 26],
      ],
      '#b91c1c',
      4,
    );
    d.figura(
      [
        [96, 26],
        [106, 19],
        [106, 33],
      ],
      '#b91c1c',
    );
    d.figura(
      [
        [136, 18],
        [148, 14],
        [148, 38],
        [136, 34],
      ],
      '#b91c1c',
    );
    d.texto('N', 120, 12, 9);
  }),
};
