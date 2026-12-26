<script setup>
/* Preguntas de una en una. La primera opción es la buena; aquí se barajan. */
import { computed, ref } from 'vue';
import Escucha from '../Escucha.vue';
import { baraja } from '../../motor/taller.js';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const n = ref(0),
  acertada = ref(false),
  q = computed(() => reto.preguntas[n.value]);
const opciones = computed(() => baraja(q.value.ops.map((nombre, id) => ({ id, nombre }))));
function acierta() {
  acertada.value = true;
  if (n.value === reto.preguntas.length - 1) emit('hecho');
}
</script>

<template>
  <p class="nota">{{ n + 1 }} de {{ reto.preguntas.length }}</p>
  <svg
    v-if="q.dibujo"
    class="lienzo grande"
    :viewBox="`0 0 960 ${reto.alto ?? 300}`"
    aria-hidden="true"
    v-html="q.dibujo"
  ></svg>
  <blockquote v-if="q.cita">{{ q.cita }}</blockquote>
  <Escucha v-if="q.oye" :key="n" class="oye" :texto="q.oye" />
  <Respuesta
    class="pregunta"
    :pregunta="q.p"
    :opciones="opciones"
    :correcta="0"
    :explica="q.explica"
    :falla="q.falla ?? reto.falla"
    :clave="n"
    @acierto="acierta"
    @fallo="emit('fallo')"
  />
  <Button
    v-if="acertada && n < reto.preguntas.length - 1"
    class="otro"
    label="Siguiente"
    icon="pi pi-arrow-right"
    @click="
      n++;
      acertada = false;
    "
  />
</template>

<style scoped>
.pregunta {
  margin-top: 10px;
  font-size: 1.1rem;
}
.lienzo {
  min-height: 0;
  max-height: 46vh;
}
blockquote {
  margin: 8px 0 0;
  padding: 16px 20px;
  font-size: 1.25rem;
  white-space: pre-line;
  background: #fffdf6;
  border: 2px solid var(--p-surface-200);
  border-radius: 6px;
}
.oye {
  margin: 8px 0;
}
</style>
