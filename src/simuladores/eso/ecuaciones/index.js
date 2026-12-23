import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  rect,
  circ,
  poli,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const E0 = [
  [2, 3, 0, 11],
  [3, 1, 1, 9],
  [5, -4, 2, 8],
  [4, 2, 6, -8],
];
const lado = (a, b) =>
  `${a ? (a === 1 ? 'x' : a === -1 ? '−x' : (a < 0 ? '−' : '') + numero(Math.abs(a), 2) + 'x') : ''}${b || !a ? (a ? (b < 0 ? ' − ' : ' + ') + numero(Math.abs(b), 2) : (b < 0 ? '−' : '') + numero(Math.abs(b), 2)) : ''}`;
const hace = f => E => {
  [E.a, E.b, E.c, E.d] = f([E.a, E.b, E.c, E.d], E.n);
  E.pasos++;
};

export default {
  titulo: 'La balanza de ecuaciones',
  curso: '1.º a 3.º',
  texto: 'Haz lo mismo en los dos lados hasta dejar sola la x.',
  cursos: {
    1: [
      'Una ecuación es una igualdad con un número desconocido, la x. Resolverla es encontrar el número que la cumple.',
      'Es como una balanza en equilibrio: si haces lo mismo en los dos lados, sigue en equilibrio.',
    ],
    2: [
      'Para dejar sola la x, junta primero las x en un lado y los números en el otro. Después, divide entre el número que acompaña a la x.',
      'Comprueba siempre la solución: cámbiala por la x y mira si los dos lados dan lo mismo.',
    ],
    3: [
      'Con denominadores, multiplica los dos lados por el m.c.m. Con paréntesis, quítalos primero con la propiedad distributiva.',
      'Si al final sale 0 = 0, valen todos los números. Si sale 0 = 5, no hay solución.',
    ],
    mas3: [
      [
        'Segundo grado',
        'Una ecuación ax² + bx + c = 0 puede tener dos soluciones, una o ninguna. Lo decide el signo de b² − 4ac.',
      ],
    ],
  },
  lab: {
    pestana: 'La ecuación',
    inicio: { q: 0, a: 2, b: 3, c: 0, d: 11, n: 1, pasos: 0 },
    mandos: [
      ['n', 'Número', 1, 10, 1, ''],
      { boton: s => `Sumar ${s.n}`, icono: 'pi pi-plus', hace: hace(([a, b, c, d], n) => [a, b + n, c, d + n]) },
      { boton: s => `Restar ${s.n}`, icono: 'pi pi-minus', hace: hace(([a, b, c, d], n) => [a, b - n, c, d - n]) },
      {
        boton: s => `Quitar ${s.n === 1 ? 'una x' : s.n + ' x'}`,
        icono: 'pi pi-times',
        hace: hace(([a, b, c, d], n) => [a - n, b, c - n, d]),
      },
      {
        boton: s => `Dividir entre ${s.n}`,
        icono: 'pi pi-percentage',
        hace: hace(([a, b, c, d], n) => [a / n, b / n, c / n, d / n]),
      },
      {
        boton: 'Otra ecuación',
        icono: 'pi pi-refresh',
        hace: E => {
          E.q = (E.q + 1) % 4;
          [E.a, E.b, E.c, E.d] = E0[E.q];
          E.pasos = 0;
        },
      },
    ],
    calcula(E) {
      const o = E0[E.q],
        x = (o[3] - o[1]) / (o[0] - o[2]);
      return { x, hecha: (E.a === 1 && !E.b && !E.c) || (!E.a && E.c === 1 && !E.d) };
    },
    etiqueta: s => `${lado(s.a, s.b)} = ${lado(s.c, s.d)}`,
    dibuja(s) {
      const plato = (a, b, cx) => {
        const n = Math.min(12, Math.round(Math.abs(a))),
          m = Math.min(20, Math.round(Math.abs(b)));
        return (
          serie(
            n,
            i =>
              rect(cx - 150 + (i % 6) * 38, 236 - Math.floor(i / 6) * 38, 34, 34, a < 0 ? '#fecaca' : '#bae6fd', {
                trazo: a < 0 ? ROJO : AZUL,
              }) + texto(a < 0 ? '−x' : 'x', cx - 133 + (i % 6) * 38, 260 - Math.floor(i / 6) * 38, 20),
          ) +
          serie(
            m,
            i =>
              circ(cx + 92 + (i % 4) * 26 - 8, 258 - Math.floor(i / 4) * 26, 12, b < 0 ? '#fecaca' : '#fde68a', {
                trazo: b < 0 ? ROJO : NARANJA,
                g: 2,
              }) + texto(b < 0 ? '−1' : '1', cx + 84 + (i % 4) * 26, 264 - Math.floor(i / 4) * 26, 14),
          )
        );
      };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(`${lado(s.a, s.b)}  =  ${lado(s.c, s.d)}`, 480, 78, 52, s.hecha ? VERDE : TINTA) +
        segmento(230, 300, 730, 300, TINTA, 9) +
        poli(
          [
            [480, 300],
            [430, 430],
            [530, 430],
          ],
          GRIS,
        ) +
        rect(60, 274, 340, 12, GRIS) +
        rect(560, 274, 340, 12, GRIS) +
        segmento(230, 300, 230, 286, GRIS, 6) +
        segmento(730, 300, 730, 286, GRIS, 6) +
        plato(s.a, s.b, 230) +
        plato(s.c, s.d, 730) +
        (s.hecha ? texto(`Resuelta en ${s.pasos} ${s.pasos === 1 ? 'paso' : 'pasos'}`, 480, 466, 26, VERDE) : '')
      );
    },
    nota: 'Cada botón hace lo mismo en los dos lados. Lo rojo es negativo.',
    dice: s =>
      s.hecha
        ? `x = ${numero(s.x, 2)}. Cámbiala en la ecuación del principio y comprueba.`
        : s.c && s.a
          ? 'Hay x en los dos lados: quita las de uno.'
          : 'Deja la x sola.',
    panel: s => ({
      lema: `${lado(s.a, s.b)} = ${lado(s.c, s.d)}`,
      datos: [
        ['Al empezar', `${lado(E0[s.q][0], E0[s.q][1])} = ${lado(E0[s.q][2], E0[s.q][3])}`],
        ['Pasos', s.pasos],
      ],
    }),
    misiones: [
      ['Resuelve 2x + 3 = 11.', 'Quita el 3 y luego divide.', 'x = 4: 2 · 4 + 3 = 11.', s => s.q === 0 && s.hecha],
      [
        'Resuélvela en solo dos pasos.',
        'Resta de una vez y divide de una vez.',
        'Restar 3 y dividir entre 2.',
        s => s.q === 0 && s.hecha && s.pasos <= 2,
      ],
      [
        'Resuelve la segunda, con x en los dos lados.',
        'Pulsa «Otra ecuación». Quita primero una x de cada lado.',
        'x = 4: 3 · 4 + 1 = 13 y 4 + 9 = 13.',
        s => s.q === 1 && s.hecha,
      ],
      [
        'Resuelve la tercera, con un número que resta.',
        'Para quitar un −4, suma 4.',
        'x = 4: 5 · 4 − 4 = 16 y 2 · 4 + 8 = 16.',
        s => s.q === 2 && s.hecha,
      ],
      [
        'Resuelve la cuarta: tiene más x a la derecha.',
        'Quita las x del lado donde hay menos.',
        'x = 5: 22 a los dos lados.',
        s => s.q === 3 && s.hecha,
      ],
    ],
  },
};
