export function portada(ctx, w, h) {
  ctx.fillStyle = '#1f5b46';
  ctx.fillRect(0, 0, w, h);
  const P = {
    5: [
      [-1, -1],
      [1, -1],
      [0, 0],
      [-1, 1],
      [1, 1],
    ],
    2: [
      [-1, -1],
      [1, 1],
    ],
  };
  const dado = (x, y, l, giro, n) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(giro);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.roundRect(-l / 2 + 6, -l / 2 + 8, l, l, l * 0.17);
    ctx.fill();
    ctx.fillStyle = '#fdfcf8';
    ctx.beginPath();
    ctx.roundRect(-l / 2, -l / 2, l, l, l * 0.17);
    ctx.fill();
    ctx.fillStyle = '#c02f2f';
    for (const [a, b] of P[n]) {
      ctx.beginPath();
      ctx.arc(a * l * 0.26, b * l * 0.26, l * 0.09, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  };
  dado(w * 0.33, h * 0.52, h * 0.46, -0.22, 5);
  dado(w * 0.67, h * 0.48, h * 0.46, 0.3, 2);
}
