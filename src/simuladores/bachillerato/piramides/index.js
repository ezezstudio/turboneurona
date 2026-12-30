import { TINTA, GRIS, AZUL, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const P0 = [
    1700, 2110, 2480, 2590, 2560, 2700, 2880, 3090, 3620, 4060, 3900, 3690, 3330, 2800, 2360, 2000, 1360, 1640,
  ].map(v => v * 1.0055),
  MIG = [0.05, 0.05, 0.05, 0.1, 0.19, 0.2, 0.14, 0.09, 0.05, 0.03, 0.02, 0.01, 0.01, 0.01, 0, 0, 0, 0],
  FE = [0.02, 0.1, 0.2, 0.33, 0.26, 0.09];
const av = (p, h, e, m) => {
  const sup = i => {
      const mu = 0.00001 * Math.exp(0.105 * (i * 5 + 4.5 - (e - 84) * 1.05));
      return Math.exp(-5 * Math.min(0.5, mu + 0.0001));
    },
    n = [0];
  for (let i = 0; i < 17; i++) n[i + 1] = p[i] * sup(i);
  n[17] = n[17] + p[17] * Math.exp(-5 * 0.125 * Math.exp(-0.105 * (e - 84)));
  const w = FE.reduce((s, f, k) => s + ((f * (p[3 + k] + n[3 + k])) / 2) * 0.49, 0);
  n[0] = w * h;
  return n.map((v, i) => Math.max(0, v + m * 5 * MIG[i]));
};

export default {
  titulo: 'La población de España',
  curso: '2.º',
  texto: 'Cambia natalidad, mortalidad y migraciones y mira la pirámide.',
  simulador: true,
  cursos: {
    2: [
      'Una pirámide de población muestra cuánta gente hay de cada edad. La de España tiene forma de bulbo: pocos niños, muchos adultos entre 40 y 60 años y cada vez más mayores.',
      'La generación del «baby boom», nacida entre 1958 y 1977, es la más numerosa. Desde los años ochenta la natalidad cayó, y hoy está en 1,1 hijos por mujer. Harían falta 2,1 para reemplazar a la generación anterior.',
      'Desde 2015 mueren más personas de las que nacen casi todos los años. La población crece por la inmigración.',
    ],
    mas2: [
      [
        'La transición demográfica',
        'En España empezó tarde. La mortalidad bajó desde finales del siglo XIX, con el corte brusco de la gripe de 1918, y la natalidad, sobre todo desde 1977.',
      ],
      ['Las muescas', 'La de los 85 a 87 años es la de quienes no nacieron en la guerra civil.'],
      [
        'La dependencia',
        'Es el número de menores de 15 y mayores de 64 por cada 100 personas de entre 15 y 64. De ella dependen las pensiones y la sanidad.',
      ],
      [
        'España vaciada',
        'La media esconde grandes diferencias: en muchas provincias del interior, por cada niño hay más de tres mayores.',
      ],
    ],
  },
  lab: {
    pestana: 'La población',
    inicio: { h: 1.1, e: 84, m: 300, a: 2025, p: P0 },
    muestra: {},
    mandos: [
      ['h', 'Hijos por mujer', 0.8, 3, 0.1, ''],
      ['e', 'Esperanza de vida', 78, 92, 0.5, 'años'],
      ['m', 'Saldo migratorio al año', -200, 600, 50, 'mil'],
      {
        boton: 'Pasar 5 años',
        icono: 'pi pi-play',
        no: s => s.a >= 2075,
        hace: E => {
          E.p = av(E.p, E.h, E.e, E.m);
          E.a += 5;
        },
      },
      {
        boton: 'Pasar 25 años',
        icono: 'pi pi-forward',
        principal: true,
        no: s => s.a > 2050,
        hace: E => {
          for (let i = 0; i < 5 && E.a < 2075; i++) {
            E.p = av(E.p, E.h, E.e, E.m);
            E.a += 5;
          }
        },
      },
    ],
    calcula(E) {
      const s = (a, b) => E.p.slice(a, b).reduce((x, y) => x + y, 0),
        t = s(0, 18),
        j = s(0, 3),
        v = s(13, 18),
        ac = t - j - v;
      return { t, j, v, ac, dep: ((j + v) / ac) * 100, env: (v / j) * 100, pv: (v / t) * 100 };
    },
    etiqueta: s =>
      `En ${s.a} hay ${numero(s.t / 1000, 1)} millones de habitantes, el ${numero(s.pv, 0)} % mayores de 64`,
    dibuja(s) {
      const h = 23.5,
        M = Math.max(2300, ...s.p.map(v => v * 0.53)),
        k = 270 / M;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.p
          .map((v, i) => {
            const y = 428 - i * h,
              mu = 0.487 + Math.max(0, i - 9) * 0.016,
              a = v * (1 - mu) * k,
              b = v * mu * k;
            return (
              rect(300 - a, y, a, h - 2, i < 3 ? '#38bdf8' : i > 12 ? '#075985' : '#0284c7') +
              rect(350, y, b, h - 2, i < 3 ? '#fdba74' : i > 12 ? '#9a3412' : '#ea580c') +
              texto(i === 17 ? '85+' : i * 5, 325, y + 17, 16, GRIS)
            );
          })
          .join('') +
        texto('hombres', 90, 30, 21, AZUL) +
        texto('mujeres', 570, 30, 21, '#c2410c') +
        texto(`${numero(M, 0)} mil`, 30, 472, 17, GRIS, 'start') +
        texto(`${numero(M, 0)} mil`, 620, 472, 17, GRIS, 'end') +
        texto(s.a, 810, 70, 50) +
        [
          ['habitantes', `${numero(s.t / 1000, 1)} millones`, TINTA],
          ['mayores de 64', `${numero(s.pv, 1)} %`, '#9a3412'],
          ['dependientes por cada 100', numero(s.dep, 0), AZUL],
        ]
          .map(([a, b, c], i) => texto(a, 810, 150 + i * 106, 22, GRIS) + texto(b, 810, 192 + i * 106, 34, c))
          .join('')
      );
    },
    nota: 'Se parte de la población de 2025 (49,1 millones, INE), con los grupos de edad redondeados. Es una proyección sencilla, no una predicción.',
    panel: s => ({
      datos: [
        ['Menores de 15', `${numero(s.j / 1000, 1)} millones`],
        ['De 15 a 64', `${numero(s.ac / 1000, 1)} millones`],
        ['Mayores de 64', `${numero(s.v / 1000, 1)} millones`],
        ['Mayores por cada 100 niños', numero(s.env, 0)],
      ],
    }),
    misiones: [
      [
        'Sin migraciones, avanza hasta 2050 o más y mira cuánta gente queda.',
        'Saldo cero, y dos veces 25 años.',
        'Con 1,1 hijos por mujer, la población se encoge deprisa.',
        s => s.a >= 2050 && s.m === 0 && s.h <= 1.2 && s.t < 45000,
      ],
      [
        'Mantén los 49 millones hasta 2050 solo con inmigración, sin tocar los hijos.',
        'Busca el saldo que compensa.',
        'Es lo que está pasando ahora: la población crece porque llega gente.',
        s => s.a >= 2050 && s.h === 1.1 && s.t >= 49000,
      ],
      [
        'Sube la natalidad a 2,1 y espera 25 años. ¿Baja la dependencia?',
        'Mira el número antes y después.',
        'No: al principio sube, porque los niños tampoco trabajan. Los efectos tardan una generación.',
        s => s.a >= 2050 && s.h >= 2.1 && s.dep > 55,
      ],
      [
        'Consigue que haya más de 250 mayores por cada 100 niños.',
        'Pocos hijos, vidas largas y tiempo.',
        'Ya hay provincias españolas así.',
        s => s.env > 250,
      ],
    ],
  },
};
