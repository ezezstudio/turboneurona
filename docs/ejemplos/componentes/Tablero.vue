<script setup>
import { reactive } from 'vue';
import { limita } from '../../../src/motor/usos.js';

const p = reactive({ x: 480, y: 150 });
/* Qué pieza hay en ese punto, o null */
const toca = (x, y) => (Math.hypot(x - p.x, y - p.y) < 60 ? 'bola' : null);
function mueve(pieza, x, y) {
  p.x = limita(x, 40, 920);
  p.y = limita(y, 40, 260);
}
</script>

<template>
  <Tablero recorta :ancho="960" :alto="300" etiqueta="Una bola que se arrastra" :toca="toca" :mueve="mueve">
    <rect width="960" height="300" fill="#f8fafc" />
    <circle class="asa" :cx="p.x" :cy="p.y" r="36" stroke-width="6" />
  </Tablero>
  <p class="nota">Arrastra la bola.</p>
</template>
