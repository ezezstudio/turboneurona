import {
  TINTA,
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
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Las cónicas',
  curso: '1.º',
  texto: 'Cambia la excentricidad y pasa de la elipse a la hipérbola.',
  cursos: {
    1: [
      'Las cónicas salen al cortar un cono con un plano: circunferencia, elipse, parábola e hipérbola.',
      'Son lugares geométricos. En la elipse, la suma de las distancias a los dos focos es constante, 2a. En la hipérbola, la diferencia. En la parábola, cada punto está a la misma distancia del foco y de la directriz.',
      'La excentricidad, e, las une a todas: es la distancia al foco dividida entre la distancia a la directriz. Si e = 0, circunferencia; si e < 1, elipse; si e = 1, parábola; si e > 1, hipérbola.',
    ],
    mas1: [
      [
        'Órbitas',
        'La Tierra sigue una elipse con e = 0,017, casi un círculo. El cometa Halley, una con e = 0,967. Una sonda que escapa del Sol describe una hipérbola.',
      ],
      [
        'Ecuaciones reducidas',
        'Elipse: x²/a² + y²/b² = 1, con a² = b² + c². Hipérbola: x²/a² − y²/b² = 1, con c² = a² + b². Parábola: y² = 2px.',
      ],
    ],
  },
  lab: {
    pestana: 'La cónica',
    inicio: { e: 0.5, p: 3, t: 60 },
    muestra: { e: 0.7 },
    mandos: [
      ['e', 'Excentricidad', 0, 2.5, 0.05, ''],
      ['p', 'Tamaño (parámetro)', 1, 5, 0.5, ''],
      ['t', 'Punto de la curva', 0, 355, 5, '°'],
    ],
    calcula(E) {
      const { e, p } = E,
        q = (E.t * Math.PI) / 180,
        r = p / (1 + e * Math.cos(q)),
        n = e === 0 ? 'Circunferencia' : e < 1 ? 'Elipse' : e === 1 ? 'Parábola' : 'Hipérbola',
        a = e === 1 ? null : p / Math.abs(1 - e * e);
      return {
        r: r > 0 && r < 60 ? r : null,
        n,
        a,
        b: e === 1 ? null : e < 1 ? a * Math.sqrt(1 - e * e) : a * Math.sqrt(e * e - 1),
        c: e === 1 ? null : a * e,
        P: [r * Math.cos(q), r * Math.sin(q)],
      };
    },
    etiqueta: s => `${s.n} de excentricidad ${numero(s.e, 2)}`,
    dibuja(s) {
      const cx = s.e < 1 ? -s.c : 0,
        k = s.e < 1 ? Math.min(34, 300 / s.a, 210 / s.b) : 28,
        X0 = s.e < 1 ? 330 - cx * k : 250,
        X = x => X0 + x * k,
        Y = y => 240 - y * k,
        ramas = [[], []];
      for (let g = 0; g <= 720; g++) {
        const q = (g * Math.PI) / 360,
          r = s.p / (1 + s.e * Math.cos(q));
        if (Math.abs(r) < 40) ramas[r > 0 ? 0 : 1].push([q, r]);
      }
      const seg = l => {
          const o = [];
          let u = [];
          l.forEach(([q, r], i) => {
            if (i && q - l[i - 1][0] > 0.02) {
              o.push(u);
              u = [];
            }
            u.push([X(r * Math.cos(q)), Y(r * Math.sin(q))]);
          });
          o.push(u);
          return o;
        },
        F2 = s.e === 1 || !s.e ? null : s.e < 1 ? -2 * s.c : 2 * s.c,
        dir = s.e ? s.p / s.e : null;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (dir && X(dir) < 670
          ? segmento(X(dir), 0, X(dir), 480, MORADO, 4, { guion: true }) +
            texto('directriz', X(dir) + (X(dir) > 560 ? -8 : 8), 28, 20, MORADO, X(dir) > 560 ? 'end' : 'start')
          : '') +
        seg(ramas[0])
          .map(u => (u.length > 1 ? linea(u, AZUL, 5) : ''))
          .join('') +
        seg(ramas[1])
          .map(u => (u.length > 1 ? linea(u, '#7dd3fc', 5) : ''))
          .join('') +
        (s.r
          ? segmento(X(0), Y(0), X(s.P[0]), Y(s.P[1]), ROJO, 4) +
            (F2 !== null ? segmento(X(F2), Y(0), X(s.P[0]), Y(s.P[1]), NARANJA, 4) : '') +
            (s.e === 1 && dir ? segmento(X(s.P[0]), Y(s.P[1]), X(dir), Y(s.P[1]), MORADO, 4) : '') +
            circ(X(s.P[0]), Y(s.P[1]), 9, TINTA)
          : '') +
        circ(X(0), Y(0), 9, ROJO) +
        texto('F', X(0), Y(0) + 32, 23, ROJO) +
        (F2 !== null && X(F2) < 670 ? circ(X(F2), Y(0), 9, NARANJA) + texto('F′', X(F2), Y(0) + 32, 23, NARANJA) : '') +
        rect(690, 0, 270, 480, '#fff') +
        texto(s.n, 825, 70, 30, AZUL) +
        texto(`e = ${numero(s.e, 2)}`, 825, 115, 26) +
        (s.r
          ? texto(`PF = ${numero(s.r, 2)}`, 825, 190, 24, ROJO) +
            (F2 !== null
              ? (() => {
                  const d = Math.hypot(s.P[0] - F2, s.P[1]);
                  return (
                    texto(`PF′ = ${numero(d, 2)}`, 825, 226, 24, NARANJA) +
                    texto(
                      s.e < 1 ? `suma = ${numero(s.r + d, 2)}` : `diferencia = ${numero(Math.abs(s.r - d), 2)}`,
                      825,
                      280,
                      25,
                      VERDE,
                    ) +
                    texto('no cambia nunca', 825, 310, 19, GRIS)
                  );
                })()
              : s.e === 1
                ? texto(`a la directriz: ${numero(dir - s.P[0], 2)}`, 825, 226, 22, MORADO) +
                  texto('son iguales', 825, 280, 25, VERDE)
                : texto('radio constante', 825, 240, 22, VERDE))
          : texto('El punto está en la otra', 825, 200, 19, GRIS) + texto('rama o muy lejos', 825, 226, 19, GRIS))
      );
    },
    nota: 'El foco F está siempre en el origen. La escala cambia para que quepa la curva.',
    panel: s => ({
      lema: s.n,
      datos: s.a
        ? [
            ['a', numero(s.a, 2)],
            ['b', numero(s.b, 2)],
            ['c', numero(s.c, 2)],
          ]
        : undefined,
      texto:
        s.e < 1
          ? 'a² = b² + c²'
          : s.e > 1
            ? 'c² = a² + b²'
            : 'Cada punto está a la misma distancia del foco y de la directriz.',
    }),
    misiones: [
      ['Haz una circunferencia.', 'Los dos focos se juntan.', 'Excentricidad cero.', s => s.e === 0],
      [
        'Haz una parábola y mueve el punto: compara las dos distancias.',
        'La excentricidad está justo en la frontera.',
        'La distancia al foco y a la directriz es siempre la misma.',
        s => s.e === 1 && s.t !== 60,
      ],
      [
        'Haz una elipse en la que b sea justo el 80 % de a.',
        'b : a = √(1 − e²).',
        'e = 0,6. Es la terna 3, 4, 5.',
        s => s.e < 1 && Math.abs(s.b / s.a - 0.8) < 1e-9,
      ],
      [
        'Haz una órbita como la del cometa Halley: elipse muy alargada, con e de 0,95.',
        'Muy cerca de 1, sin llegar.',
        'Pasa casi toda su vida lejos del Sol: tarda unos 76 años.',
        s => s.e === 0.95,
      ],
      [
        'Haz una hipérbola equilátera: con a igual a b.',
        'b : a = √(e² − 1) = 1. La e no sale exacta: acércate a √2.',
        'e = √2, cerca de 1,4.',
        s => s.e > 1 && Math.abs(s.b / s.a - 1) < 0.04,
      ],
    ],
  },
};
