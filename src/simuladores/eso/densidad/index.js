import { TINTA, GRIS, ROJO, rect, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const MAT = [
  ['Corcho', 0.24, '#d6a06a'],
  ['Madera de pino', 0.5, '#b45309'],
  ['Hielo', 0.92, '#bae6fd'],
  ['Plástico PVC', 1.4, '#94a3b8'],
  ['Aluminio', 2.7, '#cbd5e1'],
  ['Hierro', 7.9, '#64748b'],
  ['Cobre', 8.9, '#c2410c'],
  ['Oro', 19.3, '#facc15'],
];
const X = { A: [2.7, 40], B: [0.5, 60], C: [8.9, 20] };

export default {
  titulo: 'Masa, volumen y densidad',
  curso: '2.º',
  texto: 'Mide, calcula la densidad y adivina el material.',
  simulador: true,
  cursos: {
    2: [
      'La masa es la cantidad de materia y se mide en gramos o kilos. El volumen es el espacio que ocupa. La densidad dice cuánta masa hay en cada centímetro cúbico: d = m : V.',
      'La densidad no depende del tamaño del trozo. Por eso sirve para saber de qué está hecho algo.',
    ],
    mas2: [
      [
        'Flotar o hundirse',
        'El agua tiene una densidad de 1 g/cm³. Lo que tiene menos, flota. Un barco de hierro flota porque está lleno de aire: su densidad media es menor que 1.',
      ],
      ['Medir un volumen raro', 'Mete el objeto en una probeta con agua y mira cuánto sube el nivel.'],
    ],
  },
  lab: {
    pestana: 'La medida',
    inicio: { q: 'libre', m: 2, v: 30, d: 1 },
    muestra: { m: 5, v: 40 },
    titular: {
      id: 'q',
      nombre: 'Objeto',
      opciones: [
        ['libre', 'Elijo yo'],
        ['A', 'Muestra A'],
        ['B', 'Muestra B'],
        ['C', 'Muestra C'],
      ],
    },
    mandos: [
      ['m', 'Material', 0, 7, 1, v => MAT[v][0], s => s.q === 'libre'],
      ['v', 'Volumen', 5, 80, 5, 'cm³', s => s.q === 'libre'],
      ['d', 'Tu cálculo de la densidad', 0.1, 20, 0.1, 'g/cm³', s => s.q !== 'libre'],
    ],
    calcula(E) {
      const x = X[E.q],
        den = x ? x[0] : MAT[E.m][1],
        vol = x ? x[1] : E.v;
      return {
        den,
        vol,
        masa: den * vol,
        flota: den < 1,
        bien: !!x && Math.abs(E.d - den) < 0.06,
        color: x ? '#a78bfa' : MAT[E.m][2],
      };
    },
    etiqueta: s =>
      `Un objeto de ${numero(s.masa, 1)} gramos y ${s.vol} centímetros cúbicos que ${s.flota ? 'flota' : 'se hunde'}`,
    dibuja(s) {
      const a = Math.cbrt(s.vol) * 22,
        h0 = 200,
        sube = Math.min(1, s.den) * s.vol,
        y = 420 - h0 - sube * 1.6,
        hund = s.flota ? s.den * a : a,
        yo = s.flota ? y - a + hund : 420 - a;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(90, 330, 270, 90, GRIS, { r: 8 }) +
        rect(130, 352, 190, 46, '#dcfce7') +
        texto(`${numero(s.masa, 1)} g`, 225, 385, 30) +
        rect(110, 316, 230, 14, TINTA) +
        rect(225 - a / 2, 316 - a, a, a, s.color, { trazo: TINTA }) +
        rect(560, y, 200, 420 - y, '#7dd3fc', { op: 0.8 }) +
        rect(660 - a / 2, yo, a, a, s.color, { trazo: TINTA }) +
        rect(560, y, 200, 420 - y, '#38bdf8', { op: 0.25 }) +
        linea(
          [
            [560, 50],
            [560, 422],
            [760, 422],
            [760, 50],
          ],
          GRIS,
          5,
        ) +
        serie(8, i => segmento(760, 420 - i * 45, 776, 420 - i * 45, GRIS, 3)) +
        segmento(540, 420 - h0, 780, 420 - h0, ROJO, 3, { guion: true }) +
        texto('nivel al empezar', 790, 426 - h0, 18, ROJO, 'start') +
        texto(s.flota ? 'flota' : `sube ${s.vol} cm³`, 850, 90, 22)
      );
    },
    nota: 'Las muestras A, B y C son de material secreto. Lee la masa y el volumen, divide y pon tu resultado.',
    dice: s =>
      s.q === 'libre'
        ? s.flota
          ? 'Flota: es menos denso que el agua.'
          : 'Se hunde: es más denso que el agua.'
        : s.bien
          ? `Exacto. La muestra es de ${MAT.find(m => m[1] === s.den)[0].toLowerCase()}.`
          : `Masa: ${numero(s.masa, 1)} g. Volumen: ${s.vol} cm³. Divide.`,
    panel: s => ({
      datos: [
        ['Masa', `${numero(s.masa, 1)} g`],
        ['Volumen', `${s.vol} cm³`],
        ...(s.q === 'libre' ? [['Densidad', `${numero(s.den, 2)} g/cm³`]] : []),
        ...(s.q === 'libre' ? [] : MAT.map(m => [m[0], numero(m[1], 2)])),
      ],
      texto: 'densidad = masa : volumen',
    }),
    misiones: [
      [
        'Encuentra un material que flote y otro que no lo haga: acaba con uno que se hunda.',
        'Cambia de material y mira la cubeta.',
        'La frontera es la densidad del agua: 1 g/cm³.',
        s => s.q === 'libre' && !s.flota,
      ],
      [
        'Consigue un trozo de más de 700 gramos.',
        'Un material muy denso y bastante volumen.',
        'Una botella de medio litro de oro pesaría casi 10 kilos.',
        s => s.q === 'libre' && s.masa > 700,
      ],
      [
        'Calcula la densidad de la muestra A.',
        'Divide la masa entre el volumen.',
        '108 : 40 = 2,7. Es aluminio.',
        s => s.q === 'A' && s.bien,
      ],
      [
        'Calcula la de la muestra B, que flota.',
        'Lee la masa en la balanza. Si flota, tiene que dar menos de 1.',
        '30 : 60 = 0,5. Es madera de pino.',
        s => s.q === 'B' && s.bien,
      ],
      [
        'Calcula la de la muestra C y descubre qué es.',
        'Compara tu resultado con la tabla.',
        '178 : 20 = 8,9. Es cobre.',
        s => s.q === 'C' && s.bien,
      ],
    ],
  },
};
