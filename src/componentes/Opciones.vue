<script setup>
/* Botones para elegir una opción entre varias: [{ id, nombre }]. */
import SelectButton from 'primevue/selectbutton';
defineProps({ opciones: Array, etiqueta: String });
const modelo = defineModel();
</script>

<template>
  <SelectButton v-model="modelo" class="opciones" :options="opciones" option-label="nombre" option-value="id" :allow-empty="false" :aria-label="etiqueta" />
</template>
