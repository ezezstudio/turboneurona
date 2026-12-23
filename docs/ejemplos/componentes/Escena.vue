<script setup>
import { ref } from 'vue';
import { useReloj } from '../../../src/motor/usos.js';

const t = ref(0);
useReloj(segundos => {
  t.value += segundos;
});
/* Se repinta sola cuando cambia `t`, porque la lee */
function pinta(ctx, ancho, alto) {
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(0, 0, ancho, alto);
  ctx.strokeStyle = '#0369a1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = 0; x <= ancho; x += 4) ctx.lineTo(x, alto / 2 + 40 * Math.sin(x / 40 - t.value * 3));
  ctx.stroke();
}
</script>

<template>
  <Escena :pinta="pinta" alto="200px" etiqueta="Una onda que avanza" />
</template>
