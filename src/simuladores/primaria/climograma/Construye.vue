<script setup>
import { computed, reactive } from 'vue';
import { limita } from '../../../motor/usos.js';
import { CIUDADES, CLIMAS, MESES } from '../../../datos/climas.js';
import { MISIONES } from './misiones.js';

const LISTA = ['santander', 'madrid', 'almeria', 'navacerrada', 'tenerife', 'palma'].map(id =>
  CIUDADES.find(c => c.id === id),
);
const MODOS = [
  { id: 'p', nombre: 'Lluvia' },
  { id: 't', nombre: 'Temperatura' },
];
const vacio = () => ({ p: Array(12).fill(0), t: Array(12).fill(0) });
const E = reactive({ k: 0, modo: 'p', ...vacio(), ayuda: false, acertados: [] });
const c = computed(() => LISTA[E.k]);
const bien = computed(() => ({
  p: E.p.map((v, i) => Math.abs(v - c.value.p[i]) <= 4),
  t: E.t.map((v, i) => Math.abs(v - c.value.t[i]) <= 1),
}));
const completo = computed(() => bien.value.p.every(Boolean) && bien.value.t.every(Boolean));
const X = i => 74 + i * 34,
  Y = v => 262 - (v * 230) / 180;
const toca = x => {
  const i = Math.round((x - 74) / 34);
  return i >= 0 && i < 12 ? i : null;
};
function pon(i, x, y) {
  const v = ((262 - y) * 180) / 230;
  if (E.modo === 'p') E.p[i] = limita(Math.round(v / 2) * 2, 0, 180);
  else E.t[i] = limita(Math.round(v / 2), -4, 40);
}
function acaba() {
  E.ayuda = true;
  E.p = [...c.value.p];
  E.t = [...c.value.t];
}
function otro() {
  Object.assign(E, { k: (E.k + 1) % LISTA.length, modo: 'p', ayuda: false }, vacio());
}
const opciones = Object.entries(CLIMAS).map(([id, q]) => ({ id, nombre: q.nombre }));
</script>

<template>
  <Simulador
    titulo="Construye un climograma"
    pestana="Los datos"
    :misiones="MISIONES"
    :estado="() => ({ lluvia: [...bien.p], temp: [...bien.t], ayuda: E.ayuda, completo, aciertos: E.acertados.length })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué colocas" /></template>
    <Tablero
      :ancho="540"
      :alto="300"
      etiqueta="Climograma para completar"
      :toca="toca"
      :mueve="pon"
      @pulsa="(x, y) => toca(x) !== null && pon(toca(x), x, y)"
    >
      <g v-for="v in [0, 20, 40, 60, 80, 100, 120, 140, 160, 180]" :key="v"
        ><path :d="`M56 ${Y(v)}H466`" :stroke="v ? '#e2e8f0' : '#64748b'" stroke-width="1.2" /><text
          x="50"
          :y="Y(v) + 4.5"
          text-anchor="end"
          font-size="13"
          :font-weight="E.modo === 'p' ? 700 : 400"
          fill="#1d4ed8"
          >{{ v }}</text
        ><text x="472" :y="Y(v) + 4.5" font-size="13" :font-weight="E.modo === 't' ? 700 : 400" fill="#b91c1c">{{
          v / 2
        }}</text></g
      >
      <text x="4" y="18" font-size="13" fill="#1d4ed8" font-weight="700">Lluvia (mm)</text
      ><text x="536" y="18" font-size="13" text-anchor="end" fill="#b91c1c" font-weight="700">Temp. (°C)</text>
      <g v-for="(v, i) in E.p" :key="i"
        ><rect
          :x="X(i) - 12"
          :y="Y(v)"
          width="24"
          :height="Y(0) - Y(v)"
          :fill="bien.p[i] ? '#3b82f6' : '#bfdbfe'" /><path
          v-if="E.modo === 'p'"
          :d="`M${X(i) - 13} ${Y(v)}h26`"
          stroke="#1d4ed8"
          stroke-width="4"
          stroke-linecap="round"
      /></g>
      <path
        :d="'M' + E.t.map((v, i) => `${X(i)} ${Y(v * 2)}`).join('L')"
        fill="none"
        stroke="#dc2626"
        stroke-width="2.5"
        :opacity="E.modo === 't' || bien.t.some(Boolean) ? 1 : 0.25"
      />
      <circle
        v-for="(v, i) in E.t"
        :key="'t' + i"
        :cx="X(i)"
        :cy="Y(v * 2)"
        :r="E.modo === 't' ? 7 : 4"
        :fill="bien.t[i] ? '#dc2626' : '#fff'"
        stroke="#dc2626"
        stroke-width="2.5"
        :opacity="E.modo === 't' || bien.t.some(Boolean) ? 1 : 0.25"
      />
      <text
        v-for="(m, i) in 'EFMAMJJASOND'"
        :key="'m' + i"
        :x="X(i)"
        y="284"
        font-size="14"
        font-weight="700"
        text-anchor="middle"
        fill="#334155"
        >{{ m }}</text
      >
    </Tablero>
    <p class="nota">Arrastra cada barra o cada punto hasta su valor. Cuando está en su sitio, se colorea.</p>
    <div class="mandos">
      <Button label="Completar el resto" severity="secondary" :disabled="completo" @click="acaba" /><Button
        label="Otro lugar"
        icon="pi pi-refresh"
        severity="secondary"
        @click="otro"
      />
    </div>
    <Respuesta
      v-if="completo"
      class="clima"
      pregunta="¿De qué clima de España es?"
      :opciones="opciones"
      :correcta="c.clima"
      :clave="c.id"
      :explica="`Son los datos de ${c.nombre}. ${CLIMAS[c.clima].pista}`"
      :falla="id => `No. En el clima «${CLIMAS[id].nombre.toLowerCase()}» pasa esto: ${CLIMAS[id].pista.toLowerCase()}`"
      @acierto="id => E.acertados.includes(id) || E.acertados.push(id)"
    />
    <template #principal>
      <h2>Lugar misterioso</h2>
      <table>
        <thead>
          <tr>
            <th>Mes</th>
            <th>Lluvia</th>
            <th>Temp.</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(m, i) in MESES" :key="m">
            <th>{{ m }}</th>
            <td :class="{ ya: bien.p[i] }">{{ c.p[i] }} mm</td>
            <td :class="{ ya: bien.t[i] }">{{ Math.round(c.t[i]) }} °C</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template #mas>
      <h2>Dos gráficos en uno</h2>
      <p>
        Un climograma junta barras para la lluvia y una línea para la temperatura. Cada una tiene su escala: la azul
        para los milímetros y la roja para los grados.
      </p>
      <h2>Los meses secos</h2>
      <p>
        La escala de la lluvia es el doble que la de la temperatura. Así, cuando la barra queda por debajo de la línea
        roja, es un mes seco.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.ya {
  font-weight: 700;
  color: #15803d;
}
.ya::after {
  content: ' ✓';
}
.clima {
  margin-top: 18px;
}
</style>
