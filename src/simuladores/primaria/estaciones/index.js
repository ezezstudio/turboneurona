import { portadaEstaciones as dibujo } from './portada.js';

export default {
  titulo: 'La Tierra y las estaciones',
  curso: '4.º a 6.º',
  pagina: () => import('./Estaciones.vue'),
  dibujo,
  texto: 'Gira la Tierra para hacer de noche y llévala alrededor del Sol para descubrir por qué hay verano e invierno.',
  simulador: true,
};
