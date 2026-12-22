/* Dibuja esferas iluminadas (planetas) en un canvas 2D, sin librerías.
   Uso:  Globo.pinta(ctx, x, y, radio, Globo.textura('tierra'), { n, s, giro })
     n    = eje de rotación (hacia el polo norte), en coordenadas de pantalla
     s    = dirección hacia el Sol, en coordenadas de pantalla
     giro = ángulo de rotación en radianes, medido desde el mediodía
   Coordenadas de pantalla: x derecha, y arriba, z hacia quien mira. */
(function () {
  'use strict';

  const G2R = Math.PI / 180;

  /* ---------- Vectores ---------- */
  const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cruz = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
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
    const sl = Math.sin(lat), cl = Math.cos(lat);
    const cm = cl * Math.cos(h), ce = cl * Math.sin(h);
    return [0, 1, 2].map(i => sl * b.n[i] + cm * b.m[i] + ce * b.e[i]);
  }

  /* ---------- Ruido suave que encaja en horizontal ---------- */
  function azar(x, y, semilla) {
    const v = Math.sin(x * 127.1 + y * 311.7 + semilla * 74.7) * 43758.5453;
    return v - Math.floor(v);
  }
  function ruido(u, v, celdas, semilla) {
    const x = u * celdas, y = v * celdas / 2;
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = (i, j) => azar((x0 + i + celdas) % celdas, y0 + j, semilla);
    return (a(0, 0) * (1 - sx) + a(1, 0) * sx) * (1 - sy) +
           (a(0, 1) * (1 - sx) + a(1, 1) * sx) * sy;
  }
  function nubes(u, v, celdas, semilla) {
    return ruido(u, v, celdas, semilla) * 0.55 +
           ruido(u, v, celdas * 2, semilla + 1) * 0.3 +
           ruido(u, v, celdas * 4, semilla + 2) * 0.15;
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
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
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
        let du = Math.abs(u - hu); if (du > 0.5) du = 1 - du;
        du *= Math.sin(v * Math.PI);
        const r = Math.hypot(du, (v - hv) / 2) / hr;
        if (r < 1) t -= 0.16 * (1 - r * 0.6); else if (r < 1.3) t += 0.12;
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
      const vv = v + (nubes(u, v * 4 % 1, 16, semilla) - 0.5) * ondas;
      let c = color(vv);
      if (mancha) {
        const r = Math.hypot((u - mancha.u) / mancha.ru, (v - mancha.v) / mancha.rv);
        if (r < 1) c = mezcla(hex(mancha.color), c, r * r * 0.6);
        else if (r < 1.35) c = mezcla(c, [255, 250, 240], 0.45);
      }
      return c;
    });
  }

  /* Costas muy simplificadas, en [longitud, latitud] */
  const TIERRAS = [
    [[-168,66],[-156,71],[-140,70],[-125,70],[-110,68],[-95,69],[-82,68],[-86,64],[-94,60],[-92,57],[-82,55],[-80,51],[-78,55],[-77,62],[-70,61],[-65,59],[-61,55],[-56,52],[-66,49],[-61,46],[-70,43],[-75,39],[-76,35],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,21],[-94,18],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-78,9],[-80,7],[-85,10],[-92,14],[-97,16],[-105,20],[-109,25],[-113,31],[-114,30],[-110,23],[-115,30],[-118,34],[-124,40],[-124,48],[-132,55],[-141,60],[-152,59],[-162,55],[-158,58],[-166,62]],
    [[-44,60],[-52,65],[-55,70],[-68,76],[-60,82],[-32,83],[-18,79],[-22,71],[-38,66]],
    [[-62,66],[-78,73],[-90,73],[-72,66]], [[-90,77],[-62,82],[-75,83],[-95,80]], [[-118,70],[-105,73],[-102,69]],
    [[-85,22],[-75,20],[-78,22]],
    [[-78,8],[-72,12],[-62,10],[-52,5],[-50,0],[-44,-2],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-54,-34],[-57,-37],[-62,-39],[-65,-43],[-68,-50],[-66,-55],[-73,-53],[-74,-45],[-72,-35],[-70,-20],[-76,-14],[-81,-5],[-78,1]],
    [[-6,35],[10,37],[11,33],[20,31],[32,31],[37,21],[43,12],[51,12],[47,4],[40,-4],[40,-14],[35,-20],[32,-28],[27,-34],[18,-34],[12,-17],[13,-6],[9,2],[5,6],[-8,4],[-16,12],[-17,21],[-10,30]],
    [[-9,37],[-9,43],[-1,43.5],[-4,48],[2,51],[8,54],[9,57],[12,54.5],[20,55],[23,59],[29,60],[22,61],[25,65],[18,61],[17,57],[13,55.5],[11,59],[5,59],[6,63],[15,69],[26,71],[40,67],[44,68],[60,69],[68,72],[80,73],[104,77],[113,74],[140,73],[160,70],[180,69],[178,63],[163,60],[162,56],[157,51],[156,58],[143,59],[136,54],[141,52],[135,44],[129,41],[129,35],[126,35],[125,39],[118,39],[122,37],[120,33],[122,29],[117,23],[108,21],[109,12],[105,9],[101,13],[103,1],[99,8],[97,16],[91,22],[86,20],[80,15],[80,11],[77,8],[73,16],[72,21],[67,25],[57,26],[50,30],[52,25],[56,25],[60,22],[55,17],[44,13],[39,21],[35,28],[35,32],[36,36],[28,36.5],[27,40],[23,40],[23,37],[19,41],[13,45],[18,40],[16,38],[10,44],[3,43],[0,40],[-2,37]],
    [[-5,50],[1,51],[0,53],[-2,57],[-5,58],[-4,54]], [[-10,52],[-6,52],[-6,55],[-9,54]], [[-24,65],[-22,66],[-14,65],[-18,63.5]],
    [[130,32],[136,34],[141,36],[142,40],[145,44],[141,45],[140,40],[136,36]],
    [[95,5],[104,-2],[106,-6],[100,0]], [[106,-6],[114,-8],[114,-7]], [[109,1],[117,7],[118,1],[115,-4],[110,-3]],
    [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]], [[120,18],[122,18],[126,7],[122,10]], [[120,0],[124,1],[121,-5]],
    [[114,-22],[122,-18],[130,-12],[136,-12],[140,-17],[142,-11],[146,-19],[153,-26],[150,-37],[144,-38],[138,-35],[131,-31],[124,-33],[115,-34]],
    [[173,-35],[178,-38],[174,-41],[168,-46],[172,-41]], [[44,-16],[49,-12],[50,-16],[47,-25],[44,-23]],
  ];
  /* [longitud, latitud, radio en longitud, radio en latitud] */
  const DESIERTOS = [[8,23,24,8],[45,24,12,8],[62,38,14,6],[100,42,14,5],[132,-25,14,7],[-112,34,7,6],[-69,-24,3,8],[20,-24,5,5]];
  const HIELOS = [[-42,73,26,13]];

  function tierra() {
    const w = 1024, h = 512;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    const X = lon => (lon + 180) / 360 * w, Y = lat => (90 - lat) / 180 * h;
    const mar = g.createLinearGradient(0, 0, 0, h);
    mar.addColorStop(0, '#2b6fae'); mar.addColorStop(0.5, '#1c74c4'); mar.addColorStop(1, '#2b6fae');
    g.fillStyle = mar; g.fillRect(0, 0, w, h);

    const ruta = () => {
      g.beginPath();
      for (const t of TIERRAS) {
        t.forEach(([lon, lat], i) => i ? g.lineTo(X(lon), Y(lat)) : g.moveTo(X(lon), Y(lat)));
        g.closePath();
      }
    };
    ruta();
    g.lineJoin = 'round';
    g.strokeStyle = '#4c9fd8'; g.lineWidth = 9; g.stroke();
    g.strokeStyle = '#4f9d53'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#4f9d53'; g.fill('nonzero');
    g.save(); ruta(); g.clip('nonzero');
    const manchas = (lista, color) => {
      for (const [lon, lat, rx, ry] of lista) {
        g.save();
        g.translate(X(lon), Y(lat)); g.scale(rx / 360 * w, ry / 180 * h);
        const r = g.createRadialGradient(0, 0, 0.45, 0, 0, 1);
        r.addColorStop(0, color); r.addColorStop(1, color + '00');
        g.fillStyle = r; g.fillRect(-1, -1, 2, 2);
        g.restore();
      }
    };
    manchas(DESIERTOS, '#dcbf7e');
    manchas(HIELOS, '#f4f8fb');
    g.restore();
    /* Mares interiores */
    g.fillStyle = '#2f7fc4';
    for (const [lon, lat, rx, ry] of [[34, 43, 6, 2.2], [51, 42, 2.5, 5], [-85, 45, 5, 2]]) {
      g.beginPath(); g.ellipse(X(lon), Y(lat), rx / 360 * w, ry / 180 * h, 0, 0, 7); g.fill();
    }
    /* Antártida y hielo del Ártico */
    g.fillStyle = '#f4f8fb';
    g.beginPath(); g.moveTo(0, h);
    for (let i = 0; i <= 72; i++) {
      const lon = -180 + i * 5;
      const lat = -70 + 3 * Math.sin(lon * 3 * G2R) - (lon < -20 && lon > -65 ? 6 : 0) + (lon > -70 && lon < -55 ? 5 : 0) - (lon > 160 || lon < -150 ? 7 : 0);
      g.lineTo(X(lon), Y(lat));
    }
    g.lineTo(w, h); g.fill();
    g.beginPath(); g.moveTo(0, 0);
    for (let i = 0; i <= 72; i++) g.lineTo(i / 72 * w, Y(80 + 2 * Math.sin(i * 2 * Math.PI * 4 / 72)));
    g.lineTo(w, 0); g.fill();
    return { w, h, d: g.getImageData(0, 0, w, h).data };
  }

  const RECETAS = {
    mercurio: () => rocoso([[0.15, '#5f5a57'], [0.5, '#9a938d'], [0.85, '#cfc8c0']], 3, 60),
    venus: () => gaseoso([[0, '#d9b36a'], [0.2, '#f0d79c'], [0.4, '#e2b968'], [0.55, '#f5e2b4'], [0.75, '#dfb25f'], [1, '#e9cb8b']], 7, 0.35),
    tierra,
    marte: () => rocoso([[0.2, '#7d3a22'], [0.45, '#c1603a'], [0.8, '#e39a63']], 11, 14, true),
    jupiter: () => gaseoso([[0, '#a98563'], [0.14, '#d8c0a0'], [0.24, '#b98a62'], [0.3, '#efe2cb'], [0.37, '#a9683f'], [0.44, '#c98f63'], [0.47, '#f5ead6'], [0.55, '#f1e1c4'], [0.58, '#b0714a'], [0.65, '#e9d6b8'], [0.74, '#c19a74'], [0.82, '#dcc6a6'], [1, '#9d7a5b']], 5, 0.05, { u: 0.5, v: 0.63, ru: 0.045, rv: 0.05, color: '#c4492c' }),
    saturno: () => gaseoso([[0, '#b79b64'], [0.2, '#dcc38c'], [0.35, '#ecd9a8'], [0.48, '#f4e6bf'], [0.6, '#e2ca92'], [0.75, '#d3b87e'], [1, '#ab8f5b']], 9, 0.03),
    urano: () => gaseoso([[0, '#d4f3f3'], [0.4, '#a5e0e5'], [1, '#86cbd6']], 13, 0.05),
    neptuno: () => gaseoso([[0, '#3a5fc4'], [0.3, '#4f7fe0'], [0.5, '#6796ec'], [0.7, '#4270d3'], [1, '#3152ab']], 17, 0.09, { u: 0.4, v: 0.6, ru: 0.04, rv: 0.04, color: '#2a479b' }),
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
    const d = img.data, b = base(n, s), R = D / 2;
    const { w, h, d: td } = tex, DOSPI = 2 * Math.PI;
    for (let j = 0; j < D; j++) {
      const py = 1 - (j + 0.5) / R;
      for (let i = 0; i < D; i++) {
        const k = (j * D + i) * 4;
        const px = (i + 0.5) / R - 1;
        const q = px * px + py * py;
        if (q >= 1) { d[k + 3] = 0; continue; }
        const pz = Math.sqrt(1 - q);
        const pn = px * b.n[0] + py * b.n[1] + pz * b.n[2];
        const pm = px * b.m[0] + py * b.m[1] + pz * b.m[2];
        const pe = px * b.e[0] + py * b.e[1] + pz * b.e[2];
        let u = (Math.atan2(pe, pm) - giro) / DOSPI + 0.5;
        u -= Math.floor(u);
        const v = 0.5 - Math.asin(pn > 1 ? 1 : pn < -1 ? -1 : pn) / Math.PI;
        const t = (Math.min(h - 1, (v * h) | 0) * w + Math.min(w - 1, (u * w) | 0)) * 4;
        const luz = px * s[0] + py * s[1] + pz * s[2];
        let f = (luz + 0.05) / 0.14;
        f = f < 0 ? 0 : f > 1 ? 1 : f * f * (3 - 2 * f);
        f *= 0.78 + 0.27 * Math.max(0, luz);
        const o = noche * (1 - f);
        d[k] = td[t] * (f + o);
        d[k + 1] = td[t + 1] * (f + o) + 6 * (1 - f);
        d[k + 2] = td[t + 2] * (f + o) + 22 * (1 - f);
        d[k + 3] = 255 * Math.min(1, (1 - Math.sqrt(q)) * R);
      }
    }
    g.putImageData(img, 0, 0);
    ctx.drawImage(c, x - r, y - r, 2 * r, 2 * r);
  }

  window.Globo = { pinta, textura, base, superficie, punto, cruz, unitario, G2R };
})();
