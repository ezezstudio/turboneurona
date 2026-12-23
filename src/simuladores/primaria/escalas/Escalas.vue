<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const ESCALAS = [
  { id: 25, nombre: '1:25' },
  { id: 50, nombre: '1:50' },
  { id: 100, nombre: '1:100' },
];
const W = 4,
  H = 3; /* metros */
/* Muebles en metros, medidos desde la esquina de la habitación. Empiezan fuera. */
const E = reactive({
  escala: 25,
  regla: [
    [0.3, 2.7],
    [2, 2.7],
  ],
  ultimo: 0,
  muebles: [
    { nombre: 'Cama', x: 0.05, y: 0.05, a: 2, b: 0.9, color: '#9ec5ee' },
    { nombre: 'Mesa', x: 3.6, y: 0.4, a: 1.2, b: 0.6, color: '#e0ae68' },
    { nombre: 'Armario', x: 3.7, y: 1.4, a: 0.6, b: 1.5, color: '#b7a08a' },
    { nombre: 'Alfombra', x: 1.4, y: 1.3, a: 1.4, b: 1, color: '#f3c6d0' },
  ],
});
/* El papel tiene cuadros de 1 cm. u = cuántos cm de plano ocupa un metro */
const u = computed(() => 100 / E.escala),
  X0 = 1,
  Y0 = 1;
const real = computed(() => Math.hypot(E.regla[0][0] - E.regla[1][0], E.regla[0][1] - E.regla[1][1]));
const m = computed(() => E.muebles[E.ultimo]);
const dentro = q => q.x > -0.01 && q.y > -0.01 && q.x + q.a < W + 0.01 && q.y + q.b < H + 0.01;
const pisan = (p, q) =>
  p.x < q.x + q.a - 0.01 && q.x < p.x + p.a - 0.01 && p.y < q.y + q.b - 0.01 && q.y < p.y + p.b - 0.01;
const ordenada = computed(
  () => E.muebles.every(dentro) && E.muebles.every((p, i) => E.muebles.every((q, j) => i >= j || !pisan(p, q))),
);
let agarre = [0, 0],
  movido = false;
const aM = (x, y) => [(x - X0) / u.value, (y - Y0) / u.value];
function toca(x, y) {
  const [a, b] = aM(x, y),
    k = E.regla.findIndex(p => Math.hypot(p[0] - a, p[1] - b) * u.value < 0.5);
  if (k >= 0) return `regla${k}`;
  for (let i = E.muebles.length - 1; i >= 0; i--) {
    const q = E.muebles[i];
    if (a > q.x && b > q.y && a < q.x + q.a && b < q.y + q.b) {
      agarre = [a - q.x, b - q.y];
      movido = false;
      return i;
    }
  }
  return null;
}
function mueve(k, x, y) {
  const [a, b] = aM(x, y),
    g = v => Math.round(v * 20) / 20;
  if (typeof k === 'string') {
    E.regla[+k.at(-1)] = [limita(g(a), 0, 4.8), limita(g(b), 0, 3.4)];
    return;
  }
  const q = E.muebles[k];
  movido = true;
  E.ultimo = k;
  q.x = limita(g(a - agarre[0]), -0.2, 4.8 - q.a / 2);
  q.y = limita(g(b - agarre[1]), -0.2, 3.2 - q.b / 2);
}
function gira(k) {
  if (typeof k !== 'number') return;
  E.ultimo = k;
  if (!movido) {
    const q = E.muebles[k];
    [q.a, q.b] = [q.b, q.a];
  }
}
</script>

<template>
  <Simulador
    titulo="Escalas y planos"
    pestana="Medidas"
    :misiones="MISIONES"
    :estado="() => ({ escala: E.escala, real, ordenada })"
  >
    <template #titular><Opciones v-model="E.escala" :opciones="ESCALAS" etiqueta="Escala" /></template>
    <Tablero
      :ancho="21"
      :alto="14.5"
      :etiqueta="`Plano de una habitación a escala 1:${E.escala}`"
      :toca="toca"
      :mueve="mueve"
      @suelta="gira"
    >
      <rect width="21" height="14.5" fill="#f6f9fc" /><path
        :d="Array.from({ length: 22 }, (_, i) => `M${i} 0V14.5M0 ${i}H21`).join('')"
        stroke="#cfdceb"
        stroke-width=".03"
      />
      <rect :x="X0" :y="Y0" :width="W * u" :height="H * u" fill="#fff" stroke="#1e293b" stroke-width=".18" />
      <g v-for="(q, i) in E.muebles" :key="q.nombre"
        ><rect
          :x="X0 + q.x * u"
          :y="Y0 + q.y * u"
          :width="q.a * u"
          :height="q.b * u"
          :rx="0.06 * u"
          :fill="q.color"
          :stroke="i === E.ultimo ? '#0369a1' : '#475569'"
          :stroke-width="i === E.ultimo ? 0.12 : 0.05"
        /><text
          v-if="E.escala < 100"
          :x="X0 + (q.x + q.a / 2) * u"
          :y="Y0 + (q.y + q.b / 2) * u + 0.18"
          text-anchor="middle"
          font-size=".5"
          font-weight="700"
          fill="#1e293b"
          >{{ q.nombre }}</text
        ></g
      >
      <path
        :d="`M${E.regla.map(p => `${X0 + p[0] * u} ${Y0 + p[1] * u}`).join('L')}`"
        stroke="#e11d48"
        stroke-width=".1"
      /><circle
        v-for="(p, i) in E.regla"
        :key="i"
        :cx="X0 + p[0] * u"
        :cy="Y0 + p[1] * u"
        r=".26"
        fill="#fff"
        stroke="#e11d48"
        stroke-width=".12"
        class="punta"
      />
    </Tablero>
    <p class="nota">
      Cada cuadro es 1 cm del plano. Arrastra los muebles y los extremos rojos de la regla. Toca un mueble para girarlo.
    </p>
    <template #principal>
      <h2 class="lema">Escala 1:{{ E.escala }}</h2>
      <p>1 cm del plano son {{ E.escala }} cm de verdad{{ E.escala === 100 ? ', o sea, 1 metro' : '' }}.</p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>En el plano</th>
            <th>De verdad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Regla</th>
            <td>{{ numero(real * u, 1) }} cm</td>
            <td>{{ numero(real, 2) }} m</td>
          </tr>
          <tr>
            <th>{{ m.nombre }}, largo</th>
            <td>{{ numero(Math.max(m.a, m.b) * u, 1) }} cm</td>
            <td>{{ numero(Math.max(m.a, m.b), 2) }} m</td>
          </tr>
          <tr>
            <th>{{ m.nombre }}, ancho</th>
            <td>{{ numero(Math.min(m.a, m.b) * u, 1) }} cm</td>
            <td>{{ numero(Math.min(m.a, m.b), 2) }} m</td>
          </tr>
          <tr>
            <th>Habitación</th>
            <td>{{ W * u }} × {{ H * u }} cm</td>
            <td>{{ W }} × {{ H }} m</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template #mas>
      <h2>Del plano a la realidad</h2>
      <p>
        Multiplica lo que mides en el plano por el número de la escala. Para dibujar el plano, haz lo contrario: divide.
      </p>
      <h2>También en los mapas</h2>
      <p>En un mapa a escala 1:100.000, un centímetro es un kilómetro.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.punta {
  cursor: grab;
}
</style>
