import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Reciclaje y residuos',
  curso: '4.º y 5.º',
  pagina: () => import('./Reciclaje.vue'),
  texto: 'Echa cada residuo a su contenedor y ordena cuánto tarda en desaparecer.',
  dibujo: lamina('#e7f1f7', d => {
    d.caja(0, 76, 160, 14, '#94a3b8');
    [
      ['#eab308', 14],
      ['#2563eb', 50],
      ['#15803d', 86],
      ['#92400e', 122],
    ].forEach(([k, x]) => {
      d.caja(x, 32, 26, 46, k, { r: 2 });
      d.caja(x - 2, 26, 30, 9, k, { r: 3, trazo: '#1e293b', g: 0.8 });
      d.caja(x + 6, 40, 14, 5, '#1e293b', { r: 2 });
      d.circulo(x + 5, 79, 3, '#1e293b');
      d.circulo(x + 21, 79, 3, '#1e293b');
    });
  }),
};
