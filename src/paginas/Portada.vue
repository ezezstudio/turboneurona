<script setup>
/* La portada de un nivel. Se elige una cosa en cada pantalla: el curso, la asignatura y el simulador.
     /primaria/                      los cursos
     /primaria/?curso=4              las asignaturas de 4.º   (curso=todos: las de todos los cursos)
     /primaria/lengua/?curso=4       los simuladores de Lengua de 4.º
     /primaria/?curso=4&ver=todo     los simuladores de 4.º, de todas las asignaturas
   Con `elige=curso` se vuelve a los cursos sin perder la asignatura. */
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import InputText from 'primevue/inputtext';
import { CATALOGO, nombresDe } from '../simuladores/catalogo.js';
import { nivelDe } from '../simuladores/niveles.js';
import { direccion } from '../paginas.js';
import { cursosDe, useCurso } from '../motor/curso.js';
import { plural } from '../motor/usos.js';
import Portadilla from '../componentes/Portadilla.vue';

const props = defineProps({ nivel: String, materia: String });
const { nombre: nombreNivel, cursos, dibujos } = nivelDe(props.nivel),
  { areas, materias } = CATALOGO[props.nivel];
const area = areas.find(a => a.id === props.materia);
const llama = nombresDe(area);
const ruta = useRoute(),
  { path } = ruta,
  curso = useCurso();

const pantalla = computed(() => {
  const { curso: pedido, ver, elige } = ruta.query;
  if (elige === 'curso') return 'cursos';
  if (area || ver) return 'simuladores';
  return curso.value || pedido === 'todos' ? 'asignaturas' : 'cursos';
});

/* Los apartados de una asignatura con los simuladores de un curso. Sin asignatura o sin curso, los de todos. */
const apartados = (idArea, c) =>
  materias
    .filter(m => !idArea || m.areas.includes(idArea))
    .map(m => ({ ...m, simuladores: m.simuladores.filter(s => !c || cursosDe(s).includes(c)) }))
    .filter(m => m.simuladores.length);
const sinRepetir = lista => [...new Map(lista.flatMap(m => m.simuladores).map(s => [s.id, s])).values()];

/* Cursos. Si ya se había elegido asignatura, el dibujo es de ella. */
const conCursos = computed(() => {
  const usados = new Set();
  return cursos
    .map(c => ({ c, lista: sinRepetir(apartados(area?.id, c)) }))
    .filter(o => o.lista.length)
    .map(({ c, lista }) => {
      const ficha = lista.find(s => (area ? !usados.has(s.id) : s.id === `${props.nivel}/${dibujos[c]}`)) ?? lista[0];
      usados.add(ficha.id);
      return { c, ficha };
    });
});

/* Asignaturas */
const queryCurso = computed(() => ({ curso: curso.value || undefined }));
const deCuantas = s => new Set(materias.filter(m => m.simuladores.some(o => o.id === s.id)).flatMap(m => m.areas)).size;
/* Cada una enseña un dibujo suyo, y no el que ya ha salido en otra */
const asignaturas = computed(() => {
  const usados = new Set();
  return areas
    .map(a => ({ ...a, lista: sinRepetir(apartados(a.id, curso.value)) }))
    .filter(a => a.lista.length)
    .map(a => {
      const ficha = a.lista.find(s => deCuantas(s) === 1) ?? a.lista.find(s => !usados.has(s.id)) ?? a.lista[0];
      usados.add(ficha.id);
      return { ...a, ficha };
    });
});
const totalCurso = computed(() => sinRepetir(apartados(null, curso.value)).length);

/* Simuladores. Se buscan sin que importen las tildes ni las mayúsculas. */
const llano = t =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
const busca = ref('');
const buscando = computed(() => pantalla.value !== 'cursos' && !!busca.value.trim());
const lista = computed(() => {
  const q = llano(busca.value.trim());
  return apartados(area?.id, curso.value)
    .map(m => ({
      ...m,
      simuladores: m.simuladores.filter(s => llano(`${s.titulo} ${s.texto} ${m.nombre}`).includes(q)),
    }))
    .filter(m => m.simuladores.length);
});
const total = computed(() => sinRepetir(lista.value).length);

const deQue = computed(() => (curso.value ? `${curso.value}.º de ${nombreNivel}` : `${nombreNivel}, todos los cursos`));
const titulo = computed(
  () =>
    ({
      cursos: `Elige un curso de ${nombreNivel}`,
      asignaturas: 'Elige una asignatura',
      simuladores: `${area?.nombre ?? 'Simuladores y actividades'} de ${curso.value ? `${curso.value}.º` : nombreNivel}`,
    })[pantalla.value],
);
</script>

