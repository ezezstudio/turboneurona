<script setup>
import { computed, reactive, ref } from 'vue';
import Button from 'primevue/button';
import Paso from '../../../componentes/Paso.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { calma } from '../../../motor/lienzo.js';
import { limita, useAncho, useReloj } from '../../../motor/usos.js';
import { ETAPAS, HECHOS, HOY, ano, dura, hace, marcas } from './modelo.js';
import { MISIONES } from './misiones.js';

const MIN = -2600000,
  MAX = HOY + 5;
const E = reactive({ ini: MIN, fin: MAX, nacer: HOY - 10, elegido: null });
const meta = ref(null),
  sim = ref(),
  caja = ref(),
  ancho = useAncho(caja, 900);
const ALTO = 400,
  EJE = 330,
  BANDA = 56;
let agarre = null;

const X = a => ((a - E.ini) / (E.fin - E.ini)) * ancho.value;
const etapas = computed(() =>
  ETAPAS.map(e => {
    const a = Math.max(0, X(e.ini)),
      b = Math.min(ancho.value, X(e.fin));
    return { ...e, x: a, w: b - a };
  }).filter(e => e.w > 0),
);
const todos = computed(() => [
  ...HECHOS,
  { id: 'yo', a: E.nacer, nombre: 'Naces tú', texto: 'Aquí empieza tu parte de la historia.' },
]);
/* Cada hecho se coloca en la primera fila donde quepa; si no cabe, queda solo el punto */
const hechos = computed(() => {
  const filas = Array.from({ length: 5 }, () => []);
  const visibles = todos.value.filter(h => h.a >= E.ini && h.a <= E.fin).map(h => ({ ...h, x: X(h.a) }));
  const orden = [...visibles].sort(
    (a, b) =>
      (b.id === E.elegido) - (a.id === E.elegido) ||
      (b.id === 'yo') - (a.id === 'yo') ||
      !!b.clave - !!a.clave ||
      b.solo - a.solo,
  );
  for (const h of orden) {
    h.ancho = h.nombre.length * 8.6 + 22;
    h.izq = limita(h.x - h.ancho / 2, 2, Math.max(2, ancho.value - h.ancho - 2));
    h.fila = filas.findIndex(f => f.every(([a, b]) => h.izq > b + 6 || h.izq + h.ancho < a - 6));
    if (h.fila >= 0) filas[h.fila].push([h.izq, h.izq + h.ancho]);
  }
  return visibles;
});
const ocultos = computed(() => hechos.value.filter(h => h.fila < 0).length);
const ticks = computed(() => marcas(E.ini, E.fin, Math.max(3, ancho.value / 130)));
const elegido = computed(() => todos.value.find(h => h.id === E.elegido) || ETAPAS.find(e => e.id === E.elegido));

function encuadra(ini, fin) {
  const largo = limita(fin - ini, 20, MAX - MIN);
  let i = limita(ini, MIN, MAX - largo);
  return [i, i + largo];
}
function ve(ini, fin) {
  const m = encuadra(ini, fin);
  if (calma) [E.ini, E.fin] = m;
  else meta.value = m;
}
function zoom(k, centro = (E.ini + E.fin) / 2) {
  const [i, f] = meta.value || [E.ini, E.fin],
    u = (centro - E.ini) / (E.fin - E.ini);
  const largo = (f - i) * k;
  ve(centro - largo * u, centro + largo * (1 - u));
}
/* El recorrido es suave: el tamaño cambia en la misma proporción cada instante */
useReloj(dt => {
  if (!meta.value) return;
  const [i, f] = meta.value,
    k = 1 - Math.exp(-dt * 6);
  const l0 = E.fin - E.ini,
    l1 = f - i,
    l = l0 * (l1 / l0) ** k;
  const q = Math.abs(l1 - l0) < 1e-6 * l0 ? k : (l0 - l) / (l0 - l1);
  E.ini += (i - E.ini) * q;
  E.fin = E.ini + l;
  if (Math.abs(E.ini - i) < l1 * 0.002 && Math.abs(l / l1 - 1) < 0.002) {
    E.ini = i;
    E.fin = f;
    meta.value = null;
  }
});
const redondo = x => {
  const p = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1);
  return Math.round(x / p) * p;
};
const margen = e => ve(e.ini - (e.fin - e.ini) * 0.04, e.fin + (e.fin - e.ini) * 0.04);
function elige(x, acerca) {
  E.elegido = x.id;
  if (acerca) margen(x);
  sim.value.responde({ tocada: x.id }, `Has tocado «${x.nombre}». No es la respuesta: prueba otra vez.`);
}

