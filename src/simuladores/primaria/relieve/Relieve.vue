<script setup>
import { computed, reactive, shallowRef } from 'vue';
import { FUENTE } from '../../../motor/lienzo.js';
import { EJEMPLOS, NX, NY, PASO, altura, color, curva, sube } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 1, nombre: 'Subir' },
  { id: -1, nombre: 'Bajar' },
];
const E = reactive({ modo: 1, corte: 5, ejemplo: 'monte', tocado: false });
const z = shallowRef(EJEMPLOS.monte);
const max = computed(() => Math.max(...z.value));
const perfil = computed(() => Array.from({ length: 81 }, (_, i) => altura(z.value, i / 2, E.corte)));
const cimas = computed(() => {
  let n = 0,
    bajo = true,
    v = 1000;
  for (const h of perfil.value) {
    if (bajo) v = Math.min(v, h);
    if (bajo && h > 300 && h > v + 150) {
      n++;
      bajo = false;
      v = h;
    } else if (!bajo) {
      v = Math.max(v, h);
      if (h < v - 150) {
        bajo = true;
        v = h;
      }
    }
  }
  return n;
});
const medida = (w, h) => {
  const u = Math.min(w / (NX - 1), h / (NY - 1));
  return { u, x: (w - u * (NX - 1)) / 2, y: (h - u * (NY - 1)) / 2 };
};
function mapa(ctx, w, h) {
  const { u, x, y } = medida(w, h),
    im = new ImageData(160, 104),
    c = document.createElement('canvas');
  c.width = 160;
  c.height = 104;
  for (let j = 0; j < 104; j++)
    for (let i = 0; i < 160; i++) {
      const k = (j * 160 + i) * 4;
      im.data.set([...color(altura(z.value, i / 4, j / 4)), 255], k);
    }
  c.getContext('2d').putImageData(im, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c, x, y, u * (NX - 1), u * (NY - 1));
  ctx.lineCap = 'round';
  for (let n = PASO; n < 1000; n += PASO) {
    const s = curva(z.value, n),
      gorda = n % 500 === 0;
    ctx.strokeStyle = '#6b3d12';
    ctx.lineWidth = gorda ? 2.6 : 1.2;
    ctx.beginPath();
    for (const [a, b] of s) {
      ctx.moveTo(x + a[0] * u, y + a[1] * u);
      ctx.lineTo(x + b[0] * u, y + b[1] * u);
    }
    ctx.stroke();
    if (s.length && n % 200 === 100) {
      const q = s.reduce((a, b) => (b[0][1] > a[0][1] ? b : a))[0],
        X = x + q[0] * u,
        Y = y + q[1] * u;
      ctx.font = `700 13px ${FUENTE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255,255,255,.85)';
      ctx.strokeText(n, X, Y);
      ctx.fillStyle = '#4a2a0a';
      ctx.fillText(n, X, Y);
    }
  }
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 6]);
  ctx.beginPath();
  ctx.moveTo(x, y + E.corte * u);
  ctx.lineTo(x + u * (NX - 1), y + E.corte * u);
  ctx.stroke();
  ctx.setLineDash([]);
}
function pulsa(px, py, w, h) {
  const { u, x, y } = medida(w, h),
    a = (px - x) / u,
    b = (py - y) / u;
  if (a < 0 || b < 0 || a > NX - 1 || b > NY - 1) return;
  z.value = sube(z.value, a, b, 130 * E.modo);
  E.tocado = true;
  E.ejemplo = '';
}
function pon(e) {
  z.value = EJEMPLOS[e];
  E.ejemplo = e;
  E.tocado = false;
}
/* Vista en perspectiva: filas del terreno de atrás hacia delante */
function vista(ctx, w, h) {
  ctx.fillStyle = '#d6eaf7';
  ctx.fillRect(0, 0, w, h);
  const P = (i, j) => {
    const f = 0.62 + (0.38 * j) / (NY - 1);
    return [
      w / 2 + (((i - (NX - 1) / 2) * w) / NX) * 0.98 * f,
      h * 0.44 + (j / (NY - 1)) * h * 0.5 - (z.value[j * NX + i] / 1000) * h * 0.4 * f,
    ];
  };
  for (let j = 0; j < NY - 1; j++)
    for (let i = 0; i < NX - 1; i++) {
      const k = j * NX + i,
        a = z.value[k],
        luz = Math.max(0.62, Math.min(1.22, 1 + (z.value[k + 1] - a) / 420 - (z.value[k + NX] - a) / 900));
      ctx.fillStyle = ctx.strokeStyle = `rgb(${color(a)
        .map(c => Math.min(255, Math.round(c * luz)))
        .join()})`;
      ctx.beginPath();
      for (const p of [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]) ctx.lineTo(...p);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < NX; i++) ctx.lineTo(...P(i, E.corte));
  ctx.stroke();
}
</script>

<template>
  <Simulador
    titulo="Relieve y curvas de nivel"
    pestana="El perfil"
    :misiones="MISIONES"
    :estado="() => ({ max, corte: Math.max(...perfil), cimas, ejemplo: E.ejemplo, tocado: E.tocado })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Al tocar el mapa" /></template>
    <div class="doble">
      <div>
        <h2>El mapa</h2>
        <Escena :pinta="mapa" alto="clamp(250px, 44vh, 380px)" etiqueta="Mapa con curvas de nivel" @pulsa="pulsa" />
      </div>
      <div>
        <h2>El paisaje</h2>
        <Escena :pinta="vista" alto="clamp(250px, 44vh, 380px)" etiqueta="El mismo terreno en perspectiva" />
      </div>
    </div>
    <p class="nota">Toca el mapa para {{ E.modo > 0 ? 'levantar' : 'hundir' }} el terreno.</p>
    <div class="mandos">
      <Deslizador
        v-model="E.corte"
        nombre="Dónde cortamos"
        :valor="E.corte < 9 ? 'arriba' : E.corte < 18 ? 'por el medio' : 'abajo'"
        :min="0"
        :max="26"
      />
    </div>
    <div class="mandos">
      <Opciones
        :model-value="E.ejemplo"
        :opciones="[
          { id: 'monte', nombre: 'Una montaña' },
          { id: 'valle', nombre: 'Un valle' },
          { id: 'pared', nombre: 'Pared y cuesta' },
          { id: 'llano', nombre: 'Allanar todo' },
        ]"
        etiqueta="Terreno"
        @update:model-value="pon"
      />
    </div>
    <template #principal>
      <h2>Corte por la línea roja</h2>
      <svg viewBox="0 0 440 250" role="img" aria-label="Perfil del terreno">
        <g v-for="n in 6" :key="n">
          <path :d="`M44 ${230 - (n - 1) * 42}H436`" stroke="#e2e8f0" stroke-width="2" />
          <text x="38" :y="236 - (n - 1) * 42" text-anchor="end" font-size="15" fill="#475569">
            {{ (n - 1) * 200 }}
          </text>
        </g>
        <path
          :d="`M44 230L${perfil.map((v, i) => `${44 + i * 4.9} ${(230 - v * 0.21).toFixed(1)}`).join('L')}L436 230z`"
          fill="#c98f4e"
        />
        <path
          :d="`M${perfil.map((v, i) => `${44 + i * 4.9} ${(230 - v * 0.21).toFixed(1)}`).join('L')}`"
          fill="none"
          stroke="#e11d48"
          stroke-width="4"
        />
      </svg>
      <Datos
        :filas="[
          ['Punto más alto', `${Math.round(max)} m`],
          ['Más alto del corte', `${Math.round(Math.max(...perfil))} m`],
          ['Entre curva y curva', `${PASO} m`],
        ]"
      />
    </template>
    <template #mas>
      <h2>Cómo se lee</h2>
      <p>Una curva de nivel es una línea que no sube ni baja: si caminas por ella, estás siempre a la misma altura.</p>
      <h2>Curvas juntas, cuesta dura</h2>
      <p>
        Si las curvas están juntas, el terreno sube mucho en poco espacio. Si están separadas, la cuesta es suave. Los
        senderistas lo miran antes de elegir un camino.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
svg {
  width: 100%;
}
</style>
