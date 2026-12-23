<script setup>
/* Un dibujo con sus mandos, suelto, sin pestañas ni misiones. Para probar algo en mitad de un texto.
   Se describe como un `lab` pequeño: { inicio, mandos, calcula?, dibuja, etiqueta, dice?, alto? }. */
import { computed, reactive } from 'vue';
import { estado, mandos } from '../motor/laboratorio.js';

const { lab } = defineProps({ lab: Object });
const E = reactive(structuredClone(lab.inicio));
const s = computed(() => estado(lab, E));
</script>

<template>
  <div class="muestra">
    <Tablero recorta :ancho="960" :alto="lab.alto ?? 430" :etiqueta="lab.etiqueta(s)">
      <g v-html="lab.dibuja(s)"></g>
    </Tablero>
    <p v-if="lab.dice" class="dice" role="status">{{ lab.dice(s) }}</p>
    <div class="mandos">
      <Deslizador
        v-for="m in mandos(lab)"
        :key="m.id"
        v-model="E[m.id]"
        :nombre="m.nombre"
        :valor="m.dice(E[m.id])"
        :min="m.min"
        :max="m.max"
        :step="m.paso"
      />
    </div>
  </div>
</template>
