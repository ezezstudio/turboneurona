import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  camino,
  poli,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';

const N = v => (v < 0 ? `(−${-v})` : String(v)),
  D = v => (v < 0 ? `−${-v}` : String(v));

export default {
  titulo: 'Operar con enteros',
  curso: '1.º',
  texto: 'Suma, resta y multiplica números con signo sobre la recta.',
  cursos: {
    1: [
      'Los números enteros son los positivos, los negativos y el cero. En la recta, cuanto más a la derecha, mayor es el número: −2 es mayor que −5.',
      'Sumar un negativo es ir hacia la izquierda. Restar un negativo es ir hacia la derecha: 3 − (−2) = 5. Al multiplicar, dos signos iguales dan positivo y dos distintos, negativo.',
    ],
    mas1: [
      ['Valor absoluto', 'Es la distancia al cero, sin signo: |−7| = 7.'],
      [
        'Dónde se usan',
        'En temperaturas bajo cero, en los sótanos del ascensor, en las deudas y en los años antes de Cristo.',
      ],
    ],
  },
  lab: {
    pestana: 'La cuenta',
    inicio: { a: 3, o: '+', b: 2 },
    muestra: { a: 4, o: '+', b: -7 },
    mandos: [
      ['a', 'Primer número', -10, 10, 1, D],
      {
        id: 'o',
        nombre: 'Operación',
        opciones: [
          ['+', 'Sumar'],
          ['−', 'Restar'],
          ['×', 'Multiplicar'],
        ],
      },
      ['b', 'Segundo número', -10, 10, 1, D],
    ],
    calcula: ({ a, o, b }) => ({ r: o === '+' ? a + b : o === '−' ? a - b : a * b }),
    etiqueta: s => `${D(s.a)} ${s.o} ${N(s.b)} = ${D(s.r)}`,
    dibuja(s) {
      const mul = s.o === '×',
        M = mul ? Math.max(10, Math.ceil(Math.max(Math.abs(s.r), Math.abs(s.a), Math.abs(s.b)) / 10) * 10) : 20,
        X = v => 480 + (v * 430) / M,
        p = M > 20 ? 10 : M > 10 ? 5 : 1,
        y = 300,
        arco = (u, v, c, h) =>
          u === v
            ? ''
            : camino(`M${X(u)} ${y - 6}Q${(X(u) + X(v)) / 2} ${y - h} ${X(v)} ${y - 6}`, 'none', { trazo: c, g: 6 }) +
              poli(
                [
                  [X(v), y - 4],
                  [X(v) - (v > u ? 16 : -6), y - 20],
                  [X(v) + (v > u ? 6 : 16) * 1, y - 22],
                ],
                c,
              );
      const n = Math.abs(s.a),
        paso = s.a < 0 ? -s.b : s.b;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(`${D(s.a)} ${s.o} ${N(s.b)} = ${D(s.r)}`, 480, 70, 48) +
        segmento(30, y, 930, y, TINTA, 5) +
        serie((2 * M) / p + 1, i => {
          const v = -M + i * p;
          return (
            segmento(X(v), y - 9, X(v), y + 9, TINTA, 3) +
            (M > 10 || true
              ? p > 1 || v % 2 === 0 || M <= 10
                ? texto(D(v), X(v), y + 36, 19, v < 0 ? ROJO : v ? AZUL : TINTA)
                : ''
              : '')
          );
        }) +
        (mul
          ? serie(n, i => arco(i * paso, (i + 1) * paso, NARANJA, 110))
          : arco(0, s.a, AZUL, 150) + arco(s.a, s.r, NARANJA, 110)) +
        circ(X(s.r), y, 13, VERDE) +
        texto(
          mul ? `${n} ${n === 1 ? 'salto' : 'saltos'} de ${D(paso)}` : `primero ${D(s.a)}, después ${D(s.r - s.a)}`,
          480,
          420,
          24,
          GRIS,
        )
      );
    },
    panel: s => ({
      cifra: ['Resultado', D(s.r)],
      texto:
        s.o === '+'
          ? s.b < 0
            ? 'Sumar un negativo lleva a la izquierda.'
            : 'Sumar un positivo lleva a la derecha.'
          : s.o === '−'
            ? s.b < 0
              ? 'Restar un negativo es como sumar: a la derecha.'
              : 'Restar un positivo lleva a la izquierda.'
            : s.a * s.b > 0
              ? 'Signos iguales: resultado positivo.'
              : s.a * s.b < 0
                ? 'Signos distintos: resultado negativo.'
                : 'Por cero, siempre cero.',
    }),
    misiones: [
      [
        'Haz una suma de un número positivo y otro negativo que dé cero.',
        'Tienen que estar a la misma distancia del cero.',
        'Son números opuestos.',
        s => s.o === '+' && s.a * s.b < 0 && s.r === 0,
      ],
      [
        'Haz una resta con un resultado mayor que el primer número.',
        '¿Qué pasa si restas un negativo?',
        'Quitar una deuda te deja con más.',
        s => s.o === '−' && s.r > s.a,
      ],
      [
        'Consigue −24 multiplicando.',
        'Uno de los dos tiene que ser negativo.',
        'Signos distintos: el producto es negativo.',
        s => s.o === '×' && s.r === -24,
      ],
      [
        'Consigue un resultado positivo multiplicando dos números negativos.',
        'Prueba con −3 × (−4).',
        'Menos por menos, más.',
        s => s.o === '×' && s.a < 0 && s.b < 0,
      ],
      [
        'Baja del sótano: empieza en 2 y acaba en −7 con una sola suma.',
        '¿Cuánto hay que bajar?',
        '2 + (−9) = −7.',
        s => s.o === '+' && s.a === 2 && s.r === -7,
      ],
    ],
  },
};
