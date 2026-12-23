/* Dibuja esferas iluminadas (planetas) en un canvas 2D, sin librerías.
   Uso:  pinta(ctx, x, y, radio, textura('tierra'), { n, s, giro })
     n    = eje de rotación (hacia el polo norte), en coordenadas de pantalla
     s    = dirección hacia el Sol, en coordenadas de pantalla
     giro = ángulo de rotación en radianes, medido desde el mediodía
   Coordenadas de pantalla: x derecha, y arriba, z hacia quien mira. */
import { feature } from 'topojson-client';
import mapa from 'world-atlas/land-110m.json';

const G2R = Math.PI / 180;

/* ---------- Vectores ---------- */
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function unitario(a) {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}

/* Base del planeta: n (norte), m (meridiano del mediodía), e (este) */
function base(n, s) {
  const k = punto(s, n);
  let m = [s[0] - k * n[0], s[1] - k * n[1], s[2] - k * n[2]];
  if (Math.hypot(m[0], m[1], m[2]) < 1e-4) m = cruz(n, [0.3, 0.1, 0.9]);
  m = unitario(m);
  return { n, m, e: cruz(n, m) };
}

/* Punto de la superficie con latitud `lat` y ángulo horario `h` (radianes) */
function superficie(b, lat, h) {
  const sl = Math.sin(lat),
    cl = Math.cos(lat);
  const cm = cl * Math.cos(h),
    ce = cl * Math.sin(h);
  return [0, 1, 2].map(i => sl * b.n[i] + cm * b.m[i] + ce * b.e[i]);
}

/* ---------- Ruido suave que encaja en horizontal ---------- */
function azar(x, y, semilla) {
  const v = Math.sin(x * 127.1 + y * 311.7 + semilla * 74.7) * 43758.5453;
  return v - Math.floor(v);
}
function ruido(u, v, celdas, semilla) {
  const x = u * celdas,
    y = (v * celdas) / 2;
  const x0 = Math.floor(x),
    y0 = Math.floor(y);
  const fx = x - x0,
    fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx),
    sy = fy * fy * (3 - 2 * fy);
  const a = (i, j) => azar((x0 + i + celdas) % celdas, y0 + j, semilla);
  return (a(0, 0) * (1 - sx) + a(1, 0) * sx) * (1 - sy) + (a(0, 1) * (1 - sx) + a(1, 1) * sx) * sy;
}
function nubes(u, v, celdas, semilla) {
  return (
    ruido(u, v, celdas, semilla) * 0.55 +
    ruido(u, v, celdas * 2, semilla + 1) * 0.3 +
    ruido(u, v, celdas * 4, semilla + 2) * 0.15
  );
}

/* ---------- Colores ---------- */
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mezcla = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
/* paradas: [[posición, '#color'], ...] */
function escala(paradas) {
  const p = paradas.map(([t, c]) => [t, hex(c)]);
  return t => {
    if (t <= p[0][0]) return p[0][1];
    for (let i = 1; i < p.length; i++) {
      if (t <= p[i][0]) return mezcla(p[i - 1][1], p[i][1], (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0]));
    }
    return p[p.length - 1][1];
  };
}

/* ---------- Texturas (mapa plano: ancho = longitud, alto = latitud) ---------- */
function porPixel(w, h, color) {
  const d = new Uint8ClampedArray(w * h * 4);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const c = color(i / w, j / h);
      const k = (j * w + i) * 4;
      d[k] = c[0];
      d[k + 1] = c[1];
      d[k + 2] = c[2];
      d[k + 3] = 255;
    }
  }
  return { w, h, d };
}

