import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Circuitos eléctricos',
  curso: '5.º y 6.º',
  pagina: () => import('./Circuitos.vue'),
  dibujo,
  texto: 'Une pilas, bombillas e interruptores, en serie y en paralelo.',
  simulador: true,
};
