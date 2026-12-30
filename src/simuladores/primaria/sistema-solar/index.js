import { portadaSolar as dibujo } from './portada.js';

export default {
  titulo: 'El sistema solar',
  curso: '4.º a 6.º',
  pagina: () => import('./SistemaSolar.vue'),
  dibujo,
  texto: 'Mira cómo los planetas dan vueltas al Sol, compara sus tamaños y descubre cuántos años tendrías en cada uno.',
  simulador: true,
};
