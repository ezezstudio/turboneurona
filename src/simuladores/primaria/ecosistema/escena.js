import { rotulo } from '../../../motor/lienzo.js';

const azar = (i, k) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function conejo(ctx, x, y, l, lado, salto) {
  ctx.save();
  ctx.translate(x, y - salto);
  ctx.scale(lado * l, l);
  /* Patas negras: se estiran al saltar */
  const e = salto * 0.5;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const [px, f] of [
    [-5, -1],
    [-2.5, -1],
    [3, 1],
    [5.5, 1],
  ]) {
    ctx.moveTo(px, -3);
    ctx.lineTo(px + f * e, 2.5);
  }
  ctx.moveTo(-5 - e, 2.5);
  ctx.lineTo(-2 - e, 2.5);
  ctx.stroke();
  ctx.fillStyle = '#8d6f57';
  ctx.beginPath();
  ctx.ellipse(0, -5, 7, 5, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(7, -9, 3.6, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(5, -15, 1.4, 4.6, -0.2, 0, 7);
  ctx.ellipse(8, -15, 1.4, 4.6, 0.1, 0, 7);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-7, -6, 2.3, 0, 7);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(8.3, -9.6, 0.8, 0, 7);
  ctx.fill();
  ctx.restore();
}
function zorro(ctx, x, y, l, lado, paso) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(lado * l, l);
  ctx.strokeStyle = '#5a2a12';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const [px, f] of [
    [-8, 1],
    [-5, -1],
    [6, -1],
    [9, 1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(px, -7);
    ctx.lineTo(px + Math.sin(paso) * 3 * f, 0);
    ctx.stroke();
  }
  ctx.fillStyle = '#d5642a';
  ctx.beginPath();
  ctx.ellipse(-18, -12, 9, 3.6, 0.35, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -10, 12, 5.4, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -18);
  ctx.lineTo(10, -24);
  ctx.lineTo(14, -20);
  ctx.lineTo(18, -24);
  ctx.lineTo(18, -16);
  ctx.lineTo(24, -13);
  ctx.lineTo(14, -10);
  ctx.lineTo(8, -12);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-25.5, -14.6, 3, 0, 7);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(16.5, -16, 1, 0, 7);
  ctx.fill();
  ctx.restore();
}
function mata(ctx, x, y, l, verde) {
  ctx.strokeStyle = verde;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const d of [-5, -2, 1, 4]) {
    ctx.moveTo(x + d * 0.4 * l, y);
    ctx.quadraticCurveTo(x + d * 0.5 * l, y - 6 * l, x + d * l, y - 10 * l);
  }
  ctx.stroke();
}

/* Cada conejo y cada zorro del dibujo es uno de verdad; cada mata son 4 plantas */
export function prado(ctx, w, h, P, lluvia, t) {
  const suelo = h * 0.3,
    seco = Math.max(0, Math.min(1, 1 - lluvia / 100));
  const cielo = ctx.createLinearGradient(0, 0, 0, suelo);
  cielo.addColorStop(0, '#79b8e6');
  cielo.addColorStop(1, '#d8ecf7');
  ctx.fillStyle = cielo;
  ctx.fillRect(0, 0, w, suelo + 1);
  ctx.fillStyle = '#7ea27a';
  ctx.beginPath();
  ctx.moveTo(0, suelo);
  for (let i = 0; i <= 40; i++)
    ctx.lineTo((i / 40) * w, suelo - h * (0.05 + 0.04 * Math.sin(i * 0.5) + 0.03 * Math.sin(i * 0.23 + 2)));
  ctx.lineTo(w, suelo);
  ctx.fill();
  const m = (a, b) => Math.round(a + (b - a) * seco);
  ctx.fillStyle = `rgb(${m(158, 206)},${m(190, 180)},${m(104, 118)})`;
  ctx.fillRect(0, suelo, w, h - suelo);
  const cosas = [],
    fondoY = y => suelo + 14 + y * (h - suelo - 22);
  const verde = `rgb(${m(62, 138)},${m(122, 122)},${m(48, 58)})`;
  for (let i = 0; i < Math.round(P.plantas / 4); i++) {
    const y = fondoY(azar(i, 2));
    cosas.push([y, () => mata(ctx, azar(i, 1) * w, y, 0.7 + (y / h) * 0.5, verde)]);
  }
  const pasea = (i, k, v) => {
    const a = azar(i, k) * w + t * v * (0.5 + azar(i, k + 1)),
      largo = 2 * w,
      q = ((a % largo) + largo) % largo;
    return q < w ? [q, 1] : [2 * w - q, -1];
  };
  for (let i = 0; i < Math.round(P.conejos); i++) {
    const y = fondoY(azar(i, 5)),
      [x, lado] = pasea(i, 6, 16);
    cosas.push([y, () => conejo(ctx, x, y, 0.8 + (y / h) * 0.5, lado, Math.abs(Math.sin(t * 3 + i)) * 5)]);
  }
  for (let i = 0; i < Math.round(P.zorros); i++) {
    const y = fondoY(azar(i, 9)),
      [x, lado] = pasea(i, 10, 26);
    cosas.push([y, () => zorro(ctx, x, y, 0.95 + (y / h) * 0.6, lado, t * 7 + i)]);
  }
  cosas.sort((a, b) => a[0] - b[0]).forEach(c => c[1]());
  if (seco > 0.4) rotulo(ctx, 'Sequía', w - 16, 20, { tam: 15, alinea: 'right' });
}
export const portada = (ctx, w, h) => prado(ctx, w, h, { plantas: 460, conejos: 9, zorros: 3 }, 100, 3);
