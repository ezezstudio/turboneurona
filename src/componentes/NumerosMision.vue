<script setup>
/* Los números de las misiones, para ir a cualquiera. Las conseguidas llevan una marca. `m` sale de useMisiones(). */
import Button from 'primevue/button';

defineProps({ m: { type: Object, required: true } });
const emit = defineEmits(['elige']);
</script>

<template>
  <ol>
    <li v-for="(_, i) in m.lista" :key="i">
      <Button
        :label="m.hechas.has(i) ? undefined : String(i + 1)"
        :icon="m.hechas.has(i) ? 'pi pi-check' : undefined"
        rounded
        :outlined="i !== m.actual"
        :severity="m.hechas.has(i) ? 'success' : i === m.actual ? undefined : 'secondary'"
        :aria-label="`Misión ${i + 1}${m.hechas.has(i) ? ', conseguida' : ''}`"
        :aria-current="i === m.actual ? 'step' : undefined"
        @click="
          m.ir(i);
          emit('elige');
        "
      />
    </li>
  </ol>
</template>

<style scoped>
ol {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
ol :deep(.p-button) {
  width: 44px;
  height: 44px;
  padding: 0;
}
</style>
