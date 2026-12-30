import { GRIS, AZUL, VERDE, NARANJA, rect, circ, texto, sector, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const f = t => {
  const p = Math.max(3, 78 * Math.exp(-t / 28)),
    s = 12 + 26 * Math.exp(-(((t - 45) / 26) ** 2));
  return [p, s, 100 - p - s];
};

export default {
  titulo: 'En qué trabaja un país',
  curso: '3.º',
  texto: 'Cambia la tecnología y mira pasar el empleo de un sector a otro.',
  simulador: true,
  cursos: {
    3: [
      'El sector primario saca productos de la naturaleza: agricultura, ganadería, pesca y minería, según el criterio. El secundario los transforma: industria, energía y construcción. El terciario da servicios: comercio, transporte, sanidad, turismo…',
      'Al desarrollarse un país, las máquinas quitan empleo en el campo, crece la industria y, después, los servicios.',
    ],
    mas3: [
      [
        'España',
        'En 1950, casi la mitad de los trabajadores estaba en el campo. Hoy son menos de cuatro de cada cien, y tres de cada cuatro trabajan en los servicios.',
      ],
      ['Producir no es emplear', 'La agricultura española produce hoy mucho más que en 1950 con mucha menos gente.'],
      ['El cuaternario', 'A veces se separa del terciario lo que tiene que ver con la información y la investigación.'],
    ],
  },
  lab: {
    pestana: 'El empleo',
    inicio: { t: 25, tur: 0, ind: 0 },
    muestra: { t: 45 },
    mandos: [
      ['t', 'Tecnología y desarrollo', 0, 100, 5, '%'],
      ['ind', 'Apoyo a la industria', 0, 10, 1, ''],
      ['tur', 'Apoyo al turismo', 0, 10, 1, ''],
    ],
    calcula(E) {
      let [p, s, t] = f(E.t);
      const a = Math.min(E.ind, t * 0.4) - 0,
        b = Math.min(E.tur, s * 0.4);
      s += a - b;
      t += b - a;
      const r = 4 + E.t * 0.55;
      return { p, s, te: t, r, max: p > s && p > t ? 'primario' : s > t ? 'secundario' : 'terciario' };
    },
    etiqueta: s =>
      `Empleo: ${numero(s.p, 0)} % primario, ${numero(s.s, 0)} % secundario y ${numero(s.te, 0)} % terciario`,
    dibuja(s) {
      const v = [
        ['Primario', s.p, VERDE],
        ['Secundario', s.s, NARANJA],
        ['Terciario', s.te, AZUL],
      ];
      let a = 0,
        k = 0;
      const cs = v
        .map(([, q, c]) => {
          const r = sector(230, 230, 180, a * 3.6, (a + q) * 3.6, c, { trazo: '#fff', g: 4 });
          a += q;
          return r;
        })
        .join('');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        cs +
        v.map(([n, q, c], i) => texto(`${n}: ${numero(q, 0)} %`, 470, 70 + i * 36, 25, c, 'start')).join('') +
        v
          .map(([, q, c]) =>
            serie(Math.round(q / 2), () => {
              const i = k++;
              const x = 480 + (i % 17) * 27,
                y = 210 + Math.floor(i / 17) * 78;
              return i < 51 ? circ(x, y, 9, c) + rect(x - 9, y + 11, 18, 28, c, { r: 7 }) : '';
            }),
          )
          .join('') +
        texto('cada figura son 2 de cada 100 trabajadores', 696, 458, 19, GRIS)
      );
    },
    nota: 'Es un modelo: resume lo que ha pasado en muchos países, pero ninguno sigue la curva exacta.',
    dice: s =>
      s.max === 'primario'
        ? 'Un país agrario: la mayoría trabaja en el campo.'
        : s.max === 'secundario'
          ? 'Un país industrial.'
          : 'Un país de servicios.',
    panel: s => ({
      lema: `Domina el sector ${s.max}`,
      datos: [
        ['Primario', `${numero(s.p, 0)} %`],
        ['Secundario', `${numero(s.s, 0)} %`],
        ['Terciario', `${numero(s.te, 0)} %`],
      ],
      texto: 'Que haya poca gente en el campo no quiere decir que falte comida: hay tractores, riego y abonos.',
    }),
    misiones: [
      [
        'Haz un país agrario: más del 60 % en el primario.',
        'Poca tecnología.',
        'Así era España en 1900, y así siguen hoy algunos países de África.',
        s => s.p > 60,
      ],
      [
        'Consigue que la industria sea el sector con más empleo.',
        'Tecnología media y apoyo a la industria.',
        'Es la etapa industrial. Dura poco en casi todos los países.',
        s => s.max === 'secundario',
      ],
      [
        'Haz un país parecido a la España de hoy: menos del 5 % en el campo y entre el 74 y el 80 % en servicios.',
        'Mucha tecnología. Ajusta con la industria o el turismo.',
        'Comercio, turismo, sanidad y educación emplean a la mayoría.',
        s => s.p < 5 && s.te >= 74 && s.te <= 80,
      ],
      [
        'Con la tecnología al 100 %, haz que la industria tenga más del 20 %.',
        'Apóyala todo lo que puedas.',
        'Alemania o Chequia han mantenido una industria fuerte.',
        s => s.t === 100 && s.s > 20,
      ],
    ],
  },
};
