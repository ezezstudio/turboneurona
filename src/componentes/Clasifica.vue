<script setup>
/* Cosas que se reparten en cajas. Se arrastra la ficha a su caja, o se toca la ficha y luego la caja.
   cosas = [{ id, nombre, caja, porque }]; cajas = [{ id, nombre, color, texto? }].
   Emite cambio({ bien, mal, faltan, puestas }). El slot #cosa recibe cada cosa, para dibujarla. */
import { computed, ref, watch } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';

const props = defineProps({ cosas: Array, cajas: Array });
const emit = defineEmits(['cambio']);
const puestas = ref({}),
  mano = ref(null),
  aviso = ref(null),
  vuelo = ref(null),
  sobre = ref(null);
let fallos = 0;
const quedan = computed(() => props.cosas.filter(c => !puestas.value[c.id]));
const elegida = computed(() => props.cosas.find(c => c.id === mano.value));
function cuenta() {
  emit('cambio', {
    bien: Object.keys(puestas.value).length,
    mal: fallos,
    faltan: quedan.value.length,
    puestas: { ...puestas.value },
  });
}
function reinicia() {
  puestas.value = {};
  mano.value = null;
  aviso.value = null;
  fallos = 0;
  cuenta();
}
watch(() => props.cosas, reinicia);
function mete(caja) {
  const c = elegida.value;
  if (!c) {
    aviso.value = { tipo: 'info', texto: 'Primero toca una ficha.' };
    return;
  }
  if (c.caja === caja) {
    puestas.value = { ...puestas.value, [c.id]: caja };
    mano.value = null;
    aviso.value = { tipo: 'success', texto: `${c.nombre}: ${c.porque}` };
  } else {
    fallos++;
    aviso.value = { tipo: 'warn', texto: c.pista || `${c.nombre} no va ahí. Piénsalo otra vez.` };
  }
  cuenta();
}
/* Arrastre con ratón o dedo */
const cajaEn = ev => document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-caja]')?.dataset.caja;
function baja(ev, c) {
  if (ev.button) return;
  mano.value = c.id;
  vuelo.value = { c, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, y: ev.clientY, va: false };
  ev.currentTarget.setPointerCapture(ev.pointerId);
}
function mueve(ev) {
  const v = vuelo.value;
  if (!v) return;
  v.x = ev.clientX;
  v.y = ev.clientY;
  if (Math.hypot(v.x - v.x0, v.y - v.y0) > 8) v.va = true;
  sobre.value = v.va ? cajaEn(ev) : null;
}
function sube(ev) {
  const v = vuelo.value;
  vuelo.value = null;
  sobre.value = null;
  if (!v?.va) return;
  const k = cajaEn(ev),
    caja = props.cajas.find(q => String(q.id) === k);
  if (caja) mete(caja.id);
}
</script>

<template>
  <div class="clasifica">
    <div class="fichas">
      <button
        v-for="c in quedan"
        :key="c.id"
        type="button"
        class="ficha"
        :class="{ vuela: vuelo?.va && vuelo.c.id === c.id }"
        :aria-pressed="mano === c.id"
        :style="
          vuelo?.va && vuelo.c.id === c.id
            ? { transform: `translate(${vuelo.x - vuelo.x0}px, ${vuelo.y - vuelo.y0}px)` }
            : undefined
        "
        @pointerdown="baja($event, c)"
        @pointermove="mueve"
        @pointerup="sube"
        @pointercancel="vuelo = null"
        @click="mano = c.id"
      >
        <slot name="cosa" v-bind="c" /><span>{{ c.nombre }}</span>
      </button>
      <p v-if="!quedan.length" class="fin">
        Todo está en su sitio.
        <Button label="Volver a empezar" severity="secondary" icon="pi pi-undo" @click="reinicia" />
      </p>
    </div>
    <div role="status" class="aviso">
      <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
      <p v-else class="nota">Arrastra cada ficha a su caja. También puedes tocar la ficha y después la caja.</p>
    </div>
    <div class="cajas">
      <div
        v-for="q in cajas"
        :key="q.id"
        class="caja"
        role="button"
        tabindex="0"
        :data-caja="q.id"
        :class="{ sobre: sobre === String(q.id) }"
        :style="{ '--c': q.color }"
        :aria-label="`Caja: ${q.nombre}`"
        @click="mete(q.id)"
        @keydown.enter="mete(q.id)"
      >
        <strong>{{ q.nombre }}</strong><small v-if="q.texto">{{ q.texto }}</small>
        <ul>
          <li v-for="c in cosas.filter(c => puestas[c.id] === q.id)" :key="c.id">{{ c.nombre }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.clasifica {
  display: grid;
  gap: 16px;
}
.fichas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-content: flex-start;
  min-height: 118px;
}
.ficha {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 8px 14px;
  font-weight: 700;
  color: inherit;
  background: #fff;
  border: 2px solid var(--p-surface-300);
  border-radius: 6px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.ficha[aria-pressed='true'] {
  border-color: var(--p-primary-color);
  background: var(--p-primary-50);
}
.ficha.vuela {
  position: relative;
  z-index: 5;
  pointer-events: none;
}
.fin {
  display: flex;
  align-items: center;
  gap: 14px;
  font-weight: 700;
}
.cajas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
  gap: 12px;
}
.caja {
  min-height: 170px;
  padding: 12px;
  background: color-mix(in srgb, var(--c) 9%, #fff);
  border: 2px solid var(--c);
  border-top-width: 12px;
  border-radius: 6px;
  cursor: pointer;
}
.caja.sobre {
  background: color-mix(in srgb, var(--c) 28%, #fff);
}
.caja strong,
.caja small {
  display: block;
}
.caja small {
  color: var(--p-surface-600);
}
.caja ul {
  list-style: none;
  padding: 0;
  margin-top: 8px;
}
.caja li {
  padding: 2px 0;
}
@media (max-width: 640px) {
  .cajas {
    grid-template-columns: 1fr 1fr;
  }
  .caja {
    min-height: 120px;
  }
  .ficha {
    min-height: 42px;
    padding: 6px 10px;
  }
}
</style>
