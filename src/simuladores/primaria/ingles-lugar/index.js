import { TINTA, rect, circ, elipse, poli, linea, texto, serie } from '../../../motor/trazos.js';

const P = {
  on: ['on', 'encima de', 480, 168],
  under: ['under', 'debajo de', 480, 372],
  next: ['next to', 'al lado de', 770, 372],
  behind: ['behind', 'detrás de', 480, 250],
  front: ['in front of', 'delante de', 480, 410],
  in: ['in', 'dentro de', 190, 330],
};
const gato = (x, y, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})">` +
  elipse(0, 8, 38, 30, '#f97316') +
  circ(0, -30, 26, '#f97316') +
  poli(
    [
      [-24, -40],
      [-20, -68],
      [-4, -52],
    ],
    '#f97316',
  ) +
  poli(
    [
      [24, -40],
      [20, -68],
      [4, -52],
    ],
    '#f97316',
  ) +
  circ(-9, -33, 4, TINTA) +
  circ(9, -33, 4, TINTA) +
  poli(
    [
      [-4, -24],
      [4, -24],
      [0, -18],
    ],
    '#be185d',
  ) +
  linea(
    [
      [36, 12],
      [62, -4],
      [58, -24],
    ],
    '#f97316',
    10,
  ) +
  '</g>';
const mesa =
  rect(330, 200, 300, 26, '#b45309') + rect(350, 226, 22, 190, '#92400e') + rect(588, 226, 22, 190, '#92400e');
const mantel = rect(330, 226, 300, 130, '#e0f2fe') + serie(6, i => rect(330 + i * 50, 226, 25, 130, '#7dd3fc'));

export default {
  titulo: 'Where is the cat?',
  curso: '1.º a 3.º',
  texto: 'Mueve al gato y aprende a decir en inglés dónde está.',
  cursos: {
    1: ['«The cat is on the table» quiere decir que el gato está encima de la mesa. «Under» es debajo.'],
    2: [
      'Para decir dónde está algo en inglés: on, encima; under, debajo; in, dentro; next to, al lado; behind, detrás; in front of, delante.',
      'Para preguntar: Where is the cat?',
    ],
    3: [
      "Se contesta con «It is» y la palabra del lugar: «It is next to the table». Al hablar se acorta: «It's next to the table».",
      'Si preguntas por varios, usa «are»: Where are the cats? They are on the table.',
    ],
    mas3: [
      [
        'In y on',
        '«In» es dentro de algo: in the box. «On» es encima, tocando: on the table. También se dice on the wall, en la pared.',
      ],
    ],
  },
  lab: {
    pestana: 'In English',
    inicio: { l: 'next', muda: 0 },
    muestra: { l: 'on' },
    mandos: [{ id: 'l', nombre: 'Where?', opciones: Object.entries(P).map(([k, v]) => [k, v[0]]) }],
    calcula: ({ l }) => ({
      frase: `The cat is ${P[l][0]} the ${l === 'in' ? 'box' : 'table'}.`,
      es: `El gato está ${P[l][1]} la ${l === 'in' ? 'caja' : 'mesa'}.`,
    }),
    pulsa(E, x, y) {
      E.l = Object.entries(P)
        .map(([k, v]) => [Math.hypot(v[2] - x, v[3] - y), k])
        .sort((a, b) => a[0] - b[0])[0][1];
    },
    etiqueta: s => s.frase,
    dibuja({ l }) {
      const [, , x, y] = P[l],
        g = gato(x, y, l === 'front' ? 1.25 : 1);
      return (
        rect(0, 0, 960, 480, '#fef9c3') +
        rect(0, 390, 960, 90, '#d6d3d1') +
        (l === 'behind' ? gato(480, 226) : '') +
        mesa +
        (l === 'behind' ? mantel : '') +
        rect(110, 330, 160, 90, '#a16207', { trazo: '#713f12' }) +
        (l === 'in' ? gato(190, 330) + rect(110, 336, 160, 84, '#a16207', { trazo: '#713f12' }) : '') +
        texto('box', 190, 388, 24, '#fff') +
        (l !== 'behind' && l !== 'in' ? g : '') +
        texto('table', 480, 220, 20, '#fff')
      );
    },
    nota: 'Toca un sitio del dibujo o elige una palabra.',
    dice: s => s.frase,
    panel: s => ({ lema: s.frase, texto: s.es, datos: Object.values(P).map(v => [v[0], v[1]]) }),
    misiones: [
      [
        'Sube al gato encima de la mesa.',
        'La palabra es muy corta: empieza por «o».',
        'The cat is on the table.',
        s => s.l === 'on',
      ],
      ['Mete al gato en la caja.', 'Toca la caja y lee la frase.', 'The cat is in the box.', s => s.l === 'in'],
      ['«The cat is under the table.» Ponlo ahí.', 'No está arriba.', '«Under» es debajo.', s => s.l === 'under'],
      [
        'El gato se esconde: «It is behind the table».',
        'Desde aquí solo se le ve la cabeza.',
        '«Behind» es detrás.',
        s => s.l === 'behind',
      ],
      [
        '«It is in front of the table.» ¿Dónde está?',
        'Es lo contrario de «behind».',
        '«In front of» es delante.',
        s => s.l === 'front',
      ],
    ],
  },
};
