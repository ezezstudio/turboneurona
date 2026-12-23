<script setup>
import { computed, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const COLOR = ['#f6b26b', '#9ec5ee', '#a9d7a0', '#f0a3b5'];
/* ca y cb: por dónde se parten el ancho y el alto */
const E = reactive({ a: 16, b: 13, ca: 10, cb: 10 });
const decenas = n => (n % 10 === 0 ? n : Math.floor(n / 10) * 10);
watch(
  () => E.a,
  a => {
    E.ca = decenas(a);
  },
  { flush: 'sync' },
);
watch(
  () => E.b,
  b => {
    E.cb = decenas(b);
  },
  { flush: 'sync' },
);
const u = computed(() => Math.min(860 / E.a, 440 / E.b));
const x0 = 60,
  y0 = 46;
const trozos = computed(() => {
  const xs = [
      [0, E.ca],
      [E.ca, E.a - E.ca],
    ],
    ys = [
      [0, E.cb],
      [E.cb, E.b - E.cb],
    ];
  return ys
    .flatMap(([y, h], j) => xs.map(([x, w], i) => ({ x, y, w, h, color: COLOR[j * 2 + i] })))
    .filter(t => t.w && t.h);
});
const toca = (x, y) => {
  const dx = Math.abs(x - x0 - E.ca * u.value),
    dy = Math.abs(y - y0 - E.cb * u.value),
    X = x0 + E.a * u.value,
    Y = y0 + E.b * u.value;
  if (dx < 16 && y < Y + 20) return 'ca';
  return dy < 16 && x < X + 20 ? 'cb' : null;
};
const mueve = (k, x, y) => {
  E[k] = k === 'ca' ? limita(Math.round((x - x0) / u.value), 0, E.a) : limita(Math.round((y - y0) / u.value), 0, E.b);
};
</script>

<template>
  <Simulador titulo="Multiplicación con áreas" pestana="La cuenta" :misiones="MISIONES" :estado="() => ({ ...E })">
    <Tablero :ancho="960" :alto="510" :etiqueta="`Rectángulo de ${E.a} por ${E.b}`" :toca="toca" :mueve="mueve">
      <g v-for="t in trozos" :key="t.color">
        <rect :x="x0 + t.x * u" :y="y0 + t.y * u" :width="t.w * u" :height="t.h * u" :fill="t.color" />
        <text
          :x="x0 + (t.x + t.w / 2) * u"
          y="34"
          text-anchor="middle"
          font-size="24"
          font-weight="700"
          fill="#1e293b"
          >{{ t.y ? '' : t.w }}</text
        >
        <text
          x="48"
          :y="y0 + (t.y + t.h / 2) * u + 8"
          text-anchor="end"
          font-size="24"
          font-weight="700"
          fill="#1e293b"
          >{{ t.x ? '' : t.h }}</text
        >
      </g>
      <path
        :d="
          Array.from({ length: E.a + 1 }, (_, i) => `M${x0 + i * u} ${y0}v${E.b * u}`).join('') +
          Array.from({ length: E.b + 1 }, (_, i) => `M${x0} ${y0 + i * u}h${E.a * u}`).join('')
        "
        stroke="#fff"
        stroke-width="1"
        opacity=".7"
      />
      <path
        :d="`M${x0 + E.ca * u} ${y0 - 8}v${E.b * u + 16}M${x0 - 8} ${y0 + E.cb * u}h${E.a * u + 16}`"
        stroke="#1e293b"
        stroke-width="4"
      />
      <circle class="asa" :cx="x0 + E.ca * u" :cy="y0 + E.b * u + 8" r="11" stroke-width="4" /><circle
        class="asa"
        :cx="x0 + E.a * u + 8"
        :cy="y0 + E.cb * u"
        r="11"
        stroke-width="4"
      />
      <text
        v-for="t in trozos"
        :key="t.color"
        :x="x0 + (t.x + t.w / 2) * u"
        :y="y0 + (t.y + t.h / 2) * u + 10"
        text-anchor="middle"
        :font-size="Math.min(34, (t.w * u) / 2.2, (t.h * u) / 1.1)"
        font-weight="700"
        fill="#1e293b"
        >{{ t.w * t.h }}</text
      >
    </Tablero>
    <div class="mandos">
      <Deslizador v-model="E.a" nombre="Ancho" :valor="String(E.a)" :min="1" :max="40" /><Deslizador
        v-model="E.b"
        nombre="Alto"
        :valor="String(E.b)"
        :min="1"
        :max="40"
      />
    </div>
    <p class="nota">Arrastra las líneas negras para partir los números de otra manera.</p>
    <template #principal>
      <p class="cifra">{{ E.a }} × {{ E.b }} = {{ numero(E.a * E.b) }}</p>
      <ul>
        <li v-for="t in trozos" :key="t.color">
          <i :style="{ background: t.color }"></i>{{ t.w }} × {{ t.h }}<b>{{ numero(t.w * t.h) }}</b>
        </li>
        <li v-if="trozos.length > 1">
          <i></i>Todo junto<b>{{ numero(E.a * E.b) }}</b>
        </li>
      </ul>
    </template>
    <template #mas>
      <h2>Por qué funciona</h2>
      <p>
        Multiplicar es contar los cuadritos de un rectángulo. Si lo cortas en trozos, los cuadritos siguen siendo los
        mismos.
      </p>
      <h2>Igual que en el cuaderno</h2>
      <p>
        Al multiplicar por escrito también partes el número: primero multiplicas por las unidades y luego por las
        decenas.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin-top: 10px;
  font-size: 1.1rem;
}
li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
li i {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}
li b {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
</style>
