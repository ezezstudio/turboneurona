<script setup>
/* Número con botones de menos y más. */
import { useId } from 'vue';
import InputNumber from 'primevue/inputnumber';
defineProps({
  nombre: String,
  min: Number,
  max: Number,
  decimales: { type: Number, default: 0 },
  salto: { type: Number, default: 1 },
});
const modelo = defineModel({ type: Number });
const id = useId();
</script>

<template>
  <div class="paso">
    <label :for="id">{{ nombre }}</label>
    <InputNumber
      :model-value="modelo"
      :input-id="id"
      :min="min"
      :max="max"
      :use-grouping="false"
      :max-fraction-digits="decimales"
      :step="salto"
      locale="es-ES"
      show-buttons
      button-layout="horizontal"
      :input-style="{ width: `${2.8 + 0.6 * String(max).length}rem`, textAlign: 'center' }"
      @input="
        e => {
          if (e.value != null && e.value >= min && e.value <= max) modelo = e.value;
        }
      "
      @update:model-value="
        v => {
          if (v != null) modelo = v;
        }
      "
    >
      <template #incrementicon><span class="pi pi-plus" /></template>
      <template #decrementicon><span class="pi pi-minus" /></template>
    </InputNumber>
  </div>
</template>

<style scoped>
.paso {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 4px 0;
}
label {
  font-weight: 700;
}
</style>
