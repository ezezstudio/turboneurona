<script setup>
/* Página con varias actividades de palabras, fechas o decisiones que se describen con datos. El objeto `taller` va en su index.js:
     retos: [{ nombre, tipo, pide, mision: [texto, pista, logro], texto?, ayuda?: [[nombre, valor]], … }]
   Según el tipo, cada reto lleva además:
     clasifica  cajas: [[id, nombre, texto?]], cosas: [[nombre, caja, porqué, pista?]]
     ordena     cosas: [[nombre, detalle]], ya en su orden
     compone    frases: [{ pide, piezas: [], sobran?: [], junta?, vale?: [], explica }]
     analiza    etiquetas: [[id, nombre]], textos: [[[trozo, etiqueta | null, porqué?], …]]
     responde   preguntas: [{ p, ops: [la correcta, …], explica, falla?, dibujo?, cita?, oye? }], con el texto que hay que leer en `cita`
     senala     puntos: [[nombre, x, y, porqué]], dibujo (SVG) o mapa: [oeste, norte, este, sur], alto?
     decide     medidores: [[id, nombre, inicio]], pasos: [{ texto, ops: [[qué hago, { id: cambio }, qué pasa]] }], meta(m), fin(m)
   En Inglés, `oye: true` en un reto de componer o señalar, o `oye: 'frase'` en una pregunta, pone un botón para escucharlo. */
import { computed, reactive, ref } from 'vue';
import Actividad from './Actividad.vue';
import { misiones } from '../motor/taller.js';

const { taller } = defineProps({ taller: Object });
const MISIONES = misiones(taller);

/* `vez` cambia al elegir una actividad o al repetirla, para que empiece de cero */
const elegida = ref(0);
const vez = ref(0);
/* Los números de las actividades terminadas, y de las terminadas sin fallos */
const progreso = reactive({ hechos: [], limpios: [], fallos: 0 });

const reto = computed(() => taller.retos[elegida.value]);
const opciones = computed(() =>
  taller.retos.map((r, id) => ({ id, nombre: r.nombre, hecho: progreso.hechos.includes(id) })),
);

function abre(id) {
  elegida.value = id;
  progreso.fallos = 0;
  vez.value++;
}
function termina() {
  const id = elegida.value;
  if (!progreso.hechos.includes(id)) progreso.hechos = [...progreso.hechos, id];
  if (!progreso.fallos && !progreso.limpios.includes(id)) progreso.limpios = [...progreso.limpios, id];
}
</script>

<template>
  <Simulador
    :pestana="taller.pestana ?? 'Datos'"
    :misiones="MISIONES"
    :estado="() => ({ hechos: progreso.hechos, limpios: progreso.limpios })"
  >
    <Opciones :model-value="elegida" :opciones="opciones" etiqueta="Actividad" @update:model-value="abre" />
    <Actividad :key="vez" :reto="reto" @hecho="termina" @fallos="n => (progreso.fallos = n)" />
    <div class="mandos">
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="abre(elegida)" />
    </div>
    <template #principal>
      <h2 class="lema">{{ reto.nombre }}</h2>
      <p v-for="t in [reto.texto ?? []].flat()" :key="t">{{ t }}</p>
      <Datos v-if="reto.ayuda" :filas="reto.ayuda" />
      <Datos v-if="reto.tipo !== 'decide'" :filas="[['Fallos en esta actividad', progreso.fallos]]" />
    </template>
  </Simulador>
</template>

<style scoped>
.pide {
  margin-bottom: 14px;
  font-size: 1.1rem;
  font-weight: 700;
}
</style>
