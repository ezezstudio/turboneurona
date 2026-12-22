<script setup>
import { computed, ref } from 'vue';
import InputText from 'primevue/inputtext';
import { MATERIAS } from '../simuladores/catalogo.js';
import Portadilla from '../componentes/Portadilla.vue';

/* Buscar sin que importen las tildes ni las mayúsculas */
const llano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const busca = ref('');
const materias = computed(() => {
  const q = llano(busca.value.trim());
  return MATERIAS.map(m => ({ ...m, simuladores: m.simuladores.filter(s => llano(`${s.titulo} ${s.texto} ${m.nombre}`).includes(q)) })).filter(m => m.simuladores.length);
});
const ve = i => document.getElementById(`materia-${i}`)?.scrollIntoView({ behavior: 'smooth' });
</script>

<template>
  <main class="portada">
    <div class="cabeza"><h1>Elige un simulador</h1><InputText v-model="busca" type="search" placeholder="Buscar un tema" aria-label="Buscar un tema" /></div>
    <nav v-if="materias.length > 1" aria-label="Materias"><button v-for="(m, i) in materias" :key="m.nombre" type="button" @click="ve(i)">{{ m.nombre }}</button></nav>
    <p v-if="!materias.length" role="status">No hay ningún simulador con esas palabras.</p>
    <section v-for="(m, i) in materias" :id="`materia-${i}`" :key="m.nombre">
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
.cabeza { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
.cabeza input { width: 280px; min-height: 44px; }
nav { display: flex; flex-wrap: wrap; gap: 4px 24px; margin-top: 14px; }
nav button { min-height: 44px; padding: 0; font-size: 1rem; color: var(--p-primary-color); background: none; border: 0; cursor: pointer; }
nav button:hover { text-decoration: underline; text-underline-offset: 4px; }
h1 { font-size: 2.1rem; }
section { margin-top: 24px; padding-top: 14px; border-top: 1px solid var(--p-surface-200); }
h2 { font-size: 1.3rem; margin-bottom: 14px; }
ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr)); gap: 32px 28px; }
a { display: block; color: inherit; text-decoration: none; }
canvas { aspect-ratio: 16 / 9; border-radius: 6px; }
h3 { margin: 12px 0 2px; font-size: 1.15rem; line-height: 1.3; }
a:hover h3 { color: var(--p-primary-color); text-decoration: underline; text-underline-offset: 4px; }
p { color: var(--p-surface-600); } .curso { font-size: .9rem; margin-top: 4px; }
@media (max-width: 640px) { .portada { padding: 24px 16px 48px; } h1 { font-size: 1.7rem; } .cabeza input { width: 100%; } }
</style>
