import { GRIS, rect, circ, elipse, poli, texto, serie, segmento } from '../../../motor/trazos.js';
import { plural } from '../../../motor/usos.js';

const M = [
  ['perro', 'Perro', '#b45309'],
  ['gato', 'Gato', '#475569'],
  ['pez', 'Pez', '#0369a1'],
  ['pajaro', 'Pájaro', '#15803d'],
];
const cara = (id, x, y, c) =>
  id === 'pez'
    ? elipse(x - 3, y, 17, 12, c) +
      poli(
        [
          [x + 10, y],
          [x + 24, y - 11],
          [x + 24, y + 11],
        ],
        c,
      ) +
      circ(x - 11, y - 3, 2.5, '#fff')
    : id === 'pajaro'
      ? circ(x, y, 15, c) +
        poli(
          [
            [x + 13, y - 5],
            [x + 27, y],
            [x + 13, y + 5],
          ],
          '#f59e0b',
        ) +
        circ(x + 5, y - 4, 2.5, '#fff')
      : circ(x, y + 2, 16, c) +
        (id === 'gato'
          ? poli(
              [
                [x - 15, y - 4],
                [x - 13, y - 21],
                [x - 2, y - 12],
              ],
              c,
            ) +
            poli(
              [
                [x + 15, y - 4],
                [x + 13, y - 21],
                [x + 2, y - 12],
              ],
              c,
            )
          : elipse(x - 16, y + 2, 6, 14, '#78350f') + elipse(x + 16, y + 2, 6, 14, '#78350f')) +
        circ(x - 6, y, 2.5, '#fff') +
        circ(x + 6, y, 2.5, '#fff');

export default {
  titulo: 'Pictogramas',
  curso: '1.º a 3.º',
  texto: 'Pregunta en clase y cuenta las respuestas con dibujos.',
  cursos: {
    1: ['En un pictograma, cada dibujo cuenta. La fila más larga es lo que más gusta.'],
    2: [
      'Un dibujo puede valer más de uno. Si cada dibujo vale 2, medio dibujo vale 1.',
      'Mira siempre cuánto vale el dibujo antes de contar.',
    ],
    3: [
      'Los datos de una encuesta se apuntan en una tabla y luego se dibujan. El dato que más se repite se llama moda.',
      'Las dos formas dicen lo mismo, pero en el dibujo se compara de un vistazo.',
    ],
    mas3: [
      [
        'Cuidado con los dibujos',
        'Si un dibujo se hace más grande que otro, parece que cuenta más. En un buen pictograma, todos miden igual.',
      ],
    ],
  },
  lab: {
    pestana: 'La tabla',
    inicio: { perro: 7, gato: 5, pez: 2, pajaro: 3, vale: 1 },
    titular: {
      id: 'vale',
      nombre: 'Cada dibujo vale',
      opciones: [
        [1, 'Vale 1'],
        [2, 'Vale 2'],
      ],
    },
    mandos: M.map(([id, n]) => [id, n, 0, 12, 1, v => plural(v, 'voto', 'votos')]),
    calcula: E => {
      const v = M.map(([id]) => E[id]),
        max = Math.max(...v);
      return { total: v.reduce((a, b) => a + b), max, ganan: M.filter(([id]) => E[id] === max).map(m => m[1]) };
    },
    etiqueta: s => `Pictograma de mascotas: ${M.map(([id, n]) => `${n} ${s[id]}`).join(', ')}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#fffbeb') +
      M.map(([id, n, c], i) => {
        const y = 82 + i * 98,
          v = s[id] / s.vale;
        return (
          segmento(190, y + 44, 930, y + 44, '#fde68a', 2) +
          texto(n, 170, y + 8, 26, c, 'end') +
          serie(Math.floor(v), k => cara(id, 228 + k * 58, y, c)) +
          (v % 1
            ? `<g transform="translate(${228 + Math.floor(v) * 58} ${y})"><svg x="-30" y="-30" width="30" height="60" viewBox="-30 -30 30 60">${cara(id, 0, 0, c)}</svg></g>`
            : '')
        );
      }).join('') +
      segmento(190, 30, 190, 440, GRIS, 3),
    nota: s => (s.vale === 1 ? 'Cada dibujo es un voto.' : 'Cada dibujo son dos votos. Medio dibujo es uno.'),
    panel: s => ({
      lema: s.total
        ? s.ganan.length > 1
          ? `Empatan: ${s.ganan.join(', ').toLowerCase()}`
          : `Gana el ${s.ganan[0].toLowerCase()}`
        : 'Nadie ha votado',
      datos: [...M.map(([id, n]) => [n, s[id]]), ['Total', s.total]],
    }),
    misiones: [
      [
        'Haz que gane el pez.',
        'Su fila tiene que ser la más larga.',
        'El pez tiene más votos que ningún otro: es la moda.',
        s => s.ganan.length === 1 && s.ganan[0] === 'Pez',
      ],
      [
        'Consigue que empaten los cuatro y que alguien haya votado.',
        'Todas las filas tienen que medir lo mismo.',
        'Si todos tienen los mismos votos, no gana nadie.',
        s => s.ganan.length === 4 && s.total > 0,
      ],
      [
        'Haz que voten 20 personas en total.',
        'Suma las cuatro filas.',
        'El total es la suma de todas las respuestas.',
        s => s.total === 20,
      ],
      [
        'Con dibujos que valen 2, pon 5 votos al gato.',
        'Cinco votos son dos dibujos y medio.',
        'Medio dibujo vale la mitad: un voto.',
        s => s.vale === 2 && s.gato === 5 && (s.perro !== 7 || s.pez !== 2 || s.vale === 2),
      ],
    ],
  },
};
