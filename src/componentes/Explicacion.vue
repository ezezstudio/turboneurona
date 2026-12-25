<script setup>
/* La teoría de una actividad para un curso: primero la idea, después el hueco, que es para todos,
   y al final los detalles que se añaden desde cada curso (mas5, mas6…). Sale de cursos.js. */
import { computed } from 'vue';
import { cursosDe } from '../motor/curso.js';
import { nivelDe } from '../simuladores/niveles.js';

const props = defineProps({ ficha: Object, curso: Number });
const idea = computed(() => props.ficha.cursos?.[props.curso]);
const detalles = computed(() =>
  nivelDe(props.ficha.nivel)
    .cursos.filter(c => c <= props.curso)
    .flatMap(c => props.ficha.cursos?.[`mas${c}`] || []),
);
const fuera = computed(() => !cursosDe(props.ficha).includes(props.curso));
</script>

<template>
  <div class="mas">
    <template v-if="idea"
      ><h2 class="lema">Explicación de {{ curso }}.º</h2>
      <p v-if="fuera" class="nota">Esta actividad está pensada sobre todo para {{ ficha.curso }}.</p>
      <p v-for="p in idea" :key="p">{{ p }}</p></template
    >
    <slot />
    <template v-for="[t, p] in detalles" :key="t"
      ><h2>{{ t }}</h2>
      <p>{{ p }}</p></template
    >
  </div>
</template>
