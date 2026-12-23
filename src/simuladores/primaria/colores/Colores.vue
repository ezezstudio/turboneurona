<script setup>
import { computed, reactive } from 'vue';
import { luces, LUCES, nombra, PINTURAS, pinturas } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'luces', nombre: 'Luces' },
  { id: 'pinturas', nombre: 'Pinturas' },
];
const E = reactive({ modo: 'luces', luces: [100, 40, 0], pinturas: [80, 0, 0] });
const luz = computed(() => E.modo === 'luces'),
  cosas = computed(() => (luz.value ? LUCES : PINTURAS));
const rgb = computed(() => (luz.value ? luces(E.luces) : pinturas(E.pinturas))),
  css = c => `rgb(${c.join()})`,
  color = computed(() => nombra(rgb.value));
const uno = i =>
  css(
    luz.value
      ? luces([0, 1, 2].map(k => (k === i ? E.luces[k] : 0)))
      : pinturas([0, 1, 2].map(k => (k === i ? E.pinturas[k] : 0))),
  );
const SITIO = [
    [330, 170],
    [220, 345],
    [440, 345],
  ],
  ROTULO = [
    [490, 70, 'start'],
    [40, 505, 'start'],
    [620, 505, 'end'],
  ];
</script>

<template>
  <Simulador
    titulo="Mezcla de colores"
    pestana="Resultado"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, color })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué mezclas" /></template>
    <Tablero recorta :ancho="960" :alto="530" :etiqueta="`La mezcla es de color ${color}`">
      <rect width="960" height="530" :fill="luz ? '#0b0f1a' : '#f1f5f9'" /><g class="aparte"
        ><rect width="660" height="530" :fill="luz ? '#0b0f1a' : '#ffffff'" /><circle
          v-for="i in [0, 1, 2]"
          :key="i"
          :cx="SITIO[i][0]"
          :cy="SITIO[i][1]"
          r="138"
          :fill="uno(i)"
          :style="{ mixBlendMode: luz ? 'screen' : 'multiply' }"
      /></g>
      <g font-size="22" font-weight="700" :fill="luz ? '#fff' : '#1e293b'"
        ><text v-for="i in [0, 1, 2]" :key="i" :x="ROTULO[i][0]" :y="ROTULO[i][1]" :text-anchor="ROTULO[i][2]">{{
          cosas[i].nombre
        }}</text
        ><text x="810" y="140" text-anchor="middle">Los tres juntos</text></g
      >
      <rect
        x="700"
        y="165"
        width="220"
        height="220"
        rx="8"
        :fill="css(rgb)"
        :stroke="luz ? '#fff' : '#1e293b'"
        stroke-width="4"
      />
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-for="i in [0, 1, 2]"
        :key="E.modo + i"
        v-model="E[E.modo][i]"
        :nombre="cosas[i].nombre"
        :valor="`${E[E.modo][i]} %`"
        :min="0"
        :max="100"
        :step="10"
      />
    </div>
    <template #principal>
      <h2 class="lema">Sale {{ color }}</h2>
      <p v-if="luz">Las luces se suman. Cuantas más pongas, más claro queda.</p>
      <p v-else>Cada pintura se queda con parte de la luz. Cuantas más pongas, más oscuro queda.</p>
      <Datos :filas="cosas.map((c, i) => [c.nombre, `${E[E.modo][i]} %`])" />
    </template>
    <template #mas
      ><h2>Mira una pantalla de cerca</h2>
      <p>
        Con una lupa verás puntitos rojos, verdes y azules. Con esas tres luces la pantalla hace todos los demás
        colores.
      </p>
      <h2>Mira los cartuchos de una impresora</h2>
      <p>
        Son cian, magenta, amarillo y negro. En clase solemos usar azul, rojo y amarillo, que se parecen, pero dan
        mezclas menos vivas.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.aparte {
  isolation: isolate;
}
</style>
