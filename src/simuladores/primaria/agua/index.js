import { portada as dibujo } from './escena.js';

export default {
  titulo: 'El ciclo del agua',
  curso: '4.º y 5.º',
  pagina: () => import('./Agua.vue'),
  dibujo,
  texto: 'Cambia el sol, el viento y la temperatura, y sigue el viaje de una gota.',
  simulador: true,
};
