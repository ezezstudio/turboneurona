export const va = ([x, y], [a, b], t) => [x + (a - x) * t, y + (b - y) * t];
export const txt = l => l.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
export function cruce([a, b], [c, d]) {
  const [x1, y1] = a,
    [x2, y2] = b,
    [x3, y3] = c,
    [x4, y4] = d,
    q = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(q) < 1e-6) return b;
  const m = x1 * y2 - y1 * x2,
    n = x3 * y4 - y3 * x4;
  return [(m * (x3 - x4) - (x1 - x2) * n) / q, (m * (y3 - y4) - (y1 - y2) * n) / q];
}
/* Cajas con una cara de frente: [x, y, ancho, alto] */
export const FRENTES = [
  { id: 'naranja', c: [70, 240, 170, 210], k: ['#f4a261', '#d97f3a', '#fbd3ae'] },
  { id: 'verde', c: [720, 190, 170, 260], k: ['#2a9d8f', '#1f776c', '#8fd6cc'] },
  { id: 'azul', c: [420, 372, 120, 78], k: ['#4c7fd1', '#345da0', '#b4cdf2'] },
];
export function caja1([x, y, w, h], f, t) {
  const p = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    q = p.map(a => va(a, f, t)),
    l = [];
  if (f[1] < y) l.push([2, [p[0], p[1], q[1], q[0]]]);
  if (f[1] > y + h) l.push([1, [p[3], p[2], q[2], q[3]]]);
  if (f[0] < x) l.push([1, [p[0], p[3], q[3], q[0]]]);
  if (f[0] > x + w) l.push([1, [p[1], p[2], q[2], q[1]]]);
  l.push([0, p]);
  return { caras: l, guias: p };
}
/* Cajas de esquina: arista vertical [x, arriba, abajo] y largo de cada lado */
export const ESQUINAS = [
  { id: 'verde', c: [330, 170, 430, 0.3, 0.3], k: ['#2a9d8f', '#1f776c', '#8fd6cc'] },
  { id: 'naranja', c: [650, 330, 470, 0.16, 0.26], k: ['#f4a261', '#d97f3a', '#fbd3ae'] },
];
export function caja2([x, y1, y2, a, b], f, g, t) {
  const A = [x, y1],
    B = [x, y2],
    l1 = va(A, f, a * t),
    l2 = va(B, f, a * t),
    r1 = va(A, g, b * t),
    r2 = va(B, g, b * t),
    l = [];
  if (f[1] < y1) l.push([2, [A, r1, cruce([r1, f], [l1, g]), l1]]);
  if (f[1] > y2) l.push([1, [B, r2, cruce([r2, f], [l2, g]), l2]]);
  l.push([1, [A, B, l2, l1]], [0, [A, B, r2, r1]]);
  return { caras: l, guias: [A, B] };
}
