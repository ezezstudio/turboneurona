<script setup>
/* Pregunta con botones: dice al momento si se acierta y deja volver a intentarlo.
   opciones = [{ id, nombre }]; correcta = id; explica = texto al acertar; falla = texto (o función del id) al fallar.
   Se reinicia sola cuando cambia `clave`. Emite acierto y fallo(id). */
import { computed, ref, watch } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';

const props = defineProps({
  pregunta: String,
  opciones: Array,
  correcta: [String, Number, Boolean],
  explica: String,
  falla: [String, Function],
  clave: [String, Number],
});
const emit = defineEmits(['acierto', 'fallo']);
const probadas = ref([]);
const hecho = computed(() => probadas.value.includes(props.correcta));
watch(
  () => props.clave ?? props.correcta,
  () => {
    probadas.value = [];
  },
  { flush: 'sync' },
);
function elige(id) {
  if (hecho.value || probadas.value.includes(id)) return;
  probadas.value = [...probadas.value, id];
  if (id === props.correcta) emit('acierto', id);
  else emit('fallo', id);
}
const ultima = computed(() => probadas.value.at(-1));
</script>

<template>
  <div class="respuesta">
    <p v-if="pregunta" class="pregunta">{{ pregunta }}</p>
    <div class="botones" role="group" :aria-label="pregunta">
      <Button
        v-for="o in opciones"
        :key="o.id"
        :label="o.nombre"
        :severity="hecho && o.id === correcta ? 'success' : 'secondary'"
        :icon="hecho && o.id === correcta ? 'pi pi-check' : probadas.includes(o.id) ? 'pi pi-times' : undefined"
        :disabled="probadas.includes(o.id) && o.id !== correcta"
        @click="elige(o.id)"
      />
    </div>
    <div role="status">
      <Message v-if="hecho" severity="success">¡Eso es! {{ explica }}</Message
      ><Message v-else-if="probadas.length" severity="warn">{{
        (typeof falla === 'function' ? falla(ultima) : falla) || 'No es esa. Prueba otra vez.'
      }}</Message>
    </div>
  </div>
</template>

<style scoped>
.respuesta {
  display: grid;
  gap: 12px;
}
.pregunta {
  font-weight: 700;
}
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
