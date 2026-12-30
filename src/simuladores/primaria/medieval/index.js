import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La aldea medieval',
  curso: '5.º',
  pagina: () => import('./Medieval.vue'),
  texto: 'Decide qué se siembra cada año y reparte la cosecha.',
  simulador: true,
  dibujo: lamina('#dbeafe', d => {
    d.caja(0, 58, 160, 32, '#a3c078');
    d.caja(100, 22, 44, 38, '#cbd5e1', { trazo: '#475569' });
    for (const x of [96, 134]) {
      d.caja(x, 12, 14, 48, '#94a3b8', { trazo: '#475569' });
    }
    d.caja(116, 42, 12, 18, '#78350f');
    for (const [x, c] of [
      [4, '#e0b84a'],
      [34, '#8db255'],
      [64, '#a5744a'],
    ]) {
      d.caja(x, 66, 27, 20, c, { trazo: '#6b5638' });
    }
    d.caja(20, 42, 24, 17, '#efe3c8', { trazo: '#6b5638' });
    d.figura(
      [
        [16, 43],
        [32, 28],
        [48, 43],
      ],
      '#c9a14a',
      '#6b5638',
      1.2,
    );
  }),
};
