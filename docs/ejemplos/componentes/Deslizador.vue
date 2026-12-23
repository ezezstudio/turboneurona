<script setup>
import { ref } from 'vue';

const masa = ref(200);
</script>

<template>
  <Deslizador v-model="masa" nombre="Masa" :valor="`${masa} g`" :min="0" :max="500" :step="50" />
</template>
