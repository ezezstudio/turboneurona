<script setup>
/* Texto en el que se tocan trozos. trozos = [{ t, ... }]; marcados = { índice: 'bien' | 'mal' }. Emite toca(índice). */
defineProps({ trozos: Array, marcados: Object, etiqueta: String });
defineEmits(['toca']);
</script>

<template>
  <div class="subraya" role="group" :aria-label="etiqueta">
    <template v-for="(q, i) in trozos" :key="i"
      ><button type="button" :class="marcados[i]" @click="$emit('toca', i)">{{ q.t }}</button>{{ ' ' }}</template
    >
  </div>
</template>

<style scoped>
.subraya {
  padding: 20px 24px;
  font-size: 1.25rem;
  line-height: 2.3;
  background: #fffdf6;
  border: 2px solid var(--p-surface-200);
  border-radius: 6px;
}
button {
  display: inline;
  padding: 6px 5px;
  font-size: inherit;
  line-height: 1.6;
  text-align: left;
  color: inherit;
  background: none;
  border: 0;
  border-bottom: 2px dotted var(--p-surface-300);
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: var(--p-surface-100);
}
.bien {
  background: #fde68a;
  border-bottom: 2px solid #b45309;
}
.mal {
  text-decoration: line-through;
  color: var(--p-surface-500);
}
@media (max-width: 640px) {
  .subraya {
    padding: 14px;
    font-size: 1.1rem;
    line-height: 2.6;
  }
}
</style>
