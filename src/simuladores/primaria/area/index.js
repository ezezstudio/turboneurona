import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Área y perímetro',
  curso: '4.º a 6.º',
  pagina: () => import('./Area.vue'),
  dibujo,
  texto: 'Estira figuras y mira qué cambia y qué no.',
};
