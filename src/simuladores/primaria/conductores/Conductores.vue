<script setup>
import { computed, reactive } from 'vue';
import { useReloj } from '../../../motor/usos.js';
import { MATERIALES } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 'clavo', cree: null, hechos: {}, racha: 0, t: 0 });
const m = computed(() => MATERIALES.find(q => q.id === E.id)),
  cerrado = computed(() => E.cree !== null),
  luce = computed(() => cerrado.value && !!m.value.conduce);
const lista = si => MATERIALES.filter(q => q.id in E.hechos && !!q.conduce === si);
function pon(id) {
  E.id = id;
  E.cree = null;
}
function prueba(si) {
  E.cree = si;
  const ok = si === !!m.value.conduce;
  E.racha = ok ? E.racha + 1 : 0;
  E.hechos[E.id] = ok;
}
useReloj(dt => {
  if (luce.value) E.t += dt;
});
</script>

<template>
  <Simulador
    titulo="Conductores y aislantes"
    pestana="Cuaderno"
    :misiones="MISIONES"
    :estado="() => ({ luce, id: E.id, si: lista(true).length, no: lista(false).length, racha: E.racha })"
  >
    <Opciones
      :model-value="E.id"
      :opciones="MATERIALES.map(q => ({ ...q, hecho: q.id in E.hechos }))"
      etiqueta="Material"
      @update:model-value="pon"
    />
    <Tablero
      recorta
      :ancho="960"
      :alto="430"
      :etiqueta="`Circuito con ${m.nombre.toLowerCase()}. La bombilla está ${luce ? 'encendida' : 'apagada'}.`"
    >
      <rect width="960" height="430" fill="#1e293b" />
      <g fill="none" stroke-linejoin="round" stroke="#94a3b8" stroke-width="9"
        ><path d="M385 350H130V270M130 190V90H445M515 90H830V200" /><path d="M830 270V350H575" /><path
          :d="cerrado ? 'M830 200V270' : 'M830 200L880 262'"
          stroke="#e2e8f0"
          stroke-linecap="round"
      /></g>
      <path
        v-if="luce"
        d="M575 350H830V90H515M445 90H130V350H385"
        fill="none"
        stroke="#fde047"
        stroke-width="5"
        stroke-dasharray="6 26"
        stroke-linecap="round"
        :stroke-dashoffset="-E.t * (m.debil ? 35 : 90)"
      />
      <circle cx="830" cy="200" r="8" fill="#e2e8f0" /><circle cx="830" cy="270" r="8" fill="#e2e8f0" />
      <g
        ><rect x="98" y="190" width="64" height="80" rx="5" fill="#d97706" /><rect
          x="98"
          y="190"
          width="64"
          height="26"
          fill="#111827" /><rect x="116" y="180" width="28" height="11" fill="#cbd5e1" /><path
          d="M130 232v24M118 244h24"
          stroke="#fff"
          stroke-width="5"
      /></g>
      <circle v-if="luce" cx="480" cy="80" :r="m.debil ? 80 : 150" fill="#fde047" :opacity="m.debil ? 0.13 : 0.22" />
      <circle
        cx="480"
        cy="72"
        r="46"
        :fill="luce ? (m.debil ? '#d9b84a' : '#fef08a') : '#475569'"
        stroke="#e2e8f0"
        stroke-width="4"
      /><path
        d="M462 112V80l9 -14l9 14l9 -14l9 14v32"
        fill="none"
        :stroke="luce ? '#b45309' : '#94a3b8'"
        stroke-width="4"
      /><rect x="456" y="112" width="48" height="34" rx="4" fill="#94a3b8" />
      <g transform="translate(480 350)"><path :d="m.d" :fill="m.color" stroke="#0f172a" stroke-width="2.5" /></g>
      <g fill="#ef4444"><path d="M352 336h44v28h-44z" /><path d="M564 336h44v28h-44z" /></g>
      <g fill="#fff" font-size="20" font-weight="700"
        ><text x="180" y="237">Pila</text><text x="806" y="242" text-anchor="end">Interruptor</text
        ><text x="480" y="414" text-anchor="middle">{{ m.nombre }}</text></g
      >
    </Tablero>
    <div role="status" class="dice">
      <template v-if="!cerrado"
        ><strong>¿Se encenderá la bombilla?</strong
        ><Button label="Creo que sí" severity="secondary" @click="prueba(true)" /><Button
          label="Creo que no"
          severity="secondary"
          @click="prueba(false)"
      /></template>
      <p v-else>
        <strong
          >{{ E.cree === !!m.conduce ? '¡Has acertado!' : 'No era eso.' }}
          {{ m.conduce ? 'Es conductor.' : 'Es aislante.' }}</strong
        >
        {{ m.porque }}
      </p>
    </div>
    <template #principal>
      <h2>Conductores</h2>
      <p v-if="!lista(true).length" class="nota">Aún no has encontrado ninguno.</p>
      <ul>
        <li v-for="q in lista(true)" :key="q.id">{{ q.nombre }}</li>
      </ul>
      <h2 class="otro">Aislantes</h2>
      <p v-if="!lista(false).length" class="nota">Aún no has encontrado ninguno.</p>
      <ul>
        <li v-for="q in lista(false)" :key="q.id">{{ q.nombre }}</li>
      </ul>
      <Datos
        :filas="[
          ['Aciertos seguidos', E.racha],
          ['Probados', `${Object.keys(E.hechos).length} de ${MATERIALES.length}`],
        ]"
      />
    </template>
    <template #mas
      ><h2>¡Cuidado!</h2>
      <p>
        Haz estos experimentos solo con pilas pequeñas, nunca con un enchufe. Y no toques aparatos eléctricos con las
        manos mojadas: el agua corriente conduce lo suficiente para hacer daño.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.dice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  min-height: 70px;
  margin-top: 14px;
}
ul {
  margin: 0;
  padding-left: 20px;
}
</style>
