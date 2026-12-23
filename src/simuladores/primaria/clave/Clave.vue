<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { ANIMALES, CLAVE, GRUPOS, camino } from './modelo.js';
import Animal from '../../../componentes/Animal.vue';
import { MISIONES } from './misiones.js';

const E = reactive({ k: 0, dicho: [], hechos: [], error: '' });
const a = computed(() => ANIMALES[E.k]),
  nodo = computed(() => E.dicho.reduce((n, v) => (v ? n.si : n.no), CLAVE)),
  fin = computed(() => typeof nodo.value === 'string');
const pasos = computed(() => {
  let n = CLAVE;
  return E.dicho.map(v => {
    const p = { q: n.q, v };
    n = v ? n.si : n.no;
    return p;
  });
});
const grupos = computed(() => new Set(ANIMALES.filter(q => E.hechos.includes(q.nombre)).map(q => q.grupo)));
function di(v) {
  if (v !== camino(a.value.grupo)[E.dicho.length]) {
    E.error = 'Vuelve a leer la ficha: la respuesta está ahí.';
    return;
  }
  E.error = '';
  E.dicho.push(v);
  if (typeof nodo.value === 'string' && !E.hechos.includes(a.value.nombre)) E.hechos.push(a.value.nombre);
}
function elige(i) {
  E.k = i;
  E.dicho = [];
  E.error = '';
}
function sigue() {
  const i = ANIMALES.findIndex(q => !E.hechos.includes(q.nombre));
  elige(i < 0 ? (E.k + 1) % ANIMALES.length : i);
}
</script>

<template>
  <Simulador
    titulo="Clave de clasificación"
    pestana="Mi museo"
    :misiones="MISIONES"
    :estado="() => ({ hechos: [...E.hechos], grupos: grupos.size })"
  >
    <div class="lista">
      <button
        v-for="(q, i) in ANIMALES"
        :key="q.nombre"
        type="button"
        :aria-label="q.nombre"
        :aria-pressed="i === E.k"
        :class="{ hecho: E.hechos.includes(q.nombre) }"
        @click="elige(i)"
      >
        <Animal :id="q.dibujo" />
      </button>
    </div>
    <div class="zona">
      <div class="ficha">
        <Animal class="bicho" :id="a.dibujo" />
        <h2>{{ a.nombre }}</h2>
        <p>{{ a.ficha }}</p>
      </div>
      <div class="clave">
        <ol>
          <li v-for="(p, i) in pasos" :key="i">
            <span>{{ p.q }}</span> <strong>{{ p.v ? 'Sí' : 'No' }}</strong>
          </li>
        </ol>
        <template v-if="!fin"
          ><p class="pregunta">{{ nodo.q }}</p>
          <div class="mandos">
            <Button label="Sí" severity="secondary" @click="di(true)" /><Button
              label="No"
              severity="secondary"
              @click="di(false)"
            />
          </div>
          <div role="status">
            <Message v-if="E.error" severity="warn">{{ E.error }}</Message>
          </div></template
        >
        <template v-else
          ><Message severity="success"
            ><strong>{{ GRUPOS[nodo][0] }}.</strong> {{ GRUPOS[nodo][1] }}</Message
          >
          <div class="mandos"><Button label="Otro animal" icon="pi pi-refresh" @click="sigue" /></div
        ></template>
      </div>
    </div>
    <template #principal
      ><p>
        <strong>{{ grupos.size }} de 9 grupos</strong>
      </p>
      <ul class="museo">
        <li v-for="(g, id) in GRUPOS" :key="id" :class="{ falta: !grupos.has(id) }">
          <strong>{{ g[0] }}</strong><span
            ><Animal
              v-for="q in ANIMALES.filter(q => q.grupo === id && E.hechos.includes(q.nombre))"
              :id="q.dibujo"
              :key="q.nombre"
            /><template v-if="!grupos.has(id)">–</template></span
          >
        </li>
      </ul></template
    >
    <template #mas
      ><h2>Vertebrados e invertebrados</h2>
      <p>
        La primera pregunta separa a los animales en dos: los que tienen esqueleto con columna vertebral y los que no.
        Casi todos los animales son invertebrados.
      </p>
      <h2>Crea la tuya</h2>
      <p>
        Puedes inventar una clave para cualquier cosa: hojas, botones o tornillos. Cada pregunta tiene que separar el
        grupo en dos.
      </p>
      <p class="nota">Hay excepciones raras, como un mamífero que pone huevos: el ornitorrinco.</p></template
    >
  </Simulador>
</template>

<style scoped>
.lista {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.lista button {
  width: 52px;
  height: 52px;
  padding: 8px;
  background: #fff;
  border: 2px solid var(--p-surface-200);
  border-radius: 6px;
  cursor: pointer;
}
.lista button[aria-pressed='true'] {
  border-color: var(--p-primary-color);
  background: var(--p-primary-50);
}
.lista .hecho {
  background: #e9f6ec;
}
.zona {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  margin-top: 24px;
}
.ficha {
  padding: 18px;
  background: #f7f4ea;
  border-radius: 6px;
}
.bicho {
  display: block;
  width: 130px;
  margin: 0 auto 14px;
}
.museo svg {
  width: 26px;
  margin-left: 6px;
  vertical-align: middle;
}
.clave ol {
  padding-left: 22px;
  margin-bottom: 16px;
}
.clave li {
  padding: 4px 0;
}
.pregunta {
  font-size: 1.25rem;
  font-weight: 700;
}
.museo {
  list-style: none;
  padding: 0;
}
.museo li {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
.falta {
  color: var(--p-surface-500);
}
@media (max-width: 640px) {
  .zona {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .bicho {
    width: 84px;
  }
  .lista button {
    width: 42px;
    height: 42px;
    padding: 6px;
  }
}
</style>
