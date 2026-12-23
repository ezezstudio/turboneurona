import { estrellas, pintaEstrellas, rotulo, sol } from '../../../motor/lienzo.js';
import { G2R, pinta, textura } from '../../../motor/globo.js';

const campo = estrellas(140, 8);
const NEGRO = '#080c18';
const fondo = (ctx, w, h) => {
  ctx.fillStyle = NEGRO;
  ctx.fillRect(0, 0, w, h);
  pintaEstrellas(ctx, campo, w, h);
};

/* Vista desde encima del Polo Norte, con el Sol a la izquierda */
export const medidas = (w, h) => {
  const R = Math.min(h * 0.38, w * 0.33);
  return { cx: w * 0.57, cy: h / 2, R, rt: R * 0.27, rl: R * 0.14 };
};
export const sitio = (M, angulo) => [M.cx - M.R * Math.cos(angulo * G2R), M.cy + M.R * Math.sin(angulo * G2R)];

export function desdeArriba(ctx, w, h, { angulo }) {
  const M = medidas(w, h);
  fondo(ctx, w, h);
  sol(ctx, -h * 0.12, h / 2, h * 0.24, h * 0.35);
  ctx.strokeStyle = ctx.fillStyle = '#ffd23f';
  ctx.lineWidth = 2;
  for (const f of [-0.75, -0.25, 0.25, 0.75]) {
    const y = h / 2 + f * M.R,
      x = w * 0.19;
    ctx.beginPath();
    ctx.moveTo(x - 34, y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x - 2, y - 5);
    ctx.lineTo(x - 2, y + 5);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,180,235,.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(M.cx, M.cy, M.R, 0, 7);
  ctx.stroke();
  const luz = { n: [0, 0, 1], s: [-1, 0, 0], noche: 0.22 };
  pinta(ctx, M.cx, M.cy, M.rt, textura('tierra'), { ...luz, giro: 0.4 });
  const [x, y] = sitio(M, angulo);
  /* Lo que se ve desde la Tierra: la mitad de la Luna que mira hacia aquí */
  const a = Math.atan2(M.cy - y, M.cx - x);
  pinta(ctx, x, y, M.rl, textura('luna'), { ...luz, giro: 0 });
  ctx.strokeStyle = '#6cc3ff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, M.rl + 5, a - Math.PI / 2, a + Math.PI / 2);
  ctx.stroke();
  rotulo(ctx, 'Tierra', M.cx, M.cy + M.rt + 14, { tam: 13 });
  rotulo(ctx, 'Luna', x, y + (y < M.cy ? -M.rl - 16 : M.rl + 18), { tam: 13 });
  rotulo(ctx, 'Sol', 24, 20, { tam: 13, color: '#ffd95e' });
}

/* La Luna (o el Sol, si hay eclipse) tal como se ve en el cielo */
export function desdeCasa(ctx, w, h, { angulo, altura, lugar }, c) {
  const signo = lugar === 'sur' ? -1 : 1,
    x = w / 2,
    y = h / 2 - 6;
  if (c.eclipse?.tipo === 'sol') {
    const r = Math.min(w, h) * 0.2;
    ctx.fillStyle = c.eclipse.total ? '#101a38' : '#5f9fdc';
    ctx.fillRect(0, 0, w, h);
    if (c.eclipse.total) pintaEstrellas(ctx, campo, w, h, 0.7);
    sol(ctx, x, y, r, c.eclipse.total ? r * 1.3 : r * 0.5);
    ctx.fillStyle = c.eclipse.total ? '#05070f' : '#4c88c4';
    ctx.beginPath();
    ctx.arc(x + ((signo * c.deNueva) / 4) * r, y - signo * altura * r, r * 1.02, 0, 7);
    ctx.fill();
    return;
  }
  fondo(ctx, w, h);
  const r = Math.min(w, h) * 0.32,
    a = angulo * G2R;
  const pone = f => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.clip();
    f();
    ctx.restore();
  };
  pinta(ctx, x, y, r, textura('luna'), {
    n: [0, signo, 0],
    s: [signo * Math.sin(a), 0, -Math.cos(a)],
    giro: a + Math.PI,
    noche: 0.1,
  });
  if (c.eclipse) {
    pone(() => {
      const sx = x + ((signo * c.deLlena) / 4) * r,
        sy = y + signo * altura * r;
      const g = ctx.createRadialGradient(sx, sy, r * 2.2, sx, sy, r * 2.75);
      g.addColorStop(0, c.eclipse.total ? 'rgba(120,34,14,.72)' : 'rgba(40,10,8,.86)');
      g.addColorStop(1, 'rgba(40,10,8,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    });
  }
}

/* De perfil: se ve si la Luna pasa por encima, por debajo o por la sombra */
export function dePerfil(ctx, w, h, { angulo, altura }) {
  fondo(ctx, w, h);
  const cy = h / 2,
    R = w * 0.32,
    cx = w * 0.56,
    rt = h * 0.17,
    rl = rt * 0.4;
  sol(ctx, -h * 0.25, cy, h * 0.5, h * 0.3);
  const x = cx - R * Math.cos(angulo * G2R),
    y = cy - altura * rl;
  const sombra = (x0, r, largo) => {
    const g = ctx.createLinearGradient(x0, 0, x0 + largo, 0);
    g.addColorStop(0, 'rgba(120,130,170,.55)');
    g.addColorStop(1, 'rgba(120,130,170,.12)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x0, x0 === cx ? cy - r : y - r);
    ctx.lineTo(x0 + largo, x0 === cx ? cy - r * 0.55 : y - r * 0.2);
    ctx.lineTo(x0 + largo, x0 === cx ? cy + r * 0.55 : y + r * 0.2);
    ctx.lineTo(x0, x0 === cx ? cy + r : y + r);
    ctx.fill();
  };
  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = 'rgba(255,210,63,.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(h * 0.3, cy);
  ctx.lineTo(w, cy);
  ctx.stroke();
  ctx.setLineDash([]);
  sombra(cx, rt, w - cx);
  if (Math.cos(angulo * G2R) > 0.9) sombra(x, rl, cx - x);
  const luz = { n: [0, 1, 0], s: [-1, 0, 0], noche: 0.22 };
  const luna = () => pinta(ctx, x, y, rl, textura('luna'), { ...luz, giro: 0 });
  /* Creciente: la Luna está del lado de quien mira (abajo en la vista de arriba) */
  if (Math.sin(angulo * G2R) < 0) luna();
  pinta(ctx, cx, cy, rt, textura('tierra'), { ...luz, giro: 0.4 });
  if (Math.sin(angulo * G2R) >= 0) luna();
  rotulo(ctx, 'Sombra de la Tierra', w - 12, h - 16, { tam: 12, alinea: 'right' });
}

export function portada(ctx, w, h) {
  fondo(ctx, w, h);
  [40, 90, 135, 180].forEach((g, i) => {
    const a = g * G2R;
    pinta(ctx, w * (0.14 + i * 0.24), h * 0.5, h * 0.19, textura('luna'), {
      n: [0, 1, 0],
      s: [Math.sin(a), 0, -Math.cos(a)],
      giro: a + Math.PI,
      noche: 0.1,
    });
  });
}
