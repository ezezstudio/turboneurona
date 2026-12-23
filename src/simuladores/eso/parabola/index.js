import { GRIS, CLARO, AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Parábolas',
  curso: '3.º y 4.º',
  texto: 'Mueve los coeficientes y busca el vértice y los cortes.',
  cursos: {
    3: [
      'Una función cuadrática es y = ax² + bx + c. Su gráfica es una parábola. Si a es positiva, se abre hacia arriba; si es negativa, hacia abajo.',
      'El vértice es el punto más bajo o más alto. Está en x = −b/(2a).',
    ],
    4: [
      'Los cortes con el eje horizontal son las soluciones de ax² + bx + c = 0. El discriminante, b² − 4ac, dice cuántas hay: dos si es positivo, una si es cero y ninguna si es negativo.',
      'La parábola es simétrica respecto a la recta vertical que pasa por el vértice.',
    ],
    mas3: [
      [
        'En la vida',
        'Un balón lanzado describe casi una parábola. Las antenas y los faros usan su forma porque concentra las ondas en un punto.',
      ],
    ],
    mas4: [
      [
        'Tres formas de escribirla',
        'General: ax² + bx + c. Con el vértice: a(x − p)² + q. Factorizada: a(x − x₁)(x − x₂). Cada una enseña una cosa.',
      ],
    ],
  },
  lab: {
    pestana: 'La parábola',
    inicio: { a: 1, b: 0, c: 0 },
    muestra: { a: -0.5, b: 1, c: 4 },
    mandos: [
      ['a', 'a', -3, 3, 0.5, ''],
      ['b', 'b', -6, 6, 1, ''],
      ['c', 'c', -6, 6, 1, ''],
    ],
    calcula({ a, b, c }) {
      const D = b * b - 4 * a * c,
        x = a ? -b / (2 * a) : null,
        r =
          !a || D < 0
            ? []
            : [
                ...new Set([(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].map(v => +v.toFixed(6) + 0)),
              ].sort((p, q) => p - q);
      return { D, x, y: a ? c - (b * b) / (4 * a) : null, r };
    },
    etiqueta: s => (s.a ? `Parábola con vértice en ${numero(s.x, 2)} y ${numero(s.y, 2)}` : 'Con a = 0 es una recta'),
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      grafica({
        x: 60,
        y: 20,
        w: 600,
        h: 430,
        ejeX: [-6, 6, 1, ''],
        ejeY: [-8, 8, 2, ''],
        curvas: [
          { f: x => s.a * x * x + s.b * x + s.c, color: AZUL, g: 6 },
          ...(s.a && Math.abs(s.x) <= 6
            ? [
                {
                  pts: [
                    [s.x, -8],
                    [s.x, 8],
                  ],
                  color: CLARO,
                  guion: true,
                  g: 3,
                },
              ]
            : []),
        ],
        puntos: [...s.r.map(x => [x, 0, VERDE]), ...(s.a ? [[s.x, s.y, ROJO, 'vértice']] : [])],
      }) +
      texto(
        `a = ${numero(s.a, 1)}   b = ${s.b < 0 ? '−' : ''}${Math.abs(s.b)}   c = ${s.c < 0 ? '−' : ''}${Math.abs(s.c)}`,
        810,
        90,
        24,
        AZUL,
      ) +
      texto('b² − 4ac', 810, 170, 22, GRIS) +
      texto(numero(s.D, 0), 810, 212, 38, s.D > 0 ? VERDE : s.D < 0 ? ROJO : NARANJA) +
      texto(!s.a ? 'Es una recta' : `${['Ningún corte', 'Un corte', 'Dos cortes'][s.r.length]}`, 810, 262, 24) +
      s.r.map((x, i) => texto(`x = ${numero(x, 2)}`, 810, 310 + i * 36, 24, VERDE)).join(''),
    panel: s => ({
      lema: !s.a ? 'Es una recta' : s.a > 0 ? 'Se abre hacia arriba' : 'Se abre hacia abajo',
      datos: s.a
        ? [
            ['Vértice', `(${numero(s.x, 2)}; ${numero(s.y, 2)})`],
            ['Discriminante', numero(s.D, 1)],
            ['Corta el eje vertical en', numero(s.c, 0)],
          ]
        : undefined,
      texto: 'Mueve a para abrirla o cerrarla, y c para subirla o bajarla.',
    }),
    misiones: [
      [
        'Haz una parábola que se abra hacia abajo con el vértice en (0, 4).',
        'Con b = 0, el vértice está en el eje.',
        'c = 4 y a negativa.',
        s => s.a < 0 && s.x === 0 && s.y === 4,
      ],
      [
        'Consigue que corte el eje horizontal en −2 y en 3.',
        'Multiplica (x + 2)(x − 3).',
        'x² − x − 6.',
        s => s.r.join() === '-2,3',
      ],
      [
        'Haz que toque el eje en un solo punto que no sea el cero.',
        'El discriminante tiene que ser cero.',
        'Son los cuadrados perfectos, como x² − 4x + 4 = (x − 2)².',
        s => s.a !== 0 && s.r.length === 1 && s.r[0] !== 0,
      ],
      [
        'Haz una parábola hacia arriba que no corte el eje horizontal y que tenga el vértice en x = 1.',
        'x = −b/(2a). Después, súbela con c.',
        'Con discriminante negativo no hay soluciones reales.',
        s => s.a > 0 && s.D < 0 && s.x === 1,
      ],
    ],
  },
};
