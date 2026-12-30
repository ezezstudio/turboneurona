import { TINTA, GRIS, AZUL, ROJO, rect, circ, linea, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const ME = 'EFMAMJJASOND',
  CL = {
    at: [
      'Atlántico',
      [150, 125, 115, 120, 100, 65, 45, 60, 85, 135, 160, 165],
      [9, 9, 11, 12, 15, 18, 20, 20, 18, 15, 12, 10],
    ],
    me: [
      'Mediterráneo',
      [35, 35, 38, 48, 42, 20, 8, 20, 60, 85, 60, 42],
      [10, 11, 13, 15, 19, 23, 26, 26, 23, 18, 14, 11],
    ],
    in: ['Interior', [45, 42, 38, 52, 55, 28, 12, 12, 30, 58, 58, 55], [5, 7, 10, 12, 16, 21, 25, 25, 20, 14, 9, 6]],
  };

export default {
  titulo: 'El régimen de los ríos',
  curso: '2.º',
  texto: 'Combina lluvia y nieve y dibuja el caudal de un año.',
  simulador: true,
  cursos: {
    2: [
      'El régimen de un río es cómo cambia su caudal a lo largo del año. Depende de la lluvia, de la nieve, del calor que evapora el agua y del suelo.',
      'En la alta montaña es nival: el máximo llega en mayo o junio, con el deshielo. En la fachada cantábrica es pluvial oceánico: caudaloso y regular. En el Mediterráneo, irregular, con sequía en verano y crecidas en otoño.',
      'Los embalses cambian el régimen natural: guardan agua en invierno y la sueltan en verano para regar. España es de los países con más presas del mundo por habitante.',
    ],
    mas2: [
      [
        'Las vertientes',
        'Los ríos cantábricos son cortos, rápidos y caudalosos. Los atlánticos, largos y de llanura. Los mediterráneos, cortos e irregulares, menos el Ebro.',
      ],
      [
        'Las DANA',
        'En otoño, el aire frío en altura y el mar caliente pueden descargar en horas la lluvia de un año. En octubre de 2024, una causó más de 200 muertes en Valencia.',
      ],
      [
        'Las cuencas',
        'El Tajo es el río más largo de la Península; el Ebro, el más caudaloso de los que desembocan en España; el Duero tiene la mayor cuenca.',
      ],
    ],
  },
  lab: {
    pestana: 'La cuenca',
    inicio: { c: 'in', h: 500, s: 30, p: 0 },
    muestra: { h: 2000 },
    titular: { id: 'c', nombre: 'Clima', opciones: Object.entries(CL).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['h', 'Altitud media de la cuenca', 100, 2600, 100, 'm'],
      ['s', 'El suelo guarda agua', 0, 90, 10, '%'],
      {
        id: 'p',
        nombre: 'Presa',
        opciones: [
          [0, 'No'],
          [1, 'Sí'],
        ],
      },
    ],
    calcula(E) {
      const [, P, T] = CL[E.c],
        up = 1 + (E.h / 2600) * (E.c === 'at' ? 0.5 : 1.4),
        t = T.map(v => v - (6.5 * E.h) / 1000);
      let nv = 0,
        ac = 20,
        Q,
        N;
      const paso = () => {
        Q = [];
        N = [];
        for (let k = 0; k < 12; k++) {
          const m = (k + 9) % 12,
            p = P[m] * up,
            fr = Math.max(0, Math.min(1, (3 - t[m]) / 5)),
            me = Math.min(nv + p * fr, Math.max(0, t[m] + 1) * 38),
            ev = Math.max(0, t[m]) * 4.6;
          nv = nv + p * fr - me;
          const l = Math.max(p * 0.08, p * (1 - fr) + me - Math.min(ev, (p * (1 - fr) + me) * 0.8 + ev * 0.1)),
            g = (l * E.s) / 100;
          ac += g;
          const b = ac * 0.28;
          ac -= b;
          Q[m] = l - g + b;
          N[m] = nv;
        }
      };
      paso();
      paso();
      paso();
      const me = Q.reduce((a, b) => a + b, 0) / 12;
      let q = Q;
      if (E.p)
        q = Q.map((v, i) => v * 0.3 + me * 0.7 * [0.75, 0.75, 0.8, 0.9, 1.05, 1.3, 1.5, 1.45, 1.1, 0.85, 0.8, 0.75][i]);
      const mx = q.indexOf(Math.max(...q)),
        mn = q.indexOf(Math.min(...q));
      return { q, N, media: me, mx, mn, K: q.map(v => v / me), P: P.map(v => v * up), irr: q[mx] / q[mn] };
    },
    etiqueta: s =>
      `Caudal máximo en ${'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ')[s.mx]}`,
    dibuja(s) {
      const X = i => 90 + i * 48,
        M = Math.max(3, ...s.K) * 1.05,
        Y = v => 410 - (v / M) * 340,
        L = Math.max(...s.P),
        nm = Math.max(1, ...s.N);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.P.map((p, i) => rect(X(i) - 17, 410 - (p / L) * 150, 34, (p / L) * 150, '#bae6fd')).join('') +
        segmento(66, 410, 650, 410, GRIS, 3) +
        segmento(66, Y(1), 650, Y(1), GRIS, 2, { guion: true }) +
        texto('media', 656, Y(1) + 6, 18, GRIS, 'start') +
        linea(
          s.K.map((v, i) => [X(i), Y(v)]),
          AZUL,
          6,
        ) +
        s.K.map((v, i) => circ(X(i), Y(v), 6, AZUL) + texto(ME[i], X(i), 438, 21, GRIS)).join('') +
        (nm > 5
          ? s.N.map(
              (v, i) =>
                rect(X(i) - 17, 452, 34, 16, '#fff', { trazo: '#cbd5e1' }) +
                rect(X(i) - 17, 452, 34, 16, '#64748b', { op: Math.min(0.9, (v / nm) * 0.9) }),
            ).join('') + texto('nieve', 60, 467, 17, GRIS, 'end')
          : '') +
        texto('mes con más agua', 830, 90, 21, GRIS) +
        texto(
          'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ')[s.mx],
          830,
          132,
          32,
          AZUL,
        ) +
        texto('mes con menos', 830, 210, 21, GRIS) +
        texto(
          'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ')[s.mn],
          830,
          252,
          32,
          '#b45309',
        ) +
        texto('irregularidad', 830, 330, 21, GRIS) +
        texto(`${numero(s.irr, 1)} a 1`, 830, 372, 34, s.irr > 8 ? ROJO : TINTA)
      );
    },
    nota: 'La línea es el caudal comparado con la media del año. Las barras, la lluvia y la nieve que cae. Modelo sencillo con climas típicos.',
    panel: s => ({
      lema: s.p
        ? 'Régimen regulado por una presa'
        : Math.max(...s.N) > 60 && s.mx >= 3 && s.mx <= 6
          ? 'Régimen nival'
          : s.c === 'at'
            ? 'Régimen pluvial oceánico'
            : s.c === 'me'
              ? 'Régimen pluvial mediterráneo'
              : 'Régimen pluvial de interior',
      datos: [
        ['Coeficiente mayor', numero(s.K[s.mx], 2)],
        ['Coeficiente menor', numero(s.K[s.mn], 2)],
      ],
      texto: 'El coeficiente es el caudal del mes entre la media anual.',
    }),
    misiones: [
      [
        'Haz un río de alta montaña, con el máximo en mayo o junio.',
        'Sube la altitud: la nieve guarda el agua del invierno.',
        'Régimen nival, como el de la cabecera de los ríos del Pirineo.',
        s => !s.p && (s.mx === 4 || s.mx === 5),
      ],
      [
        'Haz un río cantábrico, de menos de 1.000 metros y con el máximo en invierno.',
        'Llueve todo el año.',
        'Es caudaloso y bastante regular.',
        s => !s.p && s.c === 'at' && s.h < 1000 && (s.mx === 11 || s.mx === 0 || s.mx === 1),
      ],
      [
        'Consigue el río más irregular: más de 15 a 1.',
        'Poca altitud, verano seco y un suelo que no guarde nada.',
        'Una rambla: seca casi siempre, peligrosa algunos días.',
        s => s.irr > 15,
      ],
      [
        'Construye una presa que lleve el máximo a julio o agosto.',
        'Ponla en un río pluvial.',
        'Riega cuando no llueve. A cambio, el río pierde sus crecidas naturales.',
        s => s.p === 1 && (s.mx === 6 || s.mx === 7),
      ],
    ],
  },
};
