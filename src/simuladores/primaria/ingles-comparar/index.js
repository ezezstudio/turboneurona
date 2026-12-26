import DIBUJOS from '../../../datos/animales.json';
import { cartel } from '../../../motor/dibujo.js';
import { AZUL, GRIS, TINTA, circ, rect, segmento, texto } from '../../../motor/trazos.js';

const QUIEN = [
  ['r', 'mouse', 'raton', 190],
  ['c', 'rabbit', 'conejo', 480],
  ['z', 'fox', 'zorro', 770],
];
const animal = (id, x, base, lado) =>
  `<svg x="${x - lado / 2}" y="${base - lado}" width="${lado}" height="${lado}" viewBox="0 0 32 32">${DIBUJOS[id]}</svg>`;
const FORMAS = {
  t: { mas: 'bigger than', menos: 'smaller than', top: 'the biggest', poco: 'the smallest', igual: 'as big as' },
  p: {
    mas: 'more expensive than',
    menos: 'cheaper than',
    top: 'the most expensive',
    poco: 'the cheapest',
    igual: 'as expensive as',
  },
};

export default {
  titulo: 'Bigger than…',
  curso: '3.º a 6.º',
  texto: 'Cambia el tamaño y el precio de tres peluches y compáralos en inglés.',
  cursos: {
    3: [
      '«Big» es grande y «small» es pequeño. Para comparar dos cosas se añade «-er» y se pone «than»: The fox is bigger than the mouse.',
    ],
    4: [
      'El más grande de todos es «the biggest». Con tres o más cosas se añade «-est» y se pone «the» delante.',
      '«Big» dobla la «g»: big, bigger, biggest. «Small» no dobla nada: small, smaller, smallest.',
    ],
    5: [
      'Las palabras largas no cambian. Se les pone delante «more» para comparar dos: The fox is more expensive than the mouse.',
      'Y «the most» para la que gana a todas: the most expensive.',
    ],
    6: [
      'Si dos cosas son iguales se dice «as … as»: The fox is as big as the rabbit.',
      'Con «not as … as» se dice que una se queda corta: The mouse is not as big as the fox.',
    ],
    mas5: [
      [
        'Irregulares',
        'good, better, the best. bad, worse, the worst. No siguen la regla, y son de las que más se usan.',
      ],
      ['Acaban en y', 'La «y» pasa a «i»: happy, happier, the happiest; easy, easier, the easiest.'],
    ],
    mas6: [
      ['Less', '«Less» es menos: less expensive than. Con palabras cortas suena raro; es mejor usar la contraria.'],
    ],
  },
  dibujo: cartel('#dcfce7', ['big', ['bigger', '#0369a1'], ['the biggest', '#dc2626']]),
  lab: {
    pestana: 'Compare',
    inicio: { q: 't', r: 2, c: 4, z: 6, pr: 12, pc: 5, pz: 9 },
    titular: {
      id: 'q',
      nombre: 'Qué se compara',
      opciones: [
        ['t', 'Size'],
        ['p', 'Price'],
      ],
    },
    mandos: [
      ...QUIEN.map(([id, nombre]) => [id, `The ${nombre}`, 1, 8, 1, '', s => s.q === 't']),
      ...QUIEN.map(([id, nombre]) => [`p${id}`, `The ${nombre}`, 1, 20, 1, v => `£${v}`, s => s.q === 'p']),
    ],
    calcula(E) {
      const F = FORMAS[E.q],
        v = QUIEN.map(([id, nombre]) => ({ nombre, v: E.q === 't' ? E[id] : E[`p${id}`] })),
        orden = [...v].sort((a, b) => b.v - a.v),
        par = (a, b) => `The ${a.nombre} is ${a.v === b.v ? F.igual : a.v > b.v ? F.mas : F.menos} the ${b.nombre}.`;
      return {
        frases: [par(v[0], v[1]), par(v[1], v[2]), par(v[2], v[0])],
        gana:
          orden[0].v === orden[1].v
            ? orden[1].v === orden[2].v
              ? 'They are all the same.'
              : `The ${orden[0].nombre} is ${F.igual} the ${orden[1].nombre}.`
            : `The ${orden[0].nombre} is ${F.top}.`,
        ultimo: orden[2].v < orden[1].v ? `The ${orden[2].nombre} is ${F.poco}.` : '',
      };
    },
    etiqueta: s => `Tres peluches en una estantería. ${s.gana}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#fef9c3') +
      rect(0, 380, 960, 22, '#b45309') +
      rect(0, 402, 960, 78, '#fde68a') +
      QUIEN.map(([id, nombre, dibujo, x]) => {
        const precio = s.q === 'p';
        return (
          animal(dibujo, x, 382, precio ? 190 : 50 + s[id] * 34) +
          (precio
            ? segmento(x + 60, 330, x + 78, 350, GRIS, 3) +
              rect(x + 40, 346, 92, 50, '#fff', { trazo: AZUL, r: 6 }) +
              circ(x + 50, 356, 4, GRIS) +
              texto(`£${s[`p${id}`]}`, x + 88, 382, 28, AZUL)
            : '') +
          texto(nombre, x, 448, 30, TINTA)
        );
      }).join(''),
    nota: s =>
      s.q === 't'
        ? 'Cambia el tamaño de cada peluche y lee la frase.'
        : 'Los precios están en libras (£), el dinero del Reino Unido.',
    dice: s => s.gana,
    oye: s => s.frases.concat(s.gana).join(' '),
    panel: s => ({
      lema: s.gana,
      texto: [...s.frases, ...(s.ultimo ? [s.ultimo] : [])],
      datos:
        s.q === 't'
          ? [
              ['big', 'bigger, the biggest'],
              ['small', 'smaller, the smallest'],
            ]
          : [
              ['cheap', 'cheaper, the cheapest'],
              ['expensive', 'more expensive, the most expensive'],
            ],
    }),
    misiones: [
      [
        '«The mouse is bigger than the rabbit.» Haz que sea verdad.',
        'Mouse es ratón y rabbit es conejo.',
        'Bigger than: más grande que.',
        s => s.q === 't' && s.r > s.c,
      ],
      [
        '«The rabbit is the biggest.» Haz que sea verdad.',
        'Tiene que ganar a los otros dos.',
        'The biggest: el más grande de todos.',
        s => s.q === 't' && s.c > s.r && s.c > s.z,
      ],
      [
        '«The fox is as big as the mouse.» Haz que sea verdad.',
        '«As big as» quiere decir que son iguales.',
        'As big as: tan grande como.',
        s => s.q === 't' && s.z === s.r,
      ],
      [
        'En «Price»: «The fox is the most expensive».',
        'Expensive es caro. Mira las etiquetas.',
        'Con palabras largas se usa «the most».',
        s => s.q === 'p' && s.pz > s.pr && s.pz > s.pc,
      ],
      [
        'En «Price»: «The mouse is cheaper than the fox, but more expensive than the rabbit».',
        'Ordénalos del más barato al más caro.',
        'Has leído dos comparaciones en una sola frase.',
        s => s.q === 'p' && s.pr < s.pz && s.pr > s.pc,
      ],
    ],
  },
};
