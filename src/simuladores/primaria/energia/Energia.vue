<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { plural } from '../../../motor/usos.js';
import { DEMANDA, dia, DIAS, FUENTES } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ tiempo: 'bueno', p: { sol: 40, viento: 30, agua: 10, gas: 10, bateria: 0 }, h: 20 });
const MANDOS = [
  ['sol', 'Placas', 300, 'MW'],
  ['viento', 'Molinos', 200, 'MW'],
  ['agua', 'Presa', 30, 'MW'],
  ['gas', 'Central de gas', 100, 'MW'],
  ['bateria', 'Baterías', 1000, 'MWh'],
];
const d = computed(() => dia(E.p, E.tiempo)),
  y = v => 400 - v * 3.2,
  ahora = computed(() => d.value.horas[E.h]);
const barras = computed(() =>
  d.value.horas.map(r => {
    let base = 0;
    return {
      h: r.h,
      falta: r.falta,
      tope: r.pide - r.falta,
      trozos: FUENTES.filter(f => r[f.id] > 0.3).map(f => {
        const t = { ...f, y: y(base + r[f.id]), alto: r[f.id] * 3.2 };
        base += r[f.id];
        return t;
      }),
    };
  }),
);
const pide = 'M' + DEMANDA.map((v, h) => `${70 + h * 36} ${y(v)}H${106 + h * 36}`).join('L');
function pulsa(x) {
  const h = Math.floor((x - 70) / 36);
  if (h >= 0 && h < 24) E.h = h;
}
</script>

<template>
  <Simulador
    titulo="Energía para una ciudad"
    pestana="El día"
    :misiones="MISIONES"
    :estado="() => ({ ...E.p, tiempo: E.tiempo, apagon: d.apagon, renovable: d.renovable })"
  >
    <template #titular><Opciones v-model="E.tiempo" :opciones="DIAS" etiqueta="Qué día hace" /></template>
    <Tablero :ancho="960" :alto="450" etiqueta="De dónde sale la electricidad a cada hora" @pulsa="pulsa">
      <defs
        ><pattern id="rayas-energia" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"
          ><rect width="12" height="12" fill="#fff" /><rect width="5" height="12" fill="#94a3b8" /></pattern
      ></defs>
      <g font-size="17" fill="#475569"
        ><g v-for="v in [0, 25, 50, 75, 100]" :key="v"
          ><path :d="`M70 ${y(v)}H934`" stroke="#e2e8f0" stroke-width="2" /><text
            x="58"
            :y="y(v) + 6"
            text-anchor="end"
            >{{ v }}</text
          ></g
        ><text x="12" y="46">MW</text
        ><text v-for="h in [0, 6, 12, 18, 23]" :key="h" :x="88 + h * 36" y="430" text-anchor="middle"
          >{{ h }} h</text
        ></g
      >
      <rect :x="70 + E.h * 36" y="70" width="36" height="330" fill="#0ea5e9" opacity=".14" />
      <g v-for="b in barras" :key="b.h"
        ><rect
          v-for="t in b.trozos"
          :key="t.id"
          :x="72 + b.h * 36"
          :y="t.y + 1"
          width="32"
          :height="Math.max(1, t.alto - 2)"
          :fill="t.color" /><rect
          v-if="b.falta"
          :x="72 + b.h * 36"
          :y="y(b.tope + b.falta)"
          width="32"
          :height="b.falta * 3.2"
          fill="url(#rayas-energia)"
      /></g>
      <path :d="pide" fill="none" stroke="#0f172a" stroke-width="4" />
    </Tablero>
    <ul class="clave">
      <li v-for="f in FUENTES" :key="f.id"><i :style="{ background: f.color }"></i>{{ f.nombre }}</li>
      <li><i class="rayas"></i>Falta luz</li>
      <li><i class="raya"></i>Lo que gasta la ciudad</li>
    </ul>
    <div class="mandos">
      <Deslizador
        v-for="[id, nombre, max, u] in MANDOS"
        :key="id"
        v-model="E.p[id]"
        :nombre="nombre"
        :valor="`${numero(E.p[id])} ${u}`"
        :min="0"
        :max="max"
        :step="max > 500 ? 50 : 10"
      />
    </div>
    <template #principal>
      <h2 class="lema">{{ d.apagon ? `Falta luz ${plural(d.apagon, 'hora', 'horas')}` : 'Hay luz todo el día' }}</h2>
      <Datos
        :filas="[
          ['Energía renovable', `${Math.floor(d.renovable)} %`],
          ['CO₂ que sale', `${numero(d.co2)} toneladas`],
          ['Energía que sobra', `${numero(d.sobra)} MWh`],
        ]"
      />
      <h2 class="otro">A las {{ E.h }} h</h2>
      <p class="nota">Toca otra hora en el gráfico.</p>
      <Datos
        :filas="[
          ['La ciudad pide', `${ahora.pide} MW`],
          ...FUENTES.map(f => [f.nombre, `${numero(ahora[f.id])} MW`]),
          ['Falta', `${numero(ahora.falta)} MW`],
        ]"
      />
    </template>
    <template #mas
      ><h2>Por qué no usar solo una</h2>
      <p>
        El sol y el viento no contaminan al producir electricidad, pero no se pueden encender cuando quieras. El gas sí,
        pero suelta CO₂ y se acaba. El agua de la presa se puede guardar para cuando haga falta.
      </p>
      <p class="nota">
        Es una ciudad inventada y simplificada. En España también hay centrales nucleares y de otros tipos.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.clave {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}
.clave li {
  display: flex;
  align-items: center;
  gap: 8px;
}
i {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}
.rayas {
  background: repeating-linear-gradient(45deg, #94a3b8 0 4px, #fff 4px 8px);
  border: 1px solid #94a3b8;
}
.raya {
  height: 4px;
  background: #0f172a;
}
</style>