function rocoso(paradas, semilla, crateres, casquetes) {
  const color = escala(paradas);
  const hoyos = [];
  for (let i = 0; i < crateres; i++) {
    hoyos.push([azar(i, 1, semilla), 0.12 + 0.76 * azar(i, 2, semilla), 0.008 + 0.03 * azar(i, 3, semilla) ** 2]);
  }
  return porPixel(512, 256, (u, v) => {
    let t = nubes(u, v, 8, semilla);
    for (const [hu, hv, hr] of hoyos) {
      let du = Math.abs(u - hu);
      if (du > 0.5) du = 1 - du;
      du *= Math.sin(v * Math.PI);
      const r = Math.hypot(du, (v - hv) / 2) / hr;
      if (r < 1) t -= 0.16 * (1 - r * 0.6);
      else if (r < 1.3) t += 0.12;
    }
    let c = color(t);
    if (casquetes) {
      const borde = 0.055 + 0.03 * nubes(u, v, 12, semilla + 5);
      if (v < borde || v > 1 - borde) c = [246, 240, 236];
    }
    return c;
  });
}

function gaseoso(paradas, semilla, ondas, mancha) {
  const color = escala(paradas);
  return porPixel(512, 256, (u, v) => {
    const vv = v + (nubes(u, (v * 4) % 1, 16, semilla) - 0.5) * ondas;
    let c = color(vv);
    if (mancha) {
      const r = Math.hypot((u - mancha.u) / mancha.ru, (v - mancha.v) / mancha.rv);
      if (r < 1) c = mezcla(hex(mancha.color), c, r * r * 0.6);
      else if (r < 1.5) c = mezcla(c, [255, 250, 240], 0.5 * (1 - (r - 1) / 0.5));
    }
    return c;
  });
}

