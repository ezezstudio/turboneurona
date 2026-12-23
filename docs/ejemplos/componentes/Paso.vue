<script setup>
import { ref } from 'vue';

const filas = ref(3);
</script>

<template>
  <Paso v-model="filas" nombre="Filas" :min="1" :max="10" />
</template>
