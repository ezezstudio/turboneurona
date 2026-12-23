<script setup>
/* Fichas que se tocan de la primera a la última. Al acertar pasan a la lista, con su detalle. */
import { computed, ref } from 'vue';
import Message from 'primevue/message';
import { desordena } from '../../motor/taller.js';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const mezcla = desordena(reto.cosas),
  puestas = ref(0),
  aviso = ref(null);
const quedan = computed(() => mezcla.filter(c => reto.cosas.indexOf(c) >= puestas.value));
function toca(c) {
  if (reto.cosas.indexOf(c) === puestas.value) {
    puestas.value++;
    aviso.value = {
      tipo: 'success',
      texto: quedan.value.length ? `Bien: ${c[0]}. ¿Y ahora?` : `¡Todo en orden! ${reto.explica ?? ''}`,
    };
    if (!quedan.value.length) emit('hecho');
  } else {
    aviso.value = { tipo: 'warn', texto: reto.falla ?? `«${c[0]}» va más adelante. Hay otra ficha antes.` };
    emit('fallo');
  }
}
</script>

<template>
  <div class="fila fichas">
    <Button v-for="c in quedan" :key="c[0]" :label="c[0]" severity="secondary" @click="toca(c)" />
  </div>
  <div class="aviso" role="status">
    <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
  </div>
  <ol v-if="puestas">
    <li v-for="c in reto.cosas.slice(0, puestas)" :key="c[0]">
      <strong>{{ c[0] }}</strong><span v-if="c[1]">{{ c[1] }}</span>
    </li>
  </ol>
</template>

<style scoped>
ol {
  padding-left: 1.6rem;
  max-width: 72ch;
}
li {
  padding: 7px 0 7px 6px;
  border-bottom: 1px solid var(--p-surface-200);
}
li::marker {
  font-weight: 700;
  color: var(--p-primary-color);
}
li span {
  display: block;
  color: var(--p-surface-600);
}
.fichas :deep(.p-button) {
  text-align: left;
}
</style>
