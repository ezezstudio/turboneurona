import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Estados de la materia',
  curso: '4.º y 5.º',
  pagina: () => import('./Estados.vue'),
  texto: 'Calienta y enfría una sustancia y mira cómo se mueven sus partículas.',
  simulador: true,
  dibujo: lamina('#eaf2fb', d => {
    for (const [x, l] of [
      [10, 0],
      [60, 1],
      [110, 2],
    ])
      d.caja(x, 14, 40, 62, '#fff', { trazo: '#94a3b8', r: 3 });
    for (let i = 0; i < 20; i++) d.circulo(16 + (i % 5) * 7, 49 + Math.floor(i / 5) * 7, 3.3, '#2f7fd1');
    [
      [66, 72],
      [74, 70],
      [82, 72],
      [90, 71],
      [95, 66],
      [68, 63],
      [77, 62],
      [86, 64],
      [93, 58],
      [70, 55],
      [80, 54],
    ].forEach(([x, y]) => d.circulo(x, y, 3.3, '#2f7fd1'));
    [
      [118, 24],
      [138, 30],
      [126, 44],
      [144, 56],
      [117, 62],
      [133, 69],
    ].forEach(([x, y]) => d.circulo(x, y, 3.3, '#2f7fd1'));
  }),
};
