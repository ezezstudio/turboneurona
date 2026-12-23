import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Constructor de oraciones',
  curso: '4.º a 6.º',
  pagina: () => import('./Oraciones.vue'),
  dibujo,
  texto: 'Encaja sujeto y predicado, y comprueba si concuerdan.',
};
