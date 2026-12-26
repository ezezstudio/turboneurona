<script setup>
/* Un dibujo o un mapa con puntos numerados. Se pide uno por su nombre y hay que tocarlo. */
import { computed, ref } from 'vue';
import Message from 'primevue/message';
import Escucha from '../Escucha.vue';
import { TIERRAS, mapaX, mapaY } from '../../motor/mundo.js';
import { baraja } from '../../motor/taller.js';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const k = reto.mapa ? 960 / (reto.mapa[2] - reto.mapa[0]) : 1,
  alto = reto.mapa ? Math.round((reto.mapa[1] - reto.mapa[3]) * k) : (reto.alto ?? 480);
const puntos = reto.puntos.map(([nombre, x, y, porque], i) =>
  reto.mapa ? { i, nombre, porque, x: (x - reto.mapa[0]) * k, y: (reto.mapa[1] - y) * k } : { i, nombre, porque, x, y },
);
const orden = baraja(puntos),
  n = ref(0),
  aviso = ref(null),
  mal = ref(null);
const pide = computed(() => orden[n.value]);
function toca(p) {
  if (!pide.value || orden.indexOf(p) < n.value) return;
  if (p === pide.value) {
    aviso.value = { tipo: 'success', texto: `${p.nombre}: ${p.porque}` };
    mal.value = null;
    n.value++;
    if (!pide.value) emit('hecho');
  } else {
    mal.value = p.i;
    aviso.value = { tipo: 'warn', texto: reto.falla ?? `El ${p.i + 1} es otra cosa. Vuelve a mirar.` };
    emit('fallo');
  }
}
function cerca(x, y) {
  const p = puntos.map(q => [Math.hypot(q.x - x, q.y - y), q]).sort((a, b) => a[0] - b[0])[0];
  if (p[0] < 70) toca(p[1]);
}
</script>

<template>
  <p class="busca" role="status">{{ pide ? `Toca: ${pide.nombre}` : '¡Los has encontrado todos!' }}</p>
  <Escucha v-if="reto.oye && pide" class="oye" :texto="pide.nombre" />
  <Tablero recorta :ancho="960" :alto="alto" :etiqueta="`Dibujo con ${puntos.length} puntos numerados`" @pulsa="cerca">
    <template v-if="reto.mapa"
      ><rect width="960" :height="alto" fill="#dbeafe" /><path
        :d="TIERRAS"
        fill="#e7dfc9"
        stroke="#94a3b8"
        :stroke-width="1 / k"
        :transform="`scale(${k}) translate(${-mapaX(reto.mapa[0])} ${-mapaY(reto.mapa[1])})`"
    /></template>
    <g v-else v-html="reto.dibujo"></g>
    <g
      v-for="p in puntos"
      :key="p.i"
      role="button"
      tabindex="0"
      :aria-label="orden.indexOf(p) < n ? p.nombre : `Punto ${p.i + 1}`"
      @keydown.enter="toca(p)"
      @keydown.space.prevent="toca(p)"
    >
      <circle
        :cx="p.x"
        :cy="p.y"
        r="19"
        :fill="orden.indexOf(p) < n ? '#15803d' : mal === p.i ? '#dc2626' : '#0369a1'"
        stroke="#fff"
        stroke-width="3"
      />
      <text class="num" :x="p.x" :y="p.y + 7" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">{{
        p.i + 1
      }}</text>
      <text
        v-if="orden.indexOf(p) < n"
        :x="p.x > 800 ? p.x - 26 : p.x + 26"
        :y="p.y + 7"
        :text-anchor="p.x > 800 ? 'end' : 'start'"
        font-size="19"
        font-weight="700"
        fill="#1e293b"
        stroke="#fff"
        stroke-width="5"
        paint-order="stroke"
        >{{ p.nombre }}</text
      >
    </g>
  </Tablero>
  <div class="aviso" role="status">
    <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
  </div>
</template>

<style scoped>
.busca {
  min-height: 2em;
  font-size: 1.25rem;
  font-weight: 700;
}
.oye {
  margin: 8px 0;
}
</style>
