<script setup>
/* Deslizador de PrimeVue con su nombre y su valor en palabras. */
import { useId } from 'vue';
import Slider from 'primevue/slider';

defineProps({ nombre: String, valor: String, min: Number, max: Number, step: { type: Number, default: 1 } });
const modelo = defineModel({ type: Number });
const id = useId();
</script>

<template>
  <div class="deslizador">
    <div class="rotulos">
      <span :id="id">{{ nombre }}</span><span>{{ valor }}</span>
    </div>
    <Slider
      v-model="modelo"
      :min="min"
      :max="max"
      :step="step"
      :aria-labelledby="id"
      :pt="{ handle: { 'aria-valuetext': valor } }"
    />
  </div>
</template>

<style scoped>
.deslizador {
  min-width: 0;
  padding: 0 13px 13px 0;
}
.rotulos {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0 -13px 14px 0;
}
.rotulos span:first-child {
  font-weight: 700;
}
.rotulos span:last-child {
  color: var(--p-surface-600);
  font-variant-numeric: tabular-nums;
}
.deslizador :deep(.p-slider) {
  margin-left: 13px;
  touch-action: none;
}
</style>
