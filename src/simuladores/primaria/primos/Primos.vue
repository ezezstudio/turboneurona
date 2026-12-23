<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'rect', nombre: 'Rectángulos' },
  { id: 'criba', nombre: 'Criba' },
];
const COLOR = { 2: '#fbd5b5', 3: '#bfdcf5', 5: '#c9e7c1', 7: '#f5c6d3' };
const E = reactive({ modo: 'rect', n: 12, usados: [], tocado: null });
const div = computed(() => Array.from({ length: E.n }, (_, i) => i + 1).filter(k => E.n % k === 0));
const rect = computed(() => div.value.filter(k => k * k <= E.n).map(k => ({ alto: k, ancho: E.n / k })));
/* Rectángulos uno debajo de otro, todos con el mismo tamaño de cuadro */
const caja = computed(() => {
  const filas = rect.value.reduce((a, r) => a + r.alto, 0),
    u = Math.min(860 / E.n, (500 - rect.value.length * 40) / filas, 60);
  let y = 0;
  return rect.value.map(r => {
    const o = { ...r, u, y: y + 32 };
    y += r.alto * u + 40;
    return o;
  });
});
const tacha = n => E.usados.find(k => n % k === 0 && n !== k);
const esPrimo = n => n > 1 && ![2, 3, 5, 7].some(k => n % k === 0 && n !== k);
function criba(n) {
  E.tocado = n;
  if (n === 1 || tacha(n)) return;
  E.usados = E.usados.includes(n) ? E.usados.filter(k => k !== n) : [...E.usados, n].sort((a, b) => a - b);
}
const libres = computed(() => Array.from({ length: 99 }, (_, i) => i + 2).filter(n => !tacha(n)));
const mensaje = computed(() => {
  const n = E.tocado;
  if (!n) return 'Toca el 2 para tachar todos sus múltiplos.';
  if (n === 1) return 'El 1 no es primo: solo tiene un divisor.';
  if (tacha(n)) return `El ${n} está tachado porque es múltiplo de ${tacha(n)}.`;
  if (!E.usados.includes(n)) return `Has vuelto a dejar libres los múltiplos de ${n}.`;
  return n > 50
    ? `El ${n} no tiene más múltiplos hasta el 100.`
    : `Tachados los múltiplos de ${n}: ${2 * n}, ${3 * n > 100 ? '' : `${3 * n}…`}`;
});
</script>

<template>
  <Simulador
    titulo="Múltiplos, divisores y primos"
    pestana="Qué ves"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, n: E.n, div, usados: E.usados })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué quieres hacer" /></template>
    <template v-if="E.modo === 'rect'">
      <Tablero :ancho="900" :alto="510" :etiqueta="`Rectángulos que se pueden hacer con ${E.n} cuadros`">
        <g v-for="r in caja" :key="r.alto" :transform="`translate(4 ${r.y})`">
          <text y="-8" font-size="20" font-weight="700" fill="#1e293b">{{ r.alto }} × {{ r.ancho }}</text>
          <rect :width="r.ancho * r.u" :height="r.alto * r.u" fill="#8b5cf6" />
          <path
            :d="
              Array.from({ length: r.ancho + 1 }, (_, i) => `M${i * r.u} 0v${r.alto * r.u}`).join('') +
              Array.from({ length: r.alto + 1 }, (_, i) => `M0 ${i * r.u}h${r.ancho * r.u}`).join('')
            "
            stroke="#fff"
            stroke-width="2"
          />
        </g>
      </Tablero>
      <div class="mandos"><Deslizador v-model="E.n" nombre="Número" :valor="String(E.n)" :min="1" :max="60" /></div>
    </template>
    <template v-else>
      <div class="criba">
        <button
          v-for="n in 100"
          :key="n"
          type="button"
          :class="{ tachado: tacha(n) || n === 1, usado: E.usados.includes(n) }"
          :style="tacha(n) && { background: COLOR[tacha(n)] || '#e2e8f0' }"
          @click="criba(n)"
        >
          {{ n }}
        </button>
      </div>
      <div class="mandos">
        <Button
          label="Empezar de nuevo"
          icon="pi pi-undo"
          severity="secondary"
          @click="
            E.usados = [];
            E.tocado = null;
          "
        />
      </div>
    </template>
    <template #principal>
      <template v-if="E.modo === 'rect'">
        <p class="cifra">{{ E.n }}</p>
        <p>
          {{
            E.n === 1
              ? 'El 1 no es primo ni compuesto.'
              : div.length === 2
                ? 'Es un número primo: solo se puede hacer una fila.'
                : 'Es un número compuesto.'
          }}
        </p>
        <Datos
          :filas="[
            ['Divisores', div.join(', ')],
            ['Cuántos son', div.length],
            ['Primeros múltiplos', [1, 2, 3, 4].map(k => k * E.n).join(', ') + '…'],
          ]"
        />
      </template>
      <template v-else>
        <p aria-live="polite" class="dice">{{ mensaje }}</p>
        <Datos
          :filas="[
            ['Números sin tachar', libres.length],
            ['Ya usados', E.usados.join(', ') || 'ninguno'],
          ]"
        />
        <p v-if="libres.every(esPrimo)" class="fin"><strong>Todos los que quedan son primos.</strong></p>
      </template>
    </template>
    <template #mas>
      <h2>Divisores y múltiplos</h2>
      <p>3 es divisor de 12 porque 12 : 3 es exacta. Por eso 12 es múltiplo de 3.</p>
      <h2>Un truco muy antiguo</h2>
      <p>La criba la inventó Eratóstenes, un sabio griego, hace más de 2.200 años.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.criba {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 5px;
}
.criba button {
  min-height: 44px;
  padding: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: inherit;
  background: #fff;
  border: 1px solid var(--p-surface-300);
  border-radius: 4px;
  cursor: pointer;
}
.criba button.tachado {
  color: var(--p-surface-500);
  font-weight: 400;
  text-decoration: line-through;
}
.criba button.usado {
  color: #fff;
  background: #6d28d9;
  border-color: #6d28d9;
}
.fin {
  margin-top: 14px;
}
@media (max-width: 640px) {
  .criba {
    gap: 3px;
  }
  .criba button {
    min-height: 34px;
    font-size: 0.95rem;
  }
}
</style>
