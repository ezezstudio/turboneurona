import { AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const resp = (t, t0, k, m, c) =>
  t <= t0 + c
    ? 0
    : m * (1 - Math.exp(-(t - t0 - c) * k)) * Math.exp(-Math.max(0, t - t0 - c - 10) / (k > 0.3 ? 90 : 25));

export default {
  titulo: 'La respuesta inmunitaria',
  curso: '2.º',
  texto: 'Vacuna, espera y compara la primera respuesta con la segunda.',
  simulador: true,
  cursos: {
    2: [
      'La inmunidad innata es la primera barrera: piel, mucosas, inflamación y fagocitos. Es rápida y actúa igual contra todo. La adaptativa tarda más, pero es específica y tiene memoria.',
      'La humoral la llevan los linfocitos B, que fabrican anticuerpos. La celular, los linfocitos T: los citotóxicos destruyen células infectadas y los colaboradores dirigen la respuesta.',
      'En el primer contacto con un antígeno, los anticuerpos tardan una o dos semanas en subir, y son sobre todo IgM. Quedan células de memoria. En el segundo, la respuesta es más rápida, más alta y más duradera, con IgG.',
      'Una vacuna enseña el antígeno sin causar la enfermedad. Así, el primer contacto de verdad ya es el segundo.',
    ],
    mas2: [
      [
        'Vacuna y suero',
        'La vacuna es inmunidad activa: tarda, pero dura. El suero da anticuerpos ya hechos: actúa enseguida, pero se acaba en semanas. Se usa contra venenos.',
      ],
      [
        'Cuando falla',
        'En una alergia, reacciona contra algo inofensivo. En una enfermedad autoinmune, contra el propio cuerpo. El VIH ataca a los linfocitos T colaboradores.',
      ],
      [
        'Inmunidad de grupo',
        'Si casi todos están vacunados, el virus no encuentra a quién contagiar, y se protege a quien no puede vacunarse.',
      ],
    ],
  },
  lab: {
    pestana: 'Las defensas',
    inicio: { v: 0, d: 10, i: 60, o: 0, s: 0 },
    muestra: { v: 1, d: 10, i: 70 },
    mandos: [
      {
        id: 'v',
        nombre: 'Vacuna',
        opciones: [
          [0, 'No'],
          [1, 'Una dosis'],
          [2, 'Dos dosis'],
        ],
      },
      ['d', 'Día de la vacuna', 0, 60, 5, '', s => s.v > 0],
      ['i', 'Día de la infección', 5, 120, 5, ''],
      {
        id: 'o',
        nombre: 'El virus',
        opciones: [
          [0, 'Es el de la vacuna'],
          [1, 'Es otro distinto'],
        ],
        si: s => s.v > 0,
      },
      {
        id: 's',
        nombre: 'Suero con anticuerpos',
        opciones: [
          [0, 'No'],
          [1, 'El día de la infección'],
        ],
      },
    ],
    calcula(E) {
      const D = [],
        V = [];
      const vac = E.v && E.d < E.i,
        dosis = !vac ? 0 : E.v === 2 && E.d + 25 < E.i ? 2 : 1,
        listo = dosis && !E.o && E.i - E.d >= 10;
      let v = 0,
        dmg = 0,
        mx = 0;
      for (let t = 0; t <= 150; t++) {
        let a = 0;
        if (E.v) {
          a =
            E.v === 2 && t > E.d + 25
              ? Math.max(resp(t, E.d, 0.12, 12, 7), resp(t, E.d + 25, 0.5, 60, 2))
              : resp(t, E.d, 0.12, 12, 7);
        }
        let e = E.o ? 0 : a;
        const own = listo ? resp(t, E.i, 0.5, dosis === 2 ? 110 : 85, 2) : resp(t, E.i, 0.12, 22, 8);
        e = Math.max(e, own);
        if (E.s && t >= E.i) e += 35 * Math.exp(-(t - E.i) / 14);
        if (t === E.i) v = 1;
        if (t >= E.i && v > 0.01) {
          v = Math.min(100, v * Math.exp(0.75 - e * 0.11));
          mx = Math.max(mx, v);
        } else if (t > E.i) v = 0;
        D.push([t, Math.min(120, E.o ? Math.max(a, e) : e)]);
        V.push([t, v]);
      }
      return {
        D,
        V,
        mx,
        listo: !!listo,
        gra: mx > 60 ? 'Enfermedad fuerte' : mx > 15 ? 'Enfermedad leve' : 'Casi sin síntomas',
      };
    },
    etiqueta: s => `${s.gra}: el virus llega al ${numero(s.mx, 0)} %`,
    dibuja(s) {
      const g = grafica({
          x: 80,
          y: 30,
          w: 840,
          h: 350,
          ejeX: [0, 150, 10, 'días'],
          ejeY: [0, 120, 20, 'nivel'],
          curvas: [
            { pts: s.V, color: ROJO, g: 5 },
            { pts: s.D, color: AZUL, g: 5 },
          ],
        }),
        m = (d, t, c, y) =>
          segmento(g.X(d), y, g.X(d), 380, c, 3, { guion: true }) + texto(t, g.X(d) + 8, y + 16, 20, c, 'start');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        (s.v ? m(s.d, 'vacuna', VERDE, 32) + (s.v === 2 ? m(s.d + 25, 'segunda dosis', VERDE, 60) : '') : '') +
        m(s.i, 'infección', ROJO, 90) +
        texto('virus', 110, 462, 24, ROJO) +
        texto('anticuerpos', 250, 462, 24, AZUL) +
        texto(s.gra, 920, 462, 30, s.mx > 60 ? ROJO : s.mx > 15 ? NARANJA : VERDE, 'end')
      );
    },
    nota: 'Modelo muy simplificado, con unidades relativas. Los tiempos se parecen a los reales, pero cambian de una enfermedad a otra.',
    panel: s => ({
      lema: s.gra,
      texto: s.listo
        ? 'Las células de memoria reconocen al virus: respuesta secundaria.'
        : 'Es el primer contacto con este antígeno: respuesta primaria, lenta.',
      datos: [['Máximo de virus', `${numero(s.mx, 0)} %`]],
    }),
    misiones: [
      [
        'Vacuna a tiempo para que la infección pase casi sin síntomas.',
        'Con al menos diez días de margen.',
        'Las células de memoria responden en dos o tres días.',
        s => s.v > 0 && s.listo && s.mx < 15,
      ],
      [
        'Vacuna demasiado tarde: menos de diez días antes de la infección, o después.',
        'Acerca los dos días.',
        'Todavía no hay anticuerpos: hay que vacunarse con tiempo.',
        s => s.v > 0 && !s.o && !s.listo && s.mx > 15,
      ],
      [
        'Comprueba si la vacuna sirve contra un virus distinto.',
        'Cambia el virus.',
        'La memoria es específica. Por eso la vacuna de la gripe se cambia cada año.',
        s => s.v > 0 && s.o === 1 && s.i - s.d >= 10,
      ],
      [
        'Sin vacuna, protege a una persona infectada con anticuerpos prestados.',
        'Usa el suero.',
        'Actúa al momento, pero no deja memoria.',
        s => !s.v && s.s === 1 && s.mx < 60,
      ],
    ],
  },
};
