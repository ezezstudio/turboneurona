import { AZUL, GRIS, NARANJA, ROJO, TINTA, circ, rect, segmento, serie, texto } from '../motor/trazos.js';
import { limita } from '../motor/usos.js';

const COLOR = [ROJO, NARANJA, AZUL];
/* La caja sube cuando hay globos de sobra para su peso */
const altura = ({ globos, peso }) => limita((globos - peso * 2) * 45, 0, 180);

export default {
  entrada:
    'Aquí se aprende tocando. En muchas actividades mueves una cosa del dibujo y ves qué pasa. En otras, como las de Lengua, Inglés o Sociales, ordenas, eliges y descubres. No se rompe nada, así que prueba todo lo que quieras.',
  /* Para probar en la misma página: se describe igual que un `lab` */
  prueba: {
    titulo: 'Pruébalo aquí',
    texto: 'Mueve los mandos. ¿Cuántos globos hacen falta para que suba la caja?',
    inicio: { globos: 3, peso: 2 },
    mandos: [
      ['globos', 'Globos', 0, 9, 1, ''],
      ['peso', 'Peso de la caja', 1, 4, 1, 'kg'],
    ],
    etiqueta: s => `Una caja de ${s.peso} kilos con ${s.globos} globos${altura(s) ? ', que flota' : ', en el suelo'}`,
    dibuja(s) {
      const y = 350 - altura(s);
      return (
        rect(0, 0, 960, 430, '#e0f2fe') +
        rect(0, 400, 960, 30, '#84cc16') +
        serie(s.globos, i => {
          const x = 480 + (i - (s.globos - 1) / 2) * 52;
          const arriba = y - 105 - (i % 2) * 34;
          return segmento(480, y, x, arriba + 26, GRIS, 2) + circ(x, arriba, 26, COLOR[i % 3]);
        }) +
        rect(430, y, 100, 50, TINTA, { r: 4 }) +
        texto(`${s.peso} kg`, 480, y + 33, 24, '#fff')
      );
    },
    dice: s =>
      altura(s) ? '¡Sube! Los globos tiran más que el peso.' : 'No sube. Pon más globos o quita peso a la caja.',
  },
  pasos: [
    [
      'Elige un tema',
      'Entra en Primaria, elige tu curso y después una asignatura. Verás solo las actividades de tu curso.',
    ],
    [
      'Toca y mueve',
      'Debajo del dibujo están los mandos. Muchos dibujos también se pueden tocar o arrastrar.',
      'Cambia una sola cosa cada vez. Así sabrás qué la ha hecho cambiar.',
    ],
    [
      'Mira qué ha pasado',
      'Junto al dibujo, o debajo si usas un móvil, está lo que pasa ahora mismo. En «Explicación» está el porqué, contado para tu curso.',
    ],
    [
      'Haz las misiones',
      'Son retos que se resuelven moviendo el dibujo. En el móvil, la misión está siempre abajo. Si no te sale, pide una pista. Puedes hacerlas en el orden que quieras.',
    ],
    ['Vuelve a empezar', 'El botón «Empezar de nuevo» lo deja todo como al principio.'],
  ],
  apartados: [
    [
      'Para familias',
      'Antes de mover nada, conviene preguntar: «¿Qué crees que va a pasar?». Después, se compara con lo que ha pasado. Esa conversación enseña más que acertar.',
      'Con diez minutos basta. En 1.º y 2.º ayuda leer juntos las frases; a partir de 3.º suelen poder solos.',
      'No hay que registrarse y no hay anuncios.',
    ],
    [
      'Para profesores',
      'En la pizarra digital, conviene pedir una predicción a mano alzada antes de cada cambio. En parejas, uno mueve y el otro explica.',
      'Cada actividad tiene su dirección. Si eliges el curso antes de copiarla, quien la abra verá la explicación de ese curso.',
      'Los dibujos no están siempre a escala. Cuando algo se ha simplificado, lo dice una nota debajo.',
    ],
    [
      'Guarda los que te gusten',
      'Añade la página a favoritos, como cualquier otra. También puedes guardar una materia entera.',
    ],
  ],
};
