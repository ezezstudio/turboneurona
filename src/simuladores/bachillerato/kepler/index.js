import { GRIS, VERDE, ROJO, NARANJA, rect, circ, poli, linea, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const lanza = (r0, v0) => {
  let x = r0,
    y = 0,
    u = 0,
    v = v0;
  const P = [[x, y]];
  let t = 0,
    ang = 0,
    T = null,
    ch = false;
  const dt = 6;
  for (let i = 0; i < 40000; i++) {
    const f = q => {
        const r = Math.hypot(q[0], q[1]),
          k = -398600 / r ** 3;
        return [q[2], q[3], k * q[0], k * q[1]];
      },
      h = dt * Math.max(1, (Math.hypot(x, y) / 7000) ** 1.5),
      q = [x, y, u, v],
      a = f(q),
      b = f(q.map((w, j) => w + (a[j] * h) / 2)),
      c = f(q.map((w, j) => w + (b[j] * h) / 2)),
      d = f(q.map((w, j) => w + c[j] * h)),
      n = q.map((w, j) => w + (h * (a[j] + 2 * b[j] + 2 * c[j] + d[j])) / 6),
      da = Math.atan2(x * n[1] - y * n[0], x * n[0] + y * n[1]);
    [x, y, u, v] = n;
    t += h;
    ang += da;
    if (i % 6 === 0) P.push([x, y, t]);
    if (Math.hypot(x, y) < 6371) {
      ch = true;
      P.push([x, y, t]);
      break;
    }
    if (ang >= 2 * Math.PI) {
      T = t;
      break;
    }
    if (Math.hypot(x, y) > 160000) break;
  }
  return { P, T, ch, t };
};
const MEM = {},
  orb = (h, v) => (MEM[`${h}/${v}`] ??= lanza(6371 + h, v));

export default {
  titulo: 'Órbitas y leyes de Kepler',
  curso: '2.º',
  texto: 'Lanza un satélite y mira qué órbita sale.',
  simulador: true,
  cursos: {
    2: [
      'Las leyes de Kepler dicen: 1) las órbitas son elipses con el astro central en un foco; 2) el radio barre áreas iguales en tiempos iguales, así que el satélite va más deprisa cuando está más cerca; 3) T² es proporcional a a³.',
      'Todo sale de la ley de Newton, F = G·M·m : r². En una órbita circular, v = √(GM : r). La velocidad de escape es √2 veces mayor.',
      'La energía mecánica, E = ½mv² − GMm : r, se conserva. Si es negativa, la órbita es cerrada; si es 0 o positiva, el cuerpo se escapa. También se conserva el momento angular.',
    ],
    mas2: [
      [
        'Geoestacionarios',
        'A 35.786 km sobre el ecuador, un satélite tarda un día en dar la vuelta: desde el suelo parece quieto. Ahí están los de televisión.',
      ],
      [
        'La estación espacial',
        'Vuela a unos 420 km de altura, a 7,66 km/s, y da una vuelta cada hora y media. Sus astronautas flotan porque caen con ella, no porque falte gravedad.',
      ],
    ],
  },
  lab: {
    pestana: 'El satélite',
    inicio: { h: 400, v: 7, k: 0 },
    muestra: { h: 5000, v: 6.6, k: 0.1 },
    mandos: [
      ['h', 'Altura del lanzamiento', 200, 40000, 100, 'km'],
      ['v', 'Velocidad horizontal', 1, 12, 0.01, 'km/s'],
    ],
    continuo: true,
    anima(E, dt) {
      E.k = (E.k + dt / 9) % 1;
    },
    calcula(E) {
      const r = 6371 + E.h,
        o = orb(E.h, E.v),
        e = E.v ** 2 / 2 - 398600 / r,
        vc = Math.sqrt(398600 / r),
        ex = Math.abs((E.v ** 2 * r) / 398600 - 1),
        a = e < 0 ? -398600 / 2 / e : null;
      return {
        o,
        en: e,
        vc,
        ve: vc * Math.SQRT2,
        ex,
        sa: a,
        T: a && !o.ch ? (2 * Math.PI * Math.sqrt(a ** 3 / 398600)) / 3600 : null,
        tipo: o.ch ? 'Cae a la Tierra' : e >= 0 ? 'Se escapa' : ex < 0.01 ? 'Órbita circular' : 'Órbita elíptica',
      };
    },
    etiqueta: s => s.tipo,
    dibuja(s) {
      const P = s.o.P,
        X = P.map(p => p[0]),
        Y = P.map(p => p[1]),
        x0 = Math.min(-6371, ...X),
        x1 = Math.max(6371, ...X),
        y0 = Math.min(-6371, ...Y),
        y1 = Math.max(6371, ...Y),
        k = Math.min(620 / (x1 - x0), 440 / (y1 - y0)),
        F = ([x, y]) => [330 + (x - (x0 + x1) / 2) * k, 240 - (y - (y0 + y1) / 2) * k],
        O = F([0, 0]),
        T = s.o.t,
        en = f => {
          const t = f * T;
          const i = P.findIndex(p => (p[2] ?? 0) >= t);
          return i < 0 ? P.length - 1 : i;
        },
        i = en(s.k),
        S = F(P[i]),
        sect = a => {
          const i0 = en(a),
            i1 = en(Math.min(1, a + 0.08));
          return poli([O, ...P.slice(i0, i1 + 1).map(F)], NARANJA, { op: 0.45 });
        };
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        serie(50, j => circ((j * 193) % 660, (j * 127) % 480, 1.3, '#cbd5e1')) +
        (s.sa && !s.o.ch ? sect(0) + sect(0.46) : '') +
        linea(P.map(F), s.o.ch ? '#f87171' : s.en >= 0 ? '#fbbf24' : '#7dd3fc', 3) +
        circ(...O, Math.max(3, 6371 * k), '#0284c7', { trazo: '#bae6fd' }) +
        circ(...S, 8, '#fff', { trazo: ROJO, g: 3 }) +
        rect(670, 0, 290, 480, '#fff') +
        texto(s.tipo, 815, 64, 26, s.o.ch ? ROJO : s.en >= 0 ? NARANJA : VERDE) +
        [
          ['circular aquí', `${numero(s.vc, 2)} km/s`],
          ['de escape aquí', `${numero(s.ve, 2)} km/s`],
          ['periodo', s.T ? (s.T > 48 ? `${numero(s.T / 24, 1)} días` : `${numero(s.T, 2)} h`) : '—'],
          ['excentricidad', numero(s.ex, 2)],
        ]
          .map(([a, b], j) => texto(a, 815, 124 + j * 86, 20, GRIS) + texto(b, 815, 158 + j * 86, 28))
          .join('')
      );
    },
    nota: 'Las dos zonas naranjas se barren en el mismo tiempo: tienen la misma área. Sin aire ni Luna.',
    panel: s => ({
      lema: s.tipo,
      datos: [
        ['Energía por kilo', `${s.en < 0 ? '−' : ''}${numero(Math.abs(s.en), 1)} MJ`],
        ['Semieje mayor', s.sa ? `${numero(s.sa, 0)} km` : '—'],
        ['Periodo', s.T ? `${numero(s.T, 2)} h` : '—'],
      ],
    }),
    misiones: [
      [
        'A 400 km de altura, consigue una órbita casi circular: excentricidad menor de 0,01.',
        'v = √(GM : r).',
        'Cerca de 7,67 km/s: la estación espacial.',
        s => s.h === 400 && s.ex < 0.01,
      ],
      [
        'Consigue que se escape de la Tierra.',
        'Multiplica la velocidad circular por √2.',
        'Energía mecánica positiva: no vuelve.',
        s => s.en >= 0,
      ],
      [
        'Haz una órbita elíptica con una excentricidad entre 0,4 y 0,7 que no choque.',
        'Entre la circular y la de escape.',
        'En el punto más cercano va mucho más rápido: áreas iguales.',
        s => !s.o.ch && s.en < 0 && s.ex >= 0.4 && s.ex <= 0.7,
      ],
      [
        'Coloca un satélite geoestacionario: circular y con un periodo entre 23,8 y 24,1 horas.',
        'A unos 35.800 km de altura.',
        'Va a 3,07 km/s, mucho más despacio que la estación.',
        s => s.ex < 0.01 && s.T > 23.8 && s.T < 24.1,
      ],
    ],
  },
};
