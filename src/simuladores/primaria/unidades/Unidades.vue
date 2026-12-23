<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

const MAGS = [
  { id: 'm', nombre: 'Longitud' },
  { id: 'g', nombre: 'Peso' },
  { id: 'l', nombre: 'Capacidad' },
];
const PRE = ['k', 'h', 'da', '', 'd', 'c', 'm'],
  LARGO = ['kiló', 'hectó', 'decá', '', 'decí', 'centí', 'milí'],
  NOMBRE = { m: 'metro', g: 'gramo', l: 'litro' };
const COSAS = {
  m: [
    [0.002, 'el grosor de una moneda'],
    [0.18, 'un lápiz nuevo'],
    [2, 'una puerta'],
    [105, 'un campo de fútbol'],
    [8849, 'el Everest'],
    [505000, 'de Madrid a Barcelona en línea recta'],
  ],
  g: [
    [1, 'un clip'],
    [60, 'un huevo'],
    [1000, 'un paquete de arroz'],
    [5000, 'un gato grande'],
    [35000, 'alguien de 10 años'],
    [5000000, 'un elefante'],
  ],
  l: [
    [0.005, 'una cucharadita'],
    [0.25, 'un vaso'],
    [1, 'un cartón de leche'],
    [10, 'un cubo'],
    [150, 'una bañera'],
    [2500000, 'una piscina olímpica'],
  ],
};
const E = reactive({ mag: 'm', n: 5, de: 3, a: 5 });
const u = i => PRE[i] + E.mag;
const largo = i => {
  if (i === 3) return `${NOMBRE[E.mag]}s`;
  const p = LARGO[i];
  return E.mag === 'm'
    ? `${p}metros`
    : `${p.normalize('NFD').replace(/\u0301/g, '')}${E.mag === 'g' ? 'gramos' : 'litros'}`;
};
const valor = i => E.n * 10 ** (i - E.de);
const pon = v => Number(v.toPrecision(10)).toLocaleString('es-ES', { maximumFractionDigits: 9, useGrouping: 'always' });
const pasos = computed(() => E.a - E.de);
/* Con qué se puede comparar: la cosa más parecida, en proporción */
const cosa = computed(() => {
  const v = valor(3);
  return v > 0
    ? COSAS[E.mag].reduce((a, b) => (Math.abs(Math.log(b[0] / v)) < Math.abs(Math.log(a[0] / v)) ? b : a))
    : null;
});
const veces = computed(() => {
  const k = valor(3) / cosa.value[0];
  return k > 0.7 && k < 1.5
    ? `Más o menos como ${cosa.value[1]}.`
    : k >= 1.5
      ? `Como ${Math.round(k).toLocaleString('es-ES')} veces ${cosa.value[1]}.`
      : `Menos que ${cosa.value[1]}.`;
});
</script>

<template>
  <Simulador titulo="Conversor de unidades" pestana="El cambio" :misiones="MISIONES" :estado="() => ({ ...E })">
    <template #titular><Opciones v-model="E.mag" :opciones="MAGS" etiqueta="Qué mides" /></template>
    <div class="mandos entrada">
      <Paso v-model="E.n" nombre="Cantidad" :min="0" :max="100000" :decimales="3" /><Opciones
        v-model="E.de"
        :opciones="PRE.map((_, i) => ({ id: i, nombre: u(i) }))"
        etiqueta="Unidad"
      />
    </div>
    <Tablero :ancho="980" :alto="470" etiqueta="Escalera de unidades">
      <g
        v-for="(p, i) in PRE"
        :key="i"
        role="button"
        tabindex="0"
        :aria-label="`Pasar a ${largo(i)}`"
        class="escalon"
        @click="E.a = i"
        @keydown.enter="E.a = i"
      >
        <rect
          :x="i * 140"
          :y="80 + i * 48"
          width="138"
          :height="400"
          :fill="i === E.a ? '#d97706' : i === E.de ? '#0369a1' : '#f6d79c'"
        />
        <text
          :x="i * 140 + 69"
          :y="118 + i * 48"
          text-anchor="middle"
          font-size="30"
          font-weight="700"
          :fill="i === E.a || i === E.de ? '#fff' : '#5b3a08'"
          >{{ u(i) }}</text
        >
        <text
          :x="i * 140 + 69"
          :y="70 + i * 48"
          text-anchor="middle"
          :font-size="pon(valor(i)).length > 8 ? 15 : 20"
          font-weight="700"
          fill="#1e293b"
          >{{ pon(valor(i)) }}</text
        >
      </g>
    </Tablero>
    <p class="nota">Toca el escalón de la unidad a la que quieres pasar.</p>
    <template #principal>
      <p class="cifra cambio">{{ pon(E.n) }} {{ u(E.de) }} = {{ pon(valor(E.a)) }} {{ u(E.a) }}</p>
      <p v-if="pasos">
        {{ pasos > 0 ? 'Bajas' : 'Subes' }} {{ Math.abs(pasos) }} {{ Math.abs(pasos) === 1 ? 'escalón' : 'escalones' }}:
        {{ pasos > 0 ? 'se multiplica por' : 'se divide entre' }} {{ pon(10 ** Math.abs(pasos)) }}.
      </p>
      <p v-else>Es la misma unidad.</p>
      <template v-if="cosa"
        ><h2 class="como">¿Cuánto es eso?</h2>
        <p>{{ veces }}</p></template
      >
      <Datos :filas="[[u(E.de), largo(E.de)], ...(pasos ? [[u(E.a), largo(E.a)]] : [])]" />
    </template>
    <template #mas>
      <h2>Los nombres te ayudan</h2>
      <p>
        «Kilo» quiere decir mil, «centi» es una centésima y «mili», una milésima. Sirve igual para metros, gramos y
        litros.
      </p>
      <h2>¿Peso o masa?</h2>
      <p>En la calle decimos que algo pesa un kilo. En ciencias, los gramos y los kilos miden la masa.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.entrada {
  margin: 0 0 10px;
}
.cambio {
  font-size: 1.5rem;
}
.como {
  margin-top: 18px;
}
.escalon:focus-visible {
  outline: 3px solid var(--p-primary-color);
}
:deep(.lienzo) {
  max-height: calc(100vh - 340px);
}
</style>
