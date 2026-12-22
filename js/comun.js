/* Piezas que comparten todos los simuladores. */
(function () {
  'use strict';

  const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Canvas que se adapta a su hueco y se ve nítido en cualquier pantalla. */
  function lienzo(canvas, alCambiar) {
    const L = { canvas, ctx: canvas.getContext('2d'), w: 0, h: 0 };
    const medir = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      L.w = w; L.h = h;
      L.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (alCambiar) alCambiar();
    };
    new ResizeObserver(medir).observe(canvas);
    medir();
    return L;
  }

  /* Llama a paso(segundos) en cada fotograma. */
  function bucle(paso) {
    let antes = performance.now();
    const tic = ahora => {
      const dt = Math.min(0.1, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      paso(dt);
      requestAnimationFrame(tic);
    };
    requestAnimationFrame(tic);
  }

  /* Arrastrar con ratón o dedo. `toca(x, y)` decide si ahí se puede agarrar;
     fuera de esa zona, en el móvil se sigue pudiendo desplazar la página. */
  function arrastre(canvas, { toca, mueve, suelta }) {
    const pos = ev => {
      const r = canvas.getBoundingClientRect();
      return [ev.clientX - r.left, ev.clientY - r.top];
    };
    let activo = null, ultima = null;
    canvas.addEventListener('touchstart', ev => {
      if (ev.touches.length === 1 && toca(...pos(ev.touches[0]))) ev.preventDefault();
    }, { passive: false });
    canvas.addEventListener('pointerdown', ev => {
      const p = pos(ev);
      if (activo !== null || ev.button || !toca(...p)) return;
      activo = ev.pointerId; ultima = p;
      canvas.setPointerCapture(activo);
      canvas.style.cursor = 'grabbing';
    });
    canvas.addEventListener('pointermove', ev => {
      const p = pos(ev);
      if (activo === null) { canvas.style.cursor = toca(...p) ? 'grab' : ''; return; }
      if (ev.pointerId !== activo) return;
      mueve(p[0], p[1], p[0] - ultima[0], p[1] - ultima[1]);
      ultima = p;
    });
    const fin = ev => {
      if (ev.pointerId !== activo) return;
      activo = null; canvas.style.cursor = '';
      if (suelta) suelta();
    };
    canvas.addEventListener('pointerup', fin);
    canvas.addEventListener('pointercancel', fin);
  }

  /* Misiones: retos que se resuelven usando el propio simulador.
     lista = [{ texto, pista, logro, prueba(estado) -> bool }] */
  function misiones(caja, lista) {
    let actual = 0, hecha = false;
    const hechas = new Set();
    caja.innerHTML = `
      <h2>Misiones</h2>
      <ol class="pasos"></ol>
      <p class="mision"></p>
      <p class="aviso" role="status"></p>
      <div class="fila">
        <button type="button" class="boton suave" data-pista>Dame una pista</button>
        <button type="button" class="boton" data-sigue hidden>Siguiente misión</button>
      </div>`;
    const $ = s => caja.querySelector(s);
    const pasos = $('.pasos'), texto = $('.mision'), aviso = $('.aviso');
    const pista = $('[data-pista]'), sigue = $('[data-sigue]');
    lista.forEach((_, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i + 1;
      b.addEventListener('click', () => ir(i));
      li.append(b); pasos.append(li);
    });
    function di(mensaje, tipo) {
      aviso.textContent = mensaje || '';
      aviso.className = 'aviso' + (tipo ? ' ' + tipo : '');
    }
    function marcas() {
      [...pasos.querySelectorAll('button')].forEach((b, i) => {
        b.classList.toggle('hecha', hechas.has(i));
        if (i === actual) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        b.setAttribute('aria-label', `Misión ${i + 1}${hechas.has(i) ? ', conseguida' : ''}`);
      });
    }
    function ir(i) {
      actual = i; hecha = false;
      texto.textContent = lista[i].texto;
      di(''); pista.hidden = false; sigue.hidden = true;
      if (lista[i].alEmpezar) lista[i].alEmpezar();
      marcas();
    }
    pista.addEventListener('click', () => di(lista[actual].pista, 'pista'));
    sigue.addEventListener('click', () => {
      if (hechas.size === lista.length) hechas.clear();
      const libre = lista.findIndex((_, i) => !hechas.has(i));
      ir(libre < 0 ? 0 : libre);
      pista.focus();
    });
    ir(0);
    return {
      /* Comprueba la misión en curso con el estado que se le pase. */
      comprueba(estado) {
        if (hecha) return false;
        if (!lista[actual].prueba(estado)) return false;
        hecha = true; hechas.add(actual);
        const todas = hechas.size === lista.length;
        di('¡Conseguido! ' + lista[actual].logro + (todas ? ' Has completado todas las misiones.' : ''), 'bien');
        pista.hidden = true; sigue.hidden = false;
        sigue.textContent = todas ? 'Empezar otra vez' : 'Siguiente misión';
        marcas();
        return true;
      },
      di: (m, t) => { if (!hecha) di(m, t); },
      get resuelta() { return hecha; },
    };
  }

  /* Fondo de estrellas fijo: posiciones entre 0 y 1 */
  function estrellas(cuantas, semilla = 1) {
    let a = semilla * 9301 + 7;
    const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: cuantas }, () => ({ x: r(), y: r(), r: 0.4 + r() * 0.9, a: 0.25 + r() * 0.6 }));
  }
  function pintaEstrellas(ctx, lista, w, h, opacidad = 1) {
    ctx.save(); ctx.fillStyle = '#fff';
    for (const e of lista) {
      ctx.globalAlpha = e.a * opacidad;
      ctx.beginPath(); ctx.arc(e.x * w, e.y * h, e.r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  function sol(ctx, x, y, r, alcance = r * 1.4) {
    const halo = ctx.createRadialGradient(x, y, r * 0.98, x, y, r + alcance);
    halo.addColorStop(0, 'rgba(255,201,40,.5)'); halo.addColorStop(1, 'rgba(255,201,40,0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, r + alcance, 0, 7); ctx.fill();
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, '#fff6cf'); g.addColorStop(0.6, '#ffd84a'); g.addColorStop(1, '#ffae1f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }

  const FUENTE = getComputedStyle(document.documentElement).getPropertyValue('--letra') || 'sans-serif';
  function rotulo(ctx, texto, x, y, { tam = 14, color = '#fff', alinea = 'center', peso = 600 } = {}) {
    ctx.font = `${peso} ${tam}px ${FUENTE}`;
    ctx.textAlign = alinea; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(11,20,51,.85)';
    ctx.strokeText(texto, x, y);
    ctx.fillStyle = color; ctx.fillText(texto, x, y);
  }

  const numero = (n, decimales = 0) =>
    n.toLocaleString('es-ES', { maximumFractionDigits: decimales, useGrouping: 'always' });

  window.Primaria = { calma, lienzo, bucle, arrastre, misiones, estrellas, pintaEstrellas, sol, rotulo, numero };
})();
