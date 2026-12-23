<script setup>
const CAJAS = [
  { id: 'v', nombre: 'Vertebrados', color: '#0369a1', texto: 'tienen columna' },
  { id: 'i', nombre: 'Invertebrados', color: '#d97706' },
];
const ANIMALES = [
  { id: 1, nombre: 'Rana', caja: 'v', porque: 'es un anfibio, y tiene columna.' },
  { id: 2, nombre: 'Pulpo', caja: 'i', porque: 'es un molusco, sin huesos.' },
  { id: 3, nombre: 'Abeja', caja: 'i', porque: 'es un insecto.' },
];
</script>

<template>
  <Clasifica :cosas="ANIMALES" :cajas="CAJAS" />
</template>
