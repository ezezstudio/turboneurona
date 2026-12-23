<script setup>
import { computed, reactive, watch } from 'vue';
import { plural } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const E = reactive({ n: 14, k: 4, dadas: 0 });
watch(
  () => [E.n, E.k],
  () => {
    E.dadas = 0;
  },
  { flush: 'sync' },
);
const quedan = computed(() => E.n - E.dadas * E.k);
const fin = computed(() => quedan.value < E.k);
const cociente = computed(() => Math.floor(E.n / E.k)),
  resto = computed(() => E.n % E.k);
/* Los platos se colocan en una o dos filas */
const platos = computed(() => {
  const filas = E.k > 5 ? 2 : 1,
    col = Math.ceil(E.k / filas),
    a = 920 / col,
    r = Math.min(a / 2 - 10, filas === 2 ? 82 : 120);
  return Array.from({ length: E.k }, (_, i) => ({
    x: 20 + a * ((i % col) + 0.5),
    y: filas === 2 ? 235 + Math.floor(i / col) * 178 : 320,
    r,
  }));
});
const galletas = computed(() => {
  const o = [];
  for (let i = 0; i < E.n; i++) {
    if (i < E.dadas * E.k) {
      const p = platos.value[i % E.k],
        v = Math.floor(i / E.k),
        total = Math.max(cociente.value, 1),
        lado = Math.ceil(Math.sqrt(total)),
        s = (p.r * 1.36) / lado;
      o.push({
        x: p.x + ((v % lado) - (lado - 1) / 2) * s,
        y: p.y + (Math.floor(v / lado) - (Math.ceil(total / lado) - 1) / 2) * s,
        r: Math.min(17, s * 0.44),
      });
    } else {
      const j = i - E.dadas * E.k;
      o.push({
        x: 480 + ((j % 20) - (Math.min(20, quedan.value - Math.floor(j / 20) * 20) - 1) / 2) * 42,
        y: 34 + Math.floor(j / 20) * 40,
        r: 17,
      });
    }
  }
  return o;
});
</script>

<template>
  <Simulador
    titulo="División como reparto"
    pestana="El reparto"
    :misiones="MISIONES"
    :estado="() => ({ n: E.n, k: E.k, fin, resto, c: E.dadas })"
  >
    <Tablero :ancho="960" :alto="510" :etiqueta="`${E.k} platos con ${E.dadas} galletas cada uno. Quedan ${quedan}.`">
      <rect width="960" height="510" rx="8" fill="#e5f3f0" />
      <circle
        v-for="(p, i) in platos"
        :key="i"
        :cx="p.x"
        :cy="p.y"
        :r="p.r"
        fill="#fff"
        stroke="#8fbfb7"
        stroke-width="5"
      />
      <g
        v-for="(g, i) in galletas"
        :key="i"
        class="galleta"
        :style="{ transform: `translate(${g.x}px, ${g.y}px) scale(${g.r / 17})` }"
        ><circle r="17" fill="#c98a4b" stroke="#7a4a1e" stroke-width="2" /><circle
          cx="-6"
          cy="-4"
          r="2.6"
          fill="#4b2a12" /><circle cx="5" cy="-6" r="2.6" fill="#4b2a12" /><circle cx="1" cy="6" r="2.6" fill="#4b2a12"
      /></g>
    </Tablero>
    <div class="mandos">
      <Button label="Repartir una a cada uno" icon="pi pi-share-alt" :disabled="fin" @click="E.dadas++" /><Button
        label="Repartir todas"
        severity="secondary"
        :disabled="fin"
        @click="E.dadas = cociente"
      /><Button label="Recoger" icon="pi pi-undo" severity="secondary" :disabled="!E.dadas" @click="E.dadas = 0" />
    </div>
    <div class="mandos">
      <Deslizador v-model="E.n" nombre="Galletas" :valor="String(E.n)" :min="1" :max="60" /><Deslizador
        v-model="E.k"
        nombre="Platos"
        :valor="String(E.k)"
        :min="1"
        :max="10"
      />
    </div>
    <template #principal>
      <p class="cifra">{{ E.n }} : {{ E.k }}</p>
      <p v-if="!fin">
        Quedan {{ plural(quedan, 'galleta', 'galletas') }} por repartir. Hay para dar otra a cada plato.
      </p>
      <p v-else>
        {{ E.dadas === 1 ? 'Toca' : 'Tocan' }} <strong>{{ E.dadas }}</strong> a cada plato y
        {{ resto === 1 ? 'sobra' : 'sobran' }} <strong>{{ resto }}</strong>.
      </p>
      <Datos
        v-if="fin"
        :filas="[
          ['Dividendo', E.n],
          ['Divisor', E.k],
          ['Cociente', cociente],
          ['Resto', resto],
          ['Comprobación', `${E.k} × ${cociente} + ${resto} = ${E.n}`],
        ]"
      />
    </template>
    <template #mas>
      <h2>Repartir a partes iguales</h2>
      <p>Dividir es repartir para que a todos les toque lo mismo. Lo que ya no se puede repartir es el resto.</p>
      <h2>Y si lo partimos</h2>
      <p>
        Si cortas las galletas que sobran, puedes seguir repartiendo. Entonces aparecen los decimales o las fracciones.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.galleta {
  transition: transform 0.5s ease;
}
@media (prefers-reduced-motion: reduce) {
  .galleta {
    transition: none;
  }
}
</style>
