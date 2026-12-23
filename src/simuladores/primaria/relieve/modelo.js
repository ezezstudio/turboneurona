export const NX = 41,
  NY = 27,
  PASO = 100; /* rejilla y metros entre curvas */
export function sube(z, cx, cy, k) {
  /* sube (k > 0) o baja (k < 0) el terreno alrededor de un punto */
  return z.map((v, i) => {
    const x = i % NX,
      y = Math.floor(i / NX),
      d = (x - cx) ** 2 + (y - cy) ** 2;
    return d > 60 ? v : Math.max(0, Math.min(1000, v + k * Math.exp(-d / 12)));
  });
}
const monte = (z, [cx, cy, h, a, b = a]) =>
  z.map((v, i) => {
    const x = i % NX,
      y = Math.floor(i / NX);
    return Math.min(1000, v + h * Math.exp(-(((x - cx) / a) ** 2) - ((y - cy) / b) ** 2));
  });
const llano = () => Array(NX * NY).fill(20);
export const EJEMPLOS = {
  llano: llano(),
  monte: monte(llano(), [20, 13, 780, 8, 6]),
  valle: [
    [8, 13, 640, 8, 12],
    [32, 13, 700, 8, 12],
  ].reduce(monte, llano()),
  pared: llano().map((v, i) => {
    const x = i % NX,
      y = Math.floor(i / NX);
    return (
      20 + 800 * Math.exp(-(((y - 13) / 9) ** 2)) * (x < 15 ? Math.max(0, x - 11) / 4 : Math.max(0, 1 - (x - 15) / 24))
    );
  }),
};
export const altura = (z, x, y) => {
  const i = Math.max(0, Math.min(NX - 2, Math.floor(x))),
    j = Math.max(0, Math.min(NY - 2, Math.floor(y))),
    a = x - i,
    b = y - j,
    k = j * NX + i;
  return z[k] * (1 - a) * (1 - b) + z[k + 1] * a * (1 - b) + z[k + NX] * (1 - a) * b + z[k + NX + 1] * a * b;
};
/* Trozos de la curva de nivel n (marching squares) */
export function curva(z, n) {
  const s = [];
  for (let j = 0; j < NY - 1; j++)
    for (let i = 0; i < NX - 1; i++) {
      const k = j * NX + i,
        a = z[k],
        b = z[k + 1],
        c = z[k + NX + 1],
        d = z[k + NX],
        p = [];
      if (a > n !== b > n) p.push([i + (n - a) / (b - a), j]);
      if (b > n !== c > n) p.push([i + 1, j + (n - b) / (c - b)]);
      if (d > n !== c > n) p.push([i + (n - d) / (c - d), j + 1]);
      if (a > n !== d > n) p.push([i, j + (n - a) / (d - a)]);
      for (let m = 0; m + 1 < p.length; m += 2) s.push([p[m], p[m + 1]]);
    }
  return s;
}
const TONOS = [
  [127, 178, 104],
  [178, 202, 122],
  [222, 214, 140],
  [224, 184, 104],
  [201, 143, 78],
  [168, 108, 56],
  [140, 86, 48],
];
export const color = v => {
  const t = Math.min(5.999, v / 150),
    i = Math.floor(t),
    f = t - i;
  return TONOS[i].map((c, k) => Math.round(c + (TONOS[i + 1][k] - c) * f));
};
