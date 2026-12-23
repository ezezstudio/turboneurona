<script setup>
import { computed, reactive, ref } from 'vue';
import Button from 'primevue/button';
import Datos from '../../../componentes/Datos.vue';
import Deslizador from '../../../componentes/Deslizador.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'rectangulo', nombre: 'Rectángulo' },
  { id: 'libre', nombre: 'Figura libre' },
  { id: 'triangulo', nombre: 'Triángulo' },
];
const COLS = 16,
  FILAS = 10,
  X0 = 2,
  Y0 = 9; /* esquina de abajo a la izquierda de las figuras */
const E = reactive({ modo: 'rectangulo', base: 7, altura: 4, punta: 3, celdas: new Set(['5,4', '6,4', '7,4', '6,5']) });
const svg = ref();
let pincel = null,
  asa = null;

const hay = (x, y) => E.celdas.has(`${x},${y}`);
const lados = computed(() => {
  const r = [];
  for (const c of E.celdas) {
    const [x, y] = c.split(',').map(Number);
    if (!hay(x, y - 1)) r.push([x, y, x + 1, y]);
    if (!hay(x, y + 1)) r.push([x, y + 1, x + 1, y + 1]);
    if (!hay(x - 1, y)) r.push([x, y, x, y + 1]);
    if (!hay(x + 1, y)) r.push([x + 1, y, x + 1, y + 1]);
  }
  return r;
});
const m = computed(() => {
  const { base: b, altura: a, punta: p } = E;
  if (E.modo === 'libre') return { area: E.celdas.size, perimetro: lados.value.length };
  if (E.modo === 'rectangulo') return { area: b * a, perimetro: 2 * (b + a) };
  return { area: (b * a) / 2, perimetro: b + Math.hypot(p, a) + Math.hypot(b - p, a) };
});
const formula = computed(() =>
  E.modo === 'rectangulo'
    ? [`Área = ${E.base} × ${E.altura}`, `Perímetro = ${E.base} + ${E.altura} + ${E.base} + ${E.altura}`]
    : E.modo === 'triangulo'
      ? [`Área = ${E.base} × ${E.altura} : 2`, 'Perímetro = la suma de los tres lados']
      : ['Área = contar los cuadrados', 'Perímetro = contar los lados del borde'],
);

const punto = ev => {
  const r = svg.value.getBoundingClientRect();
  return [((ev.clientX - r.left) / r.width) * COLS, ((ev.clientY - r.top) / r.height) * FILAS];
};
function baja(ev) {
  const [x, y] = punto(ev);
  if (E.modo === 'libre') {
    const c = `${Math.floor(x)},${Math.floor(y)}`;
    pincel = !E.celdas.has(c);
    pintaCelda(x, y);
  } else {
    const asas =
      E.modo === 'rectangulo'
        ? [['esquina', E.base, E.altura]]
        : [
            ['punta', E.punta, E.altura],
            ['lado', E.base, 0],
          ];
    asa = asas.find(([, a, b]) => Math.hypot(x - X0 - a, y - Y0 + b) < 0.9)?.[0];
    if (!asa) return;
  }
  svg.value.setPointerCapture(ev.pointerId);
}
function pintaCelda(x, y) {
  if (x < 0 || y < 0 || x >= COLS || y >= FILAS) return;
  const c = `${Math.floor(x)},${Math.floor(y)}`;
  if (pincel) E.celdas.add(c);
  else E.celdas.delete(c);
}
function mueve(ev) {
  if (pincel === null && !asa) return;
  const [x, y] = punto(ev),
    bx = Math.round(x) - X0,
    by = Y0 - Math.round(y);
  if (pincel !== null) return pintaCelda(x, y);
  if (asa !== 'lado') E.altura = limita(by, 1, 8);
  if (asa === 'punta') E.punta = limita(bx, -2, 13);
  else E.base = limita(bx, 1, 13);
}
function sube() {
  pincel = null;
  asa = null;
}
</script>

