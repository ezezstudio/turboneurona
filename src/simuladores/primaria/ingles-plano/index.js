import { lamina } from '../../../motor/dibujo.js';
import { AZUL, GRIS, ROJO, TINTA, circ, gira, poli, rect, segmento, serie, texto } from '../../../motor/trazos.js';

/* El plano tiene 5 × 3 esquinas. En cada edificio: esquina en la que está la puerta, nombre y color */
const SITIOS = [
  [0, 2, 'station', 'la estación', '#c4b5fd'],
  [1, 1, 'bakery', 'la panadería', '#fcd34d'],
  [2, 2, 'library', 'la biblioteca', '#93c5fd'],
  [2, 0, 'museum', 'el museo', '#fca5a5'],
  [4, 0, 'hospital', 'el hospital', '#f1f5f9'],
  [4, 2, 'cinema', 'el cine', '#f9a8d4'],
  [3, 1, 'park', 'el parque', '#86efac'],
  [0, 0, 'school', 'el colegio', '#fdba74'],
];
const X = i => 96 + i * 192,
  Y = j => 128 + j * 148;
/* Norte, este, sur y oeste */
const VA = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
const RUMBO = ['north', 'east', 'south', 'west'];
const cabe = ({ i, j, d }) => i + VA[d][0] >= 0 && i + VA[d][0] <= 4 && j + VA[d][1] >= 0 && j + VA[d][1] <= 2;
const gira90 = (E, n, que) => {
  E.d = (E.d + n) % 4;
  E[que]++;
  E.ultimo = que === 'der' ? 'You turned right.' : 'You turned left.';
};

