<script setup>
import { computed, reactive } from 'vue';
import { conjuga, PERSONAS, TIEMPOS, VERBOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ verbo: 'cantar', persona: 0, tiempo: 'presente' });
const v = computed(() => VERBOS.find(q => q.id === E.verbo)),
  t = computed(() => TIEMPOS.find(q => q.id === E.tiempo)),
  c = computed(() => conjuga(v.value, E.tiempo, E.persona)),
  per = computed(() => PERSONAS[E.persona]);
const DE = modo => TIEMPOS.filter(q => q.modo === modo);
</script>

<template>
  <Simulador
    titulo="Máquina de conjugar"
    pestana="El verbo"
    :misiones="MISIONES"
    :estado="() => ({ ...E, forma: c.forma })"
  >
    <template #titular><Opciones v-model="E.verbo" :opciones="VERBOS" etiqueta="Verbo" /></template>
    <p class="frase" aria-live="polite">
      {{ t.cuando }} <span class="quien">{{ per.nombre.toLowerCase() }}</span>
      <strong
        ><template v-if="c.raiz"
          >{{ c.raiz }}<em>{{ c.fin }}</em></template
        ><template v-else>{{ c.forma }}</template></strong
      >
      {{ v.resto }}
    </p>
    <h2>Persona</h2>
    <Opciones v-model="E.persona" :opciones="PERSONAS" etiqueta="Persona" />
    <h2>Modo indicativo <small>lo que pasa de verdad</small></h2>
    <Opciones v-model="E.tiempo" :opciones="DE('indicativo')" etiqueta="Modo indicativo" />
    <h2>Modo subjuntivo <small>deseos y dudas</small></h2>
    <Opciones v-model="E.tiempo" :opciones="DE('subjuntivo')" etiqueta="Modo subjuntivo" />
    <template #principal>
      <h2 class="lema">{{ c.forma }}</h2>
      <Datos
        :filas="[
          ['Verbo', v.id],
          ['Conjugación', ['1.ª, termina en -ar', '2.ª, termina en -er', '3.ª, termina en -ir'][v.conj]],
          ['Persona', per.per],
          ['Número', per.num],
          ['Tiempo', t.nombre.toLowerCase()],
          ['Modo', t.modo],
          ['En esta forma', c.irregular ? 'irregular' : 'regular'],
        ]"
      />
      <h2 class="otro">Todas las personas</h2>
      <ul>
        <li v-for="q in PERSONAS" :key="q.id" :class="{ esta: q.id === E.persona }">
          <span>{{ q.nombre.toLowerCase() }}</span> {{ conjuga(v, E.tiempo, q.id).forma }}
        </li>
      </ul>
    </template>
    <template #mas
      ><h2>Raíz y terminación</h2>
      <p>En «canto», la raíz es cant- y dice qué acción es. La terminación, -o, dice quién la hace y cuándo.</p>
      <h2>Verbos irregulares</h2>
      <p>
        No siguen el modelo de cantar, comer y vivir: su raíz cambia, como en «tengo», o cambian enteros, como en «voy».
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.frase {
  padding: 34px 24px;
  font-size: 2rem;
  line-height: 1.4;
  min-height: 160px;
  background: #fff7ed;
  border-radius: 6px;
}
.frase strong {
  padding: 0 4px;
  border-bottom: 5px solid #c2410c;
}
.frase em {
  font-style: normal;
  color: #c2410c;
}
.quien {
  color: #0369a1;
  font-weight: 700;
}
.escena > h2 {
  margin: 18px 0 8px;
}
small {
  margin-left: 8px;
  font-weight: 400;
  color: var(--p-surface-600);
}
ul {
  list-style: none;
  padding: 0;
}
li {
  padding: 2px 8px;
  border-radius: 4px;
}
li span {
  display: inline-block;
  width: 96px;
  color: var(--p-surface-600);
}
.esta {
  background: #ffedd5;
  font-weight: 700;
}
@media (max-width: 640px) {
  .frase {
    font-size: 1.5rem;
    padding: 20px 16px;
    min-height: 140px;
  }
}
</style>