<template>
  <Simulador
    titulo="Área y perímetro"
    pestana="Medidas"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, base: E.base, punta: E.punta, ...m })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Figura" /></template>
    <p class="totales" aria-live="polite">
      <span
        ><i class="muestra a"></i>Área total: <strong>{{ numero(m.area, 1) }} cm²</strong></span
      ><span
        ><i class="muestra p"></i>Perímetro: <strong>{{ numero(m.perimetro, 1) }} cm</strong></span
      >
    </p>

    <svg
      ref="svg"
      class="tablero"
      :class="E.modo"
      :viewBox="`0 0 ${COLS} ${FILAS}`"
      role="img"
      :aria-label="`Figura de ${numero(m.area, 1)} cuadrados de área y ${numero(m.perimetro, 1)} centímetros de perímetro`"
      @pointerdown="baja"
      @pointermove="mueve"
      @pointerup="sube"
      @pointercancel="sube"
    >
      <path
        :d="
          Array.from({ length: COLS + 1 }, (_, i) => `M${i} 0V${FILAS}`).join('') +
          Array.from({ length: FILAS + 1 }, (_, i) => `M0 ${i}H${COLS}`).join('')
        "
        class="rejilla"
      />
      <g v-if="E.modo === 'libre'">
        <rect
          v-for="c in E.celdas"
          :key="c"
          :x="c.split(',')[0]"
          :y="c.split(',')[1]"
          width="1"
          height="1"
          class="dentro"
        />
        <path :d="lados.map(l => `M${l[0]} ${l[1]}L${l[2]} ${l[3]}`).join('')" class="borde" />
      </g>
      <g v-else-if="E.modo === 'rectangulo'">
        <rect :x="X0" :y="Y0 - E.altura" :width="E.base" :height="E.altura" class="dentro" />
        <path
          :d="
            Array.from({ length: E.base }, (_, i) => `M${X0 + i} ${Y0}v${-E.altura}`).join('') +
            Array.from({ length: E.altura }, (_, i) => `M${X0} ${Y0 - i}h${E.base}`).join('')
          "
          class="interior"
        />
        <rect :x="X0" :y="Y0 - E.altura" :width="E.base" :height="E.altura" class="borde" />
        <circle :cx="X0 + E.base" :cy="Y0 - E.altura" r=".3" class="asa" />
      </g>
      <g v-else>
        <path :d="`M${X0} ${Y0}h${E.base}L${X0 + E.punta} ${Y0 - E.altura}z`" class="dentro" />
        <path :d="`M${X0 + E.punta} ${Y0 - E.altura}V${Y0}`" class="altura" />
        <path
          v-if="E.punta < 0 || E.punta > E.base"
          :d="`M${X0 + E.punta} ${Y0}H${X0 + (E.punta < 0 ? 0 : E.base)}`"
          class="altura"
        />
        <path :d="`M${X0} ${Y0}h${E.base}L${X0 + E.punta} ${Y0 - E.altura}z`" class="borde" />
        <circle :cx="X0 + E.punta" :cy="Y0 - E.altura" r=".3" class="asa" />
        <circle :cx="X0 + E.base" :cy="Y0" r=".3" class="asa" />
      </g>
      <g v-if="E.modo !== 'libre'" class="cotas">
        <text :x="X0 + E.base / 2" :y="Y0 + 0.7">{{ E.base }} cm</text>
        <text v-if="E.modo === 'rectangulo'" :x="X0 - 0.15" :y="Y0 - E.altura / 2 + 0.2" text-anchor="end">
          {{ E.altura }} cm
        </text>
        <text v-else :x="X0 + E.punta + 0.2" :y="Y0 - E.altura / 2" text-anchor="start">{{ E.altura }} cm</text>
      </g>
    </svg>

    <div v-if="E.modo === 'libre'" class="mandos">
      <Button label="Borrar todo" icon="pi pi-trash" severity="secondary" @click="E.celdas.clear()" />
      <p class="nota">Toca los cuadros para ponerlos o quitarlos. También puedes arrastrar.</p>
    </div>
    <div v-else class="mandos">
      <Deslizador v-model="E.base" nombre="Base" :valor="`${E.base} cm`" :min="1" :max="13" />
      <Deslizador v-model="E.altura" nombre="Altura" :valor="`${E.altura} cm`" :min="1" :max="8" />
      <Deslizador
        v-if="E.modo === 'triangulo'"
        v-model="E.punta"
        nombre="Posición de la punta"
        :valor="String(E.punta)"
        :min="-2"
        :max="13"
      />
    </div>

    <template #principal>
      <div class="medida">
        <i class="muestra a"></i>
        <div>
          <strong>{{ numero(m.area, 1) }} cm²</strong><span>Área: lo que ocupa por dentro</span>
        </div>
      </div>
      <div class="medida">
        <i class="muestra p"></i>
        <div>
          <strong
            >{{ E.modo === 'triangulo' && m.perimetro % 1 > 0.001 ? 'Unos ' : ''
            }}{{ numero(m.perimetro, 1) }} cm</strong
          ><span>Perímetro: lo que mide el borde</span>
        </div>
      </div>
      <p v-for="f in formula" :key="f" class="formula">{{ f }}</p>
    </template>
    <template #mas>
      <h2>No es lo mismo</h2>
      <p>Para vallar un huerto necesitas el perímetro. Para saber cuántas lechugas caben, el área.</p>
      <h2>Un triángulo es medio rectángulo</h2>
      <p>
        Por eso su área es base por altura, dividido entre 2. La altura se mide en vertical, no por el lado inclinado.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.totales {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 32px;
  margin-bottom: 12px;
  font-size: 1.25rem;
}
.totales span {
  display: flex;
  align-items: center;
  gap: 9px;
}
.totales strong {
  font-size: 1.5rem;
}
.totales .muestra {
  width: 24px;
  height: 24px;
}
.totales .muestra.p {
  border-width: 4px;
}
.tablero {
  display: block;
  width: 100%;
  max-height: 62vh;
  border: 1px solid var(--p-surface-300);
  border-radius: 6px;
  touch-action: none;
  user-select: none;
}
.tablero.libre {
  cursor: cell;
}
.rejilla {
  stroke: #d5dde8;
  stroke-width: 0.025;
}
.dentro {
  fill: #ffd97a;
}
.interior {
  stroke: #d9a93a;
  stroke-width: 0.03;
}
.borde {
  fill: none;
  stroke: #0369a1;
  stroke-width: 0.14;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.altura {
  stroke: #475569;
  stroke-width: 0.06;
  stroke-dasharray: 0.18 0.14;
}
.asa {
  fill: #fff;
  stroke: #0369a1;
  stroke-width: 0.12;
  cursor: grab;
}
.cotas text {
  font-size: 0.5px;
  font-weight: 700;
  fill: #1e293b;
  text-anchor: middle;
}
.cotas text[text-anchor='end'] {
  text-anchor: end;
}
.cotas text[text-anchor='start'] {
  text-anchor: start;
}
.medida {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}
.medida strong {
  display: block;
  font-size: 1.5rem;
  line-height: 1.2;
}
.medida span {
  color: var(--p-surface-600);
}
.muestra {
  width: 40px;
  height: 40px;
  border-radius: 4px;
}
.muestra.a {
  background: #ffd97a;
}
.muestra.p {
  border: 5px solid #0369a1;
}
.formula {
  font-weight: 700;
  margin-top: 6px;
}
</style>
