import { TINTA, GRIS, AZUL, rect, circ, camino, texto, gira, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Transmisión de movimiento',
  curso: '2.º',
  texto: 'Combina poleas y engranajes y calcula la velocidad de salida.',
  simulador: true,
  cursos: {
    2: [
      'Las poleas con correa y los engranajes pasan el movimiento de un eje a otro. Si la rueda que mueve es la pequeña, la grande gira más despacio, pero con más fuerza.',
      'En poleas: n₁·d₁ = n₂·d₂. En engranajes: n₁·z₁ = n₂·z₂, donde z son los dientes.',
      'La relación de transmisión es la velocidad de salida entre la de entrada.',
    ],
    mas2: [
      ['El sentido', 'Con correa, las dos ruedas giran igual. Dos engranajes que se tocan giran al revés.'],
      ['Una bicicleta', 'Para subir una cuesta, plato pequeño y piñón grande: la rueda gira menos, pero cuesta menos.'],
      ['Nada es gratis', 'Lo que ganas en fuerza lo pierdes en velocidad. La potencia es la misma.'],
    ],
  },
  lab: {
    pestana: 'Las ruedas',
    inicio: { t: 'e', a: 20, b: 40, n: 30, ang: 0 },
    titular: {
      id: 't',
      nombre: 'Mecanismo',
      opciones: [
        ['e', 'Engranajes'],
        ['p', 'Poleas y correa'],
        ['c', 'Bicicleta: plato y piñón'],
      ],
    },
    mandos: [
      ['a', 'Rueda que mueve', 10, 50, 5, v => `${v} dientes o cm`],
      ['b', 'Rueda movida', 10, 50, 5, v => `${v} dientes o cm`],
      ['n', 'Velocidad de entrada', 10, 60, 5, 'vueltas por minuto'],
    ],
    continuo: true,
    anima(E, dt) {
      E.ang += E.n * 6 * dt;
    },
    calcula: E => ({ i: E.a / E.b, s: (E.n * E.a) / E.b, f: E.b / E.a, inv: E.t === 'e' }),
    etiqueta: s => `La rueda de salida gira a ${numero(s.s, 1)} vueltas por minuto`,
    dibuja(s) {
      const k = 3,
        ra = s.a * k,
        rb = s.b * k,
        d = s.t === 'e' ? ra + rb : 430,
        x1 = 480 - d / 2 + ((ra - rb) / 2) * (s.t === 'e' ? 1 : 0),
        x2 = x1 + d,
        y = 225;
      const rueda = (x, r, z, an, c) => {
        let p = '';
        if (s.t === 'p') p = circ(x, y, r, c, { trazo: TINTA, g: 5 });
        else
          for (let i = 0; i < z; i++)
            for (const [q, m] of [
              [-0.3, -7],
              [-0.14, 7],
              [0.14, 7],
              [0.3, -7],
            ]) {
              const a = ((i + q) / z) * 2 * Math.PI;
              p += `${p ? 'L' : 'M'}${(x + (r + m) * Math.cos(a)).toFixed(1)} ${(y + (r + m) * Math.sin(a)).toFixed(1)}`;
            }
        return (
          gira(
            an,
            x,
            y,
            (s.t === 'p' ? p : camino(p + 'Z', c, { trazo: TINTA, g: 2 })) +
              [0, 90, 180, 270].map(g => gira(g, x, y, segmento(x, y, x + r * 0.75, y, TINTA, 5))).join('') +
              circ(x + r * 0.75, y, 9, '#fff', { trazo: TINTA }),
          ) + circ(x, y, 9, TINTA)
        );
      };
      const an2 = s.ang * s.i,
        o = s.t === 'e' ? (180 / s.b) * (s.b % 2 ? 0 : 1) + (s.b % 2 ? 0 : 0) : 0,
        sa = Math.asin((rb - ra) / d),
        tan = q =>
          `M${x1 + ra * -Math.sin(sa) * 1} ${y - q * ra * Math.cos(sa)}L${x2 + rb * -Math.sin(sa)} ${y - q * rb * Math.cos(sa)}`;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (s.t !== 'e'
          ? camino(tan(1) + tan(-1), 'none', { trazo: s.t === 'c' ? '#64748b' : '#78350f', g: 8, guion: s.t === 'c' })
          : '') +
        rueda(x1, ra, s.a, s.ang, '#7dd3fc') +
        rueda(x2, rb, s.b, s.inv ? -an2 + 180 + o + (s.a % 1) : an2, '#fdba74') +
        texto(`${numero(s.n, 0)} vueltas/min`, Math.min(x1, 370), 420, 24, AZUL) +
        texto(`${numero(s.s, 1)} vueltas/min`, Math.max(x2, 590), 420, 24, '#c2410c') +
        texto(s.inv ? 'giran al revés' : 'giran en el mismo sentido', 480, 458, 22, GRIS)
      );
    },
    panel: s => ({
      cifra: ['Velocidad de salida', `${numero(s.s, 1)} v/min`],
      datos: [
        ['Relación de transmisión', numero(s.i, 2)],
        ['La fuerza de giro se multiplica por', numero(s.f, 2)],
      ],
      texto:
        s.i < 1
          ? 'Es un reductor: más lento y con más fuerza.'
          : s.i > 1
            ? 'Es un multiplicador: más rápido y con menos fuerza.'
            : 'Ruedas iguales: solo cambia de sitio el movimiento.',
    }),
    misiones: [
      [
        'Haz que la rueda de salida gire el triple de rápido que la de entrada.',
        'La que mueve tiene que ser tres veces mayor.',
        'Relación de transmisión, 3.',
        s => s.i === 3,
      ],
      [
        'Con entrada a 60 vueltas, consigue una salida de 12, girando al revés.',
        'Usa engranajes. Divide 60 entre 12.',
        'Es un reductor de 5 a 1, como los de un taladro.',
        s => s.n === 60 && s.s === 12 && s.inv,
      ],
      [
        'En la bicicleta, prepara una marcha para bajar deprisa: que la rueda dé 4 vueltas o más por pedalada.',
        'Plato grande y piñón pequeño.',
        'En el llano vuelas; en una cuesta no podrías arrancar.',
        s => s.t === 'c' && s.i >= 4,
      ],
      [
        'Y ahora una para una cuesta durísima: que el giro llegue con más del doble de fuerza.',
        'Al contrario: plato pequeño y piñón grande.',
        'Pedaleas mucho y avanzas poco, pero subes.',
        s => s.t === 'c' && s.f > 2,
      ],
    ],
  },
};
