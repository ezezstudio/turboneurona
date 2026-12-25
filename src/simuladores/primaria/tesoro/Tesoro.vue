<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { TIERRAS, mapaX, mapaY } from '../../../motor/mundo.js';
import { limita } from '../../../motor/usos.js';
import { G2R, base, pinta as globo, superficie, textura } from '../../../motor/globo.js';
import { MISIONES } from './misiones.js';

const TESOROS = [
  { id: 'egipto', lat: 30, lon: 30, sitio: 'las pirámides de Egipto' },
  { id: 'australia', lat: -25, lon: 130, sitio: 'el desierto de Australia' },
  { id: 'andes', lat: -15, lon: -70, sitio: 'los Andes' },
  { id: 'japon', lat: 35, lon: 140, sitio: 'Japón' },
  { id: 'mexico', lat: 20, lon: -90, sitio: 'la península de Yucatán, en México' },
  { id: 'groenlandia', lat: 70, lon: -40, sitio: 'el hielo de Groenlandia' },
];
const E = reactive({ lat: 40, lon: -5, hallados: [], aviso: null });
const lat = n => (n === 0 ? '0° (ecuador)' : `${Math.abs(n)}° ${n > 0 ? 'norte' : 'sur'}`),
  lon = n =>
    n === 0 ? '0° (Greenwich)' : Math.abs(n) === 180 ? '180°' : `${Math.abs(n)}° ${n > 0 ? 'este' : 'oeste'}`;
const pon = (x, y) => {
  E.lon = limita(Math.round((x - 180) / 5) * 5, -180, 180);
  E.lat = limita(Math.round((90 - y) / 5) * 5, -90, 90);
  E.aviso = null;
};
const cerca = computed(() =>
  Math.min(...TESOROS.filter(t => !E.hallados.includes(t.id)).map(t => Math.hypot(t.lat - E.lat, t.lon - E.lon))),
);
function cava() {
  const t = TESOROS.find(t => t.lat === E.lat && t.lon === E.lon);
  if (t && !E.hallados.includes(t.id)) {
    E.hallados.push(t.id);
    E.aviso = { tipo: 'success', texto: `¡Tesoro! Estaba en ${t.sitio}.` };
  } else
    E.aviso = t
      ? { tipo: 'info', texto: 'Ese tesoro ya lo tienes.' }
      : { tipo: 'warn', texto: cerca.value < 16 ? 'Aquí no, pero estás muy cerca.' : 'Aquí no hay nada.' };
}
const N = [0, Math.cos(12 * G2R), Math.sin(12 * G2R)];
function esfera(ctx, w, h) {
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  const r = Math.min(w, h) / 2 - 8,
    s = [0, 0.15, 0.99],
    b = base(N, s);
  /* giro: la longitud elegida mira hacia nosotros */
  const giro = -E.lon * G2R;
  globo(ctx, w / 2, h / 2, r, textura('tierra'), { n: N, s, giro, noche: 0.5 });
  const linea = (f, color, g) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = g;
    ctx.beginPath();
    let dentro = false;
    for (let i = 0; i <= 90; i++) {
      const p = f(i / 90);
      if (p[2] > 0) {
        const q = [w / 2 + p[0] * r, h / 2 - p[1] * r];
        dentro ? ctx.lineTo(...q) : ctx.moveTo(...q);
        dentro = true;
      } else dentro = false;
    }
    ctx.stroke();
  };
  linea(t => superficie(b, 0, t * 2 * Math.PI), 'rgba(255,255,255,.8)', 1.5);
  linea(t => superficie(b, E.lat * G2R, t * 2 * Math.PI), '#fde047', 2.5);
  linea(t => superficie(b, (t - 0.5) * Math.PI, 0), '#fb7185', 2.5);
  const p = superficie(b, E.lat * G2R, 0);
  ctx.beginPath();
  ctx.arc(w / 2 + p[0] * r, h / 2 - p[1] * r, 6, 0, 7);
  ctx.fillStyle = '#e11d48';
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
}
</script>

