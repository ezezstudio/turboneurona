<script setup>
import { computed, reactive, watch } from 'vue';
import Message from 'primevue/message';
import { plural } from '../../../motor/usos.js';
import { minimo, RETOS, vecinas } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ k: 0, camino: [{ p: RETOS[0][0] }], ganados: [], justos: [] });
const meta = computed(() => RETOS[E.k][1]),
  aqui = computed(() => E.camino.at(-1).p),
  llega = computed(() => aqui.value === meta.value),
  menos = computed(() => minimo(...RETOS[E.k])),
  saltos = computed(() => E.camino.length - 1);
const sitios = computed(() => {
  const v = vecinas(aqui.value);
  return v.map((q, i) => {
    const a = -Math.PI / 2 + ((i + (v.length % 2 ? 0 : 0.5)) * 2 * Math.PI) / v.length;
    return { ...q, x: 480 + 320 * Math.cos(a), y: 210 + 145 * Math.sin(a) };
  });
});
function abre(k) {
  E.k = k;
  E.camino = [{ p: RETOS[k][0] }];
}
function salta(q) {
  if (!llega.value) E.camino.push({ p: q.p, tipo: q.tipo });
}
watch(
  llega,
  si => {
    if (!si) return;
    if (!E.ganados.includes(E.k)) E.ganados.push(E.k);
    if (saltos.value === menos.value && !E.justos.includes(E.k)) E.justos.push(E.k);
  },
  { flush: 'sync' },
);
const ancho = t => 44 + t.length * 13.5;
</script>

<template>
  <Simulador
    titulo="Red de sinónimos y antónimos"
    pestana="El camino"
    :misiones="MISIONES"
    :estado="
      () => ({
        ganados: E.ganados.slice(),
        justos: E.justos.slice(),
        antonimos: E.camino.filter(c => c.tipo === '≠').length,
      })
    "
  >
    <Opciones
      :model-value="E.k"
      :opciones="RETOS.map((r, id) => ({ id, nombre: `${r[0]} → ${r[1]}`, hecho: E.ganados.includes(id) }))"
      etiqueta="Reto"
      @update:model-value="abre"
    />
    <Tablero recorta :ancho="960" :alto="420" :etiqueta="`Estás en ${aqui}. La meta es ${meta}.`">
      <rect width="960" height="420" fill="#f0f9fb" />
      <path
        v-for="q in sitios"
        :key="'l' + q.p"
        :d="`M480 210L${q.x} ${q.y}`"
        :stroke="q.tipo === '=' ? '#0369a1' : '#c2410c'"
        stroke-width="5"
        :stroke-dasharray="q.tipo === '=' ? undefined : '14 10'"
      />
      <g
        v-for="q in sitios"
        :key="q.p"
        role="button"
        tabindex="0"
        :aria-label="`${q.p}, ${q.tipo === '=' ? 'sinónimo' : 'antónimo'}`"
        :transform="`translate(${q.x} ${q.y})`"
        @click="salta(q)"
        @keydown.enter="salta(q)"
        ><rect
          :x="-ancho(q.p) / 2 - 12"
          y="-32"
          :width="ancho(q.p) + 24"
          height="64"
          rx="8"
          :fill="q.p === meta ? '#dcfce7' : '#fff'"
          :stroke="q.tipo === '=' ? '#0369a1' : '#c2410c'"
          stroke-width="3"
        /><text y="8" text-anchor="middle" font-size="25" font-weight="700" fill="#1e293b">{{ q.p }}</text></g
      >
      <rect :x="480 - ancho(aqui) / 2 - 16" y="172" :width="ancho(aqui) + 32" height="76" rx="8" fill="#0f172a" /><text
        x="480"
        y="219"
        text-anchor="middle"
        font-size="28"
        font-weight="700"
        fill="#fff"
        >{{ aqui }}</text
      >
    </Tablero>
    <p class="clave">
      <span class="si"></span> sinónimo: significa casi lo mismo <span class="no"></span> antónimo: significa lo
      contrario
    </p>
    <div class="mandos">
      <Button
        label="Deshacer"
        icon="pi pi-arrow-left"
        severity="secondary"
        :disabled="!saltos"
        @click="E.camino.pop()"
      /><Button
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        :disabled="!saltos"
        @click="abre(E.k)"
      />
    </div>
    <template #principal>
      <p>Tienes que llegar a</p>
      <h2 class="lema">{{ meta }}</h2>
      <Message v-if="llega" severity="success"
        >¡Has llegado en {{ plural(saltos, 'salto', 'saltos') }}!
        {{ saltos === menos ? 'No se puede hacer en menos.' : `Se puede en ${menos}.` }}</Message
      >
      <ol>
        <li v-for="(c, i) in E.camino" :key="i">
          <span v-if="c.tipo" :class="c.tipo === '=' ? 'igual' : 'dif'">{{
            c.tipo === '=' ? 'parecido:' : 'contrario:'
          }}</span>
          <strong>{{ c.p }}</strong>
        </li>
      </ol>
    </template>
    <template #mas
      ><h2>Casi iguales</h2>
      <p>
        «Contento» y «feliz» son sinónimos, pero no iguales del todo: puedes estar contento un rato y ser feliz mucho
        tiempo.
      </p>
      <h2>Depende de la frase</h2>
      <p>
        «Pesado» es lo contrario de «ligero» si hablas de una maleta, y parecido a «aburrido» si hablas de una película.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.clave {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin-top: 12px;
}
.clave span {
  width: 44px;
  border-top: 5px solid #0369a1;
}
.clave .no {
  border-top: 5px dashed #c2410c;
  margin-left: 14px;
}
ol {
  list-style: none;
  padding: 0;
  margin-top: 14px;
}
li {
  padding: 4px 0;
}
.igual {
  color: #0369a1;
}
.dif {
  color: #c2410c;
}
</style>
