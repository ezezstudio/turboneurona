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
  grafica,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const IS = {
  k: ['Potasio-40 a argón-40', 1250, 'K', 'Ar'],
  u: ['Uranio-238 a plomo-206', 4468, 'U', 'Pb'],
  v: ['Uranio-235 a plomo-207', 704, 'U', 'Pb'],
  c: ['Carbono-14 a nitrógeno-14', 0.00573, 'C', 'N'],
};
const R = [
  ['Granito', 1408, 'v', 'La mitad de la mitad con el U-235.'],
  ['Ceniza volcánica', 66, 'k', 'Es el límite entre el Cretácico y el Paleógeno: la extinción de los dinosaurios.'],
  ['Gneis muy antiguo', 4000, 'u', 'Es de las rocas más viejas de la Tierra.'],
  ['Carbón de una hoguera', 0.0115, 'c', 'Es del final de la última glaciación.'],
];
const ti = v => (v < 0.1 ? `${numero(v * 1e6, 0)} años` : `${numero(v, 0)} millones de años`);

export default {
  titulo: 'Datar una roca',
  curso: '1.º',
  texto: 'Usa isótopos y fósiles guía para saber su edad.',
  cursos: {
    1: [
      'Hay dos formas de datar. La relativa solo ordena: el estrato de abajo es más antiguo que el de arriba, salvo que se haya volcado. Los fósiles guía, de especies que vivieron poco tiempo y en muchos sitios, permiten comparar lugares lejanos.',
      'La absoluta da la edad en años. Un isótopo radiactivo, el padre, se transforma en otro, el hijo, a un ritmo conocido. Midiendo cuánto queda, t = T½ · log₂(1 + hijo : padre).',
      'Hay que elegir un isótopo con un periodo parecido a la edad que se busca. Con uno demasiado rápido ya no queda nada; con uno demasiado lento, no se nota el cambio.',
    ],
    mas1: [
      [
        'Qué se data',
        'En una roca ígnea, el momento en el que cristalizó. Las sedimentarias se datan con las cenizas volcánicas que tienen por encima y por debajo.',
      ],
      ['El carbono-14', 'Solo vale para restos de seres vivos de menos de unos 50.000 años. Nunca para dinosaurios.'],
      [
        'La edad de la Tierra',
        '4.540 millones de años, con un error de 50. Se midió en meteoritos con uranio y plomo.',
      ],
    ],
  },
  lab: {
    pestana: 'La muestra',
    inicio: { r: 0, i: 'k', a: 500, b: 5000 },
    muestra: { i: 'v', a: 1408 },
    titular: { id: 'r', nombre: 'Muestra', opciones: R.map((r, i) => [i, r[0]]) },
    mandos: [
      { id: 'i', nombre: 'Reloj', opciones: Object.entries(IS).map(([k, v]) => [k, v[0]]) },
      ['a', 'Tu edad', 0, 4600, 1, 'millones de años', s => s.i !== 'c'],
      ['b', 'Tu edad', 0, 60000, 100, 'años', s => s.i === 'c'],
    ],
    calcula(E) {
      const [, ed] = R[E.r],
        T = IS[E.i][1],
        f = 2 ** (-ed / T),
        g = E.i === 'c' ? E.b / 1e6 : E.a,
        sin = f < 0.002,
        poco = f > 0.97,
        org = E.i === 'c' && E.r !== 3,
        mal = org || (E.r === 3 && E.i !== 'c');
      return {
        ed,
        T,
        f,
        g,
        fg: 2 ** (-g / T),
        vale: !sin && !poco && !mal,
        sin,
        poco,
        mal,
        ok: !sin && !mal && E.i === R[E.r][2] && Math.abs(g / ed - 1) < 0.04,
      };
    },
    etiqueta: s => `Queda el ${numero(s.f * 100, 2)} % del isótopo padre`,
    dibuja(s) {
      const n = 100,
        P = Math.round(s.f * n),
        I = IS[s.i],
        M = s.T * 5;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        poli(
          [
            [40, 330],
            [70, 110],
            [210, 60],
            [330, 130],
            [350, 300],
            [250, 390],
            [110, 390],
          ],
          ['#fda4af', '#cbd5e1', '#a8a29e', '#44403c'][s.r],
          { trazo: TINTA, g: 4 },
        ) +
        serie(n, i => {
          const x = 84 + (i % 10) * 24,
            y = 130 + Math.floor(i / 10) * 24;
          return circ(x, y, 9, (i * 37) % 100 < P ? NARANJA : AZUL, { trazo: '#fff' });
        }) +
        texto(R[s.r][0], 195, 430, 26) +
        circ(40, 456, 9, NARANJA) +
        texto(`${I[2]} (padre)`, 56, 463, 20, TINTA, 'start') +
        circ(210, 456, 9, AZUL) +
        texto(`${I[3]} (hijo)`, 226, 463, 20, TINTA, 'start') +
        grafica({
          x: 460,
          y: 40,
          w: 460,
          h: 300,
          ejeX: [0, 5, 1, 'periodos'],
          ejeY: [0, 100, 25, '% de padre'],
          curvas: [
            { f: x => 100 * 2 ** -x, color: GRIS, g: 4 },
            {
              pts: [
                [0, s.f * 100],
                [5, s.f * 100],
              ],
              color: NARANJA,
              guion: true,
              g: 3,
            },
          ],
          puntos: s.g / s.T <= 5 ? [[s.g / s.T, s.fg * 100, s.ok ? VERDE : ROJO]] : [],
        }) +
        texto(`tu edad: ${ti(s.g)}`, 690, 436, 27, s.ok ? VERDE : TINTA) +
        texto(
          s.mal
            ? s.i === 'c'
              ? 'esta roca no tiene carbono de un ser vivo'
              : 'el carbón se data con carbono'
            : s.sin
              ? 'no queda nada de padre'
              : s.poco
                ? 'casi no ha cambiado: hay mucho error'
                : 'este reloj sirve',
          690,
          468,
          20,
          s.vale ? VERDE : ROJO,
        )
      );
    },
    nota: 'La línea naranja es lo que se ha medido en la muestra. Mueve tu edad hasta que el punto caiga en ella. Se supone que al principio no había hijo.',
    panel: s => ({
      datos: [
        ['Periodo del isótopo', ti(s.T)],
        ['Queda de padre', `${numero(s.f * 100, 2)} %`],
        ['Con tu edad quedaría', `${numero(s.fg * 100, 2)} %`],
      ],
      texto: s.ok ? R[s.r][3] : '',
    }),
    misiones: [
      [
        'Data el granito con uranio-235.',
        'Queda una cuarta parte.',
        'Dos periodos: unos 1.400 millones de años.',
        s => s.r === 0 && s.ok,
      ],
      [
        'Data la ceniza volcánica. Elige bien el reloj: hoy se usa el potasio.',
        'Queda un 96 %: hay que afinar mucho.',
        '66 millones de años.',
        s => s.r === 1 && s.ok,
      ],
      [
        'Data el gneis más antiguo con el reloj más lento.',
        'Queda algo más de la mitad.',
        '4.000 millones de años.',
        s => s.r === 2 && s.ok,
      ],
      [
        'Data el carbón de la hoguera.',
        'Vivía hace poco. Queda una cuarta parte.',
        '11.500 años: dos periodos del carbono-14.',
        s => s.r === 3 && s.ok,
      ],
    ],
  },
};
