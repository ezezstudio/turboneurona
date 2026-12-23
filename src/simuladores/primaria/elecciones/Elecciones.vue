<script setup>
import { computed, reactive, watch } from 'vue';
import Message from 'primevue/message';
import ToggleButton from 'primevue/togglebutton';
import { numero } from '../../../motor/lienzo.js';
import { dhondt, hemiciclo, LISTAS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ votos: [90, 70, 45, 20], n: 15, barrera: 0, pacto: [], antes: null });
const r = computed(() => dhondt(E.votos, E.n, E.barrera)),
  total = computed(() => E.votos.reduce((a, b) => a + b, 0)),
  mayoria = computed(() => Math.floor(E.n / 2) + 1);
const sillas = computed(() => {
  const l = r.value.escanos.flatMap((n, i) => Array(n).fill(i));
  return hemiciclo(E.n).map((s, k) => ({ ...s, i: l[k] }));
});
const pacto = computed(() => E.pacto.reduce((a, i) => a + r.value.escanos[i], 0)),
  sola = computed(() => LISTAS.find(l => r.value.escanos[l.id] >= mayoria.value));
const columnas = computed(() => Math.min(6, Math.max(3, ...r.value.escanos.map(e => e + 1))));
/* Escaños que había con estos mismos votos antes de tocar las reglas */
watch(
  () => [...E.votos, E.n].join(),
  () => {
    E.antes = null;
  },
);
watch(
  () => E.barrera,
  (_, b) => {
    E.antes ??= dhondt(E.votos, E.n, b).escanos;
  },
  { flush: 'sync' },
);
const regla = computed(() => !!E.antes && r.value.escanos.some((e, i) => e > E.antes[i]));
</script>

<template>
  <Simulador
    titulo="Elecciones en clase"
    pestana="Resultado"
    :misiones="MISIONES"
    :estado="() => ({ votos: [...E.votos], esc: [...r.escanos], n: E.n, pacto: [...E.pacto], regla })"
  >
    <div class="arriba">
      <Tablero
        recorta
        :ancho="660"
        :alto="360"
        :etiqueta="LISTAS.map(l => `${l.nombre}: ${r.escanos[l.id]} escaños`).join(', ')"
        ><rect width="660" height="360" fill="#f8fafc" /><circle
          v-for="(s, k) in sillas"
          :key="k"
          :cx="s.x"
          :cy="s.y"
          :r="E.n > 15 ? 24 : 28"
          :fill="s.i === undefined ? '#e2e8f0' : LISTAS[s.i].color"
          :stroke="E.pacto.includes(s.i) ? '#0f172a' : '#fff'"
          stroke-width="5"
        /><text x="330" y="316" text-anchor="middle" font-size="40" font-weight="700" fill="#1e293b">{{ E.n }}</text
        ><text x="330" y="346" text-anchor="middle" font-size="19" fill="#475569">escaños</text></Tablero
      >
      <div class="votos">
        <div v-for="l in LISTAS" :key="l.id" class="lista" :style="{ '--c': l.color }">
          <Deslizador
            v-model="E.votos[l.id]"
            :nombre="l.nombre"
            :valor="`${E.votos[l.id]} votos`"
            :min="0"
            :max="200"
            :step="5"
          />
        </div>
      </div>
    </div>
    <div class="mandos">
      <Deslizador v-model="E.n" nombre="Escaños que se reparten" :valor="E.n" :min="3" :max="21" :step="2" /><Deslizador
        v-model="E.barrera"
        nombre="Barrera"
        :valor="E.barrera ? `${E.barrera} % de los votos` : 'sin barrera'"
        :min="0"
        :max="15"
        :step="1"
      />
    </div>
    <h2 class="tit">Pacto</h2>
    <div class="fila">
      <ToggleButton
        v-for="l in LISTAS"
        :key="l.id"
        :model-value="E.pacto.includes(l.id)"
        :on-label="l.nombre"
        :off-label="l.nombre"
        on-icon="pi pi-check"
        off-icon="pi pi-plus"
        @update:model-value="
          si => {
            E.pacto = si ? [...E.pacto, l.id] : E.pacto.filter(i => i !== l.id);
          }
        "
      />
    </div>
    <Message v-if="E.pacto.length" :severity="pacto >= mayoria ? 'success' : 'info'" class="tit"
      >Juntas suman {{ pacto }} de {{ E.n }}.
      {{ pacto >= mayoria ? 'Tienen mayoría absoluta.' : `Les faltan ${mayoria - pacto} para la mayoría.` }}</Message
    >
    <template #principal>
      <h2 class="lema">{{ sola ? `${sola.nombre} tiene mayoría absoluta` : 'Nadie tiene mayoría absoluta' }}</h2>
      <p>Hacen falta {{ mayoria }} escaños.</p>
      <table>
        <thead>
          <tr>
            <th>Lista</th>
            <th>Votos</th>
            <th>Escaños</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="l in LISTAS" :key="l.id">
            <td><i :style="{ background: l.color }"></i>{{ l.nombre }}</td>
            <td>{{ total ? numero((100 * E.votos[l.id]) / total) : 0 }} %</td>
            <td>{{ r.escanos[l.id] }}</td>
          </tr>
        </tbody>
      </table>
      <h2 class="tit">El reparto, paso a paso</h2>
      <p class="nota">Se dividen los votos entre 1, 2, 3… y se eligen los {{ E.n }} números más altos.</p>
      <table class="coc">
        <tbody>
          <tr v-for="l in LISTAS" :key="l.id">
            <td><i :style="{ background: l.color }"></i></td>
            <td v-for="d in columnas" :key="d" :class="{ gana: r.gana.has(`${l.id}-${d}`) }">
              {{ numero(E.votos[l.id] / d) }}
            </td>
          </tr>
        </tbody>
      </table>
    </template>
    <template #mas
      ><h2>Mayoría simple y absoluta</h2>
      <p>
        Tener mayoría simple es sacar más que cualquier otra lista. Tener mayoría absoluta es sacar más de la mitad.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.arriba {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 24px;
  align-items: center;
}
.votos {
  display: grid;
  gap: 12px;
}
.lista {
  padding-left: 12px;
  border-left: 8px solid var(--c);
}
i {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  border-radius: 4px;
}
.coc .coc .gana {
  font-weight: 700;
  background: #fef3c7;
}
@media (max-width: 760px) {
  .arriba {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
