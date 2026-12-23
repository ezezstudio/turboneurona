import { estrellas, pintaEstrellas } from '../../../motor/lienzo.js';
import { pinta, textura } from '../../../motor/globo.js';

const campo = estrellas(110, 4);

export function portadaEstaciones(ctx, w, h) {
  ctx.fillStyle = '#080c18';
  ctx.fillRect(0, 0, w, h);
  pintaEstrellas(ctx, campo, w, h);
  pinta(ctx, w * 0.56, h * 0.72, h * 0.62, textura('tierra'), {
    n: [-0.397, 0.918, 0],
    s: [-1, 0, 0],
    giro: 1.0,
    noche: 0.2,
  });
}
