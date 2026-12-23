<script setup>
/* Botones para elegir una opción entre varias: [{ id, nombre, hecho? }]. Es la única forma de elegir en toda la web:
   los botones sueltos son para hacer cosas. Con `hecho`, la opción lleva una marca. */
import SelectButton from 'primevue/selectbutton';
defineProps({ opciones: Array, etiqueta: String });
const modelo = defineModel();
</script>

<template>
  <SelectButton
    v-model="modelo"
    class="opciones"
    :options="opciones"
    option-label="nombre"
    option-value="id"
    :allow-empty="false"
    :aria-label="etiqueta"
  >
    <template #option="{ option }"
      ><span v-if="option.hecho" class="pi pi-check hecho" aria-label="hecho"></span>{{ option.nombre }}</template
    >
  </SelectButton>
</template>

<style scoped>
.hecho {
  margin-right: 6px;
  color: #15803d;
}
</style>
