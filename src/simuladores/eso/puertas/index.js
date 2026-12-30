import { TINTA, AZUL, VERDE, ROJO, rect, circ, camino, linea, texto, segmento } from '../../../motor/trazos.js';

const P = {
    AND: (a, b) => a && b,
    OR: (a, b) => a || b,
    NAND: (a, b) => !(a && b),
    NOR: (a, b) => !(a || b),
    XOR: (a, b) => !a !== !b,
  },
  O = Object.keys(P).map(k => [k, k]);
const f = (E, a, b, c) => +!!P[E.p2](P[E.p1](a, b), c),
  FILAS = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [(i >> 2) & 1, (i >> 1) & 1, i & 1]),
  tabla = E => FILAS.map(r => f(E, ...r)).join('');

export default {
  titulo: 'Puertas lógicas',
  curso: '4.º',
  texto: 'Conecta puertas y completa su tabla de verdad.',
  simulador: true,
  cursos: {
    4: [
      'Una puerta lógica recibe unos y ceros y da un uno o un cero. AND da 1 si las dos entradas son 1. OR, si lo es al menos una. XOR, si son distintas. NAND y NOR dan lo contrario de AND y OR.',
      'La tabla de verdad recoge la salida para todas las combinaciones. Con tres entradas hay 2³ = 8.',
    ],
    mas4: [
      [
        'La puerta universal',
        'Con solo puertas NAND se puede construir cualquier circuito. Un ordenador entero, por ejemplo.',
      ],
      ['Álgebra de Boole', 'AND se escribe como un producto y OR, como una suma: S = A·B + C.'],
    ],
  },
  lab: {
    pestana: 'El circuito',
    inicio: { p1: 'NOR', p2: 'NOR', a: 1, b: 0, c: 0 },
    muestra: { p1: 'AND', p2: 'OR', b: 1 },
    mandos: [
      { id: 'p1', nombre: 'Primera puerta', opciones: O },
      { id: 'p2', nombre: 'Segunda puerta', opciones: O },
      ...['a', 'b', 'c'].map(k => ({
        boton: s => `${k.toUpperCase()} = ${s[k]}`,
        icono: 'pi pi-power-off',
        hace: E => {
          E[k] = 1 - E[k];
        },
      })),
    ],
    calcula: E => ({ m: +!!P[E.p1](E.a, E.b), s: f(E, E.a, E.b, E.c), t: tabla(E) }),
    etiqueta: s => `Entradas ${s.a}, ${s.b} y ${s.c}; salida ${s.s}`,
    dibuja(s) {
      const col = v => (v ? VERDE : '#94a3b8'),
        o = { trazo: TINTA, g: 4 },
        puerta = (x, y, t) => {
          const n = t[0] === 'N',
            k = n ? t.slice(1) : t,
            q =
              k === 'AND'
                ? camino(`M${x} ${y - 40}h42a40 40 0 0 1 0 80h-42Z`, '#bae6fd', o)
                : camino(`M${x - 4} ${y - 40}h30q40 4 58 40q-18 36 -58 40h-30q24 -40 0 -80Z`, '#fed7aa', o) +
                  (k === 'XOR' ? camino(`M${x - 16} ${y - 40}q24 40 0 80`, 'none', o) : '');
          return q + (n ? circ(x + 92, y, 8, '#fff', o) : '') + texto(t, x + 40, y + 7, 18);
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        [
          ['A', s.a, 110],
          ['B', s.b, 160],
          ['C', s.c, 310],
        ]
          .map(
            ([n, v, y]) =>
              circ(60, y, 22, v ? VERDE : '#e2e8f0', { trazo: TINTA }) +
              texto(v, 60, y + 8, 24, v ? '#fff' : TINTA) +
              texto(n, 22, y + 8, 24),
          )
          .join('') +
        segmento(82, 110, 180, 110, col(s.a), 6) +
        segmento(82, 160, 180, 160, col(s.b), 6) +
        puerta(176, 135, s.p1) +
        linea(
          [
            [s.p1[0] === 'N' ? 276 : 260, 135],
            [320, 135],
            [320, 230],
            [370, 230],
          ],
          col(s.m),
          6,
        ) +
        linea(
          [
            [82, 310],
            [320, 310],
            [320, 270],
            [370, 270],
          ],
          col(s.c),
          6,
        ) +
        puerta(366, 250, s.p2) +
        segmento(s.p2[0] === 'N' ? 466 : 450, 250, 530, 250, col(s.s), 6) +
        circ(560, 250, 30, s.s ? '#fde047' : '#e2e8f0', { trazo: TINTA, g: 4 }) +
        texto(s.s, 560, 259, 26) +
        texto('salida', 560, 312, 20) +
        ['A', 'B', 'C', 'S'].map((t, i) => texto(t, 700 + i * 62, 50, 24, i === 3 ? AZUL : TINTA)).join('') +
        segmento(670, 64, 915, 64, TINTA, 3) +
        FILAS.map((r, i) => {
          const y = 98 + i * 46,
            h = r[0] === s.a && r[1] === s.b && r[2] === s.c;
          return (
            (h ? rect(668, y - 30, 250, 42, '#fde68a', { r: 6 }) : '') +
            [...r, +s.t[i]].map((v, j) => texto(v, 700 + j * 62, y, 24, j === 3 ? (v ? VERDE : ROJO) : TINTA)).join('')
          );
        }).join('')
      );
    },
    panel: s => ({
      cifra: ['Salida', s.s],
      datos: [
        ['Primera puerta', `da ${s.m}`],
        ['Unos en la tabla', `${[...s.t].filter(v => v === '1').length} de 8`],
      ],
    }),
    misiones: [
      [
        'Una alarma suena solo si está conectada (A), hay movimiento (B) y es de noche (C). Monta el circuito.',
        'Hacen falta las tres cosas a la vez.',
        'Dos AND seguidas: un solo 1 en la tabla.',
        s => s.t === '00000001',
      ],
      [
        'Una luz se enciende si aprietas uno cualquiera de tres botones.',
        'Basta con uno.',
        'Dos OR: siete unos y un cero.',
        s => s.t === '01111111',
      ],
      [
        'Un coche avisa si hay alguien sentado (A) y el cinturón está suelto (B), o si una puerta va abierta (C).',
        'Lee la frase despacio: «y» y «o» son puertas.',
        'S = A·B + C.',
        s => s.t === '01010111',
      ],
      [
        'Tres interruptores en una escalera: la luz cambia cada vez que tocas cualquiera.',
        'Busca la puerta que da 1 cuando las entradas son distintas.',
        'Dos XOR: cada cambio de una entrada cambia la salida.',
        s => s.t === '01101001',
      ],
      [
        'Haz un circuito que tenga siete unos usando una NAND al final.',
        'La NAND solo da 0 en un caso: cuando recibe dos unos.',
        'Es lo contrario de una AND de tres.',
        s => s.p2 === 'NAND' && [...s.t].filter(v => v === '1').length === 7,
      ],
    ],
  },
};
