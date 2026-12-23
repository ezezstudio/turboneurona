/* Tablero de 9 × 5 casillas. e: espejos [columna, fila, forma]; m: muros; d: diana. La luz entra por la izquierda en la fila f. */
export const NIVELES = [
  { f: 3, e: [[5, 3, '\\']], m: [], d: [5, 0] },
  {
    f: 4,
    e: [
      [3, 4, '\\'],
      [3, 1, '\\'],
    ],
    m: [
      [5, 4],
      [5, 3],
    ],
    d: [8, 1],
  },
  {
    f: 0,
    e: [
      [6, 0, '/'],
      [6, 3, '\\'],
      [2, 3, '/'],
    ],
    m: [
      [4, 1],
      [3, 1],
      [8, 2],
    ],
    d: [2, 1],
  },
];
export function rayo(n, espejos) {
  let [x, y, dx, dy] = [0, n.f, 1, 0];
  const puntos = [[-0.5, n.f]];
  for (let i = 0; i < 60; i++) {
    if (x < 0 || x > 8 || y < 0 || y > 4) {
      puntos.push([x - dx * 0.5, y - dy * 0.5]);
      return { puntos, da: false };
    }
    if (n.m.some(m => m[0] === x && m[1] === y)) {
      puntos.push([x - dx * 0.5, y - dy * 0.5]);
      return { puntos, da: false };
    }
    if (n.d[0] === x && n.d[1] === y) {
      puntos.push([x, y]);
      return { puntos, da: true };
    }
    const e = espejos.find(e => e[0] === x && e[1] === y);
    if (e) {
      puntos.push([x, y]);
      [dx, dy] = e[2] === '/' ? [-dy, -dx] : [dy, dx];
    }
    x += dx;
    y += dy;
  }
  return { puntos, da: false };
}
export const MEDIOS = [
  { id: 'agua', nombre: 'Agua', n: 1.33, color: '#5aa9dd' },
  { id: 'vidrio', nombre: 'Vidrio', n: 1.5, color: '#9fd3cf' },
  { id: 'diamante', nombre: 'Diamante', n: 2.42, color: '#c3cdf0' },
];
export const refracta = (grados, n) => (Math.asin(Math.sin((grados * Math.PI) / 180) / n) * 180) / Math.PI;
