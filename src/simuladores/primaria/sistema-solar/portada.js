import { estrellas, pintaEstrellas } from '../../../motor/lienzo.js';
import { pinta, textura, unitario } from '../../../motor/globo.js';

const campo = estrellas(110, 9);

export function portadaSolar(ctx, w, h) {
  ctx.fillStyle = '#080c18';
  ctx.fillRect(0, 0, w, h);
  pintaEstrellas(ctx, campo, w, h);
  const s = unitario([-0.75, 0.35, 0.5]);
  const bola = (id, x, y, r, n = [0.1, 0.995, 0], giro = 0) =>
    pinta(ctx, w * x, h * y, h * r, textura(id), { n, s, giro });
  bola('jupiter', 0.2, 0.62, 0.52, [0.05, 0.998, 0], 0.6);
  bola('marte', 0.55, 0.3, 0.13, [0.3, 0.95, 0]);
  bola('tierra', 0.7, 0.62, 0.19, [0.4, 0.917, 0], 0.2);
  bola('neptuno', 0.9, 0.24, 0.1);
}
