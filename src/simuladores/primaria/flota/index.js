import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿Flota o se hunde?',
  curso: '5.º y 6.º',
  pagina: () => import('./Flota.vue'),
  texto: 'Cambia la masa y el volumen de un bloque y descubre la densidad.',
  simulador: true,
  dibujo: lamina('#e6f3fb', d => {
    d.caja(0, 38, 160, 52, '#5aa9dd');
    d.caja(26, 22, 30, 30, '#c99a62', { trazo: '#7a5433', r: 2 });
    d.caja(104, 60, 24, 24, '#6b7280', { trazo: '#374151', r: 2 });
    d.linea(
      [
        [0, 38],
        [26, 38],
      ],
      '#2f7fb5',
      2,
    );
    d.linea(
      [
        [56, 38],
        [160, 38],
      ],
      '#2f7fb5',
      2,
    );
  }),
};