/* Costas reales (Natural Earth, dominio público) */
const COSTAS = feature(mapa, mapa.objects.land)
  .features.flatMap(f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  /* Fuera los islotes que saltan de 180° a −180°: dejarían una raya en el mapa */
  .filter(([borde]) => {
    const lats = borde.map(p => p[1]);
    return (
      Math.max(...lats) - Math.min(...lats) > 4 || !borde.some((p, i) => i && Math.abs(p[0] - borde[i - 1][0]) > 180)
    );
  })
  .flatMap(partida);
/* Una tierra que cruza los 180° (Siberia) se dibuja entera a cada lado del mapa */
function partida(poligono) {
  let cruza = false;
  const entera = poligono.map(borde => {
    let suma = 0;
    return borde.map(([x, y], i) => {
      if (i && Math.abs(y) < 85) {
        const d = x - borde[i - 1][0];
        if (d > 180) {
          suma -= 360;
          cruza = true;
        } else if (d < -180) {
          suma += 360;
          cruza = true;
        }
      }
      return [x + suma, y];
    });
  });
  if (!cruza) return [poligono];
  return [-360, 0, 360]
    .map(m => entera.map(b => b.map(([x, y]) => [x + m, y])))
    .filter(p => p[0].some(q => q[0] > -180 && q[0] < 180));
}

/* Zonas secas: [longitud, latitud, radio en longitud, radio en latitud] */
const DESIERTOS = [
  [2, 23, 24, 11],
  [26, 24, 20, 10],
  [47, 24, 14, 11],
  [62, 34, 18, 11],
  [85, 42, 20, 9],
  [106, 43, 16, 7],
  [130, -25, 20, 11],
  [-111, 33, 11, 10],
  [-69, -24, 6, 13],
  [-69, -44, 6, 10],
  [19, -24, 9, 8],
];
const suave = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function tierra() {
  const w = 1024,
    h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#fff';
  g.beginPath();
  for (const poligono of COSTAS) {
    for (const anillo of poligono) {
      anillo.forEach(([lon, lat], i) => {
        const x = ((lon + 180) / 360) * w,
          y = ((90 - lat) / 180) * h;
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      });
      g.closePath();
    }
  }
  g.fill('evenodd');
  const { data: d } = g.getImageData(0, 0, w, h);
  const HONDO = [16, 58, 112],
    TROPICO = [24, 92, 150],
    SELVA = [44, 98, 50],
    PRADO = [98, 128, 66];
  const ARENA = [208, 178, 122],
    TUNDRA = [134, 132, 104],
    HIELO = [240, 244, 248];
  for (let j = 0; j < h; j++) {
    const lat = 90 - ((j + 0.5) / h) * 180,
      al = Math.abs(lat);
    for (let i = 0; i < w; i++) {
      const k = (j * w + i) * 4,
        tierraAqui = d[k + 3] / 255;
      const lon = ((i + 0.5) / w) * 360 - 180;
      const r = nubes(i / w, j / h, 32, 21);
      let mar = mezcla(HONDO, TROPICO, suave(55, 5, al) * 0.7 + r * 0.3);
      mar = mezcla(mar, HIELO, suave(79, 83, lat + (r - 0.5) * 12));
      let color = mar;
      if (tierraAqui > 0) {
        let seco = 0;
        for (const [x, y, rx, ry] of DESIERTOS)
          seco = Math.max(seco, 1 - ((lon - x) / rx) ** 2 - ((lat - y) / ry) ** 2);
        color = mezcla(SELVA, PRADO, suave(8, 34, al + (r - 0.5) * 24));
        color = mezcla(color, ARENA, suave(-0.15, 0.45, seco + (r - 0.5) * 0.9));
        color = mezcla(color, TUNDRA, suave(56, 68, al + (r - 0.5) * 10));
        const groenlandia = lon > -58 && lon < -20 && lat > 60 ? 14 : 0;
        color = mezcla(color, HIELO, lat < -60 ? 1 : suave(72, 79, al + groenlandia + (r - 0.5) * 8));
        color = mezcla(
          mar,
          color.map(v => v * (0.88 + r * 0.24)),
          tierraAqui,
        );
      }
      d[k] = color[0];
      d[k + 1] = color[1];
      d[k + 2] = color[2];
      d[k + 3] = 255;
    }
  }
  return { w, h, d };
}

const RECETAS = {
  mercurio: () =>
    rocoso(
      [
        [0.15, '#5f5a57'],
        [0.5, '#9a938d'],
        [0.85, '#cfc8c0'],
      ],
      3,
      60,
    ),
  venus: () =>
    gaseoso(
      [
        [0, '#d9b36a'],
        [0.2, '#f0d79c'],
        [0.4, '#e2b968'],
        [0.55, '#f5e2b4'],
        [0.75, '#dfb25f'],
        [1, '#e9cb8b'],
      ],
      7,
      0.35,
    ),
  tierra,
  luna: () =>
    rocoso(
      [
        [0.2, '#6d6c70'],
        [0.42, '#94939a'],
        [0.6, '#c3c2c4'],
        [0.9, '#dfdedc'],
      ],
      27,
      90,
    ),
  marte: () =>
    rocoso(
      [
        [0.2, '#7d3a22'],
        [0.45, '#c1603a'],
        [0.8, '#e39a63'],
      ],
      11,
      14,
      true,
    ),
  jupiter: () =>
    gaseoso(
      [
        [0, '#a98563'],
        [0.14, '#d8c0a0'],
        [0.24, '#b98a62'],
        [0.3, '#efe2cb'],
        [0.37, '#a9683f'],
        [0.44, '#c98f63'],
        [0.47, '#f5ead6'],
        [0.55, '#f1e1c4'],
        [0.58, '#b0714a'],
        [0.65, '#e9d6b8'],
        [0.74, '#c19a74'],
        [0.82, '#dcc6a6'],
        [1, '#9d7a5b'],
      ],
      5,
      0.05,
      { u: 0.5, v: 0.63, ru: 0.045, rv: 0.05, color: '#c4492c' },
    ),
  saturno: () =>
    gaseoso(
      [
        [0, '#b79b64'],
        [0.2, '#dcc38c'],
        [0.35, '#ecd9a8'],
        [0.48, '#f4e6bf'],
        [0.6, '#e2ca92'],
        [0.75, '#d3b87e'],
        [1, '#ab8f5b'],
      ],
      9,
      0.03,
    ),
  urano: () =>
    gaseoso(
      [
        [0, '#d4f3f3'],
        [0.4, '#a5e0e5'],
        [1, '#86cbd6'],
      ],
      13,
      0.05,
    ),
  neptuno: () =>
    gaseoso(
      [
        [0, '#3a5fc4'],
        [0.3, '#4f7fe0'],
        [0.5, '#6796ec'],
        [0.7, '#4270d3'],
        [1, '#3152ab'],
      ],
      17,
      0.09,
      { u: 0.4, v: 0.6, ru: 0.04, rv: 0.04, color: '#2a479b' },
    ),
};
const hechas = {};
function textura(nombre) {
  return hechas[nombre] || (hechas[nombre] = RECETAS[nombre]());
}

/* ---------- Esfera ---------- */
const lienzos = new Map();
function lienzoDe(D) {
  if (!lienzos.has(D)) {
    if (lienzos.size > 40) lienzos.clear();
    const c = document.createElement('canvas');
    c.width = c.height = D;
    const g = c.getContext('2d');
    lienzos.set(D, { c, g, img: g.createImageData(D, D) });
  }
  return lienzos.get(D);
}

function pinta(ctx, x, y, r, tex, { n, s, giro = 0, noche = 0.13 }) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const D = Math.max(6, Math.min(440, Math.ceil(2 * r * dpr)));
  const { c, g, img } = lienzoDe(D);
  const d = img.data,
    b = base(n, s),
    R = D / 2;
  const fino = D > 200 && tex.w < 1024; /* suaviza los mapas pequeños al ampliarlos */
  const { w, h, d: td } = tex,
    DOSPI = 2 * Math.PI;
  for (let j = 0; j < D; j++) {
    const py = 1 - (j + 0.5) / R;
    for (let i = 0; i < D; i++) {
      const k = (j * D + i) * 4;
      const px = (i + 0.5) / R - 1;
      const q = px * px + py * py;
      if (q >= 1) {
        d[k + 3] = 0;
        continue;
      }
      const pz = Math.sqrt(1 - q);
      const pn = px * b.n[0] + py * b.n[1] + pz * b.n[2];
      const pm = px * b.m[0] + py * b.m[1] + pz * b.m[2];
      const pe = px * b.e[0] + py * b.e[1] + pz * b.e[2];
      let u = (Math.atan2(pe, pm) - giro) / DOSPI + 0.5;
      u -= Math.floor(u);
      const v = 0.5 - Math.asin(pn > 1 ? 1 : pn < -1 ? -1 : pn) / Math.PI;
      const t = (Math.min(h - 1, (v * h) | 0) * w + Math.min(w - 1, (u * w) | 0)) * 4;
      let c0 = td[t],
        c1 = td[t + 1],
        c2 = td[t + 2];
      if (fino) {
        const fx = u * w - 0.5,
          fy = Math.max(0, Math.min(h - 1.001, v * h - 0.5));
        const x0 = Math.floor(fx),
          y0 = fy | 0,
          ax = fx - x0,
          ay = fy - y0;
        const xa = (x0 + w) % w,
          xb = (x0 + 1) % w;
        const A = (y0 * w + xa) * 4,
          B = (y0 * w + xb) * 4,
          C = A + w * 4,
          F = B + w * 4;
        const pa = (1 - ax) * (1 - ay),
          pb = ax * (1 - ay),
          pc = (1 - ax) * ay,
          pf = ax * ay;
        c0 = td[A] * pa + td[B] * pb + td[C] * pc + td[F] * pf;
        c1 = td[A + 1] * pa + td[B + 1] * pb + td[C + 1] * pc + td[F + 1] * pf;
        c2 = td[A + 2] * pa + td[B + 2] * pb + td[C + 2] * pc + td[F + 2] * pf;
      }
      const luz = px * s[0] + py * s[1] + pz * s[2];
      let f = (luz + 0.05) / 0.14;
      f = f < 0 ? 0 : f > 1 ? 1 : f * f * (3 - 2 * f);
      f *= 0.78 + 0.27 * Math.max(0, luz);
      const o = noche * (1 - f);
      d[k] = c0 * (f + o);
      d[k + 1] = c1 * (f + o) + 6 * (1 - f);
      d[k + 2] = c2 * (f + o) + 22 * (1 - f);
      d[k + 3] = 255 * Math.min(1, (1 - Math.sqrt(q)) * R);
    }
  }
  g.putImageData(img, 0, 0);
  ctx.drawImage(c, x - r, y - r, 2 * r, 2 * r);
}

export { pinta, textura, base, superficie, punto, cruz, unitario, G2R, COSTAS };
