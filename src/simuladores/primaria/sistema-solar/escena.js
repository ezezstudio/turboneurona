import { lienzo, estrellas, pintaEstrellas, sol, rotulo, FUENTE } from '../../../motor/lienzo.js';
import { G2R, pinta, textura, unitario } from '../../../motor/globo.js';
import { PLANETAS as DATOS, UA } from './planetas.js';

/* E = estado: { vista, elegido (id), dias, giro, uaVisibles } */
export function creaEscena(estado, lienzos, elige, alCambiar) {
  const PLANETAS = DATOS.map((p, i) => ({ ...p, fase: (i * 137.5 + 20) * G2R, x: 0, y: 0, r: 5, a: 0 }));
  const E = {
    get vista() {
      return estado.vista;
    },
    get dias() {
      return estado.dias;
    },
    get giro() {
      return estado.giro;
    },
    get uaVisibles() {
      return estado.uaVisibles;
    },
    get elegido() {
      return PLANETAS.find(p => p.id === estado.elegido);
    },
  };
  const campo = estrellas(170, 5);
  const cielo = lienzo(lienzos.cielo, alCambiar);
  const retrato = lienzo(lienzos.retrato, alCambiar);

  function vectores(p, sx, sy, sinA, cosA) {
    /* La cámara mira desde arriba con una elevación A: x derecha, y arriba, z hacia ti */
    const l = Math.hypot(sx, sy) || 1;
    const aPantalla = (x, fondo, alto) => [x, fondo * sinA + alto * cosA, -fondo * cosA + alto * sinA];
    return {
      s: aPantalla(sx / l, sy / l, 0),
      n: aPantalla(Math.sin(p.eje * G2R), 0, Math.cos(p.eje * G2R)),
    };
  }

  function anillos(ctx, x, y, r, n, delante) {
    /* Los anillos rodean el ecuador: una elipse perpendicular al eje */
    const ang = Math.atan2(-n[1], n[0]) + Math.PI / 2;
    const aplasta = Math.max(0.06, Math.abs(n[2]));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    /* Con el norte hacia ti, la mitad cercana es la de abajo */
    const cerca = n[2] >= 0;
    const [ini, fin] = delante === cerca ? [0, Math.PI] : [Math.PI, 2 * Math.PI];
    for (const [a, g, c] of [
      [1.38, 0.2, '#9c8557'],
      [1.66, 0.3, '#e0cb98'],
      [2.02, 0.26, '#bfa673'],
    ]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = r * g;
      ctx.save();
      ctx.scale(1, aplasta);
      ctx.beginPath();
      ctx.arc(0, 0, r * a, ini, fin);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function planeta(ctx, p, x, y, r, v) {
    if (p.anillos) anillos(ctx, x, y, r, v.n, false);
    pinta(ctx, x, y, r, textura(p.id), { ...v, giro: E.giro, noche: 0.42 });
    if (p.anillos) anillos(ctx, x, y, r, v.n, true);
  }

  function marca(ctx, p) {
    ctx.strokeStyle = '#ffc928';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, (p.anillos && E.vista !== 'distancias' ? p.r * 2.2 : p.r) + 6, 0, 7);
    ctx.stroke();
  }

  function vistaOrbitas(ctx, w, h) {
    const cx = w / 2,
      cy = h / 2,
      real = E.vista === 'distancias';
    const rx = w / 2 - (w < 500 ? 26 : 50);
    const k = Math.max(0.36, Math.min(0.92, (h / 2 - 34) / rx));
    const R = Math.min(rx, (h / 2 - 30) / k);
    const cosA = Math.sqrt(1 - k * k);
    const f = Math.max(0.5, Math.min(1.1, R / 460));
    const rSol = real ? 7 : Math.max(13, R * 0.062);
    const primera = rSol + R * 0.055;

    PLANETAS.forEach((p, i) => {
      p.a = real ? (p.distancia / UA / E.uaVisibles) * R : primera + ((R - primera) * (i + 0.35)) / 7.35;
      p.r = real ? 4 + p.radio / 8 : p.radio * f;
      const ang = p.fase + (E.dias / p.ano) * 2 * Math.PI;
      p.dx = Math.cos(ang);
      p.dy = Math.sin(ang);
      p.x = cx + p.a * p.dx;
      p.y = cy - p.a * p.dy * k;
    });

    for (const p of PLANETAS) {
      ctx.strokeStyle = p === E.elegido ? '#ffc928' : 'rgba(150,180,235,.42)';
      ctx.lineWidth = p === E.elegido ? 2 : 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.a, p.a * k, 0, 0, 7);
      ctx.stroke();
    }

    const orden = [...PLANETAS].sort((a, b) => b.dy - a.dy);
    let solPintado = false;
    const pintaSol = () => {
      sol(ctx, cx, cy, rSol);
      solPintado = true;
    };
    for (const p of orden) {
      if (!solPintado && p.dy < 0) pintaSol();
      if (p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) continue;
      planeta(ctx, p, p.x, p.y, p.r, vectores(p, -p.dx, -p.dy, k, cosA));
    }
    if (!solPintado) pintaSol();

    /* Nombres: primero el elegido; los que se pisan no se escriben */
    const tam = w < 500 ? 12 : 14,
      puestos = [];
    for (const p of [E.elegido, ...[...PLANETAS].reverse().filter(q => q !== E.elegido)]) {
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) continue;
      ctx.font = `700 ${tam}px ${FUENTE}`;
      const ancho = ctx.measureText(p.nombre).width / 2 + 3;
      const x = Math.max(ancho + 4, Math.min(w - ancho - 4, p.x));
      const alto = (p.anillos && !real ? p.r * 1.25 : p.r) + 14;
      const y = p.y + alto > h - 8 ? p.y - alto : p.y + alto;
      const caja = [x - ancho, y - tam / 2 - 2, x + ancho, y + tam / 2 + 2];
      if (puestos.some(c => caja[0] < c[2] && caja[2] > c[0] && caja[1] < c[3] && caja[3] > c[1])) continue;
      puestos.push(caja);
      rotulo(ctx, p.nombre, x, y, { tam, color: p === E.elegido ? '#ffd95e' : '#fff' });
    }
    if (E.elegido.a < 5 * R) marca(ctx, E.elegido);
  }

  function vistaTamanos(ctx, w, h) {
    const corto = w < 500;
    const hueco = corto ? 7 : 20,
      bordeSol = w * 0.07;
    /* Los anillos de Saturno ocupan 2,3 veces su diámetro */
    const total = PLANETAS.reduce((t, p) => t + p.diametro * (p.anillos ? 2.3 : 1), 0);
    const escala = Math.min((w - bordeSol - hueco * 9.5) / total, (h - 120) / 142984);
    const cy = h * 0.5;
    const rSol = (1392000 * escala) / 2;
    sol(ctx, bordeSol - rSol, cy, rSol, 40);
    rotulo(ctx, 'Sol', Math.max(18, bordeSol / 2), cy, { tam: corto ? 12 : 15 });
    const usado = total * escala + bordeSol + hueco * 9.5;
    let x = bordeSol + hueco + Math.max(0, (w - usado) / 2);
    const v = { s: unitario([-0.8, 0.25, 0.55]) };
    PLANETAS.forEach((p, i) => {
      const d = p.diametro * escala,
        medio = d * (p.anillos ? 1.15 : 0.5);
      p.x = x + medio;
      p.y = cy;
      p.r = Math.max(1.2, d / 2);
      const n = p.id === 'saturno' ? unitario([0.3, 0.9, 0.28]) : [Math.sin(p.eje * G2R), Math.cos(p.eje * G2R), 0];
      planeta(ctx, p, p.x, p.y, p.r, { n, s: v.s });
      x += medio * 2 + hueco;
      const pequeno = i < 4;
      const y = pequeno
        ? cy + (corto ? 24 + (i % 4) * 18 : 28 + (i % 2) * 22)
        : cy + p.r + 22 + (corto && i % 2 ? 18 : 0);
      if (pequeno && (corto || i % 2)) {
        ctx.strokeStyle = 'rgba(200,215,245,.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, cy + p.r + 3);
        ctx.lineTo(p.x, y - 9);
        ctx.stroke();
      }
      rotulo(ctx, p.nombre, Math.min(w - (corto ? 26 : 34), Math.max(corto ? 32 : 0, p.x)), y, {
        tam: corto ? 11 : 14,
        color: p === E.elegido ? '#ffd95e' : '#fff',
      });
    });
    if (E.elegido.r < 20) marca(ctx, E.elegido);
  }

  function pintaCielo() {
    const { ctx, w, h } = cielo;
    if (!w) return;
    ctx.fillStyle = '#080c18';
    ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h);
    if (E.vista === 'tamanos') vistaTamanos(ctx, w, h);
    else vistaOrbitas(ctx, w, h);
  }

  function cercano(ev) {
    const r = cielo.canvas.getBoundingClientRect();
    const x = ev.clientX - r.left,
      y = ev.clientY - r.top;
    let mejor = null,
      dist = Infinity;
    for (const p of PLANETAS) {
      const d = Math.hypot(p.x - x, p.y - y) - p.r;
      if (d < dist) {
        dist = d;
        mejor = p;
      }
    }
    return dist < 18 ? mejor : null;
  }
  cielo.canvas.addEventListener('click', ev => {
    const p = cercano(ev);
    if (p) elige(p.id);
  });
  cielo.canvas.addEventListener('mousemove', ev => {
    cielo.canvas.style.cursor = cercano(ev) ? 'pointer' : '';
  });

  function pintaRetrato() {
    const { ctx, w, h } = retrato;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    const p = E.elegido,
      e = p.eje * G2R;
    const n = p.anillos ? unitario([0.35, 0.88, 0.3]) : [Math.sin(e), Math.cos(e), 0];
    planeta(ctx, p, w / 2, h / 2, p.anillos ? 23 : 44, { n, s: unitario([-0.6, 0.35, 0.72]) });
  }

  return {
    pinta() {
      pintaCielo();
      pintaRetrato();
    },
    suelta() {
      cielo.suelta();
      retrato.suelta();
    },
  };
}