<template>
  <Simulador
    titulo="El tesoro de los meridianos"
    pestana="Pistas"
    :misiones="MISIONES"
    :estado="() => ({ lat: E.lat, lon: E.lon, hallados: [...E.hallados] })"
  >
    <Tablero
      :ancho="390"
      :alto="196"
      etiqueta="Mapa del mundo con paralelos y meridianos"
      :toca="() => 'punto'"
      :mueve="(k, x, y) => pon(x - 20, y - 4)"
      @pulsa="(x, y) => pon(x - 20, y - 4)"
    >
      <g transform="translate(20 4)"
        ><rect width="360" height="180" fill="#cfe6f2" /><svg width="360" height="180">
          <path :d="TIERRAS" fill="#c9b27a" />
        </svg>
        <path
          :d="
            Array.from({ length: 13 }, (_, i) => `M${i * 30} 0V180`).join('') +
            Array.from({ length: 7 }, (_, i) => `M0 ${i * 30}H360`).join('')
          "
          stroke="#7c6a45"
          stroke-width=".35"
        /><path d="M180 0V180M0 90H360" stroke="#b91c1c" stroke-width=".9" />
        <path :d="`M${mapaX(E.lon)} 0V180`" stroke="#e11d48" stroke-width=".9" stroke-dasharray="3 2" /><path
          :d="`M0 ${mapaY(E.lat)}H360`"
          stroke="#a16207"
          stroke-width=".9"
          stroke-dasharray="3 2"
        />
        <g
          v-for="t in TESOROS.filter(t => E.hallados.includes(t.id))"
          :key="t.id"
          :transform="`translate(${mapaX(t.lon)} ${mapaY(t.lat)})`"
          ><rect x="-6" y="-4" width="12" height="8" rx="1" fill="#92400e" stroke="#451a03" stroke-width=".6" /><path
            d="M-6 -1H6"
            stroke="#fbbf24"
            stroke-width="1.3"
        /></g>
        <circle :cx="mapaX(E.lon)" :cy="mapaY(E.lat)" r="4" fill="none" stroke="#e11d48" stroke-width="1.6" />
        <text v-for="i in 7" :key="'x' + i" :x="(i - 1) * 60" y="189" text-anchor="middle" font-size="7" fill="#334155"
          >{{ Math.abs((i - 1) * 60 - 180) }}°{{ i < 4 && i > 1 ? 'O' : i > 4 && i < 7 ? 'E' : '' }}</text
        ><text v-for="i in 5" :key="'y' + i" x="-2" :y="i * 30 + 2.5" text-anchor="end" font-size="7" fill="#334155"
          >{{ Math.abs(90 - i * 30) }}°{{ i < 3 ? 'N' : i > 3 ? 'S' : '' }}</text
        ></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador v-model="E.lat" nombre="Latitud" :valor="lat(E.lat)" :min="-90" :max="90" :step="5" /><Deslizador
        v-model="E.lon"
        nombre="Longitud"
        :valor="lon(E.lon)"
        :min="-180"
        :max="180"
        :step="5"
      /><Button label="Cavar aquí" icon="pi pi-map-marker" @click="cava" />
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
    </div>
    <template #principal>
      <Escena :pinta="esfera" alto="210px" etiqueta="El mismo punto en el globo" />
      <h2>Tesoros: {{ E.hallados.length }} de 6</h2>
      <ul>
        <li v-for="t in TESOROS" :key="t.id" :class="{ hecho: E.hallados.includes(t.id) }">
          {{ lat(t.lat) }}, {{ lon(t.lon) }}
        </li>
      </ul>
    </template>
    <template #mas>
      <h2>Paralelos y meridianos</h2>
      <p>
        Los paralelos son círculos horizontales y miden la latitud: cuánto te alejas del ecuador, hacia el norte o el
        sur. Los meridianos van de polo a polo y miden la longitud: cuánto te alejas de Greenwich, hacia el este o el
        oeste.
      </p>
      <h2>En tu teléfono</h2>
      <p>El GPS usa estos dos números. Madrid está más o menos en 40° norte y 4° oeste.</p>
    </template>
  </Simulador>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin-top: 6px;
}
li {
  padding: 5px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
.hecho {
  color: var(--p-surface-500);
  text-decoration: line-through;
}
h2 {
  margin-top: 12px;
}
</style>
