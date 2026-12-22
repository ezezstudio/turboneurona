(function () {
  'use strict';
  const { calma, lienzo, bucle, arrastre, misiones, estrellas, pintaEstrellas, sol, rotulo, numero } = Primaria;
  const { G2R, superficie, base, punto } = Globo;
  const $ = s => document.querySelector(s);
  const DOSPI = 2 * Math.PI, EJE_REAL = 23.4;
  const mod = (a, b) => ((a % b) + b) % b;
  const limita = (x, a, b) => Math.max(a, Math.min(b, x));

  const LUGARES = [
    { id: 'espana', boton: 'Madrid (España)', en: 'España', ciudad: 'Madrid', lat: 40.4, lon: -3.7 },
    { id: 'argentina', boton: 'Buenos Aires (Argentina)', en: 'Argentina', ciudad: 'Buenos Aires', lat: -34.6, lon: -58.4 },
    { id: 'quito', boton: 'Quito (Ecuador)', en: 'Quito', ciudad: 'Quito', lat: -0.2, lon: -78.5 },
    { id: 'polo', boton: 'Polo Norte', en: 'el Polo Norte', ciudad: 'el Polo Norte', lat: 89.9, lon: 0 },
  ];
  const ESTACIONES = ['Primavera', 'Verano', 'Otoño', 'Invierno'];
  const COLORES = ['#9be28a', '#ffd95e', '#ffa766', '#a9d4ff'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const LARGOS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /* ut = hora solar (0 a 24) en el meridiano 0; así, al cambiar de lugar la
     Tierra no se mueve y la hora cambia sola. */
  const E = { dia: 95, ut: 10.25, eje: EJE_REAL, lugar: LUGARES[0], gira: false, traslada: false, agarrada: false };
  let recorrido = 0, sucio = true;

  /* ---------- Astronomía ---------- */
  /* Longitud del Sol: 0° equinoccio de marzo, 90° solsticio de junio. Tiene en
     cuenta que la órbita es una elipse suave (perihelio hacia el 3 de enero). */
  const PERI = 283 * G2R, EXC = 0.0334;
  function lambdaDe(dia) {
    const M = DOSPI * (dia - 3) / 365;
    return mod(M + EXC * Math.sin(M) + PERI, DOSPI);
  }
  function diaDe(lambda) {
    const nu = lambda - PERI;
    return mod((nu - EXC * Math.sin(nu)) / DOSPI * 365 + 3, 365);
  }
  const declinacion = (lambda, eje) => Math.asin(Math.sin(eje * G2R) * Math.sin(lambda));

  function calcula(lugar = E.lugar) {
    const lambda = lambdaDe(E.dia), dec = declinacion(lambda, E.eje);
    const lat = lugar.lat * G2R;
    const c = limita(-Math.tan(lat) * Math.tan(dec), -1, 1);
    const horasLuz = Math.acos(c) / Math.PI * 24;
    const hora = mod(E.ut + lugar.lon / 15, 24);
    const H = (hora - 12) * 15 * G2R;
    const seno = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H);
    /* Un pequeño adelanto para que la estación empiece ya el día señalado */
    const fase = mod((lambda + 1.5 * G2R) / DOSPI * 4 + (lugar.lat < 0 ? 2 : 0), 4);
    return { lambda, dec, lat, horasLuz, hora, H, altura: Math.asin(seno), mediodia: 90 - Math.abs(lat - dec) / G2R, fase, estacion: Math.floor(fase) };
  }

  const conEstaciones = l => l.id === 'espana' || l.id === 'argentina';
  function fecha(dia) {
    let d = Math.floor(mod(dia, 365)), m = 0;
    while (d >= LARGOS[m]) d -= LARGOS[m++];
    return `${d + 1} de ${MESES[m]}`;
  }
  const reloj = h => {
    const t = Math.floor(mod(h, 24) * 60);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  };

  /* ---------- Escena 1: la órbita, vista desde arriba y de lado ---------- */
  const orbita = lienzo($('#orbita'), () => { sucio = true; });
  const campo = estrellas(130, 3);
  const HITOS = [
    { dia: 78, texto: '20 de marzo', l: 0 }, { dia: 171, texto: '21 de junio', l: 90 },
    { dia: 264, texto: '22 de septiembre', l: 180 }, { dia: 354, texto: '21 de diciembre', l: 270 },
  ];

  function medidas() {
    const { w, h } = orbita;
    const corto = w < 480;
    const rx = Math.min(w / 2 - (corto ? 52 : 92), 330);
    const ry = Math.min(h / 2 - 84, rx * 0.6);
    return { cx: w / 2, cy: h / 2, rx, ry, k: ry / rx, r: corto ? 21 : 27, corto };
  }
  /* La Tierra está en el lado contrario al Sol visto desde ella */
  function sitio(M, lambda) {
    return { x: M.cx - M.rx * Math.sin(lambda), y: M.cy - M.ry * Math.cos(lambda) };
  }
  const aPantalla = (M, derecha, fondo, alto) => {
    const s = M.k, c = Math.sqrt(1 - s * s);
    return [derecha, fondo * s + alto * c, -fondo * c + alto * s];
  };

  function eje(ctx, x, y, r, n, largo, ancho, parte) {
    /* parte: 'detras' se pinta antes del globo, 'delante' después */
    for (const lado of [1, -1]) {
      if ((n[2] * lado >= 0) !== (parte === 'delante')) continue;
      ctx.strokeStyle = lado === 1 ? '#ff7a6b' : '#e8eefc'; ctx.lineWidth = ancho; ctx.lineCap = 'round';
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
    ctx.fillStyle = '#0b1433'; ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h);
    ctx.strokeStyle = 'rgba(150,180,235,.55)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(M.cx, M.cy, M.rx, M.ry, 0, 0, 7); ctx.stroke();

    /* Flecha del sentido de giro */
    for (const l of [45, 225]) {
      const a = sitio(M, l * G2R), b = sitio(M, (l + 2) * G2R);
      ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
      ctx.fillStyle = '#96b4eb'; ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-5, -6); ctx.lineTo(-5, 6); ctx.fill(); ctx.restore();
    }

    const n = aPantalla(M, Math.sin(E.eje * G2R), 0, Math.cos(E.eje * G2R));
    for (const m of HITOS) {
      const p = sitio(M, m.l * G2R);
      const cerca = Math.abs(Math.sin((c.lambda - m.l * G2R) / 2)) < 0.12;
      if (!cerca) {
        ctx.fillStyle = 'rgba(160,190,240,.28)';
        ctx.beginPath(); ctx.arc(p.x, p.y, M.r * 0.62, 0, 7); ctx.fill();
        ctx.globalAlpha = 0.5;
        eje(ctx, p.x, p.y, M.r * 0.62, n, 1.5, 2, 'detras'); eje(ctx, p.x, p.y, M.r * 0.62, n, 1.5, 2, 'delante');
        ctx.globalAlpha = 1;
      }
      /* Marzo y septiembre por fuera de la órbita; junio y diciembre por dentro,
         para que la Tierra no los tape al pasar */
      const tam = M.corto ? 11 : 13, lateral = m.l === 90 ? 1 : m.l === 270 ? -1 : 0;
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
      ctx.strokeStyle = '#ffc928'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(t.x, t.y, M.r + 5, 0, 7); ctx.stroke();
      eje(ctx, t.x, t.y, M.r, n, 1.6, 3.5, 'detras');
      Globo.pinta(ctx, t.x, t.y, M.r, Globo.textura('tierra'), { n, s, giro: c.H - E.lugar.lon * G2R });
      eje(ctx, t.x, t.y, M.r, n, 1.6, 3.5, 'delante');
    };
    if (Math.cos(c.lambda) > 0) { tierra(); pintaSol(); } else { pintaSol(); tierra(); }
  }

  const angulo = (x, y) => {
    const M = medidas();
    return Math.atan2(-(x - M.cx) / M.rx, -(y - M.cy) / M.ry);
  };
  arrastre(orbita.canvas, {
    toca(x, y) {
      const M = medidas(), t = sitio(M, lambdaDe(E.dia));
      return Math.hypot(x - t.x, y - t.y) < M.r + 18;
    },
    mueve(x, y) { E.agarrada = true; marcha('traslada', false); avanza(diaDe(mod(angulo(x, y), DOSPI)) - E.dia); },
    suelta() { E.agarrada = false; sucio = true; },
  });

  /* ---------- Escena 2: el globo de cerca, con el Sol siempre a la izquierda ---------- */
  const globo = lienzo($('#globo'), () => { sucio = true; });
  const medGlobo = () => ({ x: globo.w * 0.56, y: globo.h / 2 + 4, r: Math.min(globo.h * 0.36, globo.w * 0.33) });

  function paralelo(ctx, G, b, lat, estilo) {
    const N = 120;
    let antes = null;
    for (let i = 0; i <= N; i++) {
      const p = superficie(b, lat, i / N * DOSPI);
      const q = { x: G.x + p[0] * G.r, y: G.y - p[1] * G.r, z: p[2], luz: -p[0] };
      if (antes && antes.z > -0.01 && q.z > -0.01) {
        ctx.strokeStyle = typeof estilo === 'string' ? estilo : (q.luz > 0 ? '#ffd23f' : '#7fa4ff');
        ctx.lineWidth = typeof estilo === 'string' ? 1.2 : 4;
        ctx.beginPath(); ctx.moveTo(antes.x, antes.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      antes = q;
    }
  }

  function pintaGlobo(c) {
    const { ctx, w, h } = globo;
    if (!w) return;
    const G = medGlobo(), e = E.eje * G2R;
    const n = [-Math.sin(e) * Math.sin(c.lambda), Math.cos(e), Math.sin(e) * Math.cos(c.lambda)];
    const s = [-1, 0, 0], b = base(n, s);
    ctx.fillStyle = '#0b1433'; ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h, 0.8);

    /* Rayos de Sol */
    const g = ctx.createLinearGradient(0, 0, G.x - G.r * 0.5, 0);
    g.addColorStop(0, 'rgba(255,201,40,.42)'); g.addColorStop(1, 'rgba(255,201,40,.05)');
    ctx.fillStyle = g; ctx.fillRect(0, G.y - G.r, G.x, G.r * 2);
    ctx.strokeStyle = ctx.fillStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (const f of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const fin = G.x - G.r * Math.sqrt(1 - f * f) - 12, y = G.y + f * G.r;
      ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(fin - 6, y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(fin, y); ctx.lineTo(fin - 11, y - 6); ctx.lineTo(fin - 11, y + 6); ctx.fill();
    }
    rotulo(ctx, 'Luz del Sol', 10, G.y - G.r - 16, { tam: 14, color: '#ffd95e', alinea: 'left' });

    eje(ctx, G.x, G.y, G.r, n, 1.22, 5, 'detras');
    Globo.pinta(ctx, G.x, G.y, G.r, Globo.textura('tierra'), { n, s, giro: c.H - E.lugar.lon * G2R, noche: 0.2 });
    paralelo(ctx, G, b, 0, 'rgba(255,255,255,.6)');
    if (E.lugar.id !== 'polo') paralelo(ctx, G, b, c.lat, true);
    eje(ctx, G.x, G.y, G.r, n, 1.22, 5, 'delante');
    rotulo(ctx, 'Norte', limita(G.x + n[0] * G.r * 1.22, 30, w - 30) + (n[0] < 0 ? -28 : 30), G.y - n[1] * G.r * 1.22 - 2, { tam: 13, color: '#ff9a8e' });

    /* El lugar elegido */
    const p = superficie(b, c.lat, c.H);
    const x = G.x + p[0] * G.r, y = G.y - p[1] * G.r, detras = p[2] < 0;
    ctx.save();
    if (detras) ctx.setLineDash([4, 4]);
    ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
    ctx.beginPath(); ctx.arc(x, y, 8, 0, 7);
    if (!detras) { ctx.fillStyle = '#e33b3b'; ctx.fill(); }
    ctx.stroke(); ctx.restore();
    const abajo = y < G.y ? -22 : 22;
    rotulo(ctx, (E.lugar.id === 'polo' ? 'Polo Norte' : E.lugar.ciudad) + (detras && E.lugar.id !== 'polo' ? ' (por detrás)' : ''), limita(x, 80, w - 80), y + (E.lugar.id === 'polo' ? 24 : abajo), { tam: 14 });
  }

  arrastre(globo.canvas, {
    toca(x, y) { const G = medGlobo(); return Math.hypot(x - G.x, y - G.y) < G.r; },
    mueve(x, y, dx) {
      E.agarrada = true; marcha('gira', false);
      E.ut = mod(E.ut + dx / medGlobo().r / Math.PI * 12, 24); sucio = true;
    },
    suelta() { E.agarrada = false; sucio = true; },
  });

  /* ---------- Escena 3: el cielo visto desde el suelo ---------- */
  const suelo = lienzo($('#suelo'), () => { sucio = true; });
  const mezcla = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * limita(t, 0, 1)));
  const rgb = c => `rgb(${c.join(',')})`;
  const tramo = (paradas, x) => {
    if (x <= paradas[0][0]) return paradas[0][1];
    for (let i = 1; i < paradas.length; i++) {
      if (x <= paradas[i][0]) return mezcla(paradas[i - 1][1], paradas[i][1], (x - paradas[i - 1][0]) / (paradas[i][0] - paradas[i - 1][0]));
    }
    return paradas[paradas.length - 1][1];
  };
  const CIELO_ALTO = [[-14, [11, 20, 51]], [-4, [40, 52, 110]], [8, [78, 150, 215]], [30, [58, 143, 222]]];
  const CIELO_BAJO = [[-14, [22, 34, 78]], [-5, [120, 84, 120]], [0, [255, 158, 92]], [10, [214, 232, 245]], [30, [186, 224, 248]]];

  function arbol(ctx, x, y, t, fase, luz) {
    /* fase: 0-1 primavera, 1-2 verano, 2-3 otoño, 3-4 invierno; null = siempre verde */
    let hojas = 1, color = [70, 150, 72], flores = 0;
    if (fase !== null) {
      if (fase < 1) { hojas = 0.45 + 0.55 * fase; color = mezcla([150, 205, 105], [70, 150, 72], fase); flores = 1 - fase; }
      else if (fase >= 2 && fase < 3) { const q = fase - 2; hojas = 1 - 0.7 * q * q; color = mezcla(mezcla([110, 155, 66], [232, 140, 40], q * 2.2), [186, 84, 36], (q - 0.5) * 2); }
      else if (fase >= 3) { hojas = 0.45 * Math.max(0, (fase - 3.75) * 4); color = [150, 205, 105]; }
    }
    const tono = c => rgb(mezcla([18, 26, 54], c, luz));
    ctx.strokeStyle = tono([112, 78, 52]); ctx.lineCap = 'round';
    const rama = (x0, y0, a, l, g, k) => {
      const x1 = x0 + Math.cos(a) * l, y1 = y0 - Math.sin(a) * l;
      ctx.lineWidth = g; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      if (k) { rama(x1, y1, a + 0.5, l * 0.72, g * 0.62, k - 1); rama(x1, y1, a - 0.45, l * 0.75, g * 0.62, k - 1); }
    };
    rama(x, y, Math.PI / 2, t * 0.36, t * 0.09, 3);
    const copa = [[0, 0.78, 0.25], [-0.24, 0.64, 0.2], [0.25, 0.66, 0.2], [-0.12, 0.95, 0.18], [0.14, 0.94, 0.18]];
    if (hojas > 0.02) {
      ctx.fillStyle = tono(color);
      for (const [a, b, r] of copa) { ctx.beginPath(); ctx.arc(x + a * t, y - b * t, r * t * (0.35 + 0.65 * hojas), 0, 7); ctx.fill(); }
    }
    if (flores > 0.05) {
      ctx.fillStyle = tono([255, 176, 205]);
      for (let i = 0; i < 22; i++) {
        const [a, b, r] = copa[i % 5], g = i * 2.4, q = r * 0.75 * ((i % 4) + 1) / 4;
        ctx.beginPath(); ctx.arc(x + (a + Math.cos(g) * q) * t, y - (b + Math.sin(g) * q) * t, t * 0.034 * flores, 0, 7); ctx.fill();
      }
    }
    if (fase !== null && fase > 2.35 && fase < 3.3) {
      ctx.fillStyle = tono([214, 112, 40]);
      for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(x + (((i * 37) % 100) / 100 - 0.5) * t * 1.3, y + 3 + (i % 4) * 4, 4, 2, i, 0, 7); ctx.fill(); }
    }
  }

  function pintaSuelo(c) {
    const { ctx, w, h } = suelo;
    if (!w) return;
    const L = E.lugar, grados = c.altura / G2R, polo = L.id === 'polo';
    const yH = h * 0.78, R = Math.min(w * 0.42, yH - 30), cx = w / 2;
    const luz = limita((grados + 8) / 18, 0.32, 1);
    const g = ctx.createLinearGradient(0, 0, 0, yH);
    g.addColorStop(0, rgb(tramo(CIELO_ALTO, grados))); g.addColorStop(1, rgb(tramo(CIELO_BAJO, grados)));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (grados < 0) pintaEstrellas(ctx, campo, w, yH, limita(-grados / 12, 0, 1));

    /* En el norte se mira al sur (el este queda a la izquierda); en el sur, al revés */
    const lado = L.lat < -10 ? 1 : -1;
    const enCielo = (dec, H) => {
      const este = -Math.cos(dec) * Math.sin(H);
      const alto = Math.sin(c.lat) * Math.sin(dec) + Math.cos(c.lat) * Math.cos(dec) * Math.cos(H);
      return [cx + lado * este * R * (w > 520 ? 1.05 : 1), yH - alto * R];
    };
    const camino = (dec, color, ancho, rayas) => {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.setLineDash(rayas);
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) { const [x, y] = enCielo(dec, (i / 96 - 0.5) * DOSPI); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
    };
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, yH); ctx.clip();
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
      ctx.fillStyle = tono([232, 243, 250]); ctx.fillRect(0, yH, w, h - yH);
      ctx.fillStyle = tono([176, 208, 230]);
      for (const [x, a, b] of [[0.12, 60, 16], [0.3, 40, 24], [0.8, 74, 20], [0.94, 40, 10]]) {
        ctx.beginPath(); ctx.moveTo(w * x - a / 2, yH + 1); ctx.lineTo(w * x - a * 0.2, yH - b); ctx.lineTo(w * x + a * 0.15, yH - b * 0.7); ctx.lineTo(w * x + a / 2, yH + 1); ctx.fill();
      }
      ctx.strokeStyle = tono([120, 70, 50]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, yH + 16); ctx.lineTo(cx, yH - 34); ctx.stroke();
      ctx.fillStyle = tono([227, 59, 59]); ctx.beginPath(); ctx.moveTo(cx + 2, yH - 34); ctx.lineTo(cx + 30, yH - 25); ctx.lineTo(cx + 2, yH - 16); ctx.fill();
    } else {
      for (const [x, a, b] of [[0.86, 190, 46], [0.7, 130, 30]]) {
        const px = w * x, W = Math.min(a, w * 0.4);
        ctx.fillStyle = tono([112, 134, 158]);
        ctx.beginPath(); ctx.moveTo(px - W / 2, yH + 1); ctx.lineTo(px, yH - b); ctx.lineTo(px + W / 2, yH + 1); ctx.fill();
        if (invierno) {
          ctx.fillStyle = tono([246, 250, 255]);
          ctx.beginPath(); ctx.moveTo(px - W * 0.23, yH - b * 0.54); ctx.lineTo(px, yH - b); ctx.lineTo(px + W * 0.23, yH - b * 0.54); ctx.lineTo(px + W * 0.08, yH - b * 0.66); ctx.lineTo(px - W * 0.05, yH - b * 0.5); ctx.fill();
        }
      }
      const seco = conEstaciones(L) && E.eje >= 3;
      const hierba = !seco ? [104, 168, 84] : [[122, 186, 88], [176, 178, 84], [158, 142, 78], [150, 160, 128]][c.estacion];
      ctx.fillStyle = tono(hierba); ctx.fillRect(0, yH, w, h - yH);
      arbol(ctx, w * 0.16, yH + 14, Math.min(100, h * 0.4), seco ? c.fase : null, luz);
    }
    const [izq, der] = polo ? ['', ''] : lado < 0 ? ['Este', 'Oeste'] : ['Oeste', 'Este'];
    rotulo(ctx, izq, 12, h - 16, { tam: 13, alinea: 'left' });
    rotulo(ctx, der, w - 12, h - 16, { tam: 13, alinea: 'right' });
    rotulo(ctx, polo ? 'El Sol da vueltas alrededor' : lado < 0 ? 'Mirando al sur' : 'Mirando al norte', cx, h - 16, { tam: 13 });
  }

  /* ---------- Textos ---------- */
  function explica(c) {
    const L = E.lugar, dec = c.dec / G2R;
    if (E.eje < 3) return ['Sin estaciones', 'Con el eje recto, el Sol hace el mismo camino por el cielo todos los días del año. No hay verano ni invierno.'];
    if (L.id === 'quito') return ['Aquí no hay cuatro estaciones', 'Quito está casi en el ecuador, en la mitad de la Tierra. El Sol sube mucho todo el año y los días duran siempre unas 12 horas.'];
    if (L.id === 'polo') {
      if (dec > 0.3) return ['De día las 24 horas', 'El Polo Norte está inclinado hacia el Sol. Aunque la Tierra gire, aquí el Sol no se pone.'];
      if (dec < -0.3) return ['De noche las 24 horas', 'El Polo Norte está inclinado hacia el lado contrario al Sol. Aunque la Tierra gire, aquí no sale el Sol.'];
      return ['El Sol está en el horizonte', 'Aquí solo hay un amanecer y un atardecer en todo el año, y uno de ellos es ahora.'];
    }
    const mitad = L.lat > 0 ? 'norte' : 'sur';
    return [`${ESTACIONES[c.estacion]} en ${L.en}`, [
      'Cada día el Sol sube un poco más y hay más horas de luz. Empieza a hacer calor.',
      `La mitad ${mitad} de la Tierra está inclinada hacia el Sol. El Sol sube mucho y los días son largos: hace calor.`,
      'Cada día el Sol sube un poco menos y hay menos horas de luz. Empieza a refrescar.',
      `La mitad ${mitad} de la Tierra está inclinada hacia el lado contrario al Sol. El Sol sube poco y los días son cortos: hace frío.`,
    ][c.estacion]];
  }

  const pon = (s, t) => { const e = $(s); if (e.textContent !== t) e.textContent = t; };
  function textos(c) {
    const [titulo, porque] = explica(c);
    pon('#estacion', titulo); pon('#porque', porque);
    pon('#suelo-titulo', `El cielo desde ${E.lugar.ciudad}: ${c.altura > 0 ? 'es de día' : 'es de noche'}`);
    const min = Math.round(c.horasLuz * 60);
    pon('#luz', `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ''}`);
    pon('#altura', c.mediodia > 0 ? `${numero(c.mediodia)}° (lo máximo es 90°)` : 'No sale');
    $('#tramo').style.left = `${(12 - c.horasLuz / 2) / 24 * 100}%`;
    $('#tramo').style.width = `${c.horasLuz / 24 * 100}%`;
    $('#aguja').style.left = `${c.hora / 24 * 100}%`;
    pon('#dia-txt', fecha(E.dia)); pon('#hora-txt', reloj(c.hora));
    $('#dia').value = Math.floor(E.dia); $('#dia').setAttribute('aria-valuetext', fecha(E.dia));
    $('#hora').value = c.hora * 60; $('#hora').setAttribute('aria-valuetext', reloj(c.hora));
    $('#eje').value = E.eje;
    pon('#eje-txt', `${numero(E.eje, 1)}°`);
    $('#b-eje').disabled = Math.abs(E.eje - EJE_REAL) < 0.05;
  }

  /* ---------- Misiones ---------- */
  const quieta = s => !s.gira && !s.traslada && !s.agarrada;
  const reto = misiones($('#misiones'), [
    { texto: 'Gira la Tierra y párala cuando en Madrid sea de noche.',
      pista: 'Elige Madrid y arrastra el globo grande hasta que el punto rojo quede en la parte oscura.',
      logro: 'Cuando tu lado de la Tierra no mira al Sol, es de noche. Eso lo hace la rotación.',
      prueba: s => quieta(s) && s.lugar.id === 'espana' && s.altura < -0.02 },
    { texto: 'Mueve la Tierra alrededor del Sol y párala cuando en España sea verano.',
      pista: 'Arrastra la Tierra pequeña por su camino hasta el 21 de junio.',
      logro: 'En verano, la mitad norte está inclinada hacia el Sol.',
      prueba: s => quieta(s) && s.lugar.id === 'espana' && s.eje >= 3 && s.estacion === 1 },
    { texto: 'Es verano en España. ¿Qué estación es a la vez en Argentina? Viaja hasta allí sin cambiar el día.',
      pista: 'Pon un día de verano en España, como el 10 de julio, y pulsa Buenos Aires.',
      logro: 'Es invierno: cuando la mitad norte se inclina hacia el Sol, la mitad sur se inclina hacia el otro lado.',
      prueba: s => quieta(s) && s.lugar.id === 'argentina' && s.eje >= 3 && s.estacion === 3 },
    { texto: 'Busca un día en el que en el Polo Norte no se haga de noche.',
      pista: 'Elige el Polo Norte y mueve la Tierra hasta que el norte se incline hacia el Sol.',
      logro: 'Se llama sol de medianoche. En el Polo Norte el Sol está medio año sin ponerse.',
      prueba: s => quieta(s) && s.lugar.id === 'polo' && s.dec > 0.02 },
    { texto: 'Pon la inclinación a 0° y da una vuelta entera al Sol. ¿Cambian las estaciones?',
      pista: 'Baja la inclinación hasta 0° y pulsa «Dar la vuelta». Fíjate en las horas de luz.',
      logro: 'Nada cambia: sin inclinación no hay estaciones. ¡Ese es el secreto!',
      alEmpezar: () => { recorrido = 0; },
      prueba: s => s.eje < 1 && s.recorrido >= 360 },
    { texto: 'Con la inclinación real, busca en España un día en el que haya las mismas horas de luz que de noche.',
      pista: 'Tienen que ser 12 horas de luz. Pasa dos veces al año, en marzo y en septiembre.',
      logro: 'Ese día se llama equinoccio, que quiere decir «noche igual».',
      prueba: s => quieta(s) && s.lugar.id === 'espana' && Math.abs(s.eje - EJE_REAL) < 2 && Math.abs(s.horasLuz - 12) < 0.12 },
  ]);

  /* ---------- Mandos ---------- */
  function avanza(d) {
    /* d puede cruzar el fin de año al arrastrar */
    if (d > 182) d -= 365; else if (d < -182) d += 365;
    E.dia = mod(E.dia + d, 365);
    recorrido = E.eje < 1 ? recorrido + Math.abs(d) : 0;
    sucio = true;
  }
  function marcha(cual, si) {
    E[cual] = si; sucio = true;
    $('#b-ano').textContent = E.traslada ? 'Parar' : 'Dar la vuelta';
    $('#b-giro').textContent = E.gira ? 'Parar' : 'Girar';
  }
  $('#b-ano').addEventListener('click', () => marcha('traslada', !E.traslada));
  $('#b-giro').addEventListener('click', () => marcha('gira', !E.gira));

  LUGARES.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'boton suave'; b.textContent = l.boton;
    b.addEventListener('click', () => { E.lugar = l; marcaLugar(); sucio = true; });
    $('#lugares').append(b);
  });
  const marcaLugar = () => [...$('#lugares').children].forEach((b, i) => b.setAttribute('aria-pressed', LUGARES[i] === E.lugar));

  /* Mientras se mueve un mando, las misiones esperan a que se suelte */
  for (const [id, cual, aplica] of [
    ['#dia', 'traslada', v => avanza(v - Math.floor(E.dia))],
    ['#hora', 'gira', v => { E.ut = mod(v / 60 - E.lugar.lon / 15, 24); }],
    ['#eje', null, v => { E.eje = v; if (v >= 1) recorrido = 0; }],
  ]) {
    const mando = $(id);
    mando.addEventListener('input', () => {
      const v = Number(mando.value);
      E.agarrada = true;
      if (cual) marcha(cual, false);
      aplica(v); sucio = true;
    });
    mando.addEventListener('change', () => { E.agarrada = false; sucio = true; });
  }
  $('#b-eje').addEventListener('click', () => { E.eje = EJE_REAL; recorrido = 0; sucio = true; });

  marcaLugar(); marcha('gira', false); marcha('traslada', false);

  bucle(dt => {
    if (E.gira) {
      E.ut += dt * 24 / 10;            /* un día en 10 segundos */
      if (E.ut >= 24) { E.ut -= 24; if (!E.traslada && !E.agarrada) avanza(1); }
      sucio = true;
    }
    if (E.traslada && !E.agarrada) avanza(dt * 365 / 24); /* un año en 24 segundos */
    if (!sucio) return;
    sucio = false;
    const c = calcula();
    pintaOrbita(c); pintaGlobo(c); pintaSuelo(c); textos(c);
    reto.comprueba({ ...E, ...c, recorrido });
  });
})();
