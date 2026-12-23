import { TINTA, AZUL, VERDE, ROJO, NARANJA, rect, circ, texto, serie } from '../../../motor/trazos.js';

const RX = {
  agua: { n: 'Agua', r: ['H2', 'O2'], p: ['H2O'] },
  metano: { n: 'Quemar metano', r: ['CH4', 'O2'], p: ['CO2', 'H2O'] },
  amoniaco: { n: 'Amoniaco', r: ['N2', 'H2'], p: ['NH3'] },
  hierro: { n: 'Óxido de hierro', r: ['Fe', 'O2'], p: ['Fe2O3'] },
};
const lee = f => {
  const c = {};
  for (const [, e, n] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) c[e] = (c[e] ?? 0) + (+n || 1);
  return c;
};
const COL = { H: ['#fff', 12], O: [ROJO, 17], C: [TINTA, 18], N: [AZUL, 17], Fe: [NARANJA, 21] },
  bonita = f => f.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const mol = (f, x, y) => {
  const a = Object.entries(lee(f))
    .flatMap(([e, n]) => Array(n).fill(e))
    .sort((p, q) => COL[q][1] - COL[p][1]);
  return a
    .map((e, i) => {
      const q = ((i - 1) / Math.max(1, a.length - 1)) * 2 * Math.PI + 0.5,
        d = i ? 21 : 0;
      return circ(x + d * Math.cos(q), y + d * Math.sin(q), COL[e][1], COL[e][0], { trazo: TINTA, g: 2 });
    })
    .join('');
};
const mcd = l =>
  l.reduce((a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  });

export default {
  titulo: 'Ajustar reacciones',
  curso: '3.º y 4.º',
  texto: 'Pon el mismo número de átomos a los dos lados.',
  cursos: {
    3: [
      'En una reacción química, los átomos no aparecen ni desaparecen: cambian de compañía. Por eso tiene que haber los mismos a los dos lados. Es la ley de Lavoisier.',
      'Se ajusta cambiando los números de delante, los coeficientes. Los números pequeños de las fórmulas no se tocan: si los cambias, es otra sustancia.',
    ],
    4: [
      'Los coeficientes dan la proporción entre moléculas, y también entre moles. 2 H₂ + O₂ → 2 H₂O se lee: dos moles de hidrógeno reaccionan con uno de oxígeno y dan dos de agua.',
      'Se usan los coeficientes enteros más pequeños.',
    ],
    mas3: [
      [
        'Un orden que ayuda',
        'Empieza por el elemento que sale en menos sustancias y deja para el final el oxígeno o el hidrógeno.',
      ],
    ],
    mas4: [
      [
        'Combustión',
        'Un hidrocarburo que se quema con bastante oxígeno da siempre dióxido de carbono y agua. Si falta oxígeno, sale monóxido de carbono, que es venenoso.',
      ],
    ],
  },
  lab: {
    pestana: 'El recuento',
    inicio: { q: 'agua', a: 1, b: 1, c: 1, d: 1 },
    muestra: { q: 'metano', b: 2, d: 2 },
    titular: { id: 'q', nombre: 'Reacción', opciones: Object.entries(RX).map(([k, v]) => [k, v.n]) },
    mandos: [
      ['a', 'Primer reactivo', 1, 6, 1, ''],
      ['b', 'Segundo reactivo', 1, 6, 1, ''],
      ['c', 'Primer producto', 1, 6, 1, ''],
      ['d', 'Segundo producto', 1, 6, 1, '', s => s.q === 'metano'],
    ],
    calcula(E) {
      const x = RX[E.q],
        k = [E.a, E.b, E.c, ...(x.p[1] ? [E.d] : [])],
        suma = (l, i0) =>
          l.reduce((t, f, i) => {
            for (const [e, n] of Object.entries(lee(f))) t[e] = (t[e] ?? 0) + n * k[i + i0];
            return t;
          }, {}),
        I = suma(x.r, 0),
        D = suma(x.p, 2),
        els = Object.keys(I),
        ok = els.every(e => I[e] === D[e]);
      return { x, k, I, D, els, ok, min: ok && mcd(k) === 1 };
    },
    etiqueta: s =>
      `${s.x.r.map((f, i) => `${s.k[i]} ${f}`).join(' más ')} da ${s.x.p.map((f, i) => `${s.k[i + 2]} ${f}`).join(' más ')}`,
    dibuja(s) {
      const lado = (l, i0, x0) =>
        l
          .map((f, i) => {
            const n = s.k[i + i0],
              x = x0 + i * 205;
            return (
              texto(`${n === 1 ? '' : n + ' '}${bonita(f)}`, x + 95, 50, 34) +
              serie(n, j => mol(f, x + 50 + (j % 2) * 88, 115 + Math.floor(j / 2) * 82)) +
              (i ? texto('+', x - 6, 50, 34) : '')
            );
          })
          .join('');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        lado(s.x.r, 0, 25) +
        texto('→', 472, 52, 40) +
        lado(s.x.p, 2, 520) +
        s.els
          .map((e, i) => {
            const y = 366 + i * 38,
              ok = s.I[e] === s.D[e];
            return (
              texto(e, 470, y + 8, 24) +
              serie(s.I[e], j => rect(430 - j * 15, y - 10, 12, 20, COL[e][0], { trazo: TINTA, g: 1.5 })) +
              serie(s.D[e], j => rect(504 + j * 15, y - 10, 12, 20, COL[e][0], { trazo: TINTA, g: 1.5 })) +
              texto(`${s.I[e]} y ${s.D[e]}`, 900, y + 8, 22, ok ? VERDE : ROJO)
            );
          })
          .join('')
      );
    },
    nota: 'Abajo se cuentan los átomos de cada elemento, a la izquierda los de los reactivos y a la derecha los de los productos.',
    dice: s =>
      s.min
        ? 'Ajustada: hay los mismos átomos a los dos lados.'
        : s.ok
          ? 'Está equilibrada, pero se puede dividir todo por un mismo número.'
          : `Falta igualar: ${s.els.filter(e => s.I[e] !== s.D[e]).join(' y ')}.`,
    panel: s => ({
      lema: s.min ? 'Ajustada' : 'Sin ajustar',
      texto: `${s.x.r.map((f, i) => `${s.k[i] === 1 ? '' : s.k[i] + ' '}${bonita(f)}`).join(' + ')} → ${s.x.p.map((f, i) => `${s.k[i + 2] === 1 ? '' : s.k[i + 2] + ' '}${bonita(f)}`).join(' + ')}`,
      datos: s.els.map(e => [`Átomos de ${e}`, `${s.I[e]} y ${s.D[e]}`]),
    }),
    misiones: Object.entries({
      agua: ['Ajusta la formación del agua.', 'El oxígeno viene de dos en dos.', '2 H₂ + O₂ → 2 H₂O.'],
      amoniaco: [
        'Ajusta la del amoniaco.',
        'Empieza por el nitrógeno: a la izquierda hay dos.',
        'N₂ + 3 H₂ → 2 NH₃. Con ella se fabrican abonos para medio mundo.',
      ],
      metano: [
        'Ajusta la combustión del metano, el gas natural.',
        'Primero el carbono, después el hidrógeno y al final el oxígeno.',
        'CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
      ],
      hierro: [
        'Ajusta la oxidación del hierro.',
        'Busca un número de oxígenos que sirva para dos y para tres.',
        '4 Fe + 3 O₂ → 2 Fe₂O₃. Al oxidarse, el hierro pesa más.',
      ],
    }).map(([k, t]) => [...t, s => s.q === k && s.min]),
  },
};
