import { estrellas, pintaEstrellas, rotulo, sol as pintaSol } from '../../../motor/lienzo.js';
import { COSTA, MAR, suelo } from './modelo.js';
const campo = estrellas(60, 12);

function gota(ctx, x, y, r, color, borde) {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.7);
  ctx.quadraticCurveTo(x + r * 1.25, y - r * 0.1, x + r * 0.9, y + r * 0.45);
  ctx.arc(x, y + r * 0.35, r * 0.92, 0.1, Math.PI - 0.1);
  ctx.quadraticCurveTo(x - r * 1.25, y - r * 0.1, x, y - r * 1.7);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  if (borde) {
    ctx.strokeStyle = borde;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
function copo(ctx, x, y, r) {
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3,
      c = Math.cos(a) * r,
      s = Math.sin(a) * r;
    ctx.moveTo(x - c, y - s);
    ctx.lineTo(x + c, y + s);
  }
  ctx.stroke();
}

export function paisaje(ctx, w, h, gotas, { sol, temperatura }, seguida, nombres = true) {
  const luz = sol / 100,
    m = (a, b) => Math.round(a + (b - a) * luz);
  const c = ctx.createLinearGradient(0, 0, 0, h * MAR);
  c.addColorStop(0, `rgb(${m(30, 92)},${m(42, 164)},${m(78, 222)})`);
  c.addColorStop(1, `rgb(${m(92, 208)},${m(108, 232)},${m(140, 246)})`);
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, w, h);
  if (luz < 0.15) pintaEstrellas(ctx, campo, w, h * 0.5, 0.7);
  if (luz > 0.02) pintaSol(ctx, w * 0.09, h * 0.14, h * (0.03 + 0.035 * luz), h * 0.16 * luz + 2);

  /* Montaña y corte del terreno */
  const perfil = d => {
    ctx.beginPath();
    ctx.moveTo(w * COSTA, h);
    for (let i = 0; i <= 80; i++) {
      const x = COSTA + ((1 - COSTA) * i) / 80;
      ctx.lineTo(x * w, (suelo(x) + d) * h);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
  };
  perfil(0);
  ctx.fillStyle = '#6f9a58';
  ctx.fill();
  perfil(0.035);
  ctx.fillStyle = '#a07a54';
  ctx.fill();
  perfil(0.06);
  ctx.fillStyle = '#c0a07a';
  ctx.fill();
  perfil(0.14);
  ctx.fillStyle = '#8a7362';
  ctx.fill();
  const nieve = gotas.filter(g => g.e === 'nieve').length;
  if (nieve) {
    const ancho = Math.min(0.2, 0.05 + nieve * 0.007),
      x0 = COSTA + (1 - COSTA) * 0.68;
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const x = x0 - ancho + (2 * ancho * i) / 30;
      ctx.lineTo(x * w, suelo(x) * h - 3);
    }
    for (let i = 30; i >= 0; i--) {
      const x = x0 - ancho + (2 * ancho * i) / 30;
      ctx.lineTo(x * w, (suelo(x) + 0.03 + 0.012 * Math.sin(i * 1.9)) * h);
    }
    ctx.closePath();
    ctx.fillStyle = '#fff';
    ctx.fill();
  }
  if (gotas.some(g => g.e === 'rio')) {
    ctx.strokeStyle = '#3f8fd0';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = COSTA + (0.36 * i) / 40;
      ctx.lineTo(x * w, suelo(x) * h + 2);
    }
    ctx.stroke();
  }
  const mar = ctx.createLinearGradient(0, h * MAR, 0, h);
  mar.addColorStop(0, '#2f86c9');
  mar.addColorStop(1, '#174f86');
  ctx.fillStyle = mar;
  ctx.fillRect(0, h * MAR, w * COSTA + 1, h);

  /* Nubes: cada gotita aporta un trozo */
  const nubes = gotas.filter(g => g.e === 'nube');
  const oscura = nubes.length > 22 ? 0.82 : 0.94;
  for (const [d, f] of [
    [4, oscura - 0.12],
    [0, oscura],
  ]) {
    ctx.fillStyle = `rgb(${(255 * f) | 0},${(255 * f) | 0},${(255 * (f + 0.03)) | 0})`;
    for (const g of nubes) {
      ctx.beginPath();
      ctx.arc(g.x * w, g.y * h + d, h * (0.035 + 0.025 * g.d), 0, 7);
      ctx.fill();
    }
  }
  gotas.forEach((g, i) => {
    if (i === seguida) return;
    const x = g.x * w,
      y = g.y * h;
    if (g.e === 'nieva' || g.e === 'nieve') copo(ctx, x, y - (g.e === 'nieve' ? 3 : 0), 4);
    else if (g.e === 'sube') {
      ctx.strokeStyle = 'rgba(255,255,255,.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y + 9);
      ctx.quadraticCurveTo(x + 5, y + 4, x, y);
      ctx.quadraticCurveTo(x - 5, y - 4, x, y - 9);
      ctx.stroke();
    } else if (g.e !== 'nube') gota(ctx, x, y, 3.6, g.e === 'mar' ? 'rgba(190,225,250,.55)' : '#cfe8fb');
  });
  const s = gotas[seguida];
  if (s) {
    const x = s.x * w,
      y = s.y * h;
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, 7);
    ctx.fill();
    gota(ctx, x, y, 9, '#e0442e', '#fff');
  }
  if (nombres) {
    const o = { tam: 14 };
    rotulo(ctx, 'Mar', w * 0.17, h * 0.95, o);
    rotulo(ctx, 'Agua subterránea', w * 0.7, h * 0.94, o);
    if (w > 500) rotulo(ctx, `${temperatura} °C en la montaña`, w - 14, h * 0.05, { ...o, alinea: 'right' });
  }
}
export function portada(ctx, w, h) {
  const g = [];
  for (let i = 0; i < 16; i++)
    g.push({ e: 'nube', x: 0.5 + (i % 8) * 0.03, y: 0.13 + (i % 3) * 0.03, d: (i * 0.37) % 1 });
  for (let i = 0; i < 14; i++)
    g.push({ e: 'llueve', x: 0.56 + ((i * 0.618) % 1) * 0.12, y: 0.2 + ((i * 0.37) % 1) * 0.1, d: 0 });
  for (let i = 0; i < 6; i++) {
    const x = 0.4 + i * 0.05;
    g.push({ e: 'rio', x, y: suelo(x), d: 0 }, { e: 'sube', x: 0.05 + i * 0.05, y: 0.4 + (i % 3) * 0.1, d: 0 });
  }
  paisaje(ctx, w, h, g, { sol: 90, temperatura: 10 }, -1, false);
}
