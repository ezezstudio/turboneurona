import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El número pi',
  curso: '6.º',
  pagina: () => import('./Pi.vue'),
  texto: 'Haz rodar círculos y compara lo que avanzan con lo que miden de ancho.',
  dibujo: lamina('#e9f4ef', d => {
    d.linea(
      [
        [12, 74],
        [148, 74],
      ],
      '#475569',
      2,
    );
    d.linea(
      [
        [34, 74],
        [128, 74],
      ],
      '#e11d48',
      5,
    );
    d.circulo(34, 44, 15, 'rgba(255,255,255,.5)', { trazo: '#9db8ab', g: 2 });
    d.circulo(128, 59, 15, '#bfe0d1', { trazo: '#0f766e', g: 3 });
    d.linea(
      [
        [113, 59],
        [143, 59],
      ],
      '#0f766e',
      2,
    );
    d.traza('M34 59A15 15 0 1 1 34.1 59', null, '#e11d48', 0.1);
    d.texto('π = 3,14…', 88, 18, 17, '#134e4a');
  }),
};