<template>
  <main class="portada">
    <h1>{{ titulo }}</h1>
    <p v-if="pantalla !== 'cursos' || area" class="donde">
      <span v-if="pantalla === 'cursos'">{{ area.nombre }}</span>
      <template v-else>
        <span v-if="pantalla === 'asignaturas'">{{ deQue }}</span>
        <router-link :to="{ path, query: { ...ruta.query, elige: 'curso' } }">{{
          curso ? 'Cambiar de curso' : 'Elegir curso'
        }}</router-link>
        <router-link
          v-if="pantalla === 'simuladores'"
          :to="{ path: direccion(nivel), query: { curso: curso ?? 'todos' } }"
          >Cambiar de asignatura</router-link
        >
      </template>
    </p>

    <template v-if="pantalla === 'cursos'">
      <ul class="cursos" :class="`de-${conCursos.length}`">
        <li v-for="{ c, ficha } in conCursos" :key="c">
          <router-link :to="{ path, query: { ver: ruta.query.ver, curso: c } }"
            ><Portadilla :ficha="ficha" />
            <h2>{{ c }}.º de {{ nombreNivel }}</h2></router-link
          >
        </li>
      </ul>
      <p class="mas">
        <router-link :to="{ path, query: { ver: ruta.query.ver, curso: area ? undefined : 'todos' } }"
          >Ver todos los cursos</router-link
        >
        <router-link :to="direccion(nivel, 'como-se-usa')">Cómo se usan</router-link>
      </p>
    </template>

    <template v-else>
      <InputText v-model="busca" type="search" placeholder="Buscar un tema" aria-label="Buscar un tema" />
      <template v-if="pantalla === 'asignaturas' && !buscando">
        <ul class="tarjetas">
          <li v-for="a in asignaturas" :key="a.id">
            <router-link :to="{ path: direccion(nivel, a.id), query: queryCurso }"
              ><Portadilla :key="a.ficha.id" :ficha="a.ficha" />
              <div>
                <h2>{{ a.nombre }}</h2>
                <p>{{ plural(a.lista.length, nombresDe(a).uno, nombresDe(a).varios) }}</p>
              </div></router-link
            >
          </li>
        </ul>
        <p class="mas">
          <router-link :to="{ path: direccion(nivel), query: { ...ruta.query, ver: 'todo' } }"
            >Ver los {{ totalCurso }} juntos</router-link
          >
          <router-link :to="direccion(nivel, 'como-se-usa')">Cómo se usan</router-link>
        </p>
      </template>
      <template v-else>
        <p class="cuantos" role="status">
          {{
            total
              ? plural(total, llama.uno, llama.varios)
              : 'No hay nada así. Prueba con otra palabra o cambia de curso.'
          }}
        </p>
        <section v-for="m in lista" :key="m.nombre">
          <h2 v-if="lista.length > 1 || !area">{{ m.nombre }}</h2>
          <ul class="tarjetas">
            <li v-for="s in m.simuladores" :key="s.id">
              <router-link :to="{ path: direccion(s.id), query: queryCurso }"
                ><Portadilla :ficha="s" />
                <div>
                  <h3>{{ s.titulo }}</h3>
                  <p>{{ s.texto }}</p>
                  <p v-if="!curso" class="curso">{{ s.curso }}</p>
                </div></router-link
              >
            </li>
          </ul>
        </section>
      </template>
    </template>
  </main>
</template>

<style scoped>
.portada {
  max-width: 1320px;
  margin: 0 auto;
  padding: 36px 28px 64px;
}
h1 {
  font-size: 2.1rem;
}
p {
  color: var(--p-surface-600);
}
.donde,
.mas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 20px;
}
.donde span {
  font-weight: 700;
  color: var(--p-surface-800);
}
.donde a,
.mas a {
  display: inline-block;
  padding: 10px 0;
}
.donde {
  min-height: 46px;
}
.mas {
  margin-top: 28px;
}
input {
  width: 100%;
  max-width: 420px;
  min-height: 44px;
  margin-top: 8px;
}
.cuantos {
  margin-top: 14px;
}
ul {
  list-style: none;
  padding: 0;
}
/* Con seis cursos, tarjetas no muy anchas: así se ven las dos filas sin bajar */
.cursos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 325px));
  gap: 22px;
  margin-top: 22px;
}
.cursos.de-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.cursos.de-2 {
  grid-template-columns: repeat(2, minmax(0, 480px));
}
.cursos a {
  display: block;
  height: 100%;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  background: var(--p-surface-100);
  border-radius: 6px;
}
.cursos a:hover {
  background: var(--p-surface-200);
}
.cursos .portadilla {
  border-radius: 0;
}
.cursos h2 {
  padding: 12px 16px 14px;
  font-size: 1.5rem;
  color: var(--p-primary-color);
}
@media (max-width: 1080px) {
  .cursos.de-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
section {
  margin-top: 24px;
  padding-top: 14px;
  border-top: 1px solid var(--p-surface-200);
}
section > h2 {
  font-size: 1.3rem;
  margin-bottom: 14px;
}
.tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr));
  gap: 32px 28px;
}
input + .tarjetas {
  margin-top: 24px;
}
.tarjetas a {
  display: block;
  color: inherit;
  text-decoration: none;
}
.tarjetas a > div:last-child {
  margin-top: 12px;
}
.tarjetas h2 {
  font-size: 1.35rem;
}
h3 {
  margin-bottom: 2px;
  font-size: 1.15rem;
  line-height: 1.3;
}
.tarjetas a:hover :is(h2, h3) {
  color: var(--p-primary-color);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.curso {
  font-size: 0.9rem;
  margin-top: 4px;
}
/* En el móvil, cada tarjeta es una fila: el dibujo, pequeño, y a su lado el texto */
@media (max-width: 640px) {
  .portada {
    padding: 18px 16px 40px;
  }
  h1 {
    font-size: 1.7rem;
  }
  input {
    max-width: none;
  }
  .cursos,
  .cursos.de-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 14px;
  }
  .cursos h2 {
    padding: 8px 12px 10px;
    font-size: 1.15rem;
  }
  .tarjetas {
    gap: 0;
  }
  input + .tarjetas {
    margin-top: 10px;
  }
  .tarjetas a {
    display: grid;
    grid-template-columns: 104px 1fr;
    align-items: center;
    gap: 14px;
    padding: 10px 0;
  }
  .tarjetas li + li {
    border-top: 1px solid var(--p-surface-200);
  }
  .tarjetas a > .portadilla {
    align-self: start;
    aspect-ratio: 4 / 3;
  }
  .tarjetas a > div:last-child {
    margin-top: 0;
  }
  .tarjetas h2 {
    font-size: 1.2rem;
  }
  section > p,
  h3 + p {
    line-height: 1.35;
  }
}
</style>
