import { portada as dibujo } from './escenas.js';

export default {
  titulo: 'Fases de la Luna y eclipses',
  curso: '4.º a 6.º',
  pagina: () => import('./Luna.vue'),
  dibujo,
  texto: 'Mueve la Luna alrededor de la Tierra y mira qué parte iluminada se ve desde casa.',
  simulador: true,
};
