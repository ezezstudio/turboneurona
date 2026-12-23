<script setup>
import { computed, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { plural } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const E = reactive({ a: 5, b: 4, c: 3, capas: 1 });
watch(
  () => E.c,
  c => {
    E.capas = Math.min(E.capas, c);
  },
  { flush: 'sync' },
);
const base = computed(() => E.a * E.b),
  van = computed(() => base.value * E.capas);
/* Vista de esquina: x hacia la derecha, y hacia la izquierda, z hacia arriba */
const u = computed(() => Math.min(800 / ((E.a + E.b) * 0.87), 470 / ((E.a + E.b) * 0.5 + E.c), 70));
const P = (x, y, z) => {
  const k = u.value;
  return `${480 + (x - y - (E.a - E.b) / 2) * k * 0.87} ${490 - (E.a + E.b - x - y) * k * 0.5 - z * k}`;
};
const cara = (n, m, q) => {
  let d = '';
  for (let i = 0; i <= n; i++) d += `M${q(i, 0)}L${q(i, m)}`;
  for (let j = 0; j <= m; j++) d += `M${q(0, j)}L${q(n, j)}`;
  return d;
};
const caras = computed(() => {
  const { a, b, capas: k } = E;
  if (!k) return [];
  return [
    {
      c: '#b6dd8c',
      f: `M${P(0, 0, k)}L${P(a, 0, k)}L${P(a, b, k)}L${P(0, b, k)}z`,
      r: cara(a, b, (i, j) => P(i, j, k)),
    },
    {
      c: '#84bf4a',
      f: `M${P(0, b, k)}L${P(a, b, k)}L${P(a, b, 0)}L${P(0, b, 0)}z`,
      r: cara(a, k, (i, j) => P(i, b, j)),
    },
    {
      c: '#5f9a2c',
      f: `M${P(a, 0, k)}L${P(a, b, k)}L${P(a, b, 0)}L${P(a, 0, 0)}z`,
      r: cara(b, k, (i, j) => P(a, i, j)),
    },
  ];
});
const caja = computed(() => {
  const { a, b, c } = E;
  return {
    detras: `M${P(0, 0, 0)}L${P(a, 0, 0)}M${P(0, 0, 0)}L${P(0, b, 0)}M${P(0, 0, 0)}L${P(0, 0, c)}`,
    delante: `M${P(0, 0, c)}L${P(a, 0, c)}L${P(a, b, c)}L${P(0, b, c)}zM${P(a, 0, c)}L${P(a, 0, 0)}L${P(a, b, 0)}L${P(0, b, 0)}L${P(0, b, c)}M${P(a, b, c)}L${P(a, b, 0)}`,
  };
});
</script>

<template>
  <Simulador
    titulo="Volumen con cubitos"
    pestana="Cubitos"
    :misiones="MISIONES"
    :estado="() => ({ ...E, v: base * E.c })"
  >
    <Tablero :ancho="960" :alto="510" :etiqueta="`Caja de ${E.a} por ${E.b} por ${E.c} con ${van} cubitos`">
      <path :d="caja.detras" stroke="#94a3b8" stroke-width="3" />
      <g v-for="q in caras" :key="q.c"
        ><path :d="q.f" :fill="q.c" /><path :d="q.r" stroke="#3f6212" stroke-width="2" fill="none"
      /></g>
      <path :d="caja.delante" fill="none" stroke="#0369a1" stroke-width="4" stroke-linejoin="round" />
    </Tablero>
    <div class="mandos">
      <Button label="Poner una capa" icon="pi pi-plus" :disabled="E.capas >= E.c" @click="E.capas++" /><Button
        label="Quitar una capa"
        icon="pi pi-minus"
        severity="secondary"
        :disabled="!E.capas"
        @click="E.capas--"
      /><Button label="Llenar" severity="secondary" :disabled="E.capas >= E.c" @click="E.capas = E.c" />
    </div>
    <div class="mandos">
      <Deslizador v-model="E.a" nombre="Largo" :valor="`${E.a} cm`" :min="1" :max="10" /><Deslizador
        v-model="E.b"
        nombre="Ancho"
        :valor="`${E.b} cm`"
        :min="1"
        :max="10"
      /><Deslizador v-model="E.c" nombre="Alto" :valor="`${E.c} cm`" :min="1" :max="10" />
    </div>
    <template #principal>
      <p class="cifra">{{ plural(van, 'cubito', 'cubitos') }}</p>
      <p>
        Cada capa tiene {{ E.a }} × {{ E.b }} = {{ base }}. Hay {{ plural(E.capas, 'capa', 'capas') }} de {{ E.c }}.
      </p>
      <Datos
        :filas="[
          ['Volumen de la caja', `${numero(base * E.c)} cm³`],
          ['La cuenta', `${E.a} × ${E.b} × ${E.c}`],
          ['Capacidad', `${numero(base * E.c)} ml`],
        ]"
      />
    </template>
    <template #mas>
      <h2>Largo por ancho por alto</h2>
      <p>
        Largo por ancho te dice cuántos cubitos hay en una capa. Al multiplicar por el alto, cuentas todas las capas.
      </p>
      <h2>Centímetros cúbicos y litros</h2>
      <p>Un cubito de 1 cm de lado es 1 cm³, y en él cabe 1 mililitro de agua.</p>
    </template>
  </Simulador>
</template>
