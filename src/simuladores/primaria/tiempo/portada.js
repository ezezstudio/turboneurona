export function portada(ctx, w, h) {
  ctx.fillStyle = '#efe2cb';
  ctx.fillRect(0, 0, w, h);
  /* Bisonte al estilo de las cuevas, y debajo las etapas */
  ctx.save();
  ctx.translate(w * 0.5, h * 0.4);
  ctx.scale(h / 230, h / 230);
  ctx.fillStyle = '#9c3f1d';
  ctx.strokeStyle = '#2c1a10';
  ctx.lineWidth = 5;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(82, -10);
  ctx.bezierCurveTo(70, -42, 20, -38, -8, -56);
  ctx.bezierCurveTo(-34, -72, -58, -56, -66, -34);
  ctx.bezierCurveTo(-88, -30, -104, -8, -98, 12);
  ctx.bezierCurveTo(-94, 24, -80, 22, -72, 12);
  ctx.bezierCurveTo(-62, 34, -46, 36, -40, 34);
  ctx.lineTo(-44, 62);
  ctx.lineTo(-32, 62);
  ctx.lineTo(-24, 34);
  ctx.bezierCurveTo(4, 40, 30, 34, 46, 26);
  ctx.lineTo(52, 60);
  ctx.lineTo(64, 60);
  ctx.lineTo(66, 24);
  ctx.bezierCurveTo(80, 18, 86, 4, 82, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-76, -32);
  ctx.quadraticCurveTo(-92, -44, -84, -56);
  ctx.moveTo(80, -12);
  ctx.quadraticCurveTo(98, 0, 92, 24);
  ctx.stroke();
  ctx.fillStyle = '#2c1a10';
  ctx.beginPath();
  ctx.arc(-84, -8, 3.5, 0, 7);
  ctx.fill();
  ctx.restore();
  let x = 0;
  for (const [a, c] of [
    [0.4, '#8a5a2b'],
    [0.24, '#b4232a'],
    [0.15, '#4d6b1f'],
    [0.11, '#6b3fa0'],
    [0.1, '#0369a1'],
  ]) {
    ctx.fillStyle = c;
    ctx.fillRect(x * w, h * 0.86, a * w - 2, h * 0.14);
    x += a;
  }
}
