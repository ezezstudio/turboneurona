<script setup>
import { MATERIAS } from '../simuladores/catalogo.js';
import Portadilla from '../componentes/Portadilla.vue';
</script>

<template>
  <main class="portada">
    <h1>Elige un simulador</h1>
    <section v-for="m in MATERIAS" :key="m.nombre">
      <h2>{{ m.nombre }}</h2>
      <ul>
        <li v-for="s in m.simuladores" :key="s.id">
          <router-link :to="`/${s.id}`"><Portadilla :dibujo="s.dibujo" /><h3>{{ s.titulo }}</h3><p>{{ s.texto }}</p><p class="curso">{{ s.curso }}</p></router-link>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.portada { max-width: 1320px; margin: 0 auto; padding: 36px 28px 64px; }
h1 { font-size: 2.1rem; }
section { margin-top: 32px; padding-top: 14px; border-top: 1px solid var(--p-surface-200); }
h2 { font-size: 1.3rem; margin-bottom: 14px; }
ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr)); gap: 32px 28px; }
a { display: block; color: inherit; text-decoration: none; }
canvas { aspect-ratio: 16 / 9; border-radius: 6px; }
h3 { margin: 12px 0 2px; font-size: 1.15rem; line-height: 1.3; }
a:hover h3 { color: var(--p-primary-color); text-decoration: underline; text-underline-offset: 4px; }
p { color: var(--p-surface-600); } .curso { font-size: .9rem; margin-top: 4px; }
@media (max-width: 640px) { .portada { padding: 24px 16px 48px; } h1 { font-size: 1.7rem; } }
</style>
