import { GRIS, AZUL, NARANJA, rect, circ, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const GEN = [
  ['AA', 'AA'],
  ['Aa', 'Aa'],
  ['aa', 'aa'],
];
const cuenta = (p, m) => {
  const c = { AA: 0, Aa: 0, aa: 0 };
  for (const x of p) for (const y of m) c[[x, y].sort().join('')]++;
  return c;
};
const guisante = (x, y, r, g) =>
  circ(x, y, r, g === 'aa' ? '#22c55e' : '#facc15', { trazo: g === 'aa' ? '#15803d' : '#a16207', g: 3 }) +
  texto(g, x, y + r * 0.3, r * 0.75);

export default {
  titulo: 'Los guisantes de Mendel',
  curso: '4.º',
  texto: 'Cruza plantas de guisante (arveja o chícharo) y compara lo esperado con lo que sale.',
  cursos: {
    4: [
      'Cada carácter depende de dos copias de un gen, una de cada progenitor. Las versiones de un gen se llaman alelos. El alelo dominante, A, se ve aunque haya solo uno. El recesivo, a, se ve solo si hay dos.',
      'El genotipo son los alelos: AA, Aa o aa. El fenotipo es lo que se ve: aquí, amarillo o verde.',
    ],
    mas4: [
      [
        'Las tres leyes',
        'Primera: si cruzas dos razas puras, todos los hijos son iguales. Segunda: al cruzar esos hijos, reaparece el recesivo en uno de cada cuatro. Tercera: dos caracteres en cromosomas distintos se heredan por separado.',
      ],
      ['No todo es así', 'Muchos rasgos, como la estatura, dependen de cientos de genes y del ambiente.'],
    ],
  },
  lab: {
    pestana: 'El cruce',
    inicio: { p: 'AA', m: 'aa', h: { AA: 0, Aa: 0, aa: 0 } },
    muestra: { p: 'Aa', m: 'Aa' },
    mandos: [
      { id: 'p', nombre: 'Una planta', opciones: GEN },
      { id: 'm', nombre: 'La otra', opciones: GEN },
      {
        boton: 'Sembrar 20 guisantes',
        icono: 'pi pi-plus',
        principal: true,
        hace: E => {
          const h = { ...E.h },
            k = E.p + E.m;
          if (E.de !== k) for (const q in h) h[q] = 0;
          E.de = k;
          for (let i = 0; i < 20; i++)
            h[[E.p[(Math.random() * 2) | 0], E.m[(Math.random() * 2) | 0]].sort().join('')]++;
          E.h = h;
        },
      },
    ],
    calcula(E) {
      const c = cuenta(E.p, E.m),
        h = E.de === E.p + E.m ? E.h : { AA: 0, Aa: 0, aa: 0 },
        n = h.AA + h.Aa + h.aa;
      return { c, r: h, n, verde: c.aa * 25, sale: n ? (h.aa / n) * 100 : 0 };
    },
    etiqueta: s => `Cruce de ${s.p} con ${s.m}: se espera un ${s.verde} % de guisantes verdes`,
    dibuja(s) {
      const X = [190, 310],
        Y = [190, 320];
      return (
        rect(0, 0, 960, 480, '#f7fee7') +
        guisante(250, 50, 36, s.p) +
        guisante(60, 255, 36, s.m) +
        [...s.p].map((a, i) => texto(a, X[i], 120, 34, AZUL)).join('') +
        [...s.m].map((a, i) => texto(a, 122, Y[i] + 10, 34, NARANJA)).join('') +
        X.map((x, i) =>
          Y.map(
            (y, j) =>
              rect(x - 58, y - 63, 116, 126, '#fff', { trazo: GRIS }) +
              guisante(x, y, 40, [s.p[i], s.m[j]].sort().join('')),
          ).join(''),
        ).join('') +
        texto('Esperado', 640, 60, 24) +
        rect(450, 80, (380 * (100 - s.verde)) / 100, 44, '#facc15') +
        rect(450 + (380 * (100 - s.verde)) / 100, 80, (380 * s.verde) / 100, 44, '#22c55e') +
        texto(`${s.verde} % verdes`, 640, 154, 22) +
        texto(s.n ? `Han salido ${s.n}` : 'Todavía no has sembrado', 640, 230, 24) +
        (s.n
          ? rect(450, 250, (380 * (100 - s.sale)) / 100, 44, '#facc15') +
            rect(450 + (380 * (100 - s.sale)) / 100, 250, (380 * s.sale) / 100, 44, '#22c55e') +
            texto(`${s.r.AA + s.r.Aa} amarillos · ${s.r.aa} verdes (${numero(s.sale, 1)} %)`, 640, 326, 22)
          : '')
      );
    },
    dice: s =>
      s.verde === 0
        ? 'Todos serán amarillos.'
        : s.verde === 100
          ? 'Todos serán verdes.'
          : `Se espera ${s.verde === 25 ? 'uno de cada cuatro' : 'la mitad'} de color verde.`,
    panel: s => ({
      cifra: ['Verdes esperados', `${s.verde} %`],
      datos: [
        ['AA', `${s.c.AA} de 4`],
        ['Aa', `${s.c.Aa} de 4`],
        ['aa', `${s.c.aa} de 4`],
        ['Sembrados', s.n],
      ],
      texto: 'La tabla dice lo probable. Al sembrar, manda el azar: con muchos guisantes te acercas.',
    }),
    misiones: [
      [
        'Haz el primer cruce de Mendel: dos razas puras distintas. Siembra 20.',
        'Una raza pura tiene las dos letras iguales.',
        'Todos amarillos: el verde sigue ahí, pero no se ve.',
        s => s.p !== s.m && !s.p.includes('Aa') && !s.m.includes('Aa') && s.n >= 20,
      ],
      [
        'Cruza dos plantas amarillas que puedan tener hijos verdes.',
        'Las dos tienen que llevar una a minúscula.',
        'Tres a uno: la segunda ley.',
        s => s.p === 'Aa' && s.m === 'Aa',
      ],
      [
        'Con ese cruce, siembra 200 o más y acércate al 25 % de verdes, con menos de 4 puntos de diferencia.',
        'Sigue sembrando: con más guisantes, menos se nota el azar.',
        'Mendel contó más de 8.000 semillas y le salió un 24,9 % de verdes.',
        s => s.p === 'Aa' && s.m === 'Aa' && s.n >= 200 && Math.abs(s.sale - 25) < 4,
      ],
      [
        'Tienes una planta amarilla y no sabes si es AA o Aa. Crúzala de forma que los verdes la delaten.',
        'Hace falta una pareja que no esconda nada.',
        'Es el cruce prueba: con aa, si aparece algún verde, la otra era Aa.',
        s => [s.p, s.m].sort().join() === 'Aa,aa' && s.n > 0,
      ],
    ],
  },
};
