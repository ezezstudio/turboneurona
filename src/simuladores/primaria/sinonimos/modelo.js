/* = sinónimos, ≠ antónimos */
const PARES =
  'feliz=contento contento=alegre alegre=divertido alegre≠triste triste=apenado feliz≠apenado divertido≠aburrido aburrido=pesado pesado≠ligero ligero=rápido rápido=veloz veloz≠lento lento=pausado pausado=tranquilo tranquilo=sereno tranquilo≠nervioso nervioso=inquieto inquieto≠quieto quieto=inmóvil ligero=leve leve≠grave grave=serio serio≠divertido grave=importante importante≠insignificante insignificante=diminuto diminuto≠enorme enorme=grande grande≠pequeño pequeño=diminuto importante=grande';
export const LAZOS = PARES.split(' ').map(p => {
  const m = p.match(/^(.+)([=≠])(.+)$/);
  return { a: m[1], b: m[3], tipo: m[2] };
});
export const vecinas = p =>
  LAZOS.filter(l => l.a === p || l.b === p)
    .map(l => ({ p: l.a === p ? l.b : l.a, tipo: l.tipo }))
    .sort((x, y) => (x.tipo < y.tipo ? -1 : 1));
export const RETOS = [
  ['contento', 'triste'],
  ['feliz', 'aburrido'],
  ['rápido', 'nervioso'],
  ['alegre', 'enorme'],
  ['pesado', 'inmóvil'],
];
export function minimo(a, b) {
  const d = { [a]: 0 },
    cola = [a];
  while (cola.length) {
    const p = cola.shift();
    if (p === b) return d[p];
    for (const v of vecinas(p))
      if (!(v.p in d)) {
        d[v.p] = d[p] + 1;
        cola.push(v.p);
      }
  }
  return Infinity;
}
