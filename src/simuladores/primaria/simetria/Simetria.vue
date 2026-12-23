<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'v', nombre: 'Un espejo' },
  { id: 'vh', nombre: 'Dos espejos' },
  { id: 'giro', nombre: 'Giro' },
  { id: 'mosaico', nombre: 'Mosaico' },
  { id: 'libre', nombre: 'Sin ayuda' },
];
const COLORES = [
  ['#e11d48', 'Rojo'],
  ['#f59e0b', 'Naranja'],
  ['#15803d', 'Verde'],
  ['#0369a1', 'Azul'],
  ['#7c3aed', 'Morado'],
  ['', 'Borrar'],
];
const N = 16;
const E = reactive({ modo: 'v', color: '#7c3aed', celdas: {} });
const copias = (x, y) => {
  const X = N - 1 - x,
    Y = N - 1 - y;
  if (E.modo === 'v')
    return [
      [x, y],
      [X, y],
    ];
  if (E.modo === 'vh')
    return [
      [x, y],
      [X, y],
      [x, Y],
      [X, Y],
    ];
  if (E.modo === 'giro')
    return [
      [x, y],
      [Y, x],
      [X, Y],
      [y, X],
    ];
  if (E.modo === 'mosaico')
    return Array.from({ length: 16 }, (_, i) => [(x % 4) + 4 * (i % 4), (y % 4) + 4 * Math.floor(i / 4)]);
  return [[x, y]];
};
function pon(x, y) {
  x = Math.floor(x);
  y = Math.floor(y);
  if (x < 0 || y < 0 || x >= N || y >= N) return;
  for (const [a, b] of copias(x, y))
    if (E.color) E.celdas[`${a},${b}`] = E.color;
    else delete E.celdas[`${a},${b}`];
}
const lista = computed(() =>
  Object.entries(E.celdas).map(([k, color]) => {
    const [x, y] = k.split(',').map(Number);
    return { k, x, y, color };
  }),
);
const simetrico = computed(
  () => lista.value.length > 0 && lista.value.every(c => E.celdas[`${N - 1 - c.x},${c.y}`] === c.color),
);
const TEXTO = {
  v: ['Simetría con un eje', 'Lo que pintas en un lado aparece en el otro, como en un espejo.'],
  vh: ['Dos ejes de simetría', 'Se refleja de izquierda a derecha y de arriba abajo.'],
  giro: ['Giro de un cuarto', 'El dibujo se repite cada 90° alrededor del centro.'],
  mosaico: ['Traslación', 'La misma baldosa se copia una y otra vez sin girar.'],
  libre: ['Hazlo tú', 'Pinta los dos lados para que sean simétricos.'],
};
const cambia = m => {
  E.modo = m;
  E.celdas = {};
};
</script>

<template>
  <Simulador
    titulo="Simetrías, giros y mosaicos"
    pestana="Tu dibujo"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, total: lista.length, simetrico })"
  >
    <template #titular
      ><Opciones :model-value="E.modo" :opciones="MODOS" etiqueta="Qué se repite" @update:model-value="cambia"
    /></template>
    <Tablero
      class="papel"
      :ancho="N"
      :alto="N"
      etiqueta="Cuadrícula para pintar"
      :toca="(x, y) => (x > 0 && y > 0 && x < N && y < N ? 'pincel' : null)"
      :mueve="(k, x, y) => pon(x, y)"
      @pulsa="pon"
    >
      <rect width="16" height="16" fill="#fff" /><rect
        v-for="c in lista"
        :key="c.k"
        :x="c.x"
        :y="c.y"
        width="1"
        height="1"
        :fill="c.color"
      />
      <path
        :d="Array.from({ length: N + 1 }, (_, i) => `M${i} 0V${N}M0 ${i}H${N}`).join('')"
        stroke="#cbd5e1"
        stroke-width=".03"
      />
      <path v-if="['v', 'vh', 'libre'].includes(E.modo)" d="M8 0V16" stroke="#1e293b" stroke-width=".12" /><path
        v-if="E.modo === 'vh'"
        d="M0 8H16"
        stroke="#1e293b"
        stroke-width=".12"
      />
      <circle v-if="E.modo === 'giro'" cx="8" cy="8" r=".25" fill="#1e293b" /><path
        v-if="E.modo === 'mosaico'"
        d="M4 0V16M8 0V16M12 0V16M0 4H16M0 8H16M0 12H16"
        stroke="#64748b"
        stroke-width=".07"
      />
    </Tablero>
    <div class="mandos">
      <div class="colores" role="group" aria-label="Color">
        <button
          v-for="[c, n] in COLORES"
          :key="n"
          type="button"
          :aria-label="n"
          :aria-pressed="E.color === c"
          :style="{ background: c || '#fff' }"
          @click="E.color = c"
        >
          <span v-if="!c" class="pi pi-eraser"></span>
        </button>
      </div>
      <Button label="Borrar todo" icon="pi pi-trash" severity="secondary" @click="E.celdas = {}" />
    </div>
    <template #principal>
      <h2 class="lema">{{ TEXTO[E.modo][0] }}</h2>
      <p>{{ TEXTO[E.modo][1] }}</p>
      <Datos
        :filas="[
          ['Cuadros pintados', lista.length],
          ...(E.modo === 'libre' && lista.length ? [['¿Es simétrico?', simetrico ? 'Sí' : 'Todavía no']] : []),
        ]"
      />
    </template>
    <template #mas>
      <h2>La prueba del doblez</h2>
      <p>Si doblas el papel por el eje y las dos mitades coinciden, la figura es simétrica.</p>
      <h2>Mira a tu alrededor</h2>
      <p>
        Hay simetría en las mariposas, en muchas hojas y en las fachadas. En la Alhambra de Granada hay mosaicos con
        giros, espejos y traslaciones.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.papel {
  max-width: 640px;
  margin: 0 auto;
  border: 1px solid var(--p-surface-300);
  aspect-ratio: 1;
  width: min(100%, calc(100vh - 300px));
  cursor: cell;
}
.colores {
  display: flex;
  gap: 8px;
}
.colores button {
  width: 44px;
  height: 44px;
  border: 1px solid var(--p-surface-300);
  border-radius: 6px;
  cursor: pointer;
}
.colores button[aria-pressed='true'] {
  outline: 3px solid var(--p-surface-900);
  outline-offset: 2px;
}
@media (max-width: 640px) {
  .papel {
    width: 100%;
  }
}
</style>
