import { AZUL, VERDE, ROJO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const E = { antes: [38, 36], inicio: [38, 20], medio: [20, 11], hoy: [9, 10] };

export default {
  titulo: 'La transición demográfica',
  curso: '2.º',
  texto: 'Cambia la natalidad y la mortalidad y mira crecer la población.',
  simulador: true,
  cursos: {
    2: [
      'La natalidad es cuántos niños nacen cada año por cada mil habitantes. La mortalidad, cuántas personas mueren. La diferencia es el crecimiento natural.',
      'La transición demográfica es el paso de tener las dos muy altas a tenerlas muy bajas. Primero baja la mortalidad, y la población crece muchísimo. Décadas después baja la natalidad.',
    ],
    mas2: [
      ['Por qué baja la mortalidad', 'Por la mejor alimentación, el agua limpia, las vacunas y los antibióticos.'],
      [
        'Por qué baja la natalidad',
        'Porque sobreviven más hijos, las mujeres estudian y trabajan fuera de casa, y hay métodos anticonceptivos.',
      ],
      [
        'Las migraciones',
        'La población también cambia porque llega y se va gente. En España, hoy crece sobre todo por eso.',
      ],
    ],
  },
  lab: {
    pestana: 'La población',
    inicio: { n: 30, m: 28, g: 0 },
    muestra: { n: 38, m: 20 },
    mandos: [
      ['n', 'Natalidad', 5, 50, 1, '‰'],
      ['m', 'Mortalidad', 5, 50, 1, '‰'],
      ['g', 'Migraciones, cada año', -10, 15, 1, '‰'],
    ],
    calcula(E) {
      const c = E.n - E.m,
        t = (c + E.g) / 1000,
        f = 10 * (1 + t) ** 50,
        e =
          E.n >= 30 && E.m >= 28
            ? 'Antigua: las dos altas'
            : E.n >= 28
              ? 'Explosión: baja la mortalidad'
              : E.n > 14 && E.m < E.n
                ? 'Freno: baja la natalidad'
                : c < 0 && E.n < 14
                  ? 'Envejecida: mueren más que nacen'
                  : 'Moderna: las dos bajas';
      return { c, t, f, e, dob: t > 0 ? Math.log(2) / Math.log(1 + t) : null };
    },
    etiqueta: s => `En 50 años, la población pasa de 10 a ${numero(s.f, 1)} millones`,
    dibuja(s) {
      const M = s.f > 60 ? 160 : s.f > 24 ? 60 : 24,
        k = Math.min(100, Math.round(s.f));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 80,
          w: 520,
          ejeX: [0, 50, 10, 'años'],
          ejeY: [0, M, M / 6, 'millones'],
          curvas: [{ f: x => 10 * (1 + s.t) ** x, color: AZUL }],
          sombra: [x => 10 * (1 + s.t) ** x, 0, 50, AZUL],
        }) +
        texto('nacen', 690, 80, 24, VERDE) +
        texto('mueren', 850, 80, 24, ROJO) +
        rect(660, 300 - s.n * 4, 60, s.n * 4, VERDE) +
        rect(820, 300 - s.m * 4, 60, s.m * 4, ROJO) +
        texto(`${s.n}‰`, 690, 330, 26) +
        texto(`${s.m}‰`, 850, 330, 26) +
        texto(`Dentro de 50 años: ${numero(s.f, 1)} M`, 780, 400, 25) +
        (k ? '' : '')
      );
    },
    nota: 'Empieza con 10 millones de habitantes. ‰ es «por cada mil».',
    dice: s => s.e + '.',
    panel: s => ({
      cifra: ['Crecimiento natural', `${s.c < 0 ? '−' : ''}${Math.abs(s.c)} ‰`],
      datos: [
        ['Con migraciones', `${s.c + s.g < 0 ? '−' : ''}${Math.abs(s.c + s.g)} ‰`],
        ['Se dobla en', s.dob ? `${numero(s.dob, 0)} años` : 'no se dobla'],
        ['Etapa', s.e.split(':')[0]],
      ],
      texto: s.e,
    }),
    misiones: [
      [
        'Antes de 1750: pon natalidad y mortalidad de 35 o más y que casi no crezca.',
        'Muchos nacen, muchos mueren.',
        'Así fue casi toda la historia, con hambres y epidemias.',
        s => s.n >= 35 && s.m >= 35 && Math.abs(s.c) <= 3 && !s.g,
      ],
      [
        'Provoca una explosión: que la población se doble en menos de 30 años sin migraciones.',
        'Baja la mortalidad y deja alta la natalidad.',
        'Con un 2,4 % anual basta. Le ha pasado a muchos países en el siglo XX.',
        s => !s.g && s.dob && s.dob < 30,
      ],
      [
        'Haz que mueran más de los que nacen con las dos por debajo de 15.',
        'Es lo que pasa hoy en España.',
        'Hay pocos nacimientos y mucha gente mayor.',
        s => s.n < 15 && s.m < 15 && s.c < 0,
      ],
      [
        'En esa situación, consigue que la población crezca igualmente.',
        'No solo se crece con nacimientos.',
        'La inmigración compensa.',
        s => s.n < 15 && s.m < 15 && s.c < 0 && s.f > 10,
      ],
    ],
  },
};
