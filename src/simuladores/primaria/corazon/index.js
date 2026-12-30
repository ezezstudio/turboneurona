import { portada as dibujo } from './escenas.js';

export default {
  titulo: 'Corazón y respiración',
  curso: '5.º y 6.º',
  pagina: () => import('./Corazon.vue'),
  dibujo,
  texto: 'Pon a correr al personaje y mira cómo cambian su pulso y su respiración.',
  simulador: true,
};
