import { GRIS, VERDE, ROJO, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const T = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];
const romano = n =>
  T.reduce((s, [v, l]) => {
    while (n >= v) {
      s += l;
      n -= v;
    }
    return s;
  }, '');

export default {
  titulo: 'Números romanos',
  curso: '4.º y 5.º',
  texto: 'Escribe con las siete letras que usaban en Roma.',
  cursos: {
    4: [
      'En Roma escribían los números con siete letras. I vale 1, V vale 5, X vale 10, L vale 50, C vale 100, D vale 500 y M vale 1.000.',
      'Se ponen de mayor a menor y se suman: XVI es 10 + 5 + 1. Una misma letra no se repite más de tres veces.',
    ],
    5: [
      'Si una letra pequeña va delante de otra mayor, se resta: IV es 5 − 1, y XC es 100 − 10.',
      'Solo se restan I, X y C, y solo de las dos letras que les siguen: I de V y X; X de L y C; C de D y M.',
    ],
    mas5: [
      [
        'Dónde se usan hoy',
        'En los siglos, en los nombres de reyes, como Felipe VI, y en los capítulos de algunos libros. Los romanos no tenían ningún signo para el cero.',
      ],
    ],
  },
  lab: {
    pestana: 'Las letras',
    inicio: { t: 'XII' },
    mandos: [
      ...Object.keys(V).map(l => ({
        boton: l,
        icono: 'pi pi-plus',
        hace: E => {
          E.t += l;
        },
        no: s => s.t.length >= 12,
      })),
      {
        boton: 'Deshacer',
        icono: 'pi pi-arrow-left',
        hace: E => {
          E.t = E.t.slice(0, -1);
        },
        no: s => !s.t,
      },
      {
        boton: 'Borrar todo',
        icono: 'pi pi-trash',
        hace: E => {
          E.t = '';
        },
        no: s => !s.t,
      },
    ],
    calcula({ t }) {
      const v = [...t].map(l => V[l]),
        n = v.reduce((a, x, i) => a + (x < (v[i + 1] ?? 0) ? -x : x), 0);
      return { v, n, bien: !!t && romano(n) === t };
    },
    etiqueta: s => `Número romano ${s.t || 'vacío'}`,
    dibuja({ t, v, n, bien }) {
      const w = Math.min(110, 860 / Math.max(1, t.length)),
        x0 = 480 - (w * t.length) / 2;
      return (
        rect(0, 0, 960, 480, '#fef7ed') +
        rect(30, 70, 900, 190, '#e7dcc8', { trazo: '#a8a29e', g: 4, r: 4 }) +
        [...t]
          .map((l, i) => {
            const resta = v[i] < (v[i + 1] ?? 0);
            return (
              texto(l, x0 + w * (i + 0.5), 205, Math.min(110, w * 1.05), '#57534e') +
              rect(x0 + w * i + 4, 290, w - 8, 60, resta ? '#fecaca' : '#bbf7d0', { r: 4 }) +
              texto(`${resta ? '−' : '+'}${v[i]}`, x0 + w * (i + 0.5), 329, Math.min(26, w * 0.34))
            );
          })
          .join('') +
        texto(t ? `= ${n}` : 'Escribe con los botones', 480, 430, 44, bien ? VERDE : t ? ROJO : GRIS)
      );
    },
    dice: s =>
      !s.t
        ? 'Añade letras para empezar.'
        : s.bien
          ? `${s.t} es el ${numero(s.n)}.`
          : `Así no lo escribían. Para el ${numero(s.n)} hay una forma mejor.`,
    panel: s => ({
      cifra: ['Vale', s.t ? numero(s.n) : '0'],
      datos: Object.entries(V).map(([l, v]) => [l, numero(v)]),
    }),
    misiones: [
      ['Escribe el 27.', 'Primero las decenas, con dos X.', 'XXVII: 10 + 10 + 5 + 1 + 1.', s => s.bien && s.n === 27],
      [
        'Escribe el 14.',
        'Para el 4 no se ponen cuatro I.',
        'XIV: diez, y cuatro, que es uno menos que cinco.',
        s => s.bien && s.n === 14,
      ],
      [
        'Escribe el siglo en el que vivimos.',
        'Es el veintiuno.',
        'XXI. Los siglos se escriben con números romanos.',
        s => s.bien && s.n === 21,
      ],
      [
        'Escribe el 49.',
        'Primero el 40 y luego el 9. En los dos hay que restar.',
        'XLIX. No vale IL, porque la I solo se resta de V y de X.',
        s => s.bien && s.n === 49,
      ],
      [
        'Escribe 1492.',
        'Ve por partes: 1.000, 400, 90 y 2.',
        'MCDXCII, el año en que Colón llegó a América.',
        s => s.bien && s.n === 1492,
      ],
    ],
  },
};
