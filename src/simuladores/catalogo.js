import SistemaSolar from './sistema-solar/SistemaSolar.vue';
import Estaciones from './estaciones/Estaciones.vue';
import { portadaSolar } from './sistema-solar/portada.js';
import { portadaEstaciones } from './estaciones/portada.js';

/* Lista de simuladores. Añadir uno aquí lo pone en la portada y en el menú.
   `dibujo(ctx, ancho, alto)` pinta su imagen de la portada. */
export const SIMULADORES = [
  {
    id: 'sistema-solar',
    titulo: 'El sistema solar',
    texto: 'Mira cómo los planetas dan vueltas al Sol, compara sus tamaños y descubre cuántos años tendrías en cada uno.',
    pagina: SistemaSolar,
    dibujo: portadaSolar,
  },
  {
    id: 'estaciones',
    titulo: 'La Tierra y las estaciones',
    texto: 'Gira la Tierra para hacer de noche y llévala alrededor del Sol para descubrir por qué hay verano e invierno.',
    pagina: Estaciones,
    dibujo: portadaEstaciones,
  },
];
