import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Conductores y aislantes',
  curso: '5.º',
  pagina: () => import('./Conductores.vue'),
  texto: 'Prueba materiales para cerrar un circuito y enciende la bombilla.',
  simulador: true,
  dibujo: lamina('#1e293b', d => {
    d.linea(
      [
        [40, 70],
        [22, 70],
        [22, 22],
        [66, 22],
      ],
      '#cbd5e1',
      2.5,
    );
    d.linea(
      [
        [94, 22],
        [138, 22],
        [138, 70],
        [120, 70],
      ],
      '#cbd5e1',
      2.5,
    );
    d.circulo(80, 24, 24, 'rgba(251,191,36,.3)');
    d.circulo(80, 20, 13, '#fde047');
    d.caja(74, 32, 12, 8, '#94a3b8');
    d.traza('M40 63h6v4h66l10 3l-10 3H46v4h-6z', '#94a3b8', '#e2e8f0', 1);
  }),
};
