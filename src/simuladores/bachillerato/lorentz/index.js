import {
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  linea,
  texto,
  flecha,
  serie,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'La fuerza de Lorentz',
  curso: '2.º',
  texto: 'Curva la trayectoria de una partícula con un campo magnético.',
  simulador: true,
  cursos: {
    2: [
      'Un campo magnético empuja a las cargas que se mueven: F = q·v × B. La fuerza es perpendicular a la velocidad y al campo, así que no hace trabajo: cambia la dirección, no la rapidez.',
      'Si la velocidad es perpendicular al campo, la carga describe una circunferencia de radio R = m·v : (|q|·B). El periodo, T = 2πm : (|q|·B), no depende de la velocidad.',
      'Si además hay un campo eléctrico perpendicular, la fuerza total es F = q(E + v × B). Cuando E = v·B, las dos se anulan y la carga sigue recta: es un selector de velocidades.',
    ],
    mas2: [
      [
        'El ciclotrón',
        'Como el periodo no depende de la velocidad, se puede acelerar la partícula con un voltaje alterno de frecuencia fija. Se usa para fabricar isótopos médicos.',
      ],
      ['El espectrómetro de masas', 'Separa iones por el radio de su curva. Así se descubrieron los isótopos.'],
      ['Las auroras', 'El campo de la Tierra guía las partículas del Sol hacia los polos.'],
    ],
  },
  lab: {
    pestana: 'La partícula',
    inicio: { p: 'pr', v: 2, B: 40, E: 0, t: 0 },
    muestra: { v: 3, t: 0.9 },
    mandos: [
      {
        id: 'p',
        nombre: 'Partícula',
        opciones: [
          ['pr', 'Protón'],
          ['el', 'Electrón'],
          ['al', 'Alfa'],
        ],
      },
      ['v', 'Velocidad', 0.5, 5, 0.1, '·10⁵ m/s'],
      ['B', 'Campo magnético (hacia dentro si es positivo)', -100, 100, 5, 'mT'],
      ['E', 'Campo eléctrico, hacia abajo', -20, 20, 1, 'kV/m'],
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt / 4) % 1;
    },
    calcula(E) {
      const [q, m] = { pr: [1, 1.6726e-27], el: [-1, 9.109e-31], al: [2, 6.6447e-27] }[E.p],
        Q = q * 1.602e-19,
        B = E.B / 1000,
        v = E.v * 1e5,
        F = -Q * E.E * 1000 + Q * v * B;
      return {
        q,
        mm: m,
        R: B ? (m * v) / Math.abs(Q * B) : null,
        T: B ? (2 * Math.PI * m) / Math.abs(Q * B) : null,
        Fm: Q * v * B,
        Fe: -Q * E.E * 1000,
        F,
        recta: Math.abs(F) < Math.abs(Q * 1000) * 0.001,
      };
    },
    etiqueta: s => (s.recta ? 'La partícula sigue recta' : 'La partícula se desvía'),
    dibuja(s) {
      const k = 420 / 0.4,
        W = 640;
      const Q = s.q * 1.602e-19,
        B = s.B / 1000;
      let x = 0,
        y = 0,
        u = s.v * 1e5,
        w = 0;
      const pts = [[0, 240]],
        esc = s.p === 'el' ? 2000 : 1;
      const dt = s.T ? Math.min(s.T / 240, 0.61 / u / 200 / esc) : 0.61 / u / 200 / esc;
      for (let i = 0; i < 1500; i++) {
        const f = (a, b) => [(Q / s.mm) * -b * B, (Q / s.mm) * (a * B - s.E * 1000)];
        const [a1, b1] = f(u, w),
          [a2, b2] = f(u + (a1 * dt) / 2, w + (b1 * dt) / 2);
        x += (u + (a1 * dt) / 2) * dt;
        y += (w + (b1 * dt) / 2) * dt;
        u += a2 * dt;
        w += b2 * dt;
        const P = [x * k * esc, 240 - y * k * esc];
        pts.push(P);
        if (P[0] < -5 || P[0] > W || P[1] < 0 || P[1] > 480) break;
      }
      const i = Math.floor(s.t * (pts.length - 1)),
        P = pts[i],
        N = pts[Math.min(pts.length - 1, i + 1)],
        M = pts[Math.max(0, i - 1)],
        L = Math.hypot(N[0] - M[0], N[1] - M[1]) || 1,
        d = [(N[0] - M[0]) / L, (N[1] - M[1]) / L],
        sg = Math.sign(s.q * s.B);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (s.B
          ? serie(8, a =>
              serie(6, b => {
                const X = 40 + a * 80,
                  Y = 40 + b * 80,
                  g = 2 + Math.abs(s.B) / 40;
                return s.B > 0
                  ? segmento(X - 7, Y - 7, X + 7, Y + 7, '#94a3b8', g) +
                      segmento(X - 7, Y + 7, X + 7, Y - 7, '#94a3b8', g)
                  : circ(X, Y, 8, 'none', { trazo: '#94a3b8', g: 2 }) + circ(X, Y, g, '#94a3b8');
              }),
            )
          : '') +
        (s.E
          ? serie(4, a =>
              s.E > 0
                ? flecha(80 + a * 160, 20, 80 + a * 160, 90, MORADO, 3)
                : flecha(80 + a * 160, 90, 80 + a * 160, 20, MORADO, 3),
            )
          : '') +
        linea(pts, s.recta ? VERDE : AZUL, 5) +
        flecha(P[0], P[1], P[0] + d[0] * 70, P[1] + d[1] * 70, VERDE, 5) +
        (sg ? flecha(P[0], P[1], P[0] + d[1] * 60 * sg, P[1] - d[0] * 60 * sg, NARANJA, 5) : '') +
        (s.E ? flecha(P[0], P[1], P[0], P[1] + 60 * Math.sign(s.q * s.E), MORADO, 5) : '') +
        circ(P[0], P[1], 13, s.q > 0 ? ROJO : AZUL, { trazo: '#fff', g: 2 }) +
        texto(s.q > 0 ? '+' : '−', P[0], P[1] + 7, 21, '#fff') +
        rect(645, 0, 315, 480, '#fff') +
        texto('radio', 802, 80, 22, GRIS) +
        texto(
          s.R ? (s.R < 0.01 ? `${numero(s.R * 1000, 3)} mm` : `${numero(s.R * 100, 1)} cm`) : 'recta',
          802,
          124,
          36,
          AZUL,
        ) +
        texto('periodo', 802, 190, 22, GRIS) +
        texto(s.T ? `${s.T < 1e-8 ? numero(s.T * 1e9, 3) + ' ns' : numero(s.T * 1e6, 3) + ' µs'}` : '—', 802, 232, 32) +
        texto('magnética', 802, 310, 21, NARANJA) +
        texto(`${numero(Math.abs(s.Fm) * 1e15, 2)} fN`, 802, 342, 27) +
        texto('eléctrica', 802, 396, 21, MORADO) +
        texto(`${numero(Math.abs(s.Fe) * 1e15, 2)} fN`, 802, 428, 27)
      );
    },
    nota: s =>
      `${s.B > 0 ? 'Las aspas: el campo entra en la pantalla.' : s.B < 0 ? 'Los puntos: el campo sale de la pantalla.' : 'Sin campo magnético.'} ${s.p === 'el' ? 'Con el electrón, el dibujo está aumentado 2.000 veces.' : 'El dibujo mide 61 cm de ancho.'}`,
    panel: s => ({
      datos: [
        ['Fuerza magnética', `${numero(Math.abs(s.Fm) * 1e15, 2)} fN`],
        ['Fuerza eléctrica', `${numero(Math.abs(s.Fe) * 1e15, 2)} fN`],
        ['E : B', s.B ? `${numero(Math.abs(s.E / s.B) * 10, 2)}·10⁵ m/s` : '—'],
      ],
      texto: s.recta
        ? s.B || s.E
          ? 'Las dos fuerzas se anulan: E = v·B.'
          : 'Sin campos no hay fuerza.'
        : '1 fN son 10⁻¹⁵ N. Parece nada, pero la masa es aún menor.',
    }),
    misiones: [
      [
        'Haz que el protón gire en sentido contrario al del principio.',
        'Cambia el sentido del campo.',
        'Al invertir B se invierte la fuerza. También pasaría con una carga negativa.',
        s => s.p === 'pr' && s.B < 0,
      ],
      [
        'Dobla el radio de la curva del principio sin tocar el campo ni la partícula.',
        'R = mv : (qB).',
        'Doble velocidad, doble radio. Pero el periodo no cambia.',
        s => s.p === 'pr' && s.B === 40 && s.v === 4 && !s.E,
      ],
      [
        'Construye un selector de velocidades: con los dos campos puestos, que la partícula siga recta.',
        'E = v·B. Con v = 2·10⁵ m/s y B = 50 mT sale un número redondo.',
        'Solo pasan rectas las que llevan esa velocidad, sea cual sea su carga.',
        s => s.B && s.E && s.recta,
      ],
      [
        'Compara un protón y una partícula alfa con la misma velocidad y el mismo campo: pon la alfa a 2·10⁵ m/s y 40 mT.',
        'Tiene cuatro veces la masa y el doble de carga.',
        'Su radio es el doble: así las separa un espectrómetro.',
        s => s.p === 'al' && s.v === 2 && s.B === 40 && !s.E,
      ],
    ],
  },
};
