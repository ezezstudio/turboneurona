<script setup>
/* Piezas que se tocan en orden para formar una frase, una palabra o una fórmula. Se tocan otra vez para quitarlas. */
import { computed, ref } from 'vue';
import Message from 'primevue/message';
import Escucha from '../Escucha.vue';
import { desordena } from '../../motor/taller.js';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const n = ref(0),
  linea = ref([]),
  aviso = ref(null),
  bien = ref(false);
const frase = computed(() => reto.frases[n.value]),
  junta = computed(() => frase.value.junta ?? reto.junta ?? ' ');
const monton = computed(() =>
  desordena([...frase.value.piezas, ...(frase.value.sobran ?? [])]).map((t, id) => ({ t, id })),
);
const formada = computed(() => linea.value.map(p => p.t).join(junta.value));
function pon(p) {
  if (bien.value || linea.value.length >= frase.value.piezas.length) return;
  linea.value = [...linea.value, p];
  aviso.value = null;
  if (linea.value.length < frase.value.piezas.length) return;
  const buenas = [frase.value.piezas.join(junta.value), ...(frase.value.vale ?? [])];
  if (buenas.includes(formada.value)) {
    bien.value = true;
    aviso.value = { tipo: 'success', texto: frase.value.explica };
    if (n.value === reto.frases.length - 1) emit('hecho');
  } else {
    const i = linea.value.findIndex((q, k) => q.t !== frase.value.piezas[k]);
    aviso.value = {
      tipo: 'warn',
      texto: `Todavía no. Fíjate en la pieza ${i + 1}: «${linea.value[i].t}». Toca una pieza de la línea para quitarla.`,
    };
    emit('fallo');
  }
}
function quita(p) {
  if (!bien.value) {
    linea.value = linea.value.filter(q => q !== p);
    aviso.value = null;
  }
}
function sigue() {
  n.value++;
  linea.value = [];
  aviso.value = null;
  bien.value = false;
}
</script>

<template>
  <p class="cuantas nota">{{ n + 1 }} de {{ reto.frases.length }}</p>
  <p class="frase">{{ frase.pide }}</p>
  <div class="linea" role="group" aria-label="Lo que llevas formado">
    <Button
      v-for="p in linea"
      :key="p.id"
      :label="p.t"
      :severity="bien ? 'success' : undefined"
      :outlined="!bien"
      @click="quita(p)"
    /><span v-for="i in frase.piezas.length - linea.length" :key="`h${i}`" class="hueco" aria-hidden="true"></span>
  </div>
  <div class="fila" role="group" aria-label="Piezas">
    <Button
      v-for="p in monton"
      :key="p.id"
      :label="p.t"
      severity="secondary"
      :disabled="linea.includes(p)"
      @click="pon(p)"
    />
  </div>
  <div class="aviso" role="status">
    <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
  </div>
  <Escucha v-if="reto.oye && bien" class="oye" :texto="formada" />
  <Button v-if="bien && n < reto.frases.length - 1" label="Siguiente" icon="pi pi-arrow-right" @click="sigue" />
</template>

<style scoped>
.frase {
  font-size: 1.25rem;
  font-weight: 700;
}
.linea {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 76px;
  margin: 12px 0 16px;
  padding: 14px;
  background: var(--p-surface-100);
  border-radius: 6px;
}
.hueco {
  width: 54px;
  height: 44px;
  border-bottom: 3px solid var(--p-surface-300);
}
.oye {
  margin: 8px 0;
}
</style>
