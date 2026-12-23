import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Fracciones',
  curso: '4.º a 6.º',
  pagina: () => import('./Fracciones.vue'),
  dibujo,
  texto: 'Corta pizzas y barras para comparar fracciones, sumarlas y buscar equivalentes.',
};
