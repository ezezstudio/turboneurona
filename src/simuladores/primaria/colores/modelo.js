export const LUCES = [
    { id: 0, nombre: 'Rojo' },
    { id: 1, nombre: 'Verde' },
    { id: 2, nombre: 'Azul' },
  ],
  PINTURAS = [
    { id: 0, nombre: 'Cian' },
    { id: 1, nombre: 'Magenta' },
    { id: 2, nombre: 'Amarillo' },
  ];
/* Las luces suman; cada pintura quita la luz de un color */
export const luces = q => q.map(v => Math.round(v * 2.55)),
  pinturas = q => q.map(v => Math.round(255 - v * 2.55));
export function nombra([r, g, b]) {
  const M = Math.max(r, g, b),
    m = Math.min(r, g, b),
    d = M - m;
  if (M < 50) return 'negro';
  if (d < 40) return M > 215 ? 'blanco' : 'gris';
  let h = M === r ? (g - b) / d : M === g ? 2 + (b - r) / d : 4 + (r - g) / d;
  h = (h * 60 + 360) % 360;
  if (h >= 15 && h < 48) return M < 170 ? 'marrón' : 'naranja';
  return h < 15 || h >= 340
    ? 'rojo'
    : h < 72
      ? 'amarillo'
      : h < 160
        ? 'verde'
        : h < 200
          ? 'cian'
          : h < 256
            ? 'azul'
            : h < 286
              ? 'violeta'
              : 'magenta';
}
