/* t: temperaturas de inicio, fusión, ebullición y final. El recorrido completo dura lo mismo en todas. */
export const SUSTANCIAS = [
  {
    id: 'agua',
    nombre: 'Agua',
    t: [-40, 0, 100, 140],
    color: '#2f7fd1',
    estados: ['Hielo', 'Agua líquida', 'Vapor de agua'],
  },
  {
    id: 'hierro',
    nombre: 'Hierro',
    t: [1000, 1538, 2862, 3300],
    color: '#6b7280',
    estados: ['Hierro sólido', 'Hierro líquido', 'Hierro en gas'],
  },
  {
    id: 'oxigeno',
    nombre: 'Oxígeno',
    t: [-240, -218, -183, -140],
    color: '#c2413b',
    estados: ['Oxígeno sólido', 'Oxígeno líquido', 'Oxígeno en gas'],
  },
];
/* Segundos de fuego: calentar el sólido, fundir, calentar el líquido, hervir, calentar el gas */
export const TRAMOS = [4, 4, 6, 6, 3],
  CORTES = TRAMOS.reduce((a, d) => [...a, a.at(-1) + d], [0]),
  FIN = CORTES.at(-1);
export function situa(q, s) {
  const k = Math.max(0, CORTES.findIndex((c, i) => i && q <= c) - 1),
    f = (q - CORTES[k]) / TRAMOS[k],
    [a, b, c, d] = s.t;
  return {
    k,
    f,
    temp: [a + (b - a) * f, b, b + (c - b) * f, c, c + (d - c) * f][k],
    solido: k === 0 ? 1 : k === 1 ? 1 - f : 0,
    gas: k === 4 ? 1 : k === 3 ? f : 0,
  };
}
