<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { SIMULADORES } from '../simuladores/catalogo.js';
import { lienzo } from '../motor/lienzo.js';

const dibujos = ref([]);
let sueltas = [];
onMounted(() => {
  sueltas = dibujos.value.map((canvas, i) => {
    let L = null;
    const pinta = () => L && SIMULADORES[i].dibujo(L.ctx, L.w, L.h);
    L = lienzo(canvas, pinta);
    pinta();
    return L.suelta;
  });
});
onBeforeUnmount(() => sueltas.forEach(f => f()));
</script>

<template>
  <main class="portada">
    <h1>Elige un simulador</h1>
    <ul>
      <li v-for="s in SIMULADORES" :key="s.id">
        <router-link :to="`/${s.id}`">
          <canvas ref="dibujos" aria-hidden="true"></canvas>
          <h2>{{ s.titulo }}</h2>
          <p>{{ s.texto }}</p>
        </router-link>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.portada { max-width: 1240px; margin: 0 auto; padding: 36px 28px 64px; }
h1 { font-size: 2.1rem; margin-bottom: 24px; }
ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(420px, 100%), 1fr)); gap: 40px 32px; }
a { display: block; color: inherit; text-decoration: none; }
canvas { aspect-ratio: 16 / 9; border-radius: 6px; overflow: hidden; }
h2 { font-size: 1.4rem; margin: 14px 0 4px; }
a:hover h2 { color: var(--p-primary-color); text-decoration: underline; text-underline-offset: 4px; }
p { max-width: 52ch; color: var(--p-surface-600); }
@media (max-width: 640px) { .portada { padding: 24px 16px 48px; } h1 { font-size: 1.7rem; } }
</style>
