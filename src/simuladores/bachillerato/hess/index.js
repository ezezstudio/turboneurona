import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const Q = [
  {
    obj: ['C + ½ O₂ → CO', { C: -1, O2: -0.5, CO: 1 }],
    r: [
      ['C + O₂ → CO₂', { C: -1, O2: -1, CO2: 1 }, -393.5],
      ['CO + ½ O₂ → CO₂', { CO: -1, O2: -0.5, CO2: 1 }, -283],
    ],
    n: [1, -1],
  },
  {
    obj: ['C + 2 H₂ → CH₄', { C: -1, H2: -2, CH4: 1 }],
    r: [
      ['C + O₂ → CO₂', { C: -1, O2: -1, CO2: 1 }, -393.5],
      ['H₂ + ½ O₂ → H₂O', { H2: -1, O2: -0.5, H2O: 1 }, -285.8],
      ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', { CH4: -1, O2: -2, CO2: 1, H2O: 2 }, -890.3],
    ],
    n: [1, 2, -1],
  },
  {
    obj: ['2 C + 3 H₂ + ½ O₂ → C₂H₅OH', { C: -2, H2: -3, O2: -0.5, EtOH: 1 }],
    r: [
      ['C + O₂ → CO₂', { C: -1, O2: -1, CO2: 1 }, -393.5],
      ['H₂ + ½ O₂ → H₂O', { H2: -1, O2: -0.5, H2O: 1 }, -285.8],
      ['C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O', { EtOH: -1, O2: -3, CO2: 2, H2O: 3 }, -1366.8],
    ],
    n: [2, 3, -1],
  },
];
const NOM = { C: 'C', O2: 'O₂', CO: 'CO', CO2: 'CO₂', H2: 'H₂', CH4: 'CH₄', H2O: 'H₂O', EtOH: 'C₂H₅OH' },
  kJ = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${numero(Math.abs(v), 1)} kJ`;

export default {
  titulo: 'La ley de Hess',
  curso: '1.º y 2.º',
  texto: 'Combina reacciones conocidas para calcular otra.',
  cursos: {
    1: [
      'La entalpía de reacción, ΔH, es el calor que se intercambia a presión constante. Si es negativa, la reacción es exotérmica: desprende calor. Si es positiva, endotérmica.',
      'La ley de Hess dice que ΔH solo depende del principio y del final, no del camino. Por eso se pueden sumar reacciones como si fueran ecuaciones.',
      'Si das la vuelta a una reacción, ΔH cambia de signo. Si la multiplicas por un número, ΔH también.',
    ],
    2: [
      'Con las entalpías de formación estándar se llega antes: ΔH° = Σn·ΔH°f(productos) − Σn·ΔH°f(reactivos). La de un elemento en su forma más estable es 0.',
      'Que una reacción sea espontánea depende de la energía de Gibbs: ΔG = ΔH − T·ΔS. Si es negativa, lo es.',
    ],
    mas1: [
      [
        'Para qué sirve',
        'No se puede medir en directo el calor de C + ½ O₂ → CO, porque siempre se forma algo de CO₂. Con Hess se calcula.',
      ],
    ],
    mas2: [
      [
        'Energías de enlace',
        'ΔH ≈ energía de los enlaces que se rompen menos la de los que se forman. Es una aproximación con valores medios.',
      ],
      [
        'Cuatro casos',
        'ΔH < 0 y ΔS > 0: siempre espontánea. ΔH > 0 y ΔS < 0: nunca. En los otros dos, decide la temperatura.',
      ],
    ],
  },
  lab: {
    pestana: 'Las ecuaciones',
    inicio: { q: 0, a: 0, b: 0, c: 0 },
    muestra: { q: 1, a: 1, b: 2, c: -1 },
    titular: {
      id: 'q',
      nombre: 'Objetivo',
      opciones: [
        [0, 'Monóxido'],
        [1, 'Metano'],
        [2, 'Etanol'],
      ],
    },
    mandos: [
      ['a', 'Primera reacción, por', -3, 3, 1, ''],
      ['b', 'Segunda, por', -3, 3, 1, ''],
      ['c', 'Tercera, por', -3, 3, 1, '', s => s.q > 0],
    ],
    calcula(E) {
      const S = Q[E.q],
        n = [E.a, E.b, E.c].slice(0, S.r.length),
        t = {};
      let H = 0;
      S.r.forEach(([, m, h], i) => {
        H += n[i] * h;
        for (const [k, v] of Object.entries(m)) t[k] = (t[k] ?? 0) + n[i] * v;
      });
      const ok = Object.keys({ ...t, ...S.obj[1] }).every(k => (t[k] ?? 0) === (S.obj[1][k] ?? 0));
      const L = sg =>
        Object.entries(t)
          .filter(([, v]) => v * sg > 0)
          .map(
            ([k, v]) =>
              `${Math.abs(v) === 1 ? '' : Math.abs(v) === 0.5 ? '½ ' : numero(Math.abs(v), 1) + ' '}${NOM[k]}`,
          )
          .join(' + ');
      return { S, ns: n, H, ok, ec: L(-1) ? `${L(-1)} → ${L(1)}` : 'nada' };
    },
    etiqueta: s => `Suma: ${s.ec}. Entalpía: ${kJ(s.H)}`,
    dibuja(s) {
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('Objetivo', 40, 46, 21, GRIS, 'start') +
        texto(s.S.obj[0], 40, 86, 34, AZUL, 'start') +
        s.S.r
          .map(([t, , h], i) => {
            const n = s.ns[i],
              y = 130 + i * 62;
            return (
              rect(30, y, 900, 52, n ? '#fff' : '#f1f5f9', { trazo: n ? NARANJA : '#cbd5e1', r: 6 }) +
              texto(n < 0 ? `−${-n}` : n, 66, y + 36, 28, n ? NARANJA : GRIS) +
              texto('×', 100, y + 35, 24, GRIS) +
              texto(t, 130, y + 35, 25, n ? TINTA : GRIS, 'start') +
              texto(kJ(h), 760, y + 35, 22, GRIS, 'end') +
              texto(n ? kJ(n * h) : '—', 916, y + 35, 22, n * h < 0 ? AZUL : n ? ROJO : GRIS, 'end')
            );
          })
          .join('') +
        segmento(30, 332, 930, 332, TINTA, 4) +
        texto('Suma', 40, 366, 21, GRIS, 'start') +
        texto(s.ec, 40, 404, s.ec.length > 42 ? 23 : 29, s.ok ? VERDE : TINTA, 'start') +
        texto(`ΔH = ${kJ(s.H)}`, 920, 450, 34, s.ok ? VERDE : TINTA, 'end') +
        (s.ok ? texto('Coincide con el objetivo', 40, 450, 25, VERDE, 'start') : '')
      );
    },
    nota: 'Un número negativo da la vuelta a la reacción. Datos a 25 °C, por mol de reacción. El C es grafito y el agua, líquida.',
    dice: s => (s.ok ? 'Conseguido.' : 'Lo que no sale en el objetivo tiene que anularse.'),
    panel: s => ({
      cifra: ['ΔH', kJ(s.H)],
      texto: s.H < 0 ? 'Exotérmica: desprende calor.' : s.H > 0 ? 'Endotérmica: absorbe calor.' : '',
    }),
    misiones: [
      [
        'Calcula la entalpía de formación del monóxido de carbono.',
        'El CO está a la izquierda en la segunda: hay que darle la vuelta.',
        '−393,5 + 283 = −110,5 kJ.',
        s => s.q === 0 && s.ok,
      ],
      [
        'Calcula la del metano.',
        'Necesitas el metano a la derecha y dos H₂ a la izquierda.',
        '−74,8 kJ por mol.',
        s => s.q === 1 && s.ok,
      ],
      ['Calcula la del etanol.', 'Dos carbonos y tres hidrógenos.', '−277,6 kJ por mol.', s => s.q === 2 && s.ok],
      [
        'En el primero, consigue una reacción endotérmica que rompa el CO₂ en CO y oxígeno.',
        'Da la vuelta solo a la segunda.',
        'CO₂ → CO + ½ O₂ absorbe 283 kJ.',
        s => s.q === 0 && s.a === 0 && s.b === -1,
      ],
    ],
  },
};
