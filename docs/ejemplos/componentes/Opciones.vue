<script setup>
import { ref } from 'vue';

const PLANETAS = [
  { id: 'luna', nombre: 'Luna' },
  { id: 'tierra', nombre: 'Tierra', hecho: true },
  { id: 'marte', nombre: 'Marte' },
];
const planeta = ref('luna');
</script>

<template>
  <Opciones v-model="planeta" :opciones="PLANETAS" etiqueta="Planeta" />
</template>
