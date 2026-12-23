import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Línea del tiempo',
  curso: '4.º a 6.º',
  pagina: () => import('./Tiempo.vue'),
  dibujo,
  texto: 'Viaja de la Prehistoria a hoy y mira cuánto duró cada etapa.',
};
