import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import {
  AZUL,
  GRIS,
  NARANJA,
  ROJO,
  TINTA,
  circ,
  linea,
  poli,
  rect,
  rotulo,
  segmento,
  serie,
  texto,
} from '../../../motor/trazos.js';

const COLUMNAS = 8,
  FILAS = 6;
/* Ilusión de Müller-Lyer: la línea de arriba no cambia y la de abajo la ajusta quien mira */
const FIJA = 400;
/* Tres vértices del triángulo que no está dibujado */
const PUNTAS = [
  [480, 80],
  [310, 374],
  [650, 374],
];
const LEYES = {
  g: 'Agrupar',
  c: 'Cerrar',
  i: 'Engañar',
};

function grupo({ dx, dy, color }) {
  const cerca = dx < dy - 6 ? 'f' : dy < dx - 6 ? 'c' : 'n';
  const razones = [cerca, color].filter(v => v !== 'n');
  if (!razones.length) return ['n', 'Ni filas ni columnas'];
  if (razones.length === 2 && cerca !== color) return ['x', 'Las dos leyes se pelean'];
  return razones[0] === 'f' ? ['f', 'Filas'] : ['c', 'Columnas'];
}

export default {
  titulo: 'Lo que el ojo completa',
  curso: '1.º y 2.º',
  texto: 'Agrupa puntos, mira un triángulo que no existe y mide cuánto te engaña una línea.',
  cursos: {
    1: [
      'Ver no es solo recibir luz. El cerebro ordena lo que llega al ojo y busca formas completas. A comienzos del siglo XX, la escuela de la Gestalt estudió cómo lo hace.',
      'Ley de la proximidad: lo que está cerca parece un grupo. Ley de la semejanza: lo que se parece, también. Ley del cierre: completamos las figuras a las que les falta un trozo.',
    ],
    2: [
      'Cuando dos leyes dicen cosas distintas, la imagen se vuelve confusa. Un buen diseño hace que empujen en la misma dirección.',
      'Una ilusión óptica no es un fallo del ojo. El cerebro interpreta por el contexto: las puntas de una flecha, lo que hay alrededor o las líneas que se alejan.',
    ],
    mas1: [
      [
        'En los carteles y en las pantallas',
        'Un menú separa grupos de botones con espacio, sin dibujar ninguna línea. Eso es la ley de la proximidad.',
      ],
    ],
    mas2: [
      [
        'Figura y fondo',
        'Separamos una figura de lo que hay detrás. Si las dos partes pueden ser figura, como en la copa que también son dos caras, vemos una u otra, pero nunca las dos a la vez.',
      ],
      [
        'No engaña a todos igual',
        'La ilusión de las flechas cambia de una persona a otra. Compara tu error con el de tus compañeros.',
      ],
    ],
  },
  dibujo: lamina('#fef9c3', d => {
    for (const [x, y, a] of [
      [80, 20, 60],
      [48, 72, -60],
      [112, 72, 180],
    ]) {
      d.circulo(x, y, 14, '#1e293b');
      const r = v => (v * Math.PI) / 180;
      d.figura(
        [
          [x, y],
          [x + 20 * Math.cos(r(a)), y + 20 * Math.sin(r(a))],
          [x + 20 * Math.cos(r(a + 60)), y + 20 * Math.sin(r(a + 60))],
        ],
        '#fef9c3',
      );
    }
  }),
  lab: {
    pestana: 'El ojo',
    inicio: { q: 'g', dx: 58, dy: 58, color: 'n', ab: 90, l: 300, medida: 0 },
    muestra: { q: 'c', ab: 30 },
    titular: { id: 'q', nombre: 'Qué hace el cerebro', opciones: Object.entries(LEYES) },
    mandos: [
      ['dx', 'Separación entre columnas', 34, 100, 6, '', s => s.q === 'g'],
      ['dy', 'Separación entre filas', 34, 76, 6, '', s => s.q === 'g'],
      {
        id: 'color',
        nombre: 'Color',
        opciones: [
          ['n', 'Todos iguales'],
          ['f', 'Por filas'],
          ['c', 'Por columnas'],
        ],
        si: s => s.q === 'g',
      },
      ['ab', 'Trozo que falta en los círculos', 0, 90, 5, '%', s => s.q === 'c'],
      [
        'l',
        'Largo de la línea de abajo',
        300,
        500,
        5,
        v => (v < 370 ? 'corta' : v < 440 ? 'media' : 'larga'),
        s => s.q === 'i',
      ],
      {
        boton: 'Medir',
        icono: 'pi pi-arrows-h',
        principal: true,
        si: s => s.q === 'i',
        no: s => s.medida === s.l,
        hace: E => (E.medida = E.l),
      },
    ],
    calcula(E) {
      const [g, nombre] = grupo(E),
        falla = ((E.l - FIJA) / FIJA) * 100;
      return { g, nombre, falla, visto: E.medida === E.l };
    },
    etiqueta: s =>
      s.q === 'g'
        ? `Una cuadrícula de puntos. Se ven: ${s.nombre.toLowerCase()}`
        : s.q === 'c'
          ? 'Tres círculos a los que les falta un trozo'
          : 'Dos líneas con puntas de flecha: las de arriba miran hacia fuera y las de abajo, hacia dentro',
    dibuja(s) {
      const fondo = rect(0, 0, 960, 480, '#fff');
      if (s.q === 'g') {
        const x0 = 480 - (s.dx * (COLUMNAS - 1)) / 2,
          y0 = 240 - (s.dy * (FILAS - 1)) / 2;
        return (
          fondo +
          serie(COLUMNAS * FILAS, i => {
            const c = i % COLUMNAS,
              f = Math.floor(i / COLUMNAS),
              otro = s.color === 'f' ? f % 2 : s.color === 'c' ? c % 2 : 0;
            return circ(x0 + c * s.dx, y0 + f * s.dy, 14, otro ? NARANJA : AZUL);
          })
        );
      }
      if (s.q === 'c') {
        /* Al círculo le falta un trozo de 60 grados que mira al centro. «ab» dice cuánto de su radio se quita */
        const R = 78,
          g = v => (v * Math.PI) / 180;
        return (
          fondo +
          PUNTAS.map(([x, y], i) => {
            const a = [60, -60, 180][i],
              r = R * (s.ab / 90) * 1.02,
              p = v => [x + r * Math.cos(g(v)), y + r * Math.sin(g(v))];
            return (
              circ(x, y, R, TINTA) + (s.ab ? poli([[x, y], ...[0, 15, 30, 45, 60].map(v => p(a + v))], '#fff') : '')
            );
          }).join('')
        );
      }
      const flechas = (largo, y, sale) => {
        const a = 480 - largo / 2,
          b = 480 + largo / 2,
          k = sale ? 46 : -46;
        return (
          segmento(a, y, b, y, TINTA, 6) +
          linea(
            [
              [a + k, y - 40],
              [a, y],
              [a + k, y + 40],
            ],
            TINTA,
            6,
          ) +
          linea(
            [
              [b - k, y - 40],
              [b, y],
              [b - k, y + 40],
            ],
            TINTA,
            6,
          )
        );
      };
      return (
        fondo +
        flechas(FIJA, 140, true) +
        flechas(s.l, 330, false) +
        (s.visto
          ? [480 - FIJA / 2, 480 + FIJA / 2].map(x => segmento(x, 60, x, 440, ROJO, 2, { guion: '8 7' })).join('') +
            rotulo(`Arriba: ${FIJA / 10} mm. Abajo: ${numero(s.l / 10, 1)} mm`, 480, 238, 22, ROJO)
          : texto('Haz la de abajo igual de larga que la de arriba', 480, 454, 20, GRIS))
      );
    },
    nota: s =>
      s.q === 'i' ? 'Ajusta a ojo, sin acercar un papel. Después, mide.' : 'Mira el dibujo entero, un poco de lejos.',
    dice: s =>
      s.q === 'g'
        ? {
            n: 'No hay nada que los agrupe.',
            x: 'La distancia dice una cosa y el color, otra.',
            f: 'El cerebro junta los puntos en filas.',
            c: 'El cerebro junta los puntos en columnas.',
          }[s.g]
        : s.q === 'c'
          ? s.ab < 10
            ? 'Son tres círculos y nada más.'
            : 'Entre los círculos aparece un triángulo blanco que nadie ha dibujado.'
          : s.visto
            ? Math.abs(s.falla) < 0.5
              ? 'Exacto: son iguales, aunque no lo parezcan.'
              : `La de abajo es un ${numero(Math.abs(s.falla), 1)} % más ${s.falla < 0 ? 'corta' : 'larga'}.`
            : 'Cuando te parezcan iguales, pulsa «Medir».',
    panel: s =>
      s.q === 'g'
        ? {
            lema: s.nombre,
            texto: 'Lo cercano y lo parecido se leen como un grupo.',
            datos: [
              ['Proximidad', s.dx < s.dy - 6 ? 'pide filas' : s.dy < s.dx - 6 ? 'pide columnas' : 'no decide'],
              ['Semejanza', { n: 'no decide', f: 'pide filas', c: 'pide columnas' }[s.color]],
            ],
          }
        : s.q === 'c'
          ? {
              lema: s.ab < 10 ? 'Tres círculos' : 'Un triángulo invisible',
              texto: 'Es el triángulo de Kanizsa. Muchas personas lo ven incluso más blanco que el fondo.',
              datos: [
                ['Lados dibujados', 0],
                ['Ley', 'cierre'],
              ],
            }
          : {
              lema: 'Ilusión de Müller-Lyer',
              texto: 'Las puntas hacia dentro encogen la línea; hacia fuera, la alargan.',
              datos: [['Tu diferencia', s.visto ? `${numero(s.falla, 1)} %` : 'sin medir']],
            },
    misiones: [
      [
        'Haz que se vean columnas solo con la distancia, sin cambiar el color.',
        'Acerca los puntos de cada columna: baja la separación entre filas.',
        'Ley de la proximidad: lo cercano va junto.',
        s => s.q === 'g' && s.color === 'n' && s.g === 'c',
      ],
      [
        'Con las dos separaciones iguales, haz que se vean filas.',
        'Usa el color.',
        'Ley de la semejanza: lo parecido va junto.',
        s => s.q === 'g' && s.color === 'f' && s.dx === s.dy,
      ],
      [
        'Pon a pelear las dos leyes.',
        'Que la distancia pida columnas y el color, filas.',
        'La imagen se vuelve confusa. En un cartel, evítalo.',
        s => s.q === 'g' && s.g === 'x',
      ],
      [
        'Haz aparecer el triángulo que no existe.',
        'Quita un trozo a los círculos en «Cerrar».',
        'El cerebro prefiere un triángulo delante de tres círculos que tres círculos rotos.',
        s => s.q === 'c' && s.ab >= 60,
      ],
      [
        'Iguala las dos líneas con menos de un 5 % de error y mide.',
        'Fíate menos de las puntas: imagina que no están.',
        'Miden lo mismo y siguen pareciendo distintas: saberlo no quita la ilusión.',
        s => s.q === 'i' && s.visto && Math.abs(s.falla) < 5,
      ],
    ],
  },
};
