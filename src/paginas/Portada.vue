<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import InputText from 'primevue/inputtext';
import { CATALOGO } from '../simuladores/catalogo.js';
import { nivelDe } from '../simuladores/niveles.js';
import { direccion } from '../paginas.js';
import { comoOpciones, cursosDe, useCurso } from '../motor/curso.js';
import { plural } from '../motor/usos.js';
import Portadilla from '../componentes/Portadilla.vue';

const props = defineProps({ nivel: String, materia: String });
const { nivel } = props;
const { cursos } = nivelDe(nivel),
  { areas, materias: todas } = CATALOGO[nivel];
const ruta = useRoute(),
  rutas = useRouter();
const curso = useCurso(),
  cursoElegido = computed({
    get: () => curso.value ?? 0,
    set: v => {
      curso.value = v || null;
    },
  });
/* Cada materia tiene su propia dirección, para poder guardarla */
const materia = computed({
  get: () => props.materia,
  set: v => {
    rutas.replace({ path: direccion(nivel, v !== 'todas' && v), query: ruta.query });
  },
});
const titulo = computed(() => ruta.meta.pagina.titulo);
/* Buscar sin que importen las tildes ni las mayúsculas */
const llano = t =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
const busca = ref('');
const materias = computed(() => {
  const q = llano(busca.value.trim());
  return todas
    .filter(m => materia.value === 'todas' || m.areas.includes(materia.value))
    .map(m => ({
      ...m,
      simuladores: m.simuladores.filter(
        s =>
          (!curso.value || cursosDe(s).includes(curso.value)) &&
          llano(`${s.titulo} ${s.texto} ${m.nombre}`).includes(q),
      ),
    }))
    .filter(m => m.simuladores.length);
});
const total = computed(() => new Set(materias.value.flatMap(m => m.simuladores.map(s => s.id))).size);
const abre = s => ({ path: direccion(s.id), query: curso.value ? { curso: curso.value } : {} });
</script>

<template>
  <main class="portada">
    <div class="cabeza">
      <h1>{{ titulo }}</h1>
      <InputText v-model="busca" type="search" placeholder="Buscar un tema" aria-label="Buscar un tema" />
    </div>
    <div class="filtros">
      <div>
        <span>Curso</span
        ><Opciones
          v-model="cursoElegido"
          :opciones="[{ id: 0, nombre: 'Todos' }, ...comoOpciones(cursos)]"
          etiqueta="Curso"
        />
      </div>
      <div>
        <span>Materia</span
        ><Opciones v-model="materia" :opciones="[{ id: 'todas', nombre: 'Todas' }, ...areas]" etiqueta="Materia" />
      </div>
    </div>
    <p class="guia"><router-link :to="direccion(nivel, 'como-se-usa')">Cómo se usan</router-link></p>
    <p class="cuantos" role="status">
      {{
        total
          ? plural(total, 'simulador', 'simuladores')
          : 'No hay ningún simulador así. Prueba con otra palabra o quita algún filtro.'
      }}
    </p>
    <section v-for="m in materias" :key="m.nombre">
      <h2>{{ m.nombre }}</h2>
      <ul>
        <li v-for="s in m.simuladores" :key="s.id">
          <router-link :to="abre(s)"
            ><Portadilla :ficha="s" />
            <h3>{{ s.titulo }}</h3>
            <p>{{ s.texto }}</p>
            <p class="curso">{{ s.curso }}</p></router-link
          >
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.portada {
  max-width: 1320px;
  margin: 0 auto;
  padding: 36px 28px 64px;
}
.cabeza {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
}
.cabeza input {
  width: 280px;
  min-height: 44px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
  margin-top: 18px;
}
.filtros > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
}
.filtros span {
  font-weight: 700;
}
.guia {
  margin-top: 14px;
}
.guia a {
  display: inline-block;
  padding: 10px 0;
}
.cuantos {
  margin-top: 14px;
}
h1 {
  font-size: 2.1rem;
}
section {
  margin-top: 24px;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200);
}
h2 {
  font-size: 1.3rem;
  margin-bottom: 14px;
}
ul {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr));
  gap: 32px 28px;
}
li a {
  display: block;
  color: inherit;
  text-decoration: none;
}
h3 {
  margin: 12px 0 2px;
  font-size: 1.15rem;
  line-height: 1.3;
}
a:hover h3 {
  color: var(--p-primary-color);
  text-decoration: underline;
  text-underline-offset: 4px;
}
p {
  color: var(--p-surface-600);
}
.curso {
  font-size: 0.9rem;
  margin-top: 4px;
}
@media (max-width: 640px) {
  .portada {
    padding: 24px 16px 48px;
  }
  h1 {
    font-size: 1.7rem;
  }
  .cabeza input {
    width: 100%;
  }
  .filtros > div {
    width: 100%;
  }
}
</style>
