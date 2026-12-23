<script setup>
import { computed, reactive, ref } from 'vue';
import { calma } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'pisos', nombre: 'Ascensor' },
  { id: 'grados', nombre: 'Termómetro' },
];
const MIN = -8,
  MAX = 10,
  H = 36;
const E = reactive({ modo: 'pisos', piso: 3, cuanto: 4, viaje: null });
const y = ref(3);
const Y = n => (MAX - n) * H;
const con = n => (n < 0 ? `−${-n}` : String(n));
function mueve(d) {
  const fin = limita(E.piso + d, MIN, MAX);
  if (fin === E.piso) return;
  E.viaje = [E.piso, fin - E.piso];
  E.piso = fin;
}
useReloj(dt => {
  const f = E.piso - y.value;
  y.value =
    calma || Math.abs(f) < 0.01
      ? E.piso
      : y.value + Math.sign(f) * Math.min(Math.abs(f), dt * Math.max(4, Math.abs(f) * 3));
});
const cuenta = computed(
  () => E.viaje && `${con(E.viaje[0])} ${E.viaje[1] < 0 ? '−' : '+'} ${Math.abs(E.viaje[1])} = ${con(E.piso)}`,
);
const NOMBRES = { 0: 'Calle', '-1': 'Trastero', '-2': 'Garaje', 10: 'Azotea' };
const toca = (px, py) => (Math.abs(py - Y(y.value) - H / 2) < H && px > 330 && px < 570 ? 'cabina' : null);
const arrastra = (k, px, py) => {
  const n = limita(Math.round(MAX - (py - H / 2) / H), MIN, MAX);
  if (n !== E.piso) {
    E.piso = n;
    E.viaje = null;
  }
};
</script>

<template>
  <Simulador titulo="Números negativos" pestana="El viaje" :misiones="MISIONES" :estado="() => ({ ...E })">
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Dibujo" /></template>
    <Tablero
      :ancho="900"
      :alto="19 * H"
      :etiqueta="E.modo === 'pisos' ? `Ascensor en la planta ${E.piso}` : `Termómetro a ${E.piso} grados`"
      :toca="toca"
      :mueve="arrastra"
    >
      <rect width="900" :height="Y(0) + H" fill="#d9ecf9" /><rect
        :y="Y(0) + H"
        width="900"
        :height="8 * H"
        :fill="E.modo === 'pisos' ? '#b08d68' : '#b9d3ee'"
      />
      <template v-if="E.modo === 'pisos'">
        <rect x="250" width="400" :height="19 * H" fill="#f7f4ee" stroke="#64748b" stroke-width="3" />
        <g v-for="k in 19" :key="k"
          ><path :d="`M250 ${k * H}h400`" stroke="#cbd5e1" stroke-width="2" /><text
            x="300"
            :y="k * H - 10"
            text-anchor="middle"
            font-size="22"
            font-weight="700"
            :fill="11 - k < 0 ? '#b91c1c' : '#1e293b'"
            >{{ con(11 - k) }}</text
          ><text x="640" :y="k * H - 11" text-anchor="end" font-size="16" fill="#475569">{{ NOMBRES[11 - k] }}</text></g
        >
        <rect x="400" width="100" :height="19 * H" fill="#cbd5e1" /><path
          :d="`M450 0V${Y(y)}`"
          stroke="#334155"
          stroke-width="4"
        />
        <g :transform="`translate(400 ${Y(y)})`"
          ><rect x="4" y="2" width="92" :height="H - 3" rx="3" fill="#0369a1" /><path
            :d="`M50 2v${H - 3}`"
            stroke="#fff"
            stroke-width="2"
        /></g>
      </template>
      <template v-else>
        <rect
          x="420"
          y="6"
          width="60"
          :height="19 * H - 40"
          rx="30"
          fill="#fff"
          stroke="#475569"
          stroke-width="4"
        /><circle cx="450" :cy="19 * H - 34" r="32" fill="#dc2626" stroke="#475569" stroke-width="4" />
        <rect x="439" :y="Y(y) + H / 2" width="22" :height="19 * H - 50 - Y(y)" fill="#dc2626" />
        <g v-for="k in 17" :key="k"
          ><path
            :d="`M486 ${(k - 0.5) * H}h${11 - k === 0 ? 60 : 26}`"
            stroke="#334155"
            :stroke-width="11 - k === 0 ? 4 : 2"
          /><text
            :x="11 - k === 0 ? 560 : 526"
            :y="(k - 0.5) * H + 8"
            font-size="22"
            font-weight="700"
            :fill="11 - k < 0 ? '#1d4ed8' : '#1e293b'"
            >{{ con(11 - k) }} °C</text
          ></g
        >
      </template>
      <path
        v-if="E.viaje"
        :d="`M360 ${Y(E.viaje[0]) + H / 2}V${Y(E.piso) + H / 2}m-9 ${E.viaje[1] > 0 ? 14 : -14}l9 ${E.viaje[1] > 0 ? -14 : 14}l9 ${E.viaje[1] > 0 ? 14 : -14}`"
        fill="none"
        stroke="#e11d48"
        stroke-width="5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Tablero>
    <div class="mandos">
      <Paso v-model="E.cuanto" :nombre="E.modo === 'pisos' ? 'Plantas' : 'Grados'" :min="1" :max="18" />
      <Button label="Subir" icon="pi pi-arrow-up" @click="mueve(E.cuanto)" /><Button
        label="Bajar"
        icon="pi pi-arrow-down"
        @click="mueve(-E.cuanto)"
      />
      <p class="nota">También puedes arrastrar {{ E.modo === 'pisos' ? 'la cabina' : 'la columna roja' }}.</p>
    </div>
    <template #principal>
      <p class="cifra">{{ cuenta || con(E.piso) }}</p>
      <p v-if="E.viaje">
        Estabas en {{ con(E.viaje[0]) }} y has {{ E.viaje[1] > 0 ? 'subido' : 'bajado' }} {{ Math.abs(E.viaje[1]) }}.
      </p>
      <p v-else>Elige cuánto quieres moverte y pulsa subir o bajar.</p>
      <Datos
        :filas="[
          ['Distancia hasta el cero', Math.abs(E.piso)],
          ['El número de encima', con(E.piso + 1)],
          ['El número de debajo', con(E.piso - 1)],
        ]"
      />
    </template>
    <template #mas>
      <h2>¿Cuál es mayor?</h2>
      <p>El que está más arriba. Por eso −2 es mayor que −7, aunque el 7 parezca más grande.</p>
      <h2>¿Dónde se usan?</h2>
      <p>En las temperaturas bajo cero, en los sótanos, en la profundidad del mar y cuando alguien debe dinero.</p>
    </template>
  </Simulador>
</template>
