<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { FONDO, MAPAS, RESTO, VECINOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const COLOR = ['#f6d58a', '#b5d8a0', '#f4bfb0', '#cfc0ea', '#a9d6d8'];
const E = reactive({
  mapa: 'comunidades',
  juega: false,
  sel: null,
  vistas: [],
  pide: null,
  hechas: [],
  racha: 0,
  mejor: { comunidades: 0, provincias: 0, relieve: 0, europa: 0 },
  aviso: null,
  intentos: 0,
});
const m = computed(() => MAPAS.find(q => q.id === E.mapa)),
  cosa = id => m.value.cosas.find(c => c.id === id),
  sel = computed(() => cosa(E.sel)),
  pide = computed(() => cosa(E.pide));
const pequena = c => c.a < 30,
  europa = computed(() => E.mapa === 'europa');
function sigue() {
  let l = m.value.cosas.filter(c => !E.hechas.includes(c.id));
  if (!l.length) {
    E.hechas = [];
    l = m.value.cosas;
  }
  E.pide = l[Math.floor(Math.random() * l.length)].id;
  E.intentos = 0;
}
function cambia(id) {
  Object.assign(E, { mapa: id, sel: null, hechas: [], racha: 0, aviso: null });
  if (E.juega) sigue();
}
function juega(si) {
  Object.assign(E, { juega: si, sel: null, hechas: [], racha: 0, aviso: null });
  if (si) sigue();
}
function toca(c) {
  E.sel = c.id;
  if (!E.juega) {
    if (!E.vistas.includes(c.nombre)) E.vistas.push(c.nombre);
    return;
  }
  if (c.id === E.pide) {
    E.racha = E.intentos ? 0 : E.racha + 1;
    E.mejor[E.mapa] = Math.max(E.mejor[E.mapa], E.racha);
    E.hechas.push(c.id);
    E.aviso = { tipo: 'success', texto: `¡Bien! ${c.nombre}. ${c.info}.` };
    sigue();
  } else {
    E.intentos++;
    E.racha = 0;
    E.aviso = {
      tipo: 'warn',
      texto: E.intentos < 3 ? `Eso es ${c.nombre}.` : `Eso es ${c.nombre}. Te marco en el mapa ${pide.value.nombre}.`,
    };
  }
}
const relleno = (c, i) =>
  E.juega && E.hechas.includes(c.id)
    ? '#4ade80'
    : E.juega && E.intentos >= 3 && c.id === E.pide
      ? '#fde047'
      : E.sel === c.id && !E.juega
        ? '#38bdf8'
        : COLOR[(i * 7 + (i >> 2)) % 5];
</script>

<template>
  <Simulador
    titulo="Mapa de España y Europa"
    pestana="El mapa"
    :misiones="MISIONES"
    :estado="() => ({ vistas: E.vistas.length, mejor: { ...E.mejor }, va: E.racha })"
  >
    <template #titular
      ><Opciones :model-value="E.mapa" :opciones="MAPAS" etiqueta="Mapa" @update:model-value="cambia"
    /></template>
    <p class="pide" aria-live="polite">
      <template v-if="E.juega"
        >Busca: <strong>{{ pide?.nombre }}</strong></template
      ><template v-else-if="sel"
        ><strong>{{ sel.nombre }}</strong></template
      ><template v-else>Toca el mapa para saber los nombres.</template>
    </p>
    <Tablero recorta :ancho="960" :alto="europa ? 700 : 640" :etiqueta="m.nombre">
      <rect width="960" height="700" fill="#cfe4f3" /><path v-if="europa" :d="RESTO" fill="#e2e8f0" /><g v-else
        ><path :d="VECINOS" fill="#e2e8f0" stroke="#b6c2d1" /><rect
          x="6"
          y="494"
          width="276"
          height="140"
          fill="#cfe4f3"
          stroke="#7da5c4"
          stroke-width="2"
      /></g>
      <template v-if="E.mapa === 'relieve'"
        ><path :d="FONDO" fill="#f3ecd2" stroke="#f3ecd2" stroke-width="1.5" /><g
          v-for="c in m.cosas"
          :key="c.id"
          role="button"
          tabindex="0"
          :aria-label="E.juega ? 'Un río o una montaña' : c.nombre"
          @click="toca(c)"
          @keydown.enter="toca(c)"
          ><path :d="c.d" fill="none" stroke="transparent" stroke-width="30" stroke-linejoin="round" /><path
            :d="c.d"
            fill="none"
            stroke-linejoin="round"
            stroke-linecap="round"
            :stroke="
              ['#4ade80', '#fde047', '#38bdf8'].includes(relleno(c, 0))
                ? relleno(c, 0)
                : c.tipo === 'rio'
                  ? '#1d6fb8'
                  : '#9a6b3f'
            "
            :stroke-width="c.tipo === 'rio' ? 6 : 17"
            :opacity="c.tipo === 'rio' ? 1 : 0.75" /></g
      ></template>
      <g
        v-for="(c, i) in m.cosas"
        v-else
        :key="c.id"
        role="button"
        tabindex="0"
        :aria-label="E.juega ? `Zona ${i + 1}` : c.nombre"
        @click="toca(c)"
        @keydown.enter="toca(c)"
        ><circle
          v-if="pequena(c)"
          :cx="c.x"
          :cy="c.y"
          r="13"
          fill="#fff"
          fill-opacity=".6"
          stroke="#475569"
          stroke-width="2" /><path
          :d="c.d"
          fill-rule="evenodd"
          :fill="relleno(c, i)"
          stroke="#475569"
          stroke-width="1.4"
          stroke-linejoin="round"
      /></g>
      <text
        v-if="sel?.x && !E.juega"
        :x="Math.min(850, Math.max(110, sel.x))"
        :y="sel.y - (pequena(sel) ? 20 : -6)"
        class="rotulo"
        text-anchor="middle"
        font-size="22"
        font-weight="700"
        >{{ sel.nombre }}</text
      >
    </Tablero>
    <div class="mandos">
      <Button
        :label="E.juega ? 'Volver a explorar' : 'Jugar'"
        :icon="E.juega ? 'pi pi-eye' : 'pi pi-play'"
        @click="juega(!E.juega)"
      /><Button
        v-if="E.juega"
        label="Pasar a otra"
        severity="secondary"
        @click="
          E.racha = 0;
          sigue();
        "
      />
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.juega && E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
    </div>
    <template #principal>
      <template v-if="E.juega"
        ><h2 class="lema">{{ E.racha }} seguidas</h2>
        <Datos
          :filas="[
            ['Tu mejor racha', E.mejor[E.mapa]],
            ['Encontradas', `${E.hechas.length} de ${m.cosas.length}`],
          ]"
      /></template>
      <template v-else-if="sel"
        ><h2 class="lema">{{ sel.nombre }}</h2>
        <p>{{ sel.info }}.</p></template
      >
      <p v-else>Primero explora. Cuando te lo sepas, pulsa «Jugar».</p>
    </template>
    <template #mas
      ><p class="nota">
        Canarias está dibujada en un recuadro: en realidad queda mucho más al suroeste. Los ríos y las montañas están
        simplificados. En el mapa de Europa no caben Mónaco, San Marino, Ciudad del Vaticano ni Liechtenstein. Kosovo
        aparece sin nombre porque unos países lo reconocen y otros, como España, no.
      </p>
      <p class="nota">
        Límites de España: Instituto Geográfico Nacional (CC BY 4.0), a través de es-atlas, simplificados. Países:
        Natural Earth.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.pide {
  font-size: 1.25rem;
  margin-bottom: 10px;
}
.rotulo {
  fill: #0f172a;
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 5px;
  pointer-events: none;
}
g[role='button']:hover path {
  filter: brightness(0.94);
}
</style>
