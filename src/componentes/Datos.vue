<script setup>
/* Lista de datos: [[nombre, valor], ...] */
defineProps({ filas: Array });
</script>

<template>
  <dl class="datos">
    <div v-for="[a, b] in filas" :key="a">
      <dt>{{ a }}</dt>
      <dd>{{ b }}</dd>
    </div>
  </dl>
</template>
