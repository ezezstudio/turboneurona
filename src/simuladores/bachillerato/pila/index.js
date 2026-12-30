import { TINTA, GRIS, AZUL, ROJO, rect, circ, camino, linea, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const EL = {
  li: ['Litio', 'Li⁺ + e⁻ → Li', -3.04, '#e2e8f0', 1],
  mg: ['Magnesio', 'Mg²⁺ + 2 e⁻ → Mg', -2.37, '#cbd5e1', 2],
  zn: ['Cinc', 'Zn²⁺ + 2 e⁻ → Zn', -0.76, '#94a3b8', 2],
  fe: ['Hierro', 'Fe²⁺ + 2 e⁻ → Fe', -0.44, '#78716c', 2],
  cu: ['Cobre', 'Cu²⁺ + 2 e⁻ → Cu', 0.34, '#c2410c', 2],
  ag: ['Plata', 'Ag⁺ + e⁻ → Ag', 0.8, '#e5e7eb', 1],
};
const SO = { li: '#f1f5f9', mg: '#f1f5f9', zn: '#e2e8f0', fe: '#d9f99d', cu: '#38bdf8', ag: '#f1f5f9' };

export default {
  titulo: 'Pilas y potenciales',
  curso: '2.º',
  texto: 'Combina dos electrodos y calcula el voltaje.',
  simulador: true,
  cursos: {
    2: [
      'En una pila, una reacción de oxidación y reducción ocurre en dos sitios separados, y los electrones pasan de uno a otro por un cable: eso es la corriente.',
      'En el ánodo ocurre la oxidación; en el cátodo, la reducción. Se reduce el que tiene mayor potencial de reducción. El voltaje es E° = E° cátodo − E° ánodo.',
      'Si E° es positivo, la reacción es espontánea: ΔG° = −n·F·E°. En una electrolisis se hace lo contrario: se gasta electricidad para forzar una reacción que no ocurriría sola.',
    ],
    mas2: [
      [
        'La ecuación de Nernst',
        'Si las concentraciones no son 1 M, el voltaje cambia: E = E° − (0,059 : n)·log Q, a 25 °C.',
      ],
      [
        'El puente salino',
        'Deja pasar iones para que las disoluciones no se carguen. Sin él, la pila se para enseguida.',
      ],
      [
        'Las leyes de Faraday',
        'La masa que se deposita en una electrolisis es m = I·t·M : (n·F), con F = 96.485 C/mol. Así se cromea y se platea.',
      ],
    ],
  },
  lab: {
    pestana: 'La pila',
    inicio: { a: 'fe', b: 'cu', x: 0, y: 0, p: 1, t: 0 },
    muestra: { a: 'zn', t: 0.3 },
    mandos: [
      { id: 'a', nombre: 'Electrodo izquierdo', opciones: Object.entries(EL).map(([k, v]) => [k, v[0]]) },
      { id: 'b', nombre: 'Electrodo derecho', opciones: Object.entries(EL).map(([k, v]) => [k, v[0]]) },
      ['x', 'Iones a la izquierda', -4, 0, 1, v => `${numero(10 ** v, 4)} M`],
      ['y', 'Iones a la derecha', -4, 0, 1, v => `${numero(10 ** v, 4)} M`],
      {
        id: 'p',
        nombre: 'Puente salino',
        opciones: [
          [1, 'Puesto'],
          [0, 'Quitado'],
        ],
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.t = (E.t + dt * 0.5) % 1;
    },
    calcula(E) {
      const A = EL[E.a],
        B = EL[E.b],
        ea = A[2] + (0.05916 / A[4]) * E.x,
        eb = B[2] + (0.05916 / B[4]) * E.y,
        V = Math.abs(eb - ea),
        dir = eb - ea > 1e-9 ? 1 : ea - eb > 1e-9 ? -1 : 0,
        mcm = A[4] === B[4] ? A[4] : 2;
      return {
        A,
        B,
        ea,
        eb,
        V: E.p ? V : 0,
        V0: Math.abs(B[2] - A[2]),
        dir,
        ne: mcm,
        G: -mcm * 96.485 * V,
        an: dir > 0 ? A[0] : B[0],
        ca: dir > 0 ? B[0] : A[0],
      };
    },
    etiqueta: s => `La pila da ${numero(s.V, 2)} voltios`,
    dibuja(s) {
      const v = (x, m, k) =>
          rect(x, 230, 230, 200, '#fff', { trazo: GRIS, g: 4 }) +
          rect(x + 3, 270, 224, 157, SO[k]) +
          rect(x + 90, 160, 50, 220, m[3], { trazo: TINTA }) +
          texto(m[0], x + 115, 462, 24),
        el =
          s.V > 0.005
            ? serie(9, i => {
                const q = (i / 9 + (s.dir > 0 ? s.t : 1 - s.t) / 9) * 520;
                const P = q < 90 ? [225, 160 - q] : q < 430 ? [225 + q - 90, 70] : [565, 70 + q - 430];
                return circ(P[0], P[1], 9, '#38bdf8', { trazo: TINTA }) + texto('−', P[0], P[1] + 6, 17);
              })
            : '',
        on = Math.min(1, s.V / 3);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        linea(
          [
            [225, 160],
            [225, 70],
            [565, 70],
            [565, 160],
          ],
          TINTA,
          5,
        ) +
        v(110, s.A, s.a) +
        v(450, s.B, s.b) +
        (s.p
          ? camino('M290 300V210H500V300H474V236H316V300Z', '#fde68a', { trazo: '#a16207' }) +
            texto('puente salino', 395, 202, 19)
          : '') +
        el +
        circ(395, 70, 44, '#fff', { trazo: AZUL, g: 5 }) +
        texto(numero(s.V, 2), 395, 74, 27) +
        texto('V', 395, 98, 20) +
        (s.dir
          ? texto(s.dir > 0 ? 'ánodo (−)' : 'cátodo (+)', 100, 150, 24, s.dir > 0 ? AZUL : ROJO, 'start') +
            texto(s.dir > 0 ? 'cátodo (+)' : 'ánodo (−)', 580, 150, 24, s.dir > 0 ? ROJO : AZUL, 'start')
          : '') +
        texto('Se oxida', 835, 230, 21, GRIS) +
        texto(s.dir ? s.an : '—', 835, 262, 28, AZUL) +
        texto('Se reduce', 835, 330, 21, GRIS) +
        texto(s.dir ? s.ca : '—', 835, 362, 28, ROJO)
      );
    },
    nota: 'Potenciales estándar a 25 °C. El litio reacciona con el agua: en una pila de verdad se usa otro disolvente.',
    panel: s => ({
      cifra: ['Voltaje', `${numero(s.V, 3)} V`],
      datos: [
        ['Reacción izquierda', s.A[1]],
        ['Reacción derecha', s.B[1]],
        ['E° izquierda', `${s.A[2] < 0 ? '−' : ''}${numero(Math.abs(s.A[2]), 2)} V`],
        ['E° derecha', `${s.B[2] < 0 ? '−' : ''}${numero(Math.abs(s.B[2]), 2)} V`],
        ['ΔG', `${s.G < 0 ? '−' : ''}${numero(Math.abs(s.G), 0)} kJ`],
      ],
      texto: 'Las dos están escritas como reducción. La del ánodo ocurre al revés.',
    }),
    misiones: [
      [
        'Monta la pila Daniell, de cinc y cobre, con las dos disoluciones 1 M.',
        'Es la que se explica en todos los libros.',
        '1,10 V: el cinc se oxida y el cobre se deposita.',
        s => [s.a, s.b].sort().join() === 'cu,zn' && !s.x && !s.y && s.p === 1,
      ],
      [
        'Encuentra la pareja que da más voltaje.',
        'Los dos extremos de la tabla de potenciales.',
        'Litio y plata: 3,84 V. Por eso el litio está en las baterías.',
        s => s.p === 1 && s.V > 3.8,
      ],
      [
        'Consigue corriente con el mismo metal en los dos lados.',
        'Cambia una concentración.',
        'Es una pila de concentración: funciona hasta que se igualan.',
        s => s.a === s.b && s.V > 0.02,
      ],
      [
        'Averigua qué pasa sin puente salino.',
        'Quítalo.',
        'Las disoluciones se cargan y la corriente se para.',
        s => !s.p,
      ],
    ],
  },
};
