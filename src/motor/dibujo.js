/* Imágenes de la portada: se dibujan en una hoja de 160 × 90 que llena el hueco. */
import { FUENTE } from './lienzo.js';

export const lamina = (color, dibuja) => (ctx, w, h) => {
  ctx.save();
  ctx.fillStyle = color; ctx.fillRect(0, 0, w, h);
  const k = Math.max(w / 160, h / 90);
  ctx.translate((w - 160 * k) / 2, (h - 90 * k) / 2); ctx.scale(k, k);
  ctx.lineJoin = ctx.lineCap = 'round';
  const acaba = (relleno, trazo, g) => {
    if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
    if (trazo) { ctx.strokeStyle = trazo; ctx.lineWidth = g; ctx.stroke(); }
  };
  dibuja({
    ctx,
    caja(x, y, a, b, relleno, { trazo, g = 1.5, r = 0 } = {}) { ctx.beginPath(); ctx.roundRect(x, y, a, b, r); acaba(relleno, trazo, g); },
    circulo(x, y, r, relleno, { trazo, g = 1.5 } = {}) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); acaba(relleno, trazo, g); },
    linea(puntos, trazo, g = 1.5, relleno) { ctx.beginPath(); puntos.forEach(([x, y]) => ctx.lineTo(x, y)); acaba(relleno, trazo, g); },
    figura(puntos, relleno, trazo, g = 1.5) { ctx.beginPath(); puntos.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); acaba(relleno, trazo, g); },
    traza(d, relleno, trazo, g = 1.5) { const p = new Path2D(d); if (relleno) { ctx.fillStyle = relleno; ctx.fill(p); } if (trazo) { ctx.strokeStyle = trazo; ctx.lineWidth = g; ctx.stroke(p); } },
    texto(t, x, y, tam = 14, color = '#1e293b', alinea = 'center') { ctx.font = `700 ${tam}px ${FUENTE}`; ctx.textAlign = alinea; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(t, x, y); },
  });
  ctx.restore();
};
