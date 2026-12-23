<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { MISIONES } from './misiones.js';

const ORDENES = ['unidades', 'décimas', 'centésimas', 'milésimas'],
  SINGULAR = ['unidad', 'décima', 'centésima', 'milésima'];
const COLOR = ['#0369a1', '#15803d', '#b45309', '#9d174d'];
/* tramos: qué trozo se ha ampliado en cada recta. marca: raya elegida en la última. */
const E = reactive({ tramos: [], marca: 7 });
const X = i => 60 + i * 84,
  ALTO = 130;
const rectas = computed(() =>
  Array.from({ length: E.tramos.length + 1 }, (_, n) => {
    const ini = E.tramos.slice(0, n).reduce((a, t, k) => a + t * 10 ** -k, 0);
    return { n, ini, paso: 10 ** -n, y: 50 + n * ALTO, color: COLOR[n], abierto: E.tramos[n] };
  }),
);
const ultima = computed(() => rectas.value.at(-1));
const valor = computed(() => Math.round((ultima.value.ini + E.marca * ultima.value.paso) * 1000) / 1000);
const texto = (r, i) =>
  (r.ini + i * r.paso).toLocaleString('es-ES', { minimumFractionDigits: r.n, maximumFractionDigits: r.n });
function amplia(n, i) {
  E.tramos = [...E.tramos.slice(0, n), i];
  E.marca = 5;
}
function marca(n, i) {
  E.tramos = E.tramos.slice(0, n);
  E.marca = i;
}
const cifras = computed(() => {
  const t = Math.round(valor.value * 1000);
  return [Math.floor(t / 1000), Math.floor(t / 100) % 10, Math.floor(t / 10) % 10, t % 10];
});
const partes = computed(() =>
  cifras.value
    .map((c, i) => [c, i])
    .filter(([c, i]) => c && (i || c))
    .map(([c, i]) => `${c} ${c === 1 ? SINGULAR[i] : ORDENES[i]}`),
);
</script>

<template>
  <Simulador titulo="Recta numérica con zoom" pestana="El número" :misiones="MISIONES" :estado="() => ({ valor })">
    <template #titular
      ><Button label="Volver al principio" icon="pi pi-undo" severity="secondary" @click="marca(0, 7)"
    /></template>
    <Tablero :ancho="960" :alto="ALTO * 4 - 20" etiqueta="Rectas numéricas, cada una ampliada diez veces">
      <g v-for="r in rectas" :key="r.n">
        <path
          v-if="r.n"
          :d="`M${X(rectas[r.n - 1].abierto)} ${r.y - ALTO}H${X(rectas[r.n - 1].abierto + 1)}L${X(10)} ${r.y - 14}H${X(0)}z`"
          :fill="r.color"
          opacity=".12"
        />
        <path :d="`M${X(0)} ${r.y}H${X(10)}`" :stroke="r.color" stroke-width="4" />
        <g v-if="r.n < 3"
          ><rect
            v-for="i in 10"
            :key="i"
            class="tramo"
            :class="{ abierto: r.abierto === i - 1 }"
            role="button"
            tabindex="0"
            :aria-label="`Ampliar de ${texto(r, i - 1)} a ${texto(r, i)}`"
            :x="X(i - 1) + 14"
            :y="r.y - 16"
            width="56"
            height="32"
            rx="4"
            :style="{ fill: r.color }"
            @click="amplia(r.n, i - 1)"
            @keydown.enter="amplia(r.n, i - 1)"
        /></g>
        <g
          v-for="i in 11"
          :key="i"
          class="raya"
          role="button"
          tabindex="0"
          :aria-label="`Marcar ${texto(r, i - 1)}`"
          @click="marca(r.n, i - 1)"
          @keydown.enter="marca(r.n, i - 1)"
        >
          <rect :x="X(i - 1) - 14" :y="r.y - 24" width="28" height="72" fill="transparent" />
          <path :d="`M${X(i - 1)} ${r.y - 12}v24`" :stroke="r.color" stroke-width="4" />
          <text :x="X(i - 1)" :y="r.y + 38" text-anchor="middle" font-size="21" font-weight="700" fill="#1e293b">{{
            texto(r, i - 1)
          }}</text>
        </g>
      </g>
      <circle
        :cx="X(E.marca)"
        :cy="ultima.y"
        r="13"
        fill="#e11d48"
        stroke="#fff"
        stroke-width="4"
        pointer-events="none"
      />
    </Tablero>
    <p class="nota">Toca una raya para marcar un número. Toca el hueco entre dos rayas para ampliarlo diez veces.</p>
    <template #principal>
      <p class="cifra">{{ numero(valor, 3) }}</p>
      <p>{{ partes.join(', ') || 'Cero' }}</p>
      <table>
        <thead>
          <tr>
            <th v-for="(o, i) in ORDENES" :key="o" :style="{ color: COLOR[i] }">{{ o }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td v-for="(c, i) in cifras" :key="i">{{ c }}{{ i ? '' : ',' }}</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template #mas>
      <h2>Dividir en diez, y otra vez en diez</h2>
      <p>
        Si partes una unidad en 10 trozos iguales, cada uno es una décima. Si partes una décima en 10, cada trozo es una
        centésima.
      </p>
      <h2>Más cifras no es más grande</h2>
      <p>2,5 es mayor que 2,31. Compara primero las unidades, luego las décimas y después las centésimas.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.tramo {
  opacity: 0;
}
.tramo:hover,
.tramo:focus-visible {
  opacity: 0.18;
  outline: none;
}
.tramo.abierto {
  opacity: 0.35;
}
.raya {
  outline: none;
}
.raya:hover text,
.raya:focus-visible text {
  text-decoration: underline;
}
table {
  width: 100%;
  margin-top: 18px;
  border-collapse: collapse;
  text-align: center;
  table-layout: fixed;
}
th {
  font-size: 0.95rem;
}
td {
  font-size: 2rem;
  font-weight: 700;
  border: 1px solid var(--p-surface-200);
}
</style>
