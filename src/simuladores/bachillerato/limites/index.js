import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, linea, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const F = {
  evi: ['(x² − 4) : (x − 2)', x => (x === 2 ? NaN : x + 2), 2, 4, 4, NaN, 'evitable'],
  sal: ['Función a trozos', x => (x < 1 ? x + 1 : 4 - x), 1, 2, 3, 3, 'de salto finito'],
  inf: ['1 : (x − 1)', x => (x === 1 ? NaN : 1 / (x - 1)), 1, -Infinity, Infinity, NaN, 'de salto infinito'],
  con: ['x² − 2x', x => x * x - 2 * x, 1, -1, -1, -1, 'no hay'],
  sen: ['sen x : x', x => (x === 0 ? NaN : Math.sin(x) / x), 0, 1, 1, NaN, 'evitable'],
};
const v = q => (Number.isNaN(q) ? 'no existe' : q === Infinity ? '+∞' : q === -Infinity ? '−∞' : numero(q, 4));

export default {
  titulo: 'Límites y continuidad',
  curso: '1.º',
  texto: 'Acércate a un punto por los dos lados y mira a dónde va la función.',
  cursos: {
    1: [
      'El límite de una función en un punto es el valor al que se acercan las imágenes cuando x se acerca a ese punto, sin llegar. No importa lo que valga la función en él, ni siquiera que exista.',
      'Existe si coinciden los dos límites laterales. La función es continua si, además, coinciden con f(a).',
      'Hay tres discontinuidades: evitable (el límite existe, pero no coincide con f(a) o f(a) no existe), de salto finito (los laterales son distintos) y de salto infinito (alguno es infinito, y hay una asíntota vertical).',
    ],
    mas1: [
      [
        'Indeterminaciones',
        'Un límite 0/0 no está decidido: hay que simplificar. (x² − 4) : (x − 2) es x + 2 fuera del 2, así que tiende a 4.',
      ],
      [
        'Asíntotas',
        'Son rectas a las que se pega la gráfica: verticales, si el límite es infinito en un punto; horizontales, si el límite en el infinito es un número.',
      ],
      ['Bolzano', 'Si f es continua en [a, b] y cambia de signo, tiene una raíz dentro.'],
    ],
  },
  lab: {
    pestana: 'El acercamiento',
    inicio: { q: 'evi', h: 0, l: 1, r: 0 },
    muestra: { q: 'sal', h: 1 },
    mandos: [
      { id: 'q', nombre: 'Función', opciones: Object.entries(F).map(([k, w]) => [k, w[0]]) },
      {
        id: 'l',
        nombre: 'Te acercas por la',
        opciones: [
          [-1, 'Izquierda'],
          [1, 'Derecha'],
        ],
      },
      ['h', 'Distancia al punto', 0, 5, 1, x => numero([1.5, 0.5, 0.1, 0.01, 0.001, 0.0001][x], 4)],
      {
        id: 'r',
        nombre: 'La discontinuidad es',
        opciones: [
          [0, 'No lo sé'],
          ['evitable', 'Evitable'],
          ['de salto finito', 'De salto finito'],
          ['de salto infinito', 'De salto infinito'],
          ['no hay', 'Es continua'],
        ],
      },
    ],
    calcula(E) {
      const [, f, a, i, d, fa, t] = F[E.q],
        x = a + E.l * [1.5, 0.5, 0.1, 0.01, 0.001, 0.0001][E.h];
      return { f, A: a, x, y: f(x), i, d, fa, ok: E.r === t };
    },
    etiqueta: s => `Con x igual a ${numero(s.x, 4)}, la función vale ${v(s.y)}`,
    dibuja(s) {
      const y0 = -4,
        y1 = 6,
        partes =
          s.q === 'con'
            ? [[-4, 6]]
            : [
                [-4, s.A - 0.004],
                [s.A + (s.q === 'sal' ? 0 : 0.004), 6],
              ],
        g = grafica({
          x: 60,
          y: 20,
          w: 560,
          h: 430,
          ejeX: [-4, 6, 1, ''],
          ejeY: [y0, y1, 1, ''],
          curvas: [
            ...partes.map(([p, q]) => ({
              pts: Array.from({ length: 200 }, (_, i) => [
                p + ((q - p) * i) / 199,
                s.f(p + ((q - p) * i) / 199),
              ]).filter(([, y]) => y >= y0 && y <= y1),
              color: AZUL,
            })),
            ...(s.q === 'inf'
              ? [
                  {
                    pts: [
                      [1, y0],
                      [1, y1],
                    ],
                    color: ROJO,
                    guion: true,
                    g: 3,
                  },
                ]
              : []),
          ],
        });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        (s.q === 'inf' || s.q === 'con' ? '' : circ(g.X(s.A), g.Y(s.i), 8, '#fff', { trazo: AZUL, g: 4 })) +
        (Number.isNaN(s.fa) ? '' : circ(g.X(s.A), g.Y(s.fa), 8, AZUL)) +
        (s.y >= y0 && s.y <= y1
          ? linea(
              [
                [g.X(s.x), g.Y(0)],
                [g.X(s.x), g.Y(s.y)],
                [g.X(0), g.Y(s.y)],
              ],
              NARANJA,
              3,
              { guion: true },
            ) + circ(g.X(s.x), g.Y(s.y), 9, NARANJA)
          : '') +
        texto(F[s.q][0], 795, 70, 27, AZUL) +
        texto(`x = ${numero(s.x, 4)}`, 795, 150, 26, NARANJA) +
        texto(`f(x) = ${v(s.y)}`, 795, 192, 28) +
        texto(`x → ${s.A}`, 795, 300, 24, GRIS) +
        (s.h >= 3
          ? texto(s.l < 0 ? 'por la izquierda' : 'por la derecha', 795, 334, 22, GRIS) +
            texto(`se acerca a ${v(s.l < 0 ? s.i : s.d)}`, 795, 384, 28, VERDE)
          : texto('acércate más', 795, 340, 24, GRIS))
      );
    },
    nota: 'El círculo hueco es un punto que falta; el relleno, el valor de la función.',
    dice: s =>
      !s.r
        ? 'Acércate por los dos lados antes de decidir.'
        : s.ok
          ? 'Correcto.'
          : 'Compara los dos límites laterales entre sí y con el valor en el punto.',
    panel: s => ({
      datos: [
        ['Punto', s.A],
        ['f en el punto', v(s.fa)],
        ['x', numero(s.x, 4)],
        ['f(x)', v(s.y)],
      ],
    }),
    misiones: [
      [
        'En la primera, acércate a 2 hasta una milésima o menos y clasifica la discontinuidad.',
        'El hueco está en (2, 4). ¿Se podría rellenar?',
        'Evitable: bastaría con definir f(2) = 4.',
        s => s.q === 'evi' && s.h >= 4 && s.ok,
      ],
      [
        'Encuentra la función en la que los límites laterales son dos números distintos y clasifícala.',
        'Mira la función a trozos por los dos lados.',
        'De salto finito: 2 por la izquierda y 3 por la derecha.',
        s => s.q === 'sal' && s.ok,
      ],
      [
        'Encuentra la que tiene una asíntota vertical y consigue que f(x) pase de 5.000.',
        'Acércate a 1 por la derecha.',
        'Cerca del 1, el denominador es casi cero.',
        s => s.q === 'inf' && s.y > 5000,
      ],
      [
        'Calcula el límite de sen x : x en el cero acercándote a una diezmilésima, y clasifícala.',
        'La calculadora da error en el 0, pero el límite existe.',
        'Vale 1. Este límite está detrás de la derivada del seno.',
        s => s.q === 'sen' && s.h === 5 && s.ok,
      ],
    ],
  },
};
