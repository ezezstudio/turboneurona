export function portada(ctx, w, h) {
  ctx.fillStyle = '#e8eef9';
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const pieza = (t, x, y, a, c) => {
    const b = h * 0.24;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.roundRect(w * x, h * y, w * a, b, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${h * 0.115}px Andika, sans-serif`;
    ctx.fillText(t, w * (x + a / 2), h * y + b / 2);
  };
  pieza('Las', 0.08, 0.2, 0.2, '#7c3aed');
  pieza('abuelas', 0.3, 0.2, 0.36, '#0369a1');
  pieza('cantan', 0.24, 0.54, 0.32, '#c2410c');
  pieza('…', 0.58, 0.54, 0.32, '#a16207');
}
