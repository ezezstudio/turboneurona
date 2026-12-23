import { rotulo } from '../../../motor/lienzo.js';

const PIEL = '#d79a6b',
  ROPA = '#1d7a8c',
  PANT = '#2c3e63',
  PELO = '#40291d';
function hueso(ctx, x, y, a, l, g, color) {
  const x1 = x + Math.sin(a) * l,
    y1 = y + Math.cos(a) * l;
  ctx.strokeStyle = color;
  ctx.lineWidth = g;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  return [x1, y1];
}
function cara(ctx, x, y, r, dormido) {
  ctx.fillStyle = PIEL;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.fillStyle = PELO;
  ctx.beginPath();
  ctx.arc(x - r * 0.12, y - r * 0.15, r * 1.02, Math.PI * 0.93, Math.PI * 1.9);
  ctx.fill();
  ctx.strokeStyle = ctx.fillStyle = '#2a1a12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (dormido) {
    ctx.arc(x + r * 0.45, y, r * 0.16, 0, Math.PI);
    ctx.stroke();
  } else {
    ctx.arc(x + r * 0.5, y, r * 0.09, 0, 7);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(x + r * 0.5, y + r * 0.35, r * 0.22, 0.2, 2.2);
  ctx.stroke();
}
export function persona(ctx, w, h, { act, fase, pecho, t }) {
  const noche = act === 'dormir',
    suelo = h * 0.82,
    u = h / 100;
  ctx.fillStyle = noche ? '#26345f' : act === 'sentado' ? '#f3e6cf' : '#bfe0f3';
  ctx.fillRect(0, 0, w, h);
  if (act === 'andar' || act === 'correr') {
    ctx.fillStyle = '#8fbf86';
    for (let i = 0; i < 5; i++) {
      const x = ((((i * w * 0.32 - fase * 9 * u) % (w * 1.6)) + w * 1.6) % (w * 1.6)) - w * 0.3;
      ctx.beginPath();
      ctx.arc(x, suelo, h * 0.16, Math.PI, 0);
      ctx.fill();
    }
    ctx.fillStyle = '#cf7a4f';
    ctx.fillRect(0, suelo, w, h);
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 9; i++) {
      const x = ((((i * w * 0.16 - fase * 22 * u) % (w * 1.44)) + w * 1.44) % (w * 1.44)) - w * 0.2;
      ctx.fillRect(x, suelo + h * 0.08, w * 0.07, 3);
    }
  } else {
    ctx.fillStyle = noche ? '#1b2547' : '#cfb48a';
    ctx.fillRect(0, suelo, w, h);
  }
  const x = w / 2;
  if (noche) {
    ctx.fillStyle = '#6b4a33';
    ctx.fillRect(x - 46 * u, suelo - 12 * u, 92 * u, 9 * u);
    ctx.fillRect(x - 48 * u, suelo - 32 * u, 4 * u, 34 * u);
    ctx.fillRect(x + 44 * u, suelo - 20 * u, 4 * u, 22 * u);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(x - 43 * u, suelo - 20 * u, 22 * u, 9 * u, 4 * u);
    ctx.fill();
    cara(ctx, x - 30 * u, suelo - 24 * u, 8 * u, true);
    ctx.fillStyle = '#3f8fa6';
    ctx.beginPath();
    ctx.moveTo(x - 22 * u, suelo - 12 * u);
    ctx.quadraticCurveTo(x - 6 * u, suelo - (31 + pecho * 5) * u, x + 14 * u, suelo - 22 * u);
    ctx.quadraticCurveTo(x + 40 * u, suelo - 22 * u, x + 43 * u, suelo - 12 * u);
    ctx.fill();
    ctx.fillStyle = '#dfe7ff';
    ctx.font = `700 ${7 * u}px Andika`;
    ctx.textAlign = 'center';
    ctx.fillText('z', x - 16 * u, suelo - (38 + Math.sin(t) * 2) * u);
    ctx.fillText('Z', x - 9 * u, suelo - (47 + Math.sin(t + 1) * 2) * u);
    return;
  }
  const corre = act === 'correr',
    anda = act === 'andar',
    b = corre ? Math.abs(Math.sin(fase)) * 4 : anda ? Math.abs(Math.sin(fase)) * 1.4 : 0;
  if (act === 'sentado') {
    ctx.fillStyle = '#8a5a3a';
    ctx.fillRect(x - 17 * u, suelo - 24 * u, 28 * u, 4 * u);
    ctx.fillRect(x - 17 * u, suelo - 52 * u, 4 * u, 52 * u);
    ctx.fillRect(x + 7 * u, suelo - 22 * u, 4 * u, 22 * u);
  }
  const yc = suelo - (act === 'sentado' ? 27 : 38) * u - b * u,
    inc = corre ? 0.22 : 0.03;
  const amp = corre ? 0.95 : anda ? 0.45 : 0,
    hx = x + Math.sin(inc) * 27 * u,
    hy = yc - Math.cos(inc) * 27 * u;
  const pierna = (f, c) => {
    const a = act === 'sentado' ? 1.45 : Math.sin(f) * amp,
      k =
        act === 'sentado'
          ? 0.05
          : a -
            (corre
              ? 0.35 + 0.75 * Math.max(0, Math.cos(f + 2.6)) * 1.4
              : anda
                ? 0.12 + 0.35 * Math.max(0, Math.cos(f + 2.6))
                : 0);
    const [r1, r2] = hueso(ctx, x, yc, a, 18 * u, 8 * u, c);
    const [p1, p2] = hueso(ctx, r1, r2, k, 18 * u, 6.5 * u, c);
    hueso(ctx, p1, p2, k + 1.45, 5 * u, 5 * u, '#e9e9ee');
  };
  const brazo = (f, c) => {
    const a = act === 'sentado' ? 0.7 : Math.sin(f) * amp * 0.9;
    const [r1, r2] = hueso(ctx, hx, hy + 3 * u, a, 13 * u, 6 * u, c);
    hueso(ctx, r1, r2, a + (corre ? 1.5 : act === 'sentado' ? 0.7 : 0.25), 12 * u, 5 * u, PIEL);
  };
  brazo(fase, '#145766');
  pierna(fase + Math.PI, '#1f2d49');
  hueso(ctx, x, yc, Math.PI + -inc, 26 * u, (15 + pecho * 2.4) * u, ROPA);
  pierna(fase, PANT);
  brazo(fase + Math.PI, ROPA);
  cara(ctx, hx + 2 * u, hy - 14 * u, 9 * u, false);
}

