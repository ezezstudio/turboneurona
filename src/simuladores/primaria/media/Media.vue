<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const TIPOS = [
  { id: 'barras', nombre: 'Barras' },
  { id: 'lineas', nombre: 'Líneas' },
  { id: 'sectores', nombre: 'Sectores' },
];
const QUIEN = ['Ana', 'Leo', 'Nora', 'Iker', 'Sara', 'Hugo'],
  COLOR = ['#2a78d6', '#1baf7a', '#eda100', '#008300', '#4a3aa7', '#e34948'];
const E = reactive({ tipo: 'barras', v: [4, 7, 2, 6, 9, 3], igual: false });
const total = computed(() => E.v.reduce((a, b) => a + b)),
  media = computed(() => total.value / 6);
const mediana = computed(() => {
  const o = [...E.v].sort((a, b) => a - b);
  return (o[2] + o[3]) / 2;
});
const altos = computed(() => (E.igual ? E.v.map(() => media.value) : E.v));
const X = i => 130 + i * 142,
  Y = n => 440 - n * 33;
const toca = (x, y) => {
  if (E.tipo === 'sectores' || E.igual) return null;
  const i = Math.round((x - 130) / 142);
  return i >= 0 && i < 6 && Math.abs(x - X(i)) < 48 && y < 470 ? i : null;
};
const mueve = (i, x, y) => {
  E.v[i] = limita(Math.round((440 - y) / 33), 0, 12);
};
const sectores = computed(() => {
  let a = 0;
  return E.v
    .map((n, i) => {
      const g = (n / (total.value || 1)) * 2 * Math.PI,
        p = (t, r) => `${480 + r * Math.sin(t)} ${245 - r * Math.cos(t)}`,
        m = a + g / 2,
        o = {
          i,
          n,
          d:
            g > 6.28
              ? 'M480 35A210 210 0 1 1 479.9 35z'
              : `M480 245L${p(a, 210)}A210 210 0 ${g > Math.PI ? 1 : 0} 1 ${p(a + g, 210)}z`,
          x: 480 + 250 * Math.sin(m),
          y: 245 - 232 * Math.cos(m),
          lado: Math.sin(m),
        };
      a += g;
      return o;
    })
    .filter(s => s.n);
});
</script>

<template>
  <Simulador
    titulo="Gráficos y media"
    pestana="Los datos"
    :misiones="MISIONES"
    :estado="() => ({ v: [...E.v], media, igual: E.igual, tipo: E.tipo })"
  >
    <template #titular><Opciones v-model="E.tipo" :opciones="TIPOS" etiqueta="Tipo de gráfico" /></template>
    <h2>Libros leídos este curso</h2>
    <Tablero
      :ancho="960"
      :alto="490"
      :etiqueta="`Gráfico de libros leídos. Media: ${numero(media, 1)}`"
      :toca="toca"
      :mueve="mueve"
    >
      <template v-if="E.tipo !== 'sectores'">
        <g v-for="n in [0, 2, 4, 6, 8, 10, 12]" :key="n"
          ><path :d="`M60 ${Y(n)}H940`" :stroke="n ? '#e2e8f0' : '#94a3b8'" stroke-width="2" /><text
            x="48"
            :y="Y(n) + 6"
            text-anchor="end"
            font-size="18"
            fill="#64748b"
            >{{ n }}</text
          ></g
        >
        <template v-if="E.tipo === 'barras'"
          ><g v-for="(n, i) in altos" :key="i"
            ><rect class="barra" :x="X(i) - 32" :y="Y(n)" width="64" :height="n * 33" fill="#2a78d6" rx="4" /><text
              :x="X(i)"
              :y="Y(n) - 10"
              text-anchor="middle"
              font-size="21"
              font-weight="700"
              fill="#1e293b"
              >{{ numero(n, 1) }}</text
            ></g
          ></template
        >
        <template v-else
          ><path
            :d="'M' + altos.map((n, i) => `${X(i)} ${Y(n)}`).join('L')"
            fill="none"
            stroke="#2a78d6"
            stroke-width="4"
          /><g v-for="(n, i) in altos" :key="i"
            ><circle :cx="X(i)" :cy="Y(n)" r="11" fill="#2a78d6" stroke="#fff" stroke-width="3" /><text
              :x="X(i)"
              :y="Y(n) - 20"
              text-anchor="middle"
              font-size="21"
              font-weight="700"
              fill="#1e293b"
              >{{ numero(n, 1) }}</text
            ></g
          ></template
        >
        <text
          v-for="(q, i) in QUIEN"
          :key="q"
          :x="X(i)"
          y="470"
          text-anchor="middle"
          font-size="21"
          font-weight="700"
          fill="#1e293b"
          >{{ q }}</text
        >
        <path :d="`M60 ${Y(media)}H940`" stroke="#e11d48" stroke-width="4" stroke-dasharray="12 7" /><text
          x="938"
          :y="Y(media) - 9"
          text-anchor="end"
          font-size="20"
          font-weight="700"
          fill="#9f1239"
          >media {{ numero(media, 1) }}</text
        >
      </template>
      <template v-else
        ><g v-for="s in sectores" :key="s.i"
          ><path :d="s.d" :fill="COLOR[s.i]" stroke="#fff" stroke-width="4" /><text
            :x="s.x"
            :y="s.y + 7"
            :text-anchor="s.lado > 0.2 ? 'start' : s.lado < -0.2 ? 'end' : 'middle'"
            font-size="21"
            font-weight="700"
            fill="#1e293b"
            >{{ QUIEN[s.i] }}: {{ s.n }}</text
          ></g
        ></template
      >
    </Tablero>
    <div class="mandos">
      <Button
        :label="E.igual ? 'Volver a los datos' : 'Repartir por igual'"
        :icon="E.igual ? 'pi pi-undo' : 'pi pi-equals'"
        @click="E.igual = !E.igual"
      />
      <p class="nota">Arrastra cada barra hacia arriba o hacia abajo, o cambia los números de la tabla.</p>
    </div>
    <template #principal>
      <p class="cifra">Media: {{ numero(media, 2) }}</p>
      <p>{{ E.v.join(' + ') }} = {{ total }}. Y {{ total }} : 6 = {{ numero(media, 2) }}.</p>
      <Datos
        :filas="[
          ['Mediana (el del medio)', numero(mediana, 1)],
          ['Máximo', Math.max(...E.v)],
          ['Mínimo', Math.min(...E.v)],
        ]"
      />
      <div class="tabla"><Paso v-for="(q, i) in QUIEN" :key="q" v-model="E.v[i]" :nombre="q" :min="0" :max="12" /></div>
    </template>
    <template #mas>
      <h2>La media</h2>
      <p>
        Se suman todos los datos y se divide entre cuántos son. Es lo que le tocaría a cada uno si se repartiera por
        igual.
      </p>
      <h2>¿Qué gráfico elijo?</h2>
      <p>
        Barras para comparar cantidades. Líneas para ver cómo cambia algo con el tiempo. Sectores para ver las partes de
        un total.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.tabla {
  margin-top: 16px;
}
.barra {
  transition:
    y 0.4s,
    height 0.4s;
}
</style>
