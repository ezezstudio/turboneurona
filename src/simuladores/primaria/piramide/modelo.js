/* 20 grupos de edad de 5 años, en miles de personas. Es un país inventado. */
export const GRUPOS = Array.from({ length: 20 }, (_, i) => (i === 19 ? '95 o más' : `${i * 5}-${i * 5 + 4}`));
export const INICIOS = [
  {
    id: 'joven',
    nombre: 'País joven',
    g: [100, 88, 78, 69, 61, 53, 46, 40, 34, 29, 24, 20, 16, 12, 8, 5, 3, 1, 0.4, 0.1],
    hijos: 4.5,
    vida: 62,
  },
  {
    id: 'maduro',
    nombre: 'País envejecido',
    g: [38, 43, 49, 52, 51, 53, 56, 63, 74, 80, 78, 72, 64, 55, 48, 38, 29, 18, 8, 2],
    hijos: 1.2,
    vida: 83,
  },
];
/* Parte de cada grupo que llega viva al siguiente */
export function pasa(i, vida) {
  const edad = i * 5 + 2.5;
  return Math.max(
    0,
    1 - Math.min(1, (i ? 0 : Math.max(0, 80 - vida) * 0.0035) + 0.0015 + Math.exp((edad - vida - 6) / 9.5) * 0.42),
  );
}
export function avanza(p, { hijos, vida, migra }) {
  const n = { h: [], m: [] };
  for (const s of ['h', 'm'])
    for (let i = 0; i < 20; i++)
      n[s][i] = i
        ? p[s][i - 1] * pasa(i - 1, vida) +
          (i === 19 ? p[s][19] * pasa(19, vida) : 0) +
          (i >= 4 && i <= 7 ? migra / 8 : 0)
        : 0;
  for (const s of ['h', 'm']) for (let i = 0; i < 20; i++) n[s][i] = Math.max(0, n[s][i]);
  const madres = p.m.slice(3, 10).reduce((a, b) => a + b, 0),
    nacen = (madres * hijos) / 7;
  n.h[0] = nacen * 0.513;
  n.m[0] = nacen * 0.487;
  return n;
}
export const inicia = q => ({
  h: q.g.map((v, i) => (v / 2) * (i < 12 ? 1.02 : 1 - (i - 11) * 0.06)),
  m: q.g.map((v, i) => (v / 2) * (i < 12 ? 0.98 : 1 + (i - 11) * 0.05)),
});
export function mide(p) {
  const t = p.h.map((v, i) => v + p.m[i]),
    s = (a, b) => t.slice(a, b).reduce((x, y) => x + y, 0),
    total = s(0, 20);
  return {
    total,
    ninos: (100 * s(0, 3)) / total,
    adultos: (100 * s(3, 13)) / total,
    mayores: (100 * s(13, 20)) / total,
  };
}