export default {
  titulo: 'Turn left!',
  curso: '5.º y 6.º',
  texto: 'Sigue indicaciones en inglés por un plano hasta llegar al sitio que buscas.',
  cursos: {
    5: [
      'Para dar indicaciones se usa el verbo solo, sin «you»: Go straight on, sigue recto. Turn left, gira a la izquierda. Turn right, gira a la derecha.',
      'La izquierda y la derecha son las de quien camina, no las tuyas al mirar el plano. Si va hacia abajo, están cambiadas.',
    ],
    6: [
      'Para preguntar con educación: Excuse me, how do I get to the museum? También: Is there a bakery near here?',
      'Las indicaciones se unen con «then» y «until»: Go straight on until the park, then turn left.',
    ],
    mas5: [
      ['Decir dónde está', 'next to, al lado de; opposite, enfrente de; between, entre; on the corner, en la esquina.'],
      ['Dos falsas amigas', 'Library es biblioteca. Librería se dice bookshop.'],
    ],
    mas6: [
      [
        'Manzanas y calles',
        'En Estados Unidos se cuentan manzanas: Go two blocks. En el Reino Unido es más normal decir: Take the second street on the left.',
      ],
    ],
  },
  dibujo: lamina('#e2e8f0', d => {
    for (const [x, y, c] of [
      [0, 0, '#93c5fd'],
      [94, 0, '#fdba74'],
      [0, 58, '#86efac'],
      [94, 58, '#f9a8d4'],
    ])
      d.caja(x, y, 66, 32, c);
    d.linea(
      [
        [80, 84],
        [80, 45],
        [38, 45],
      ],
      ROJO,
      7,
    );
    d.figura(
      [
        [22, 45],
        [42, 33],
        [42, 57],
      ],
      ROJO,
    );
  }),
  lab: {
    pestana: 'The map',
    inicio: { i: 0, j: 2, d: 0, pasos: 0, izq: 0, der: 0, ultimo: '' },
    mandos: [
      {
        boton: 'Go straight on',
        icono: 'pi pi-arrow-up',
        principal: true,
        hace: E => {
          if (!cabe(E)) return;
          E.i += VA[E.d][0];
          E.j += VA[E.d][1];
          E.pasos++;
          E.ultimo = 'You walked one block.';
        },
        no: s => !s.puede,
      },
      { boton: 'Turn left', icono: 'pi pi-replay', hace: E => gira90(E, 3, 'izq') },
      { boton: 'Turn right', icono: 'pi pi-refresh', hace: E => gira90(E, 1, 'der') },
    ],
    calcula(E) {
      const sitio = SITIOS.find(q => q[0] === E.i && q[1] === E.j);
      return { puede: cabe(E), en: sitio?.[2], es: sitio?.[3] };
    },
    etiqueta: s =>
      `Un plano con ocho sitios. Estás en ${s.es ?? 'un cruce'}, mirando hacia ${['arriba', 'la derecha', 'abajo', 'la izquierda'][s.d]}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#d9f99d') +
      serie(3, j => rect(X(0) - 24, Y(j) - 24, X(4) - X(0) + 48, 48, '#94a3b8')) +
      serie(5, i => rect(X(i) - 24, Y(0) - 24, 48, Y(2) - Y(0) + 48, '#94a3b8')) +
      serie(3, j => segmento(X(0), Y(j), X(4), Y(j), '#fff', 3, { guion: '14 12' })) +
      serie(5, i => segmento(X(i), Y(0), X(i), Y(2), '#fff', 3, { guion: '14 12' })) +
      SITIOS.map(([i, j, nombre, , color]) => {
        const x = X(i) + (i === 4 ? -168 : 28),
          y = Y(j) - 88;
        return (
          rect(x, y, 140, 58, color, { trazo: TINTA, r: 5 }) +
          texto(nombre, x + 70, y + 37, 24) +
          circ(X(i), Y(j), 13, color, { trazo: TINTA })
        );
      }).join('') +
      gira(
        s.d * 90,
        X(s.i),
        Y(s.j),
        circ(X(s.i), Y(s.j), 27, ROJO, { trazo: '#fff', g: 4 }) +
          poli(
            [
              [X(s.i), Y(s.j) - 20],
              [X(s.i) - 14, Y(s.j) + 12],
              [X(s.i), Y(s.j) + 5],
              [X(s.i) + 14, Y(s.j) + 12],
            ],
            '#fff',
          ),
      ),
    nota: 'Eres la flecha roja. Cada edificio tiene su puerta en el círculo de su color.',
    dice: s =>
      [s.ultimo, s.en ? `You are at the ${s.en}.` : s.puede ? '' : 'This street ends here.']
        .filter(Boolean)
        .join(' ') || "You're on the street.",
    oye: s => (s.en ? `You are at the ${s.en}.` : s.ultimo || 'You are on the street.'),
    panel: s => ({
      lema: s.en ? `You are at the ${s.en}.` : 'Keep walking!',
      texto: s.es ? `Has llegado a ${s.es}.`.replace('a el ', 'al ') : null,
      datos: [
        ['Facing', RUMBO[s.d]],
        ['Blocks', s.pasos],
        ['Turn left', `${s.izq} veces`],
        ['Turn right', `${s.der} veces`],
      ],
    }),
    misiones: [
      [
        '«Go straight on. Go straight on.» ¿Dónde llegas desde la estación?',
        'Pulsa dos veces el botón azul.',
        'You are at the school.',
        s => s.en === 'school',
      ],
      [
        '«Go straight on one block. Turn right. Go straight on three blocks.» Empieza en la estación.',
        'Si te pierdes, pulsa «Empezar de nuevo».',
        'You are at the park.',
        s => s.en === 'park' && s.d === 1,
      ],
      [
        'Go to the cinema and face north.',
        'Face north: mira hacia la parte de arriba del plano.',
        'North, south, east, west: los cuatro puntos cardinales.',
        s => s.en === 'cinema' && s.d === 0,
      ],
      [
        'Go to the museum. You can only turn right!',
        'Nada de girar a la izquierda. Empieza de nuevo si ya lo has hecho.',
        'Hay más de un camino para llegar al mismo sitio.',
        s => s.en === 'museum' && !s.izq,
      ],
      [
        'Go to the hospital in six blocks, and turn left at least once.',
        'Son cuatro manzanas de ancho y dos de alto. Sal hacia un lado antes de subir.',
        "You're a great guide!",
        s => s.en === 'hospital' && s.pasos === 6 && s.izq > 0,
      ],
    ],
  },
};
