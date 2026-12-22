import SistemaSolar from './sistema-solar/SistemaSolar.vue';
import Estaciones from './estaciones/Estaciones.vue';
import Luna from './luna/Luna.vue';
import Agua from './agua/Agua.vue';
import Ecosistema from './ecosistema/Ecosistema.vue';
import Corazon from './corazon/Corazon.vue';
import Circuitos from './circuitos/Circuitos.vue';
import Fracciones from './fracciones/Fracciones.vue';
import Area from './area/Area.vue';
import Probabilidad from './probabilidad/Probabilidad.vue';
import Oraciones from './oraciones/Oraciones.vue';
import Tiempo from './tiempo/Tiempo.vue';
import { portadaSolar } from './sistema-solar/portada.js';
import { portadaEstaciones } from './estaciones/portada.js';
import { portada as luna } from './luna/escenas.js';
import { portada as agua } from './agua/escena.js';
import { portada as ecosistema } from './ecosistema/escena.js';
import { portada as corazon } from './corazon/escenas.js';
import { portada as circuitos } from './circuitos/portada.js';
import { portada as fracciones } from './fracciones/portada.js';
import { portada as area } from './area/portada.js';
import { portada as probabilidad } from './probabilidad/portada.js';
import { portada as oraciones } from './oraciones/portada.js';
import { portada as tiempo } from './tiempo/portada.js';

/* Simuladores por materias. Añadir uno aquí lo pone en la portada y le da su dirección.
   `dibujo(ctx, ancho, alto)` pinta su imagen de la portada. El curso es orientativo. */
export const MATERIAS = [
  { nombre: 'Ciencias de la naturaleza', simuladores: [
    { id: 'sistema-solar', titulo: 'El sistema solar', curso: '4.º a 6.º', pagina: SistemaSolar, dibujo: portadaSolar, texto: 'Mira cómo los planetas dan vueltas al Sol, compara sus tamaños y descubre cuántos años tendrías en cada uno.' },
    { id: 'estaciones', titulo: 'La Tierra y las estaciones', curso: '4.º a 6.º', pagina: Estaciones, dibujo: portadaEstaciones, texto: 'Gira la Tierra para hacer de noche y llévala alrededor del Sol para descubrir por qué hay verano e invierno.' },
    { id: 'luna', titulo: 'Fases de la Luna y eclipses', curso: '4.º a 6.º', pagina: Luna, dibujo: luna, texto: 'Mueve la Luna alrededor de la Tierra y mira qué parte iluminada se ve desde casa.' },
    { id: 'agua', titulo: 'El ciclo del agua', curso: '4.º y 5.º', pagina: Agua, dibujo: agua, texto: 'Cambia el sol, el viento y la temperatura, y sigue el viaje de una gota.' },
    { id: 'ecosistema', titulo: 'Equilibrio de un ecosistema', curso: '5.º y 6.º', pagina: Ecosistema, dibujo: ecosistema, texto: 'Añade o quita conejos y zorros, y observa qué les pasa a los demás.' },
    { id: 'corazon', titulo: 'Corazón y respiración', curso: '5.º y 6.º', pagina: Corazon, dibujo: corazon, texto: 'Pon a correr al personaje y mira cómo cambian su pulso y su respiración.' },
    { id: 'circuitos', titulo: 'Circuitos eléctricos', curso: '5.º y 6.º', pagina: Circuitos, dibujo: circuitos, texto: 'Une pilas, bombillas e interruptores, en serie y en paralelo.' },
  ] },
  { nombre: 'Matemáticas', simuladores: [
    { id: 'fracciones', titulo: 'Fracciones', curso: '4.º a 6.º', pagina: Fracciones, dibujo: fracciones, texto: 'Corta pizzas y barras para comparar fracciones, sumarlas y buscar equivalentes.' },
    { id: 'area', titulo: 'Área y perímetro', curso: '4.º a 6.º', pagina: Area, dibujo: area, texto: 'Estira figuras y mira qué cambia y qué no.' },
    { id: 'probabilidad', titulo: 'Probabilidad', curso: '5.º y 6.º', pagina: Probabilidad, dibujo: probabilidad, texto: 'Lanza dados y monedas miles de veces, y compara lo que sale con lo que esperabas.' },
  ] },
  { nombre: 'Lengua', simuladores: [
    { id: 'oraciones', titulo: 'Constructor de oraciones', curso: '4.º a 6.º', pagina: Oraciones, dibujo: oraciones, texto: 'Encaja sujeto y predicado, y comprueba si concuerdan.' },
  ] },
  { nombre: 'Ciencias sociales', simuladores: [
    { id: 'tiempo', titulo: 'Línea del tiempo', curso: '4.º a 6.º', pagina: Tiempo, dibujo: tiempo, texto: 'Viaja de la Prehistoria a hoy y mira cuánto duró cada etapa.' },
  ] },
];
export const SIMULADORES = MATERIAS.flatMap(m => m.simuladores);
