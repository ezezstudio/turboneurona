<script setup>
/* Imagen de la portada. Se dibuja cuando está a punto de verse. */
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { lienzo } from '../motor/lienzo.js';
const props = defineProps({ dibujo: Function });
const canvas = ref();
let L, vigia, visible = false;
onMounted(() => {
  const pinta = () => { if (visible && L?.w) props.dibujo(L.ctx, L.w, L.h); };
  L = lienzo(canvas.value, pinta);
  vigia = new IntersectionObserver(([e]) => { if (e.isIntersecting) { visible = true; vigia.disconnect(); document.fonts.load('700 16px Andika').then(pinta, pinta); } }, { rootMargin: '400px' });
  vigia.observe(canvas.value);
});
onBeforeUnmount(() => { visible = false; vigia.disconnect(); L.suelta(); });
</script>

<template><canvas ref="canvas" aria-hidden="true"></canvas></template>