function baja(ev) {
  agarre = { x: ev.clientX, ini: E.ini, fin: E.fin, movido: false };
}
function mueve(ev) {
  if (!agarre) return;
  const dx = ev.clientX - agarre.x;
  if (!agarre.movido && Math.abs(dx) < 5) return;
  if (!agarre.movido) {
    agarre.movido = true;
    meta.value = null;
    caja.value.setPointerCapture(ev.pointerId);
  }
  const d = (dx / ancho.value) * (agarre.fin - agarre.ini);
  [E.ini, E.fin] = encuadra(agarre.ini - d, agarre.fin - d);
}
function sube() {
  agarre = null;
}
function rueda(ev) {
  const r = caja.value.getBoundingClientRect();
  zoom(ev.deltaY > 0 ? 1.5 : 1 / 1.5, E.ini + ((ev.clientX - r.left) / r.width) * (E.fin - E.ini));
}
</script>

<template>
  <Simulador
    ref="sim"
    titulo="Línea del tiempo"
    pestana="Etapas"
    :misiones="MISIONES"
    :estado="() => ({ ini: E.ini, fin: E.fin, nacer: E.nacer })"
  >
    <template #titular
      ><p class="tramo">
        Ves unos <strong>{{ dura(redondo(E.fin - E.ini)) }}</strong>
      </p></template
    >
    <div
      ref="caja"
      class="linea"
      @pointerdown="baja"
      @pointermove="mueve"
      @pointerup="sube"
      @pointercancel="sube"
      @wheel.prevent="rueda"
    >
      <svg :height="ALTO" width="100%" role="group" aria-label="Línea del tiempo">
        <g v-for="h in hechos" :key="'l' + h.id">
          <path
            :d="`M${h.x} ${h.fila < 0 ? EJE - BANDA - 8 : 34 + h.fila * 50}V${EJE - BANDA}`"
            stroke="#94a3b8"
            stroke-width="1.5"
          />
        </g>
        <g
          v-for="e in etapas"
          :key="e.id"
          class="etapa"
          role="button"
          tabindex="0"
          :aria-label="`${e.nombre}: duró ${dura(e.fin - e.ini)}`"
          @click="elige(e)"
          @keydown.enter="elige(e)"
        >
          <rect
            :x="e.x"
            :y="EJE - BANDA"
            :width="Math.max(1, e.w - (e.w > 6 ? 2 : 0))"
            :height="BANDA"
            :fill="e.color"
          />
          <text
            v-if="e.w > e.nombre.length * 9.5 + 12"
            :x="e.x + e.w / 2"
            :y="EJE - BANDA / 2 + 6"
            text-anchor="middle"
            fill="#fff"
            font-weight="700"
            font-size="17"
          >
            {{ e.nombre }}
          </text>
        </g>
        <g v-for="t in ticks" :key="t">
          <path :d="`M${X(t)} ${EJE}v8`" stroke="#64748b" stroke-width="1.5" />
          <text :x="limita(X(t), 58, ancho - 58)" :y="EJE + 26" text-anchor="middle" font-size="14" fill="#475569">
            {{ t === 1 ? 'año 1' : ano(t) }}
          </text>
        </g>
        <g
          v-for="h in hechos"
          :key="h.id"
          class="hecho"
          :class="{ elegido: h.id === E.elegido, yo: h.id === 'yo' }"
          :role="h.fila < 0 ? undefined : 'button'"
          :tabindex="h.fila < 0 ? undefined : 0"
          @click="h.fila >= 0 && elige(h)"
          @keydown.enter="elige(h)"
        >
          <circle :cx="h.x" :cy="EJE - BANDA" r="5" />
          <template v-if="h.fila >= 0">
            <rect :x="h.izq" :y="12 + h.fila * 50" :width="h.ancho" height="38" rx="4" />
            <text :x="h.izq + h.ancho / 2" :y="36 + h.fila * 50" text-anchor="middle" font-size="15">
              {{ h.nombre }}
            </text>
          </template>
        </g>
      </svg>
    </div>
    <div class="mandos">
      <Button label="Acercar" icon="pi pi-search-plus" @click="zoom(1 / 2.5)" /><Button
        label="Alejar"
        icon="pi pi-search-minus"
        @click="zoom(2.5)"
      />
      <Button label="Ver todo" severity="secondary" @click="ve(MIN, MAX)" /><Button
        label="Últimos 20.000 años"
        severity="secondary"
        @click="ve(HOY - 20000, MAX)"
      /><Button label="Últimos 6000 años" severity="secondary" @click="ve(HOY - 6000, MAX)" /><Button
        label="Últimos 50 años"
        severity="secondary"
        @click="ve(HOY - 50, MAX)"
      />
    </div>
    <p class="nota pie">
      Arrastra la línea para moverte.{{ ocultos ? ` Hay ${ocultos} hechos más: acércate para leer sus nombres.` : '' }}
    </p>

    <template #principal>
      <div aria-live="polite" class="elegida">
        <template v-if="elegido"
          ><h2 class="lema">{{ elegido.nombre }}</h2>
          <p class="fecha">
            {{
              elegido.fin
                ? `De ${ano(elegido.ini)} a ${elegido.fin === HOY ? 'hoy' : ano(elegido.fin)}`
                : `${elegido.c ? 'Hacia el ' : ''}${ano(elegido.a)}, ${hace(elegido.a)}`
            }}
          </p>
          <p>{{ elegido.texto }}</p></template
        >
        <template v-else
          ><h2 class="lema">Toca una etapa o un hecho</h2>
          <p>Aquí verás qué pasó y cuándo.</p></template
        >
      </div>
      <h2>Cuánto duró cada etapa</h2>
      <ul>
        <li v-for="e in ETAPAS" :key="e.id">
          <button type="button" :aria-pressed="E.elegido === e.id" @click="elige(e, true)">
            <i :style="{ background: e.color }"></i><span>{{ e.nombre }}</span
            ><b>{{ dura(e.fin - e.ini) }}</b>
          </button>
        </li>
      </ul>
      <div class="pila"><Paso v-model="E.nacer" nombre="¿En qué año naciste?" :min="1920" :max="HOY" /></div>
    </template>
    <template #mas>
      <h2>Antes y después de Cristo</h2>
      <p>
        Los años antes de Cristo se cuentan hacia atrás: el 500 a. C. es más antiguo que el 200 a. C. No hubo año 0.
      </p>
      <h2>Fechas para entendernos</h2>
      <p>
        Las etapas son un acuerdo entre historiadores. Nadie se acostó en la Edad Antigua y se levantó en la Edad Media.
        Las fechas más antiguas son aproximadas y pueden cambiar con nuevos hallazgos.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.tramo {
  font-size: 1.1rem;
  font-variant-numeric: tabular-nums;
}
.linea {
  border-block: 1px solid var(--p-surface-200);
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
}
.linea:active {
  cursor: grabbing;
}
.linea svg {
  display: block;
}
.etapa,
.hecho[role] {
  cursor: pointer;
}
.hecho circle {
  fill: #fff;
  stroke: #334155;
  stroke-width: 2.5;
}
.hecho rect {
  fill: #fff;
  stroke: #94a3b8;
}
.hecho:hover rect {
  fill: #f1f5f9;
}
.hecho.elegido rect {
  fill: #0c4a6e;
  stroke: #0c4a6e;
}
.hecho.elegido text {
  fill: #fff;
}
.hecho.yo rect {
  stroke: #b45309;
  stroke-width: 2;
}
.pie {
  margin-top: 12px;
}
.elegida {
  min-height: 11em;
}
.fecha {
  font-weight: 700;
  margin-bottom: 6px;
}
ul {
  list-style: none;
  padding: 0;
}
li button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 4px 6px;
  font-size: 1rem;
  color: inherit;
  text-align: left;
  background: none;
  border: 0;
  border-bottom: 1px solid var(--p-surface-200);
  cursor: pointer;
}
li button:hover {
  background: var(--p-surface-50);
}
li button[aria-pressed='true'] {
  background: var(--p-primary-50);
}
li i {
  width: 16px;
  height: 16px;
  flex: none;
}
li b {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
</style>
