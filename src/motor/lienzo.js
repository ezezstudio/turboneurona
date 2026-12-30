/* Herramientas de dibujo que comparten los simuladores. */

/* Quien ha pedido menos movimiento. Desde Node, donde no hay navegador, da igual */
export const calma = !!globalThis.window?.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Canvas que se adapta a su hueco y se ve nítido en cualquier pantalla. */
export function lienzo(canvas, alCambiar) {
  const L = { canvas, ctx: canvas.getContext('2d'), w: 0, h: 0 };
  const medir = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(w * dpr),
      H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    L.w = w;
    L.h = h;
    L.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (alCambiar) alCambiar();
  };
  const vigia = new ResizeObserver(medir);
  vigia.observe(canvas);
  L.suelta = () => vigia.disconnect();
  medir();
  return L;
}

/* Llama a paso(segundos) en cada fotograma. Devuelve una función que lo para. */
export function bucle(paso) {
  let antes = performance.now(),
    id = 0;
  const tic = ahora => {
    const dt = Math.min(0.1, Math.max(0, (ahora - antes) / 1000));
    antes = ahora;
    paso(dt);
    id = requestAnimationFrame(tic);
  };
  id = requestAnimationFrame(tic);
  return () => cancelAnimationFrame(id);
}

/* Arrastrar con ratón o dedo. `toca(x, y)` decide si ahí se puede agarrar;
   fuera de esa zona, en el móvil se sigue pudiendo desplazar la página. */
export function arrastre(canvas, { toca, mueve, suelta }) {
  const pos = ev => {
    const r = canvas.getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  };
  let activo = null,
    ultima = null;
  canvas.addEventListener(
    'touchstart',
    ev => {
      if (ev.touches.length === 1 && toca(...pos(ev.touches[0]))) ev.preventDefault();
    },
    { passive: false },
  );
  canvas.addEventListener('pointerdown', ev => {
    const p = pos(ev);
    if (activo !== null || ev.button || !toca(...p)) return;
    activo = ev.pointerId;
    ultima = p;
    canvas.setPointerCapture(activo);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', ev => {
    const p = pos(ev);
    if (activo === null) {
      canvas.style.cursor = toca(...p) ? 'grab' : '';
      return;
    }
    if (ev.pointerId !== activo) return;
    mueve(p[0], p[1], p[0] - ultima[0], p[1] - ultima[1]);
    ultima = p;
  });
  const fin = ev => {
    if (ev.pointerId !== activo) return;
    activo = null;
    canvas.style.cursor = '';
    if (suelta) suelta();
  };
  canvas.addEventListener('pointerup', fin);
  canvas.addEventListener('pointercancel', fin);
}

/* Fondo de estrellas fijo: posiciones entre 0 y 1 */
export function estrellas(cuantas, semilla = 1) {
  let a = semilla * 9301 + 7;
  const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: cuantas }, () => ({ x: r(), y: r(), r: 0.4 + r() * 0.9, a: 0.25 + r() * 0.6 }));
}
export function pintaEstrellas(ctx, lista, w, h, opacidad = 1) {
  ctx.save();
  ctx.fillStyle = '#fff';
  for (const e of lista) {
    ctx.globalAlpha = e.a * opacidad;
    ctx.beginPath();
    ctx.arc(e.x * w, e.y * h, e.r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

export function sol(ctx, x, y, r, alcance = r * 1.4) {
  const halo = ctx.createRadialGradient(x, y, r * 0.98, x, y, r + alcance);
  halo.addColorStop(0, 'rgba(255,201,40,.5)');
  halo.addColorStop(1, 'rgba(255,201,40,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r + alcance, 0, 7);
  ctx.fill();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, '#fff6cf');
  g.addColorStop(0.6, '#ffd84a');
  g.addColorStop(1, '#ffae1f');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
}

export let FUENTE = 'Andika, sans-serif';
/* La letra de los dibujos es la del nivel (src/niveles.css) */
const LETRAS = { eso: 'Figtree Variable', bachillerato: 'IBM Plex Sans Variable' };
export function ponLetra(nivel) {
  FUENTE = `"${LETRAS[nivel] ?? 'Andika'}", sans-serif`;
}
export function rotulo(ctx, texto, x, y, { tam = 14, color = '#fff', alinea = 'center', peso = 700 } = {}) {
  ctx.font = `${peso} ${tam}px ${FUENTE}`;
  ctx.textAlign = alinea;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(11,20,51,.85)';
  ctx.strokeText(texto, x, y);
  ctx.fillStyle = color;
  ctx.fillText(texto, x, y);
}

export const numero = (n, decimales = 0) =>
  n
    .toLocaleString('es-ES', { maximumFractionDigits: decimales, useGrouping: 'always', signDisplay: 'negative' })
    .replace('-', '−');
