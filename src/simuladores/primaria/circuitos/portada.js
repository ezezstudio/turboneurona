export function portada(ctx, w, h) {
  ctx.fillStyle = '#17324a';
  ctx.fillRect(0, 0, w, h);
  const x = w / 2,
    y = h * 0.42,
    r = h * 0.2;
  ctx.strokeStyle = '#e07a35';
  ctx.lineWidth = h * 0.03;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.3, y + r * 1.6);
  ctx.lineTo(x - r * 0.3, h * 0.86);
  ctx.lineTo(w * 0.12, h * 0.86);
  ctx.lineTo(w * 0.12, 0);
  ctx.moveTo(x + r * 0.3, y + r * 1.6);
  ctx.lineTo(x + r * 0.3, h * 0.86);
  ctx.lineTo(w * 0.88, h * 0.86);
  ctx.lineTo(w * 0.88, 0);
  ctx.stroke();
  const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 2.4);
  g.addColorStop(0, 'rgba(255,214,80,.75)');
  g.addColorStop(1, 'rgba(255,214,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 3, 0, r * 6, h);
  ctx.fillStyle = '#ffe48a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0.75 * Math.PI, 0.25 * Math.PI);
  ctx.lineTo(x + r * 0.42, y + r * 1.15);
  ctx.lineTo(x - r * 0.42, y + r * 1.15);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = h * 0.014;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.25, y + r * 1.1);
  ctx.lineTo(x - r * 0.4, y);
  ctx.lineTo(x - r * 0.13, y + r * 0.25);
  ctx.lineTo(x, y - r * 0.05);
  ctx.lineTo(x + r * 0.13, y + r * 0.25);
  ctx.lineTo(x + r * 0.4, y);
  ctx.lineTo(x + r * 0.25, y + r * 1.1);
  ctx.stroke();
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(x - r * 0.45, y + r * 1.15, r * 0.9, r * 0.55);
}
