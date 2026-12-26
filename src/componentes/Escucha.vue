<script setup>
/* Botón que lee una frase en inglés. Si el dispositivo no tiene voz en inglés, no sale. */
import { onUnmounted } from 'vue';
import { callaVoz, hayVoz, lee } from '../motor/voz.js';
defineProps({ texto: String });
onUnmounted(callaVoz);
</script>

<template>
  <Button v-if="hayVoz" label="Escuchar" icon="pi pi-volume-up" severity="secondary" @click="lee(texto)" />
</template>
