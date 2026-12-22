(function () {
  'use strict';
  const { calma, lienzo, bucle, misiones, estrellas, pintaEstrellas, sol, rotulo, numero } = Primaria;
  const { G2R } = Globo;
  const $ = s => document.querySelector(s);

  /* diámetro en km · distancia en millones de km · año en días terrestres
     inclinación del eje en grados · radio = tamaño inventado de la vista Órbitas
     Datos sin cotejar uno a uno; para comprobarlos: nssdc.gsfc.nasa.gov/planetary/factsheet */
  const PLANETAS = [
    { id: 'mercurio', nombre: 'Mercurio', color: '#9a938d', diametro: 4879, distancia: 57.9, ano: 88, eje: 0, radio: 6,
      dia: '176 días', lunas: 'Ninguna', calor: 'De −180 a 430 °C', luz: '3 minutos',
      dato: 'Es el planeta más pequeño y el más rápido: da una vuelta al Sol en solo 88 días.' },
    { id: 'venus', nombre: 'Venus', color: '#e6c27a', diametro: 12104, distancia: 108.2, ano: 224.7, eje: 177, radio: 9,
      dia: '117 días', lunas: 'Ninguna', calor: 'Unos 464 °C', luz: '6 minutos',
      dato: 'Es el planeta más caliente, aunque Mercurio está más cerca del Sol. Sus nubes atrapan el calor como una manta muy gorda.' },
    { id: 'tierra', nombre: 'La Tierra', color: '#2b7cc9', diametro: 12756, distancia: 149.6, ano: 365.25, eje: 23.4, radio: 9.5,
      dia: '24 horas', lunas: '1', calor: 'Unos 15 °C', luz: '8 minutos',
      dato: 'Es nuestra casa y el único lugar donde sabemos que hay vida. La mayor parte de su superficie es agua.' },
    { id: 'marte', nombre: 'Marte', color: '#c1603a', diametro: 6792, distancia: 228, ano: 687, eje: 25.2, radio: 7.5,
      dia: '24 h y 40 min', lunas: '2', calor: 'Unos −65 °C', luz: '13 minutos',
      dato: 'Es rojo porque su suelo está lleno de óxido, como un clavo viejo. Tiene el volcán más alto conocido: el monte Olimpo.' },
    { id: 'jupiter', nombre: 'Júpiter', color: '#c99a6e', diametro: 142984, distancia: 778.5, ano: 4331, eje: 3.1, radio: 24,
      dia: 'Casi 10 horas', lunas: 'Más de 100', calor: 'Unos −110 °C', luz: '43 minutos',
      dato: 'Es el más grande. Su mancha roja es una tormenta gigante en la que cabría la Tierra entera.' },
    { id: 'saturno', nombre: 'Saturno', color: '#e2ca92', diametro: 120536, distancia: 1432, ano: 10747, eje: 26.7, radio: 19, anillos: true,
      dia: 'Casi 11 horas', lunas: 'Más de 290', calor: 'Unos −140 °C', luz: '1 h y 20 min',
      dato: 'Sus anillos están hechos de trozos de hielo y roca. Algunos son como un grano de arena y otros como una casa.' },
    { id: 'urano', nombre: 'Urano', color: '#9bdbe1', diametro: 51118, distancia: 2867, ano: 30589, eje: 97.8, radio: 14,
      dia: '17 horas', lunas: 'Casi 30', calor: 'Unos −195 °C', luz: '2 h y 40 min',
      dato: 'Gira tumbado, como una pelota que rueda por su órbita. Seguramente algo enorme chocó con él hace mucho tiempo.' },
    { id: 'neptuno', nombre: 'Neptuno', color: '#4270d3', diametro: 49528, distancia: 4515, ano: 59800, eje: 28.3, radio: 14,
      dia: '16 horas', lunas: '16', calor: 'Unos −200 °C', luz: '4 h y 10 min',
      dato: 'Es el más lejano y el que tarda más en dar la vuelta al Sol. Allí soplan los vientos más rápidos de todos los planetas.' },
  ];
  const UA = 149.6;
  PLANETAS.forEach((p, i) => {
    p.fase = (i * 137.5 + 20) * G2R;
    p.tex = Globo.textura(p.id);
    p.x = p.y = 0;
    p.r = 5;
  });

  const VELOCIDADES = [1, 5, 10, 30, 100, 365.25, 3652.5];
  const LEYENDAS = {
    orbitas: 'Los planetas y sus distancias están cambiados de tamaño para que se vean bien. Lo que tarda cada uno en dar la vuelta sí es de verdad, comparado con los demás.',
    distancias: 'Ahora las distancias son las de verdad. Usa la lupa para acercarte. A esta escala los planetas serían tan pequeños que no se verían: los puntos solo marcan dónde están.',
    tamanos: 'Estos son los tamaños de verdad, unos al lado de otros. El Sol es tan grande que solo cabe un trozo.',
  };

  let vista = 'orbitas', elegido = PLANETAS[2], andando = !calma;
  let dias = 0, giro = 0, velocidad = VELOCIDADES[3], uaVisibles = 31, edad = 8, sucio = true;
  const campo = estrellas(170, 5);

  /* ---------- Escena ---------- */
  const cielo = lienzo($('#cielo'), () => { sucio = true; });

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
    ctx.translate(x, y); ctx.rotate(ang);
    /* Con el norte hacia ti, la mitad cercana es la de abajo */
    const cerca = n[2] >= 0;
    const [ini, fin] = delante === cerca ? [0, Math.PI] : [Math.PI, 2 * Math.PI];
    for (const [a, g, c] of [[1.38, 0.2, '#9c8557'], [1.66, 0.3, '#e0cb98'], [2.02, 0.26, '#bfa673']]) {
      ctx.strokeStyle = c; ctx.lineWidth = r * g;
      ctx.save(); ctx.scale(1, aplasta);
      ctx.beginPath(); ctx.arc(0, 0, r * a, ini, fin); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function planeta(ctx, p, x, y, r, v) {
    if (p.anillos) anillos(ctx, x, y, r, v.n, false);
    Globo.pinta(ctx, x, y, r, p.tex, { ...v, giro, noche: 0.42 });
    if (p.anillos) anillos(ctx, x, y, r, v.n, true);
  }

  function marca(ctx, p) {
    ctx.strokeStyle = '#ffc928'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(p.x, p.y, (p.anillos && vista !== 'distancias' ? p.r * 2.2 : p.r) + 6, 0, 7); ctx.stroke();
  }

  function vistaOrbitas(ctx, w, h) {
    const cx = w / 2, cy = h / 2, real = vista === 'distancias';
    const rx = w / 2 - (w < 500 ? 26 : 50);
    const k = Math.max(0.36, Math.min(0.92, (h / 2 - 34) / rx));
    const R = Math.min(rx, (h / 2 - 30) / k);
    const cosA = Math.sqrt(1 - k * k);
    const f = Math.max(0.5, Math.min(1.1, R / 460));
    const rSol = real ? 7 : Math.max(13, R * 0.062);
    const primera = rSol + R * 0.055;

    PLANETAS.forEach((p, i) => {
      p.a = real ? p.distancia / UA / uaVisibles * R : primera + (R - primera) * (i + 0.35) / 7.35;
      p.r = real ? 4 + p.radio / 8 : p.radio * f;
      const ang = p.fase + dias / p.ano * 2 * Math.PI;
      p.dx = Math.cos(ang); p.dy = Math.sin(ang);
      p.x = cx + p.a * p.dx; p.y = cy - p.a * p.dy * k;
    });

    for (const p of PLANETAS) {
      ctx.strokeStyle = p === elegido ? '#ffc928' : 'rgba(150,180,235,.42)';
      ctx.lineWidth = p === elegido ? 2 : 1.2;
      ctx.beginPath(); ctx.ellipse(cx, cy, p.a, p.a * k, 0, 0, 7); ctx.stroke();
    }

    const orden = [...PLANETAS].sort((a, b) => b.dy - a.dy);
    let solPintado = false;
    const pintaSol = () => { sol(ctx, cx, cy, rSol); solPintado = true; };
    for (const p of orden) {
      if (!solPintado && p.dy < 0) pintaSol();
      if (p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) continue;
      planeta(ctx, p, p.x, p.y, p.r, vectores(p, -p.dx, -p.dy, k, cosA));
    }
    if (!solPintado) pintaSol();

    /* Nombres: primero el elegido; los que se pisan no se escriben */
    const tam = w < 500 ? 12 : 14, puestos = [];
    for (const p of [elegido, ...[...PLANETAS].reverse().filter(q => q !== elegido)]) {
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) continue;
      ctx.font = `600 ${tam}px ${getComputedStyle(document.body).fontFamily}`;
      const ancho = ctx.measureText(p.nombre).width / 2 + 3;
      const x = Math.max(ancho + 4, Math.min(w - ancho - 4, p.x));
      const alto = (p.anillos && !real ? p.r * 1.25 : p.r) + 14;
      const y = p.y + alto > h - 8 ? p.y - alto : p.y + alto;
      const caja = [x - ancho, y - tam / 2 - 2, x + ancho, y + tam / 2 + 2];
      if (puestos.some(c => caja[0] < c[2] && caja[2] > c[0] && caja[1] < c[3] && caja[3] > c[1])) continue;
      puestos.push(caja);
      rotulo(ctx, p.nombre, x, y, { tam, color: p === elegido ? '#ffd95e' : '#fff' });
    }
    if (elegido.a < 5 * R) marca(ctx, elegido);
  }

  function vistaTamanos(ctx, w, h) {
    const corto = w < 500;
    const hueco = corto ? 7 : 20, bordeSol = w * 0.07;
    /* Los anillos de Saturno ocupan 2,3 veces su diámetro */
    const total = PLANETAS.reduce((t, p) => t + p.diametro * (p.anillos ? 2.3 : 1), 0);
    const escala = Math.min((w - bordeSol - hueco * 9.5) / total, (h - 120) / 142984);
    const cy = h * 0.5;
    const rSol = 1392000 * escala / 2;
    sol(ctx, bordeSol - rSol, cy, rSol, 40);
    rotulo(ctx, 'Sol', Math.max(18, bordeSol / 2), cy, { tam: corto ? 12 : 15 });
    const usado = total * escala + bordeSol + hueco * 9.5;
    let x = bordeSol + hueco + Math.max(0, (w - usado) / 2);
    const v = { s: Globo.unitario([-0.8, 0.25, 0.55]) };
    PLANETAS.forEach((p, i) => {
      const d = p.diametro * escala, medio = d * (p.anillos ? 1.15 : 0.5);
      p.x = x + medio; p.y = cy; p.r = Math.max(1.2, d / 2);
      const n = p.id === 'saturno' ? Globo.unitario([0.3, 0.9, 0.28]) : [Math.sin(p.eje * G2R), Math.cos(p.eje * G2R), 0];
      planeta(ctx, p, p.x, p.y, p.r, { n, s: v.s });
      x += medio * 2 + hueco;
      const pequeno = i < 4;
      const y = pequeno ? cy + (corto ? 24 + (i % 4) * 18 : 28 + (i % 2) * 22) : cy + p.r + 22 + (corto && i % 2 ? 18 : 0);
      if (pequeno && (corto || i % 2)) {
        ctx.strokeStyle = 'rgba(200,215,245,.5)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p.x, cy + p.r + 3); ctx.lineTo(p.x, y - 9); ctx.stroke();
      }
      rotulo(ctx, p.nombre, Math.min(w - (corto ? 26 : 34), Math.max(corto ? 32 : 0, p.x)), y,
        { tam: corto ? 11 : 14, color: p === elegido ? '#ffd95e' : '#fff' });
    });
    marca(ctx, elegido);
  }

  function pinta() {
    const { ctx, w, h } = cielo;
    if (!w) return;
    ctx.fillStyle = '#0b1433'; ctx.fillRect(0, 0, w, h);
    pintaEstrellas(ctx, campo, w, h);
    if (vista === 'tamanos') vistaTamanos(ctx, w, h); else vistaOrbitas(ctx, w, h);
  }

  function cercano(ev) {
    const r = cielo.canvas.getBoundingClientRect();
    const x = ev.clientX - r.left, y = ev.clientY - r.top;
    let mejor = null, dist = Infinity;
    for (const p of PLANETAS) {
      const d = Math.hypot(p.x - x, p.y - y) - p.r;
      if (d < dist) { dist = d; mejor = p; }
    }
    return dist < 18 ? mejor : null;
  }
  cielo.canvas.addEventListener('click', ev => { const p = cercano(ev); if (p) elige(p); });
  cielo.canvas.addEventListener('mousemove', ev => { cielo.canvas.style.cursor = cercano(ev) ? 'pointer' : ''; });

  /* ---------- Ficha del planeta ---------- */
  const duracion = d => d < 700 ? `${numero(d)} días` : `${numero(d / 365.25)} años`;

  $('#ficha').innerHTML = `
    <div class="retrato"><canvas id="retrato" aria-hidden="true"></canvas><h2 id="f-nombre"></h2></div>
    <p id="f-dato"></p>
    <dl id="f-datos"></dl>
    <div class="edad">
      <label>Si tienes <input type="number" id="edad" min="1" max="120" value="8" inputmode="numeric"> años en la Tierra…</label>
      <p id="f-edad"></p>
    </div>`;
  const retrato = lienzo($('#retrato'), () => { sucio = true; });

  function pintaRetrato() {
    const { ctx, w, h } = retrato;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);
    const p = elegido, e = p.eje * G2R;
    const n = p.anillos ? Globo.unitario([0.35, 0.88, 0.3]) : [Math.sin(e), Math.cos(e), 0];
    planeta(ctx, p, w / 2, h / 2, p.anillos ? 23 : 44, { n, s: Globo.unitario([-0.6, 0.35, 0.72]) });
  }

  function pintaEdad() {
    const p = elegido;
    if (!edad) { $('#f-edad').textContent = 'Escribe tu edad.'; return; }
    const alli = edad * 365.25 / p.ano;
    const donde = p.id === 'tierra' ? 'la Tierra' : p.nombre;
    $('#f-edad').innerHTML = p.id === 'tierra'
      ? `La Tierra ha dado <strong>${numero(edad)} ${edad === 1 ? 'vuelta' : 'vueltas'}</strong> al Sol desde que naciste. Elige otro planeta y mira qué edad tendrías.`
      : alli < 1
        ? `En ${donde} <strong>aún no habrías cumplido 1 año</strong>, porque tarda ${duracion(p.ano)} en dar la vuelta.`
        : `En ${donde} habrías cumplido <strong>${numero(Math.floor(alli))} ${alli < 2 ? 'año' : 'años'}</strong>.`;
  }

  function pintaFicha() {
    const p = elegido, veces = p.diametro / 12756;
    $('#f-nombre').textContent = p.nombre;
    $('#f-dato').textContent = p.dato;
    const filas = [
      ['Da la vuelta al Sol en', duracion(p.ano)],
      ['De un amanecer a otro', p.dia],
      ['Tamaño', p.id === 'tierra' ? `${numero(p.diametro)} km de ancho` : veces > 1.5 ? `${numero(veces, veces < 5 ? 1 : 0)} veces más ancho que la Tierra` : veces > 0.9 ? 'Casi como la Tierra' : veces > 0.45 ? 'La mitad que la Tierra' : 'Menos de la mitad que la Tierra'],
      ['Distancia al Sol', `${numero(p.distancia)} millones de km`],
      ['La luz del Sol tarda', p.luz],
      ['Temperatura', p.calor],
      ['Lunas', p.lunas],
    ];
    $('#f-datos').innerHTML = filas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    pintaEdad();
    document.querySelectorAll('#planetas button').forEach((b, i) => b.setAttribute('aria-pressed', PLANETAS[i] === p));
  }

  /* ---------- Misiones ---------- */
  let tocado = null;
  const toca = id => () => tocado === id;
  const reto = misiones($('#misiones'), [
    { texto: 'Toca el planeta que está más cerca del Sol.', pista: 'En la vista Órbitas, busca el camino más pequeño.',
      logro: 'Mercurio es el primero empezando por el Sol.', prueba: toca('mercurio') },
    { texto: '¿Qué planeta es el más grande? Tócalo.', pista: 'Pulsa «Tamaños reales» y compáralos.',
      logro: 'En Júpiter cabrían más de mil Tierras.', prueba: toca('jupiter') },
    { texto: '¿Cuál es el planeta más caliente? Cuidado, tiene truco.', pista: 'Mira la temperatura en la ficha de cada planeta. No es el más cercano al Sol.',
      logro: 'En Venus hace más calor que dentro de un horno.', prueba: toca('venus') },
    { texto: 'Busca el planeta que tarda más en dar una vuelta al Sol.', pista: 'Cuanto más lejos del Sol, más largo es el camino y más despacio va el planeta.',
      logro: 'Neptuno tarda unos 164 años. ¡Más de lo que vive una persona!', prueba: toca('neptuno') },
    { texto: 'Hay un planeta que gira tumbado. ¿Cuál es?', pista: 'Es de color azul claro y está muy lejos.',
      logro: 'Urano rueda por su órbita como una pelota.', prueba: toca('urano') },
    { texto: 'Pon las distancias reales y acércate con la lupa hasta que los cuatro planetas pequeños se vean bien separados.',
      pista: 'Pulsa «Distancias reales» y mueve la lupa hacia la derecha.',
      logro: 'Mercurio, Venus, la Tierra y Marte están muy juntos. Los otros cuatro están lejísimos.',
      prueba: () => vista === 'distancias' && uaVisibles < 2.2 },
  ]);

  function elige(p) {
    elegido = p; sucio = true;
    pintaFicha();
    tocado = p.id;
    if (!reto.comprueba() && !reto.resuelta && vista !== 'distancias') reto.di(`Has tocado ${p.id === 'tierra' ? 'la Tierra' : p.nombre}. No es la respuesta: prueba con otro.`, 'casi');
    tocado = null;
  }

  /* ---------- Mandos ---------- */
  PLANETAS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<i style="background:${p.color}"></i>${p.nombre}`;
    b.addEventListener('click', () => elige(p));
    $('#planetas').append(b);
  });

  function ponVista(v) {
    vista = v; sucio = true;
    document.querySelectorAll('[data-vista]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === v));
    document.querySelectorAll('[data-solo]').forEach(e => { e.hidden = !e.dataset.solo.split(' ').includes(v); });
    $('#leyenda').textContent = LEYENDAS[v];
  }
  document.querySelectorAll('[data-vista]').forEach(b => b.addEventListener('click', () => ponVista(b.dataset.vista)));

  function ponMarcha(si) { andando = si; $('#pausa').textContent = si ? 'Pausa' : 'Seguir'; }
  $('#pausa').addEventListener('click', () => ponMarcha(!andando));

  function ponVelocidad() {
    velocidad = VELOCIDADES[$('#velocidad').value];
    const t = velocidad < 365 ? `${numero(velocidad)} ${velocidad === 1 ? 'día' : 'días'}` : `${numero(velocidad / 365.25)} ${velocidad < 400 ? 'año' : 'años'}`;
    $('#velocidad-txt').textContent = `1 segundo = ${t}`;
    $('#velocidad').setAttribute('aria-valuetext', `Un segundo son ${t}`);
  }
  $('#velocidad').addEventListener('input', ponVelocidad);

  function ponZoom() {
    const t = $('#zoom').value / 100;
    uaVisibles = 31 * Math.pow(1.7 / 31, t);
    const txt = uaVisibles > 20 ? 'hasta Neptuno' : uaVisibles > 9.7 ? 'hasta Saturno' : uaVisibles > 5.4 ? 'hasta Júpiter' : 'hasta Marte';
    $('#zoom-txt').textContent = `Se ve ${txt}`;
    $('#zoom').setAttribute('aria-valuetext', `Se ve ${txt}`);
    sucio = true;
    reto.comprueba();
  }
  $('#zoom').addEventListener('input', ponZoom);

  $('#edad').addEventListener('input', ev => {
    edad = Math.max(0, Math.min(120, Math.floor(Number(ev.target.value) || 0)));
    pintaEdad();
  });

  ponVista('orbitas'); ponVelocidad(); ponZoom(); ponMarcha(andando); pintaFicha();

  let textoReloj = '';
  bucle(dt => {
    if (andando) {
      if (vista !== 'tamanos') dias += dt * velocidad;
      giro += dt * 0.5;
    }
    if (andando || sucio) { pinta(); pintaRetrato(); sucio = false; }
    const anos = Math.floor(dias / 365.25), resto = Math.floor(dias % 365.25);
    const t = `Han pasado ${anos ? `${numero(anos)} ${anos === 1 ? 'año' : 'años'} y ` : ''}${resto} ${resto === 1 ? 'día' : 'días'}`;
    if (t !== textoReloj) $('#reloj').textContent = textoReloj = t;
  });
})();
