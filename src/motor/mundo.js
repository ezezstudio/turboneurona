/* Mapa plano de la Tierra para SVG: 1 unidad por grado, x = longitud + 180, y = 90 - latitud. */
import { COSTAS } from './globo.js';
export const TIERRAS = COSTAS.map(p =>
  p.map(a => 'M' + a.map(([x, y]) => `${(x + 180).toFixed(1)} ${(90 - y).toFixed(1)}`).join('L') + 'z').join(''),
).join('');
export const mapaX = lon => lon + 180,
  mapaY = lat => 90 - lat;
/* Dibuja el mapa en la portada de un simulador */
export function pintaMapa(ctx, x, y, ancho, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(ancho / 360, ancho / 360);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(TIERRAS));
  ctx.restore();
}
