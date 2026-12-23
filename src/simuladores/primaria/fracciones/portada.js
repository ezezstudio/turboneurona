export function portada(ctx, w, h) {
  ctx.fillStyle = '#fbe9cf';
  ctx.fillRect(0, 0, w, h);
  const pizza = (x, y, r, n, d) => {
    ctx.fillStyle = '#d9a259';
    ctx.beginPath();
    ctx.arc(x, y, r * 1.05, 0, 7);
    ctx.fill();
    for (let i = 0; i < d; i++) {
      const a = (i / d) * 2 * Math.PI - Math.PI / 2;
      ctx.fillStyle = i < n ? '#e2553d' : '#fffaf2';
      ctx.strokeStyle = '#7a4a1e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.arc(x, y, r, a, a + (2 * Math.PI) / d);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  };
  pizza(w * 0.25, h * 0.5, h * 0.33, 1, 2);
  pizza(w * 0.75, h * 0.5, h * 0.33, 4, 8);
  ctx.fillStyle = '#5b3513';
  ctx.font = `700 ${h * 0.22}px Andika, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('=', w / 2, h / 2);
}
