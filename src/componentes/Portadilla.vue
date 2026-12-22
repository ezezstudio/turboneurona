<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { lienzo } from '../motor/lienzo.js';
const props = defineProps({ dibujo: Function });
const canvas = ref();
let L;
onMounted(() => {
  const pinta = () => L?.w && props.dibujo(L.ctx, L.w, L.h);
  L = lienzo(canvas.value, pinta);
  document.fonts.ready.then(pinta);
  pinta();
});
onBeforeUnmount(() => L.suelta());
</script>

<template><canvas ref="canvas" aria-hidden="true"></canvas></template>
