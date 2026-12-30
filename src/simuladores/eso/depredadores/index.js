import { AZUL, NARANJA, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

function simula(E) {
  let p = E.p * 10,
    d = E.d,
    r = [[0, p, d]];
  for (let t = 1; t <= 600; t++) {
    const h = 0.05;
    const K = 900,
      dp = p * ((E.r / 100) * (1 - p / K) - (0.02 * d * E.caza) / 100),
      dd = d * ((0.0009 * p * E.caza) / 100 - 0.28);
    p = Math.max(0, p + dp * h);
    d = Math.max(0, d + dd * h);
    if (d < 0.3) d = 0;
    if (p < 2) p = 0;
    if (t % 5 === 0) r.push([t * h, p, d]);
  }
  return r;
}

export default {
  titulo: 'Depredadores y presas',
  curso: '1.º',
  texto: 'Cambia un ecosistema y sigue las dos poblaciones durante años.',
  simulador: true,
  cursos: {
    1: [
      'En un ecosistema, las poblaciones dependen unas de otras. Si hay muchos conejos, los zorros comen bien y aumentan. Después, hay menos conejos y los zorros pasan hambre.',
      'Por eso las dos poblaciones suben y bajan, una detrás de la otra. Si nadie toca nada, se acercan a un equilibrio.',
    ],
    mas1: [
      [
        'Un depredador que ayuda',
        'Cuando faltan los lobos, los ciervos aumentan y se comen los árboles jóvenes. En Yellowstone se reintrodujeron en 1995 y se han estudiado sus efectos desde entonces.',
      ],
      ['Un modelo', 'Este simulador usa una versión de las ecuaciones de Lotka y Volterra con un límite de hierba.'],
    ],
  },
  lab: {
    pestana: 'Poblaciones',
    inicio: { p: 40, d: 12, r: 80, caza: 100 },
    muestra: { p: 20, d: 20 },
    mandos: [
      ['p', 'Conejos al empezar', 0, 80, 5, v => `${v * 10}`],
      ['d', 'Zorros al empezar', 0, 60, 2, ''],
      ['r', 'Hierba: cuánto crían los conejos', 10, 150, 10, '%'],
      ['caza', 'Habilidad de los zorros', 40, 200, 20, '%'],
    ],
    calcula(E) {
      const h = simula(E),
        u = h.at(-1),
        max = Math.max(...h.map(q => q[1])),
        fin = h.slice(-40),
        min = Math.min(...h.slice(40).map(q => q[1]));
      return {
        h,
        fc: u[1],
        fz: u[2],
        max,
        min,
        onda: Math.max(...fin.map(q => q[1])) - Math.min(...fin.map(q => q[1])),
      };
    },
    etiqueta: s => `Gráfica de 30 años: acaban ${numero(s.fc, 0)} conejos y ${numero(s.fz, 0)} zorros`,
    dibuja: s => {
      const Z = Math.max(60, ...s.h.map(q => q[2])),
        k = 1000 / 100;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          ejeX: [0, 30, 5, 'años'],
          ejeY: [0, 1000, 200, 'conejos · zorros ×10'],
          curvas: [
            { pts: s.h.map(q => [q[0], Math.min(1000, q[1])]), color: AZUL },
            { pts: s.h.map(q => [q[0], Math.min(1000, q[2] * k)]), color: NARANJA },
          ],
        }) +
        texto('conejos', 800, 60, 22, AZUL) +
        texto('zorros', 800, 88, 22, NARANJA) +
        (Z ? '' : '')
      );
    },
    nota: 'La línea de los zorros está multiplicada por 10 para que se vea. Es un modelo: no hay enfermedades, inviernos ni otras presas.',
    dice: s =>
      s.fc === 0
        ? 'No quedan conejos.'
        : s.fz === 0
          ? 'Los zorros se han extinguido y los conejos llenan el campo.'
          : s.onda > 60
            ? 'Las dos poblaciones siguen subiendo y bajando.'
            : 'Las dos poblaciones han llegado a un equilibrio.',
    panel: s => ({
      lema: 'Después de 30 años',
      datos: [
        ['Conejos', numero(s.fc, 0)],
        ['Zorros', numero(s.fz, 0)],
        ['Máximo de conejos', numero(s.max, 0)],
      ],
      texto: 'Fíjate: el máximo de los zorros llega después del máximo de los conejos.',
    }),
    misiones: [
      [
        'Quita todos los zorros y mira qué pasa con los conejos.',
        'Pon los zorros a cero.',
        'Sin depredador, solo los frena la hierba: se quedan en unos 900.',
        s => s.d === 0 && s.fc > 850,
      ],
      [
        'Consigue que al final queden más de 27 zorros.',
        'Los zorros dependen de cuánto crían sus presas.',
        'Más hierba, más conejos y, al final, más zorros.',
        s => s.fz > 27,
      ],
      [
        'Haz que los zorros se extingan sin quitarlos al principio.',
        'Si cazan mal o hay poca presa, no pueden criar.',
        'Un depredador desaparece si no encuentra bastante comida.',
        s => s.d > 0 && s.fz === 0 && s.fc > 0,
      ],
      [
        'Provoca una caída: que los conejos bajen de 100 después de haber pasado de 400.',
        'Muchos zorros muy hábiles.',
        'Cazar demasiado bien también es un peligro para el cazador.',
        s => s.max > 400 && s.min < 100 && s.d > 0,
      ],
    ],
  },
};
