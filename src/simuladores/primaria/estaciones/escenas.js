import { lienzo, arrastre, estrellas, pintaEstrellas, sol, rotulo } from '../../../motor/lienzo.js';
import { G2R, superficie, base, pinta, textura } from '../../../motor/globo.js';
import { DOSPI, ESTACIONES, COLORES, mod, limita, lambdaDe, diaDe, conEstaciones } from './astronomia.js';

/* Las tres escenas del simulador.
   E = estado (dia, ut, eje, lugar, gira, traslada); avanza(d) mueve la Tierra d días. */
export function creaEscenas(E, lienzos, avanza, alCambiar) {
  /* ---------- Escena 1: la órbita, vista desde arriba y de lado ---------- */
  const orbita = lienzo(lienzos.orbita, alCambiar);
  const campo = estrellas(130, 3);
  const HITOS = [
    { dia: 78, texto: '20 de marzo', l: 0 },
    { dia: 171, texto: '21 de junio', l: 90 },
    { dia: 264, texto: '22 de septiembre', l: 180 },
    { dia: 354, texto: '21 de diciembre', l: 270 },
  ];

  function medidas() {
    const { w, h } = orbita;
    const corto = w < 600;
    const rx = Math.min(w / 2 - (corto ? 52 : 92), 330);
    const ry = Math.min(h / 2 - 84, rx * 0.6);
    return { cx: w / 2, cy: h / 2, rx, ry, k: ry / rx, r: corto ? 21 : 27, corto };
  }
  /* La Tierra está en el lado contrario al Sol visto desde ella */
  function sitio(M, lambda) {
    return { x: M.cx - M.rx * Math.sin(lambda), y: M.cy - M.ry * Math.cos(lambda) };
  }
  const aPantalla = (M, derecha, fondo, alto) => {
    const s = M.k,
      c = Math.sqrt(1 - s * s);
    return [derecha, fondo * s + alto * c, -fondo * c + alto * s];
  };

  function eje(ctx, x, y, r, n, largo, ancho, parte) {
    /* parte: 'detras' se pinta antes del globo, 'delante' después */
    for (const lado of [1, -1]) {
      if (n[2] * lado >= 0 !== (parte === 'delante')) continue;
      ctx.strokeStyle = lado === 1 ? '#ff7a6b' : '#e8eefc';
      ctx.lineWidth = ancho;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + n[0] * r * lado, y - n[1] * r * lado);
      ctx.lineTo(x + n[0] * r * largo * lado, y - n[1] * r * largo * lado);
      ctx.stroke();
    }
  }

  function pintaOrbita(c) {
    const { ctx, w, h } = orbita;
    if (!w) return;
    const M = medidas();
    ctx.fillStyle = '#080c18';
    ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h);
    ctx.strokeStyle = 'rgba(150,180,235,.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(M.cx, M.cy, M.rx, M.ry, 0, 0, 7);
    ctx.stroke();

    /* Flecha del sentido de giro */
    for (const l of [45, 225]) {
      const a = sitio(M, l * G2R),
        b = sitio(M, (l + 2) * G2R);
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
      ctx.fillStyle = '#96b4eb';
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-5, -6);
      ctx.lineTo(-5, 6);
      ctx.fill();
      ctx.restore();
    }

    const n = aPantalla(M, Math.sin(E.eje * G2R), 0, Math.cos(E.eje * G2R));
    for (const m of HITOS) {
      const p = sitio(M, m.l * G2R);
      const cerca = Math.abs(Math.sin((c.lambda - m.l * G2R) / 2)) < 0.12;
      if (!cerca) {
        ctx.fillStyle = 'rgba(160,190,240,.28)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, M.r * 0.62, 0, 7);
        ctx.fill();
        ctx.globalAlpha = 0.5;
        eje(ctx, p.x, p.y, M.r * 0.62, n, 1.5, 2, 'detras');
        eje(ctx, p.x, p.y, M.r * 0.62, n, 1.5, 2, 'delante');
        ctx.globalAlpha = 1;
      }
      /* Marzo y septiembre por fuera de la órbita; junio y diciembre por dentro,
         para que la Tierra no los tape al pasar */
      const tam = M.corto ? 11 : 13,
        lateral = m.l === 90 ? 1 : m.l === 270 ? -1 : 0;
      const alinea = lateral > 0 ? 'left' : lateral < 0 ? 'right' : 'center';
      const x = p.x + lateral * (M.r + 12);
      const y = lateral ? p.y - 8 : m.l === 0 ? p.y - M.r * 1.5 - 24 : p.y + M.r * 1.5 + 8;
      rotulo(ctx, M.corto && lateral ? m.texto.replace(' de ', ' ').slice(0, 6) + '.' : m.texto, x, y, { tam, alinea });
      if (conEstaciones(E.lugar) && E.eje >= 3) {
        const s = (m.l / 90 + (E.lugar.lat < 0 ? 2 : 0)) % 4;
        const nombre = (s === 0 ? 'la ' : 'el ') + ESTACIONES[s].toLowerCase();
        rotulo(ctx, M.corto ? ESTACIONES[s] : 'Empieza ' + nombre, x, y + 17, { tam, alinea, color: COLORES[s] });
      }
    }

    const t = sitio(M, c.lambda);
    const pintaSol = () => sol(ctx, M.cx, M.cy, M.corto ? 19 : 26);
    const tierra = () => {
      const s = aPantalla(M, Math.sin(c.lambda), -Math.cos(c.lambda), 0);
      ctx.strokeStyle = '#ffc928';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(t.x, t.y, M.r + 5, 0, 7);
      ctx.stroke();
      eje(ctx, t.x, t.y, M.r, n, 1.6, 3.5, 'detras');
      pinta(ctx, t.x, t.y, M.r, textura('tierra'), { n, s, giro: c.H - E.lugar.lon * G2R });
      eje(ctx, t.x, t.y, M.r, n, 1.6, 3.5, 'delante');
    };
    if (Math.cos(c.lambda) > 0) {
      tierra();
      pintaSol();
    } else {
      pintaSol();
      tierra();
    }
  }

  const angulo = (x, y) => {
    const M = medidas();
    return Math.atan2(-(x - M.cx) / M.rx, -(y - M.cy) / M.ry);
  };
  arrastre(orbita.canvas, {
    toca(x, y) {
      const M = medidas(),
        t = sitio(M, lambdaDe(E.dia));
      return Math.hypot(x - t.x, y - t.y) < M.r + 18;
    },
    mueve(x, y) {
      E.traslada = false;
      avanza(diaDe(mod(angulo(x, y), DOSPI)) - E.dia);
    },
  });

  /* ---------- Escena 2: el globo de cerca, con el Sol siempre a la izquierda ---------- */
  const globo = lienzo(lienzos.globo, alCambiar);
  const medGlobo = () => ({ x: globo.w * 0.56, y: globo.h / 2 + 4, r: Math.min(globo.h * 0.36, globo.w * 0.33) });

  function paralelo(ctx, G, b, lat, estilo) {
    const N = 120;
    let antes = null;
    for (let i = 0; i <= N; i++) {
      const p = superficie(b, lat, (i / N) * DOSPI);
      const q = { x: G.x + p[0] * G.r, y: G.y - p[1] * G.r, z: p[2], luz: -p[0] };
      if (antes && antes.z > -0.01 && q.z > -0.01) {
        ctx.strokeStyle = typeof estilo === 'string' ? estilo : q.luz > 0 ? '#ffd23f' : '#7fa4ff';
        ctx.lineWidth = typeof estilo === 'string' ? 1.2 : 4;
        ctx.beginPath();
        ctx.moveTo(antes.x, antes.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
      antes = q;
    }
  }

  function pintaGlobo(c) {
    const { ctx, w, h } = globo;
    if (!w) return;
    const G = medGlobo(),
      e = E.eje * G2R;
    const n = [-Math.sin(e) * Math.sin(c.lambda), Math.cos(e), Math.sin(e) * Math.cos(c.lambda)];
    const s = [-1, 0, 0],
      b = base(n, s);
    ctx.fillStyle = '#080c18';
    ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h, 0.8);

    /* Rayos de Sol */
    const g = ctx.createLinearGradient(0, 0, G.x - G.r * 0.5, 0);
    g.addColorStop(0, 'rgba(255,201,40,.42)');
    g.addColorStop(1, 'rgba(255,201,40,.05)');
    ctx.fillStyle = g;
    ctx.fillRect(0, G.y - G.r, G.x, G.r * 2);
    ctx.strokeStyle = ctx.fillStyle = '#ffd23f';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (const f of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const fin = G.x - G.r * Math.sqrt(1 - f * f) - 12,
        y = G.y + f * G.r;
      ctx.beginPath();
      ctx.moveTo(8, y);
      ctx.lineTo(fin - 6, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(fin, y);
      ctx.lineTo(fin - 11, y - 6);
      ctx.lineTo(fin - 11, y + 6);
      ctx.fill();
    }
    rotulo(ctx, 'Luz del Sol', 10, G.y - G.r - 16, { tam: 14, color: '#ffd95e', alinea: 'left' });

    eje(ctx, G.x, G.y, G.r, n, 1.22, 5, 'detras');
    pinta(ctx, G.x, G.y, G.r, textura('tierra'), { n, s, giro: c.H - E.lugar.lon * G2R, noche: 0.2 });
    paralelo(ctx, G, b, 0, 'rgba(255,255,255,.6)');
    if (E.lugar.id !== 'polo') paralelo(ctx, G, b, c.lat, true);
    eje(ctx, G.x, G.y, G.r, n, 1.22, 5, 'delante');
    rotulo(
      ctx,
      'Norte',
      limita(G.x + n[0] * G.r * 1.22, 30, w - 30) + (n[0] < 0 ? -28 : 30),
      G.y - n[1] * G.r * 1.22 - 2,
      { tam: 13, color: '#ff9a8e' },
    );

    /* El lugar elegido */
    const p = superficie(b, c.lat, c.H);
    const x = G.x + p[0] * G.r,
      y = G.y - p[1] * G.r,
      detras = p[2] < 0;
    ctx.save();
    if (detras) ctx.setLineDash([4, 4]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, 7);
    if (!detras) {
      ctx.fillStyle = '#e33b3b';
      ctx.fill();
    }
    ctx.stroke();
    ctx.restore();
    const abajo = y < G.y ? -22 : 22;
    rotulo(
      ctx,
      (E.lugar.id === 'polo' ? 'Polo Norte' : E.lugar.ciudad) +
        (detras && E.lugar.id !== 'polo' ? ' (por detrás)' : ''),
      limita(x, 80, w - 80),
      y + (E.lugar.id === 'polo' ? 24 : abajo),
      { tam: 14 },
    );
  }

  arrastre(globo.canvas, {
    toca(x, y) {
      const G = medGlobo();
      return Math.hypot(x - G.x, y - G.y) < G.r;
    },
    mueve(x, y, dx) {
      E.gira = false;
      E.ut = mod(E.ut + (dx / medGlobo().r / Math.PI) * 12, 24);
    },
  });

  /* ---------- Escena 3: el cielo visto desde el suelo ---------- */
  const suelo = lienzo(lienzos.suelo, alCambiar);
  const mezcla = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * limita(t, 0, 1)));
  const rgb = c => `rgb(${c.join(',')})`;
  const tramo = (paradas, x) => {
    if (x <= paradas[0][0]) return paradas[0][1];
    for (let i = 1; i < paradas.length; i++) {
      if (x <= paradas[i][0])
        return mezcla(paradas[i - 1][1], paradas[i][1], (x - paradas[i - 1][0]) / (paradas[i][0] - paradas[i - 1][0]));
    }
    return paradas[paradas.length - 1][1];
  };
  const CIELO_ALTO = [
    [-14, [11, 20, 51]],
    [-4, [40, 52, 110]],
    [8, [78, 150, 215]],
    [30, [58, 143, 222]],
  ];
  const CIELO_BAJO = [
    [-14, [22, 34, 78]],
    [-5, [120, 84, 120]],
    [0, [255, 158, 92]],
    [10, [214, 232, 245]],
    [30, [186, 224, 248]],
  ];

  function arbol(ctx, x, y, t, fase, luz) {
    /* fase: 0-1 primavera, 1-2 verano, 2-3 otoño, 3-4 invierno; null = siempre verde */
    let hojas = 1,
      color = [70, 150, 72],
      flores = 0;
    if (fase !== null) {
      if (fase < 1) {
        hojas = 0.45 + 0.55 * fase;
        color = mezcla([150, 205, 105], [70, 150, 72], fase);
        flores = 1 - fase;
      } else if (fase >= 2 && fase < 3) {
        const q = fase - 2;
        hojas = 1 - 0.7 * q * q;
        color = mezcla(mezcla([110, 155, 66], [232, 140, 40], q * 2.2), [186, 84, 36], (q - 0.5) * 2);
      } else if (fase >= 3) {
        hojas = 0.45 * Math.max(0, (fase - 3.75) * 4);
        color = [150, 205, 105];
      }
    }
    const tono = c => rgb(mezcla([18, 26, 54], c, luz));
    ctx.strokeStyle = tono([112, 78, 52]);
    ctx.lineCap = 'round';
    const rama = (x0, y0, a, l, g, k) => {
      const x1 = x0 + Math.cos(a) * l,
        y1 = y0 - Math.sin(a) * l;
      ctx.lineWidth = g;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      if (k) {
        rama(x1, y1, a + 0.5, l * 0.72, g * 0.62, k - 1);
        rama(x1, y1, a - 0.45, l * 0.75, g * 0.62, k - 1);
      }
    };
    rama(x, y, Math.PI / 2, t * 0.36, t * 0.09, 3);
    const copa = [
      [0, 0.78, 0.25],
      [-0.24, 0.64, 0.2],
      [0.25, 0.66, 0.2],
      [-0.12, 0.95, 0.18],
      [0.14, 0.94, 0.18],
    ];
    if (hojas > 0.02) {
      ctx.fillStyle = tono(color);
      for (const [a, b, r] of copa) {
        ctx.beginPath();
        ctx.arc(x + a * t, y - b * t, r * t * (0.35 + 0.65 * hojas), 0, 7);
        ctx.fill();
      }
    }
    if (flores > 0.05) {
      ctx.fillStyle = tono([255, 176, 205]);
      for (let i = 0; i < 22; i++) {
        const [a, b, r] = copa[i % 5],
          g = i * 2.4,
          q = (r * 0.75 * ((i % 4) + 1)) / 4;
        ctx.beginPath();
        ctx.arc(x + (a + Math.cos(g) * q) * t, y - (b + Math.sin(g) * q) * t, t * 0.034 * flores, 0, 7);
        ctx.fill();
      }
    }
    if (fase !== null && fase > 2.35 && fase < 3.3) {
      ctx.fillStyle = tono([214, 112, 40]);
      for (let i = 0; i < 16; i++) {
        ctx.beginPath();
        ctx.ellipse(x + (((i * 37) % 100) / 100 - 0.5) * t * 1.3, y + 3 + (i % 4) * 4, 4, 2, i, 0, 7);
        ctx.fill();
      }
    }
  }

  function pintaSuelo(c) {
    const { ctx, w, h } = suelo;
    if (!w) return;
    const L = E.lugar,
      grados = c.altura / G2R,
      polo = L.id === 'polo';
    const yH = h * 0.78,
      R = Math.min(w * 0.42, yH - 30),
      cx = w / 2;
    const luz = limita((grados + 8) / 18, 0.32, 1);
    const g = ctx.createLinearGradient(0, 0, 0, yH);
    g.addColorStop(0, rgb(tramo(CIELO_ALTO, grados)));
    g.addColorStop(1, rgb(tramo(CIELO_BAJO, grados)));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (grados < 0) pintaEstrellas(ctx, campo, w, yH, limita(-grados / 12, 0, 1));

    /* En el norte se mira al sur (el este queda a la izquierda); en el sur, al revés */
    const lado = L.lat < -10 ? 1 : -1;
    const enCielo = (dec, H) => {
      const este = -Math.cos(dec) * Math.sin(H);
      const alto = Math.sin(c.lat) * Math.sin(dec) + Math.cos(c.lat) * Math.cos(dec) * Math.cos(H);
      return [cx + lado * este * R * (w > 520 ? 1.05 : 1), yH - alto * R];
    };
    const camino = (dec, color, ancho, rayas) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = ancho;
      ctx.setLineDash(rayas);
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const [x, y] = enCielo(dec, (i / 96 - 0.5) * DOSPI);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, yH);
    ctx.clip();
    const extremo = E.eje * G2R;
    if (E.eje >= 3) {
      for (const signo of [1, -1]) {
        camino(signo * extremo, 'rgba(255,255,255,.5)', 1.5, [3, 6]);
        const alto = Math.sin(c.lat) * Math.sin(signo * extremo) + Math.cos(c.lat) * Math.cos(extremo);
        if (conEstaciones(L) && alto > 0.1) {
          const [x, y] = enCielo(signo * extremo, 0);
          const verano = signo * L.lat > 0;
          rotulo(ctx, verano ? 'en verano' : 'en invierno', x, verano ? y - 25 : y + 27, { tam: 12 });
        }
      }
    }
    camino(c.dec, '#ffc928', 3.5, []);
    const [sx, sy] = enCielo(c.dec, c.H);
    sol(ctx, sx, sy, 15);
    ctx.restore();

    /* Montañas, suelo y árbol */
    const tono = k => rgb(mezcla([14, 22, 50], k, luz));
    const invierno = conEstaciones(L) && E.eje >= 3 && c.fase >= 3;
    if (polo) {
      ctx.fillStyle = tono([232, 243, 250]);
      ctx.fillRect(0, yH, w, h - yH);
      ctx.fillStyle = tono([176, 208, 230]);
      for (const [x, a, b] of [
        [0.12, 60, 16],
        [0.3, 40, 24],
        [0.8, 74, 20],
        [0.94, 40, 10],
      ]) {
        ctx.beginPath();
        ctx.moveTo(w * x - a / 2, yH + 1);
        ctx.lineTo(w * x - a * 0.2, yH - b);
        ctx.lineTo(w * x + a * 0.15, yH - b * 0.7);
        ctx.lineTo(w * x + a / 2, yH + 1);
        ctx.fill();
      }
      ctx.strokeStyle = tono([120, 70, 50]);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, yH + 16);
      ctx.lineTo(cx, yH - 34);
      ctx.stroke();
      ctx.fillStyle = tono([227, 59, 59]);
      ctx.beginPath();
      ctx.moveTo(cx + 2, yH - 34);
      ctx.lineTo(cx + 30, yH - 25);
      ctx.lineTo(cx + 2, yH - 16);
      ctx.fill();
    } else {
      for (const [x, a, b] of [
        [0.86, 190, 46],
        [0.7, 130, 30],
      ]) {
        const px = w * x,
          W = Math.min(a, w * 0.4);
        ctx.fillStyle = tono([112, 134, 158]);
        ctx.beginPath();
        ctx.moveTo(px - W / 2, yH + 1);
        ctx.lineTo(px, yH - b);
        ctx.lineTo(px + W / 2, yH + 1);
        ctx.fill();
        if (invierno) {
          ctx.fillStyle = tono([246, 250, 255]);
          ctx.beginPath();
          ctx.moveTo(px - W * 0.23, yH - b * 0.54);
          ctx.lineTo(px, yH - b);
          ctx.lineTo(px + W * 0.23, yH - b * 0.54);
          ctx.lineTo(px + W * 0.08, yH - b * 0.66);
          ctx.lineTo(px - W * 0.05, yH - b * 0.5);
          ctx.fill();
        }
      }
      const seco = conEstaciones(L) && E.eje >= 3;
      const hierba = !seco
        ? [104, 168, 84]
        : [
            [122, 186, 88],
            [176, 178, 84],
            [158, 142, 78],
            [150, 160, 128],
          ][c.estacion];
      ctx.fillStyle = tono(hierba);
      ctx.fillRect(0, yH, w, h - yH);
      arbol(ctx, w * 0.16, yH + 14, Math.min(100, h * 0.4), seco ? c.fase : null, luz);
    }
    const [izq, der] = polo ? ['', ''] : lado < 0 ? ['Este', 'Oeste'] : ['Oeste', 'Este'];
    rotulo(ctx, izq, 12, h - 16, { tam: 13, alinea: 'left' });
    rotulo(ctx, der, w - 12, h - 16, { tam: 13, alinea: 'right' });
    rotulo(ctx, polo ? 'El Sol da vueltas alrededor' : lado < 0 ? 'Mirando al sur' : 'Mirando al norte', cx, h - 16, {
      tam: 13,
    });
  }

  return {
    pinta(c) {
      pintaOrbita(c);
      pintaGlobo(c);
      pintaSuelo(c);
    },
    suelta() {
      orbita.suelta();
      globo.suelta();
      suelo.suelta();
    },
  };
}
