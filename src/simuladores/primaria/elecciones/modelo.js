export const LISTAS = [
  { id: 0, nombre: 'Recreo Largo', color: '#2a78d6' },
  { id: 1, nombre: 'Más Libros', color: '#1baf7a' },
  { id: 2, nombre: 'Deporte Ya', color: '#eda100' },
  { id: 3, nombre: 'Huerto Escolar', color: '#4a3aa7' },
];
/* Ley D'Hondt: los escaños van a los cocientes más altos. Si empatan, al que tiene más votos. */
export function dhondt(votos, escanos, barrera) {
  const total = votos.reduce((a, b) => a + b, 0),
    l = [];
  votos.forEach((v, i) => {
    if (v && (100 * v) / total >= barrera) for (let d = 1; d <= escanos; d++) l.push({ i, d, q: v / d, v });
  });
  const gana = l.sort((a, b) => b.q - a.q || b.v - a.v || a.i - b.i).slice(0, escanos),
    s = votos.map(() => 0);
  gana.forEach(g => s[g.i]++);
  return { escanos: s, gana: new Set(gana.map(g => `${g.i}-${g.d}`)) };
}
/* Asientos en semicírculo, ordenados de izquierda a derecha */
export function hemiciclo(n) {
  const f =
    n <= 7
      ? [n]
      : n <= 15
        ? [Math.round(n * 0.6), n - Math.round(n * 0.6)]
        : [Math.round(n * 0.43), Math.round(n * 0.33), n - Math.round(n * 0.43) - Math.round(n * 0.33)];
  return f
    .flatMap((c, k) =>
      Array.from({ length: c }, (_, i) => {
        const a = c === 1 ? Math.PI / 2 : Math.PI - (i * Math.PI) / (c - 1),
          r = 250 - k * 72;
        return { a, x: 330 + r * Math.cos(a), y: 300 - r * Math.sin(a) };
      }),
    )
    .sort((p, q) => q.a - p.a || p.y - q.y);
}
