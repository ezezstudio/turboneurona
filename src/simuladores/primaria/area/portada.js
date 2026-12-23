export function portada(ctx, w, h) {
  ctx.fillStyle = '#f4f8fc';
  ctx.fillRect(0, 0, w, h);
  const c = h / 8;
  ctx.strokeStyle = '#cfdbe8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = c / 2; x < w; x += c) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y < h; y += c) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
  const caja = (x, y, a, b) => {
    ctx.fillStyle = '#ffd97a';
    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = c * 0.16;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.rect((x + 0.5) * c, y * c, a * c, b * c);
    ctx.fill();
    ctx.stroke();
  };
  caja(1, 2, 4, 3);
  caja(6, 1, 2, 6);
  caja(9, 3, 4, 3);
}
