<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import { AREAS, MATERIAS } from '../simuladores/catalogo.js';
import { CURSOS, cursosDe, useCurso } from '../motor/curso.js';
import { plural } from '../motor/usos.js';
import Portadilla from '../componentes/Portadilla.vue';

const ruta = useRoute(), rutas = useRouter();
const curso = useCurso(), cursoElegido = computed({ get: () => curso.value ?? 0, set: v => { curso.value = v || null; } });
const materia = computed({ get: () => AREAS.some(a => a.id === ruta.query.materia) ? ruta.query.materia : 'todas', set: v => { rutas.replace({ query: { ...ruta.query, materia: v === 'todas' ? undefined : v } }); } });
/* Buscar sin que importen las tildes ni las mayúsculas */
const llano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const busca = ref('');
const materias = computed(() => {
  const q = llano(busca.value.trim());
  return MATERIAS.filter(m => materia.value === 'todas' || m.areas.includes(materia.value))
    .map(m => ({ ...m, simuladores: m.simuladores.filter(s => (!curso.value || cursosDe(s.curso).includes(curso.value)) && llano(`${s.titulo} ${s.texto} ${m.nombre}`).includes(q)) }))
    .filter(m => m.simuladores.length);
});
const total = computed(() => materias.value.reduce((n, m) => n + m.simuladores.length, 0));
const abre = s => ({ path: `/${s.id}`, query: curso.value ? { curso: curso.value } : {} });
</script>

<template>
  <main class="portada">
    <div class="cabeza"><h1>Elige un simulador</h1><InputText v-model="busca" type="search" placeholder="Buscar un tema" aria-label="Buscar un tema" /></div>
    <div class="filtros">
      <div><span>Curso</span><Opciones v-model="cursoElegido" :opciones="[{ id: 0, nombre: 'Todos' }, ...CURSOS]" etiqueta="Curso" /></div>
      <div><span>Materia</span><Opciones v-model="materia" :opciones="[{ id: 'todas', nombre: 'Todas' }, ...AREAS]" etiqueta="Materia" /></div>
    </div>
    <p class="cuantos" role="status">{{ total ? plural(total, 'simulador', 'simuladores') : 'No hay ningún simulador así. Prueba con otra palabra o quita algún filtro.' }}</p>
    <section v-for="m in materias" :key="m.nombre">
      <h2>{{ m.nombre }}</h2>
      <ul>
        <li v-for="s in m.simuladores" :key="s.id">
          <router-link :to="abre(s)"><Portadilla :dibujo="s.dibujo" /><h3>{{ s.titulo }}</h3><p>{{ s.texto }}</p><p class="curso">{{ s.curso }}</p></router-link>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.portada { max-width: 1320px; margin: 0 auto; padding: 36px 28px 64px; }
.cabeza { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
.cabeza input { width: 280px; min-height: 44px; }
.filtros { display: flex; flex-wrap: wrap; gap: 12px 32px; margin-top: 18px; } .filtros > div { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; } .filtros span { font-weight: 700; }
.cuantos { margin-top: 14px; }
h1 { font-size: 2.1rem; }
section { margin-top: 24px; padding-top: 14px; border-top: 1px solid var(--p-surface-200); }
h2 { font-size: 1.3rem; margin-bottom: 14px; }
ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr)); gap: 32px 28px; }
a { display: block; color: inherit; text-decoration: none; }
canvas { aspect-ratio: 16 / 9; border-radius: 6px; }
h3 { margin: 12px 0 2px; font-size: 1.15rem; line-height: 1.3; }
a:hover h3 { color: var(--p-primary-color); text-decoration: underline; text-underline-offset: 4px; }
p { color: var(--p-surface-600); } .curso { font-size: .9rem; margin-top: 4px; }
@media (max-width: 640px) { .portada { padding: 24px 16px 48px; } h1 { font-size: 1.7rem; } .cabeza input { width: 100%; } .filtros > div { width: 100%; } }
</style>