/* Circulación en «8»: corazón - pulmones - corazón - músculos - corazón */
export function interior(ctx, w, h, { latido, pecho, sangre }) {
  ctx.fillStyle = '#fdf4ee';
  ctx.fillRect(0, 0, w, h);
  const x = w / 2,
    y = h * 0.52,
    a = Math.min(w * 0.26, h * 0.32),
    arriba = h * 0.2,
    abajo = h * 0.21;
  const ROJO = '#d42f2f',
    AZUL = '#5a4fa8';
  const tubo = (cy, ry, sentido) => {
    for (const [ini, color] of [
      [Math.PI / 2, 0],
      [-Math.PI / 2, 1],
    ]) {
      ctx.strokeStyle = (color === 1) === sentido > 0 ? '#f3b4ac' : '#c9c3ea';
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.ellipse(x, cy, a, ry, 0, ini, ini + Math.PI);
      ctx.stroke();
    }
  };
  tubo(y - arriba, arriba, 1);
  tubo(y + abajo, abajo, 1);
  /* Pulmones */
  const p = 1 + pecho * 0.16;
  ctx.fillStyle = '#ef9fa6';
  ctx.strokeStyle = '#c96a74';
  ctx.lineWidth = 2;
  for (const l of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(x + l * w * 0.09 * p, h * 0.15, w * 0.068 * p, h * 0.115 * p, l * 0.18, 0, 7);
    ctx.fill();
    ctx.stroke();
  }
  /* Músculos */
  ctx.fillStyle = '#c9574c';
  ctx.beginPath();
  ctx.ellipse(x, y + 2 * abajo, w * 0.17, h * 0.055, 0, 0, 7);
  ctx.fill();
  ctx.strokeStyle = '#e58c80';
  ctx.beginPath();
  for (const d of [-0.5, 0, 0.5]) {
    ctx.moveTo(x - w * 0.13, y + 2 * abajo + d * h * 0.045);
    ctx.quadraticCurveTo(x, y + 2 * abajo + d * h * 0.08, x + w * 0.13, y + 2 * abajo + d * h * 0.045);
  }
  ctx.stroke();
  /* Sangre: u de 0 a 0,5 va a los pulmones; de 0,5 a 1, a los músculos */
  for (let i = 0; i < 44; i++) {
    const u = (i / 44 + sangre) % 1,
      ang = u < 0.5 ? Math.PI / 2 + u * 4 * Math.PI : -Math.PI / 2 + (u - 0.5) * 4 * Math.PI;
    const cy = u < 0.5 ? y - arriba : y + abajo,
      ry = u < 0.5 ? arriba : abajo;
    ctx.fillStyle = u > 0.25 && u < 0.75 ? ROJO : AZUL;
    ctx.beginPath();
    ctx.arc(x + Math.cos(ang) * a, cy + Math.sin(ang) * ry, 4.5, 0, 7);
    ctx.fill();
  }
  /* Corazón */
  const r = h * 0.075 * (1 + latido * 0.2);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r, r);
  ctx.fillStyle = '#b81f2c';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.12;
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.bezierCurveTo(-1.5, 0, -1.2, -1.1, -0.5, -1);
  ctx.bezierCurveTo(-0.15, -0.95, 0, -0.6, 0, -0.5);
  ctx.bezierCurveTo(0, -0.6, 0.15, -0.95, 0.5, -1);
  ctx.bezierCurveTo(1.2, -1.1, 1.5, 0, 0, 1);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  const o = { tam: 14 };
  rotulo(ctx, 'Pulmones', x, h * 0.15, o);
  rotulo(ctx, 'Corazón', x, y + h * 0.13, o);
  rotulo(ctx, 'Músculos', x, y + 2 * abajo, o);
}
export function portada(ctx, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w / 2, h);
  ctx.clip();
  ctx.translate(w * 0.06, h * 0.22);
  ctx.scale(0.78, 0.78);
  ctx.fillStyle = '#bfe0f3';
  ctx.fillRect(-w, -h, 3 * w, 3 * h);
  persona(ctx, (w / 2) * 1.02, h, { act: 'correr', fase: 0.9, pecho: 0.5, t: 0 });
  ctx.restore();
  ctx.fillStyle = '#7d1420';
  ctx.fillRect(w / 2, 0, w / 2, h);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(w / 2, h / 2);
  for (const [a, b] of [
    [0.1, 0],
    [0.18, -0.06],
    [0.24, 0],
    [0.32, 0],
    [0.38, 0.1],
    [0.46, -0.34],
    [0.54, 0.22],
    [0.6, 0],
    [0.72, 0],
    [0.8, -0.08],
    [0.88, 0],
    [1, 0],
  ])
    ctx.lineTo(w / 2 + (a * w) / 2, h / 2 + b * h);
  ctx.stroke();
}
