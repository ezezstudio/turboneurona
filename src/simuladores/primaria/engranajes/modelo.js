export const DIENTES = [8, 12, 16, 24, 32].map(n => ({ id: n, nombre: String(n) }));
export const M = 4.4,
  radio = z => z * M;
/* Contorno de una rueda con un diente centrado en el ángulo 0 */
export function rueda(z) {
  const p = [],
    r = radio(z);
  for (let i = 0; i < z; i++)
    for (const [f, q] of [
      [-0.3, r - 10],
      [-0.14, r + 8],
      [0.14, r + 8],
      [0.3, r - 10],
    ]) {
      const t = ((i + f) * 2 * Math.PI) / z;
      p.push(`${(q * Math.cos(t)).toFixed(1)} ${(q * Math.sin(t)).toFixed(1)}`);
    }
  return `M${p.join('L')}z`;
}
/* Ángulo de una rueda para que encaje con la de su izquierda */
export const encaja = (antes, z0, z) => Math.PI + Math.PI / z - (antes * z0) / z;
