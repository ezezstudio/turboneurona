<script setup>
/* Una actividad de un taller, del tipo que diga su `reto`. Los datos de cada tipo están explicados en Taller.vue.
   Emite hecho() al terminarla y fallos(cuántos) cada vez que cambia la cuenta. Para volver a empezar, cámbiale la `key`. */
import Analiza from './taller/Analiza.vue';
import Compone from './taller/Compone.vue';
import Decide from './taller/Decide.vue';
import Ordena from './taller/Ordena.vue';
import Preguntas from './taller/Preguntas.vue';
import Senala from './taller/Senala.vue';
import { paraClasificar } from '../motor/taller.js';

const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallos']);

const TIPOS = {
  analiza: Analiza,
  compone: Compone,
  decide: Decide,
  ordena: Ordena,
  responde: Preguntas,
  senala: Senala,
};
const PIDE = {
  clasifica: 'Reparte las fichas en su caja.',
  ordena: 'Toca las fichas en orden.',
  compone: 'Toca las piezas en orden.',
  analiza: 'Elige una etiqueta y toca su parte del texto.',
  responde: 'Mira y contesta.',
  senala: 'Busca en el dibujo y toca.',
  decide: 'Elige qué harías y mira qué pasa.',
};
/* Clasifica también se usa fuera de los talleres, y tiene sus propios datos y avisos */
const fichas = reto.tipo === 'clasifica' ? paraClasificar(reto) : null;
let fallos = 0;
function falla() {
  fallos++;
  emit('fallos', fallos);
}
function cambia({ mal, faltan }) {
  emit('fallos', mal);
  if (!faltan) emit('hecho');
}
</script>

<template>
  <div class="actividad">
    <p class="pide">{{ reto.pide ?? PIDE[reto.tipo] }}</p>
    <Clasifica v-if="fichas" v-bind="fichas" @cambio="cambia" />
    <component :is="TIPOS[reto.tipo]" v-else :reto="reto" @hecho="emit('hecho')" @fallo="falla" />
  </div>
</template>

<style scoped>
.pide {
  margin-bottom: 12px;
  font-weight: 700;
}
</style>
