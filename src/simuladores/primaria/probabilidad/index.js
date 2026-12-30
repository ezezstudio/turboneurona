import { portada as dibujo } from './portada.js';

export default {
  titulo: 'Probabilidad',
  curso: '5.º y 6.º',
  pagina: () => import('./Probabilidad.vue'),
  dibujo,
  texto: 'Lanza dados y monedas miles de veces, y compara lo que sale con lo que esperabas.',
  simulador: true,
};
