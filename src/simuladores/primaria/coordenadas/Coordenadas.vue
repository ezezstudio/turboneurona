<script setup>
import { computed, reactive, watch } from 'vue';
import { MISIONES } from './misiones.js';

const ZONAS = [
  { id: 'uno', nombre: 'Solo positivos' },
  { id: 'todo', nombre: 'Con negativos' },
];
const E = reactive({ zona: 'uno', x: 2, y: 4, disparos: [], barcos: [] });
const min = computed(() => (E.zona === 'uno' ? 0 : -6)),
  max = computed(() => (E.zona === 'uno' ? 10 : 6));
const con = n => (n < 0 ? `−${-n}` : String(n));
function nueva() {
  E.disparos = [];
  E.barcos = [];
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  while (E.barcos.length < 3) {
    const h = Math.random() < 0.5,
      x = azar(min.value, max.value - (h ? 2 : 0)),
      y = azar(min.value, max.value - (h ? 0 : 2));
    const b = [0, 1, 2].map(i => ({ x: x + (h ? i : 0), y: y + (h ? 0 : i) }));
    if (E.barcos.flat().every(p => b.every(q => Math.abs(p.x - q.x) > 1 || Math.abs(p.y - q.y) > 1))) E.barcos.push(b);
  }
}
watch(
  () => E.zona,
  () => {
    nueva();
    E.x = 2;
    E.y = 4;
  },
  { immediate: true, flush: 'sync' },
);
const hay = (x, y) => E.barcos.some(b => b.some(p => p.x === x && p.y === y));
const dado = p => E.disparos.some(d => d.x === p.x && d.y === p.y);
const hundidos = computed(() => E.barcos.filter(b => b.every(dado)));
function dispara(x = E.x, y = E.y) {
  if (x < min.value || y < min.value || x > max.value || y > max.value) return;
  E.x = x;
  E.y = y;
  if (!dado({ x, y })) E.disparos.push({ x, y, toca: hay(x, y) });
}
const u = computed(() => 520 / (max.value - min.value)),
  X = x => 60 + (x - min.value) * u.value,
  Y = y => 550 - (y - min.value) * u.value;
const n = computed(() => Array.from({ length: max.value - min.value + 1 }, (_, i) => min.value + i));
const ultimo = computed(() => E.disparos.at(-1));
const parte = computed(() => {
  const d = ultimo.value;
  if (!d) return ['Hay tres barcos escondidos', 'Cada uno ocupa 3 puntos seguidos. Elige un punto y dispara.'];
  if (hundidos.value.length === 3) return ['¡Has hundido la flota!', `Has necesitado ${E.disparos.length} disparos.`];
  if (hundidos.value.some(b => b.some(p => p.x === d.x && p.y === d.y)))
    return ['¡Hundido!', `Quedan ${3 - hundidos.value.length} por encontrar.`];
  return d.toca ? ['¡Tocado!', 'Prueba con los puntos de al lado.'] : ['Agua', 'Ahí no hay ningún barco.'];
});
</script>

<template>
  <Simulador
    titulo="Batalla de coordenadas"
    pestana="La batalla"
    :misiones="MISIONES"
    :estado="() => ({ zona: E.zona, disparos: E.disparos.map(d => ({ ...d })), hundidos: hundidos.length })"
  >
    <template #titular><Opciones v-model="E.zona" :opciones="ZONAS" etiqueta="Números" /></template>
    <Tablero
      :ancho="640"
      :alto="600"
      etiqueta="Mapa del mar con ejes de coordenadas"
      @pulsa="(x, y) => dispara(Math.round((x - 60) / u) + min, Math.round((550 - y) / u) + min)"
    >
      <rect x="30" y="0" width="580" height="580" rx="6" fill="#dbeefa" />
      <path :d="n.map(i => `M${X(i)} 30V550M60 ${Y(i)}H580`).join('')" stroke="#9cc7e2" stroke-width="1.5" />
      <path :d="`M${X(0)} 30V550M60 ${Y(0)}H580`" stroke="#1e293b" stroke-width="4" />
      <g font-size="17" font-weight="700" fill="#1e293b"
        ><text v-for="i in n" :key="'x' + i" :x="X(i) + (min && !i ? 12 : 0)" :y="Y(0) + 22" text-anchor="middle">{{
          con(i)
        }}</text
        ><text v-for="i in n.filter(i => i)" :key="'y' + i" :x="X(0) - 10" :y="Y(i) + 6" text-anchor="end">{{
          con(i)
        }}</text></g
      >
      <path
        v-for="(b, i) in hundidos"
        :key="i"
        :d="`M${X(b[0].x)} ${Y(b[0].y)}L${X(b[2].x)} ${Y(b[2].y)}`"
        stroke="#475569"
        stroke-width="30"
        stroke-linecap="round"
      />
      <path
        :d="`M${X(E.x)} ${Y(0)}V${Y(E.y)}H${X(0)}`"
        fill="none"
        stroke="#ca8a04"
        stroke-width="4"
        stroke-dasharray="8 6"
      /><circle :cx="X(E.x)" :cy="Y(E.y)" r="17" fill="none" stroke="#ca8a04" stroke-width="4" />
      <g v-for="d in E.disparos" :key="`${d.x},${d.y}`"
        ><circle v-if="!d.toca" :cx="X(d.x)" :cy="Y(d.y)" r="8" fill="#fff" stroke="#0369a1" stroke-width="3" /><path
          v-else
          :d="`M${X(d.x) - 9} ${Y(d.y) - 9}l18 18m0 -18l-18 18`"
          stroke="#e11d48"
          stroke-width="6"
          stroke-linecap="round"
      /></g>
    </Tablero>
    <div class="mandos">
      <Paso v-model="E.x" nombre="Derecha (x)" :min="min" :max="max" /><Paso
        v-model="E.y"
        nombre="Arriba (y)"
        :min="min"
        :max="max"
      />
      <Button :label="`Disparar a (${con(E.x)}, ${con(E.y)})`" icon="pi pi-bullseye" @click="dispara()" /><Button
        label="Otra partida"
        icon="pi pi-refresh"
        severity="secondary"
        @click="nueva"
      />
    </div>
    <template #principal>
      <div aria-live="polite">
        <h2 class="lema">{{ parte[0] }}</h2>
        <p>{{ parte[1] }}</p>
      </div>
      <Datos
        :filas="[
          ['Disparos', E.disparos.length],
          ['Barcos hundidos', `${hundidos.length} de 3`],
          ['Último disparo', ultimo ? `(${con(ultimo.x)}, ${con(ultimo.y)})` : '–'],
        ]"
      />
    </template>
    <template #mas>
      <h2>Primero x, luego y</h2>
      <p>
        En (4, 2), el 4 dice cuánto vas a la derecha y el 2, cuánto subes. Un truco: primero se anda por el pasillo y
        luego se sube la escalera.
      </p>
      <h2>Para qué sirve</h2>
      <p>Los mapas, los videojuegos y las pantallas usan dos números para decir dónde está cada punto.</p>
    </template>
  </Simulador>
</template>
