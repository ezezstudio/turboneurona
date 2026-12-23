<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue';
import Button from 'primevue/button';
import ToggleSwitch from 'primevue/toggleswitch';
import Opciones from '../../../componentes/Opciones.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { numero } from '../../../motor/lienzo.js';
import { plural, useAncho } from '../../../motor/usos.js';
import { EXPERIMENTOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const TIPOS = Object.entries(EXPERIMENTOS).map(([id, e]) => ({ id, nombre: e.nombre }));
const E = reactive({
  exp: 'moneda',
  cuentas: [0, 0],
  total: 0,
  racha: 0,
  seguidas: 0,
  ultima: null,
  esperado: true,
  encima: null,
});
const x = computed(() => EXPERIMENTOS[E.exp]);
const sim = ref(),
  marco = ref(),
  ancho = useAncho(marco, 800);
const ALTO = 340,
  SUELO = 290;
let cola = 0;

function limpia() {
  cola = 0;
  Object.assign(E, {
    cuentas: x.value.casillas.map(() => 0),
    total: 0,
    racha: 0,
    seguidas: 0,
    ultima: null,
    encima: null,
  });
}
watch(() => E.exp, limpia, { flush: 'sync' });
function lanza(veces) {
  const c = [...E.cuentas];
  let { racha, seguidas, ultima } = E;
  for (let k = 0; k < veces; k++) {
    const [i, caras] = x.value.lanza();
    c[i]++;
    ultima = caras;
    seguidas = E.exp === 'moneda' && i === 0 ? seguidas + 1 : 0;
    racha = Math.max(racha, seguidas);
  }
  Object.assign(E, { cuentas: c, total: E.total + veces, racha, seguidas, ultima });
}
/* Las tiradas grandes se reparten en pasos para ver crecer las barras */
const reparto = setInterval(() => {
  if (cola > 0) {
    const n = Math.min(cola, 40);
    cola -= n;
    lanza(n);
  }
}, 40);
onBeforeUnmount(() => clearInterval(reparto));

const suma = computed(() => x.value.partes.reduce((a, b) => a + b));
const maximo = computed(
  () => Math.max(0.05, ...x.value.partes.map(p => p / suma.value), ...E.cuentas.map(c => c / (E.total || 1))) * 1.12,
);
const barras = computed(() => {
  const n = x.value.casillas.length,
    paso = (ancho.value - 44) / n,
    a = Math.min(64, paso - 6);
  const y = v => SUELO - (v / maximo.value) * (SUELO - 26);
  return x.value.casillas.map((nombre, i) => {
    const real = E.total ? E.cuentas[i] / E.total : 0,
      teoria = x.value.partes[i] / suma.value;
    return {
      nombre,
      i,
      cuenta: E.cuentas[i],
      real,
      teoria,
      x: 44 + paso * (i + 0.5) - a / 2,
      a,
      paso,
      y: y(real),
      yt: y(teoria),
    };
  });
});
const ejes = computed(() => {
  const salto = maximo.value > 0.5 ? 0.25 : maximo.value > 0.2 ? 0.1 : 0.05;
  return Array.from({ length: Math.floor(maximo.value / salto) + 1 }, (_, i) => i * salto).map(v => ({
    v,
    y: SUELO - (v / maximo.value) * (SUELO - 26),
  }));
});
const pct = v => `${numero(v * 100, 1)} %`;
const PUNTOS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const toca = b => {
  E.encima = b.i;
  sim.value.responde(
    { tocada: b.nombre },
    E.total < 1000 ? 'Lanza más veces antes de responder.' : `Has tocado el ${b.nombre}. Prueba con otra barra.`,
  );
};
</script>

<template>
  <Simulador
    ref="sim"
    titulo="Probabilidad"
    pestana="Resultados"
    :misiones="MISIONES"
    :estado="() => ({ exp: E.exp, total: E.total, racha: E.racha })"
  >
    <template #titular><Opciones v-model="E.exp" :opciones="TIPOS" etiqueta="Qué lanzas" /></template>

    <div class="tirada">
      <svg
        v-for="(c, i) in E.ultima || (E.exp === 'moneda' ? [0] : E.exp === 'dado' ? [1] : [1, 6])"
        :key="i"
        viewBox="0 0 60 60"
        width="68"
        height="68"
        role="img"
        :aria-label="E.exp === 'moneda' ? x.casillas[c] : `Dado: ${c}`"
      >
        <template v-if="E.exp === 'moneda'">
          <circle cx="30" cy="30" r="28" fill="#e9b93a" stroke="#a97c10" stroke-width="3" />
          <circle cx="30" cy="30" r="22" fill="none" stroke="#a97c10" />
          <text x="30" y="35" text-anchor="middle" font-size="14" font-weight="700" fill="#5c4300">
            {{ x.casillas[c] }}
          </text>
        </template>
        <template v-else>
          <rect x="3" y="3" width="54" height="54" rx="10" fill="#fff" stroke="#334155" stroke-width="2.5" />
          <circle
            v-for="p in PUNTOS[c]"
            :key="p"
            :cx="15 + ((p - 1) % 3) * 15"
            :cy="15 + Math.floor((p - 1) / 3) * 15"
            r="5"
            fill="#c02f2f"
          />
        </template>
      </svg>
      <p>
        <strong>{{ plural(E.total, 'tirada', 'tiradas') }}</strong><br /><span class="nota">{{
          E.exp === 'moneda'
            ? `Racha más larga de caras: ${E.racha}`
            : E.exp === 'dados'
              ? 'Contamos la suma de los dos dados'
              : 'Contamos el número que sale'
        }}</span>
      </p>
    </div>

    <div ref="marco" class="marco">
      <svg
        :viewBox="`0 0 ${ancho} ${ALTO}`"
        :height="ALTO"
        width="100%"
        role="group"
        aria-label="Porcentaje de veces que ha salido cada resultado"
      >
        <g v-for="e in ejes" :key="e.v">
          <path :d="`M44 ${e.y}H${ancho}`" :stroke="e.v ? '#e2e8f0' : '#94a3b8'" />
          <text x="38" :y="e.y + 4" text-anchor="end" font-size="13" fill="#64748b">{{ numero(e.v * 100) }} %</text>
        </g>
        <g
          v-for="b in barras"
          :key="b.nombre"
          class="barra"
          role="button"
          tabindex="0"
          :aria-label="`${b.nombre}: ${b.cuenta} veces, ${pct(b.real)}`"
          @click="toca(b)"
          @keydown.enter="toca(b)"
          @keydown.space.prevent="toca(b)"
          @pointerenter="E.encima = b.i"
          @pointerleave="E.encima = null"
          @focus="E.encima = b.i"
          @blur="E.encima = null"
        >
          <rect :x="b.x + b.a / 2 - b.paso / 2" y="0" :width="b.paso" :height="ALTO" fill="transparent" />
          <path
            v-if="SUELO - b.y > 0.5"
            :d="`M${b.x} ${SUELO}V${Math.min(SUELO, b.y + 4)}q0 -4 4 -4h${b.a - 8}q4 0 4 4V${SUELO}z`"
            :fill="E.encima === b.i ? '#1c5cab' : '#2a78d6'"
          />
          <path
            v-if="E.esperado"
            :d="`M${b.x - 4} ${b.yt}h${b.a + 8}`"
            stroke="#1e293b"
            stroke-width="2.5"
            stroke-dasharray="6 4"
          />
          <text :x="b.x + b.a / 2" :y="SUELO + 24" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">
            {{ b.nombre }}
          </text>
        </g>
        <g
          v-if="E.encima !== null"
          pointer-events="none"
          :transform="`translate(${Math.max(75, Math.min(ancho - 75, barras[E.encima].x + barras[E.encima].a / 2))} ${Math.max(24, barras[E.encima].y - 30)})`"
        >
          <rect x="-74" y="-20" width="148" height="40" rx="4" fill="#1e293b" />
          <text text-anchor="middle" y="-3" font-size="13" font-weight="700" fill="#fff">
            {{ plural(barras[E.encima].cuenta, 'vez', 'veces') }}
          </text>
          <text text-anchor="middle" y="13" font-size="12" fill="#e2e8f0">{{ pct(barras[E.encima].real) }}</text>
        </g>
      </svg>
    </div>

    <div class="mandos">
      <Button label="Lanzar 1" @click="lanza(1)" /><Button label="Lanzar 10" @click="lanza(10)" /><Button
        label="Lanzar 1.000"
        @click="cola += 1000"
      />
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="limpia" />
      <label class="interruptor"><ToggleSwitch v-model="E.esperado" /> Mostrar lo que se espera <i></i></label>
    </div>

    <template #principal>
      <table>
        <thead>
          <tr>
            <th>{{ E.exp === 'dados' ? 'Suma' : 'Sale' }}</th>
            <th>Veces</th>
            <th>Ha salido</th>
            <th>Se espera</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in barras" :key="b.nombre">
            <th>{{ b.nombre }}</th>
            <td>{{ numero(b.cuenta) }}</td>
            <td>{{ E.total ? pct(b.real) : '–' }}</td>
            <td>{{ pct(b.teoria) }}</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template #mas>
      <h2>¿Qué es la probabilidad?</h2>
      <p>
        Un número que dice si algo es fácil o difícil que pase. En una moneda, cara tiene 1 posibilidad de 2: el 50 %.
      </p>
      <h2>No sirve para adivinar</h2>
      <p>No te dice qué saldrá en la próxima tirada. Te dice qué pasará, más o menos, si lanzas muchísimas veces.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.tirada {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 76px;
  margin-bottom: 10px;
}
.tirada p {
  margin-left: 6px;
}
.tirada strong {
  font-size: 1.25rem;
}
.marco svg {
  display: block;
}
.barra {
  cursor: pointer;
  outline-offset: -4px;
}
.interruptor {
  display: flex;
  align-items: center;
  gap: 10px;
}
.interruptor i {
  width: 30px;
  border-top: 3px dashed #1e293b;
}
</style>
