import { TINTA, VERDE, ROJO, NARANJA, rect, circ, poli, linea, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const ran = M => {
  const A = M.map(f => [...f]),
    n = A[0].length;
  let r = 0;
  for (let c = 0; c < n && r < 3; c++) {
    let p = -1;
    for (let i = r; i < 3; i++) if (Math.abs(A[i][c]) > 1e-9 && (p < 0 || Math.abs(A[i][c]) > Math.abs(A[p][c]))) p = i;
    if (p < 0) continue;
    [A[r], A[p]] = [A[p], A[r]];
    for (let i = r + 1; i < 3; i++) {
      const q = A[i][c] / A[r][c];
      for (let j = c; j < n; j++) A[i][j] -= q * A[r][j];
    }
    r++;
  }
  return r;
};
const SIS = {
  uno: [
    (m, n) => [
      [1, 1, 1, 3],
      [1, -1, 1, 1],
      [1, 1, m, n],
    ],
    ['x + y + z = 3', 'x − y + z = 1', 'x + y + m·z = n'],
  ],
  dos: [
    (m, n) => [
      [m, 1, 1, 1],
      [1, m, 1, 1],
      [1, 1, m, n],
    ],
    ['m·x + y + z = 1', 'x + m·y + z = 1', 'x + y + m·z = n'],
  ],
};

export default {
  titulo: 'Sistemas de tres ecuaciones',
  curso: '2.º',
  texto: 'Cambia los parámetros y discute el sistema con sus rangos.',
  cursos: {
    2: [
      'Cada ecuación con tres incógnitas es un plano. Resolver el sistema es buscar los puntos comunes a los tres.',
      'El teorema de Rouché-Frobenius compara dos rangos: el de la matriz de coeficientes, A, y el de la ampliada, A*. Si son distintos, el sistema es incompatible. Si son iguales y valen 3, tiene una solución. Si son iguales y menores que 3, infinitas.',
      'Discutir un sistema es ver qué pasa según el parámetro. Se empieza por el determinante de A: donde no es 0, hay una sola solución.',
    ],
    mas2: [
      ['Cramer', 'Si |A| ≠ 0, cada incógnita es un cociente de determinantes: x = |Aₓ| : |A|.'],
      [
        'Tres planos y una hoja',
        'Tres planos que comparten una recta son como las hojas de un libro abierto. Si se cortan de dos en dos en rectas paralelas, forman una tienda de campaña: no hay solución.',
      ],
    ],
  },
  lab: {
    pestana: 'El sistema',
    inicio: { q: 'uno', m: 2, n: 3 },
    muestra: { m: 3, n: 4 },
    titular: {
      id: 'q',
      nombre: 'Sistema',
      opciones: [
        ['uno', 'Primero'],
        ['dos', 'Segundo'],
      ],
    },
    mandos: [
      ['m', 'Parámetro m', -4, 4, 1, ''],
      ['n', 'Parámetro n', -4, 6, 1, ''],
    ],
    calcula(E) {
      const M = SIS[E.q][0](E.m, E.n),
        A = M.map(f => f.slice(0, 3)),
        d = B =>
          B[0][0] * (B[1][1] * B[2][2] - B[1][2] * B[2][1]) -
          B[0][1] * (B[1][0] * B[2][2] - B[1][2] * B[2][0]) +
          B[0][2] * (B[1][0] * B[2][1] - B[1][1] * B[2][0]),
        D = d(A),
        r = ran(A),
        ra = ran(M);
      return {
        M,
        D,
        rA: r,
        rB: ra,
        tipo: r < ra ? 'Incompatible' : r === 3 ? 'Compatible determinado' : 'Compatible indeterminado',
        sol:
          r === 3 ? [0, 1, 2].map(j => d(M.map(f => f.slice(0, 3).map((v, k) => (k === j ? f[3] : v)))) / D + 0) : null,
      };
    },
    etiqueta: s => `Sistema ${s.tipo.toLowerCase()}`,
    dibuja(s) {
      const L = 4,
        pr = ([x, y, z]) => [250 + (x - y) * 36, 262 + (x + y) * 18 - z * 34],
        C = ['#38bdf8', '#fb923c', '#4ade80'];
      const pol = ([a, b, c, d]) => {
        const p = [];
        for (const [i, j, k] of [
          [0, 1, 2],
          [1, 0, 2],
          [2, 0, 1],
        ])
          for (const u of [-L, L])
            for (const v of [-L, L]) {
              const n = [a, b, c];
              if (Math.abs(n[i]) < 1e-9) continue;
              const w = (d - n[j] * u - n[k] * v) / n[i];
              if (w >= -L && w <= L) {
                const q = [];
                q[i] = w;
                q[j] = u;
                q[k] = v;
                p.push(q);
              }
            }
        if (p.length < 3) return '';
        const P = p.map(pr),
          m = [P.reduce((t, q) => t + q[0], 0) / P.length, P.reduce((t, q) => t + q[1], 0) / P.length];
        return P.sort((q, w) => Math.atan2(q[1] - m[1], q[0] - m[0]) - Math.atan2(w[1] - m[1], w[0] - m[0]));
      };
      const ar = [
        [-L, -L],
        [L, -L],
        [L, L],
        [-L, L],
      ];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        [-L, L]
          .map(z =>
            poli(
              ar.map(([x, y]) => pr([x, y, z])),
              'none',
              { trazo: '#cbd5e1' },
            ),
          )
          .join('') +
        ar.map(([x, y]) => linea([pr([x, y, -L]), pr([x, y, L])], '#cbd5e1', 2)).join('') +
        s.M.map((f, i) => {
          const p = pol(f);
          return p ? poli(p, C[i], { op: 0.5, trazo: ['#0369a1', '#c2410c', '#15803d'][i] }) : '';
        }).join('') +
        (s.sol && s.sol.every(v => Math.abs(v) <= L) ? circ(...pr(s.sol), 10, ROJO, { trazo: '#fff', g: 3 }) : '') +
        SIS[s.q][1]
          .map((t, i) =>
            texto(
              t
                .replace('m·', s.m === 1 ? '' : s.m === -1 ? '−' : `${numero(s.m, 0)}·`)
                .replace(/\+ −/g, '− ')
                .replace('n', numero(s.n, 0)),
              560,
              80 + i * 46,
              28,
              ['#0369a1', '#c2410c', '#15803d'][i],
              'start',
            ),
          )
          .join('') +
        texto(`|A| = ${numero(s.D, 0)}`, 560, 250, 26, TINTA, 'start') +
        texto(`rango A = ${s.rA}     rango A* = ${s.rB}`, 560, 292, 25, TINTA, 'start') +
        texto(s.tipo, 560, 352, 29, s.sol ? VERDE : s.tipo[0] === 'I' ? ROJO : NARANJA, 'start') +
        (s.sol
          ? texto(
              `x = ${numero(s.sol[0], 2)}   y = ${numero(s.sol[1], 2)}   z = ${numero(s.sol[2], 2)}`,
              560,
              404,
              24,
              TINTA,
              'start',
            )
          : '')
      );
    },
    nota: 'Se ve la parte de cada plano que cae dentro del cubo. El punto rojo, si cabe en él, es la solución.',
    panel: s => ({
      lema: s.tipo,
      datos: [
        ['Determinante', numero(s.D, 0)],
        ['Rango de A', s.rA],
        ['Rango de A*', s.rB],
        ['Grados de libertad', s.tipo.includes('indet') ? 3 - s.rA : '—'],
      ],
    }),
    misiones: [
      [
        'En el primer sistema, encuentra un valor de m que anule el determinante y haz que no haya solución.',
        'Compara la primera ecuación con la tercera.',
        'Con m = 1 dicen «suma 3» y «suma n»: si n no es 3, se contradicen.',
        s => s.q === 'uno' && s.tipo === 'Incompatible',
      ],
      [
        'Con ese mismo m, consigue infinitas soluciones.',
        'Haz que la tercera ecuación repita la primera.',
        'n = 3: los rangos son 2 y 2. Los planos comparten una recta.',
        s => s.q === 'uno' && s.tipo.includes('indet'),
      ],
      [
        'En el segundo, encuentra el m con el que las tres ecuaciones tienen los mismos coeficientes, y que haya infinitas soluciones.',
        'Todos los coeficientes iguales a 1.',
        'm = 1 y n = 1: rango 1, los tres planos son el mismo. Dos grados de libertad.',
        s => s.q === 'dos' && s.rA === 1 && s.rB === 1,
      ],
      [
        'En el segundo, encuentra el otro valor de m que anula el determinante y un n con el que haya solución.',
        '|A| = (m − 1)²(m + 2).',
        'm = −2. Al sumar las tres ecuaciones sale 0 = 2 + n: n tiene que ser −2.',
        s => s.q === 'dos' && s.m === -2 && s.tipo.includes('indet'),
      ],
    ],
  },
};
