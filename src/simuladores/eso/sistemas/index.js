import { AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const rec = (m, n) =>
  `y = ${m === 1 ? 'x' : m === -1 ? '−x' : m ? (m < 0 ? '−' : '') + numero(Math.abs(m), 1) + 'x' : ''}${n || !m ? (m ? (n < 0 ? ' − ' : ' + ') : n < 0 ? '−' : '') + Math.abs(n) : ''}`;

export default {
  titulo: 'Sistemas de ecuaciones',
  curso: '2.º a 4.º',
  texto: 'Mueve dos rectas y busca el punto que cumple las dos.',
  cursos: {
    2: [
      'Un sistema son dos ecuaciones que se cumplen a la vez. Cada ecuación es una recta, y la solución es el punto donde se cortan.',
    ],
    3: [
      'Se puede resolver por sustitución, igualación o reducción. Los tres métodos dan lo mismo.',
      'Si las rectas se cortan, hay una solución: el sistema es compatible determinado.',
    ],
    4: [
      'Si son paralelas, no hay ninguna solución: es incompatible. Si son la misma recta, hay infinitas: es compatible indeterminado.',
      'Los sistemas también pueden llevar una parábola: entonces puede haber dos soluciones, una o ninguna.',
    ],
    mas3: [
      [
        'De un problema a un sistema',
        'Entre gallinas y conejos hay 10 cabezas y 28 patas: x + y = 10, 2x + 4y = 28. Salen 6 gallinas y 4 conejos.',
      ],
    ],
    mas4: [['Más de dos', 'Con tres incógnitas, cada ecuación es un plano en el espacio.']],
  },
  lab: {
    pestana: 'La solución',
    inicio: { a: 1, b: 1, c: -1, d: 3 },
    muestra: { c: -0.5, d: 4 },
    mandos: [
      ['a', 'Recta azul: pendiente', -3, 3, 0.5, ''],
      ['b', 'Recta azul: corte con el eje', -6, 6, 1, ''],
      ['c', 'Recta naranja: pendiente', -3, 3, 0.5, ''],
      ['d', 'Recta naranja: corte con el eje', -6, 6, 1, ''],
    ],
    calcula(E) {
      const p = E.a === E.c,
        x = p ? null : (E.d - E.b) / (E.a - E.c);
      return { p, tipo: !p ? 'uno' : E.b === E.d ? 'todos' : 'nada', x, y: p ? null : E.a * x + E.b };
    },
    etiqueta: s =>
      s.tipo === 'uno'
        ? `Se cortan en ${numero(s.x, 2)} y ${numero(s.y, 2)}`
        : s.tipo === 'nada'
          ? 'Rectas paralelas'
          : 'Es la misma recta',
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      grafica({
        x: 60,
        y: 20,
        w: 560,
        h: 430,
        ejeX: [-8, 8, 2, ''],
        ejeY: [-7, 7, 2, ''],
        curvas: [
          { f: x => s.a * x + s.b, color: AZUL },
          { f: x => s.c * x + s.d, color: NARANJA, guion: s.tipo === 'todos' },
        ],
        puntos:
          s.tipo === 'uno' && Math.abs(s.x) <= 8 && Math.abs(s.y) <= 7
            ? [[s.x, s.y, ROJO, `(${numero(s.x, 2)}; ${numero(s.y, 2)})`]]
            : [],
      }) +
      texto(rec(s.a, s.b), 790, 110, 32, AZUL) +
      texto(rec(s.c, s.d), 790, 165, 32, NARANJA) +
      texto(
        { uno: 'Una solución', nada: 'Ninguna solución', todos: 'Infinitas' }[s.tipo],
        790,
        270,
        30,
        s.tipo === 'nada' ? ROJO : VERDE,
      ) +
      (s.tipo === 'uno'
        ? texto(`x = ${numero(s.x, 2)}`, 790, 325, 28) + texto(`y = ${numero(s.y, 2)}`, 790, 365, 28)
        : ''),
    panel: s => ({
      lema: { uno: 'Compatible determinado', nada: 'Incompatible', todos: 'Compatible indeterminado' }[s.tipo],
      texto:
        s.tipo === 'uno'
          ? `Igualando: ${rec(s.a, s.b).slice(4)} = ${rec(s.c, s.d).slice(4)}`
          : s.tipo === 'nada'
            ? 'La misma pendiente y distinto corte: nunca se encuentran.'
            : 'Las dos ecuaciones dicen lo mismo.',
      datos:
        s.tipo === 'uno'
          ? [
              ['x', numero(s.x, 3)],
              ['y', numero(s.y, 3)],
            ]
          : undefined,
    }),
    misiones: [
      [
        'Haz que se corten en el punto (2, 3).',
        'Deja la azul como está: y = x + 1 pasa por ahí. Mueve la naranja.',
        'El punto cumple las dos ecuaciones a la vez.',
        s => s.x === 2 && s.y === 3,
      ],
      [
        'Haz un sistema sin solución.',
        'Dos rectas que no se encuentran nunca.',
        'Misma pendiente, distinto corte.',
        s => s.tipo === 'nada',
      ],
      [
        'Haz un sistema con infinitas soluciones.',
        'Las dos ecuaciones dicen lo mismo.',
        'Cada punto de la recta es una solución.',
        s => s.tipo === 'todos',
      ],
      [
        'Tarifa A: 1 € fijo y 0,50 € por hora. Tarifa B: 1,50 € por hora y nada fijo. ¿Cuándo cuestan igual? Dibújalas.',
        'La pendiente es el precio por hora y el corte, lo fijo.',
        'A la hora justa: 1,50 €. Con más tiempo, conviene la A.',
        s =>
          [
            [s.a, s.b],
            [s.c, s.d],
          ]
            .map(String)
            .sort()
            .join('|') === '0.5,1|1.5,0',
      ],
    ],
  },
};
