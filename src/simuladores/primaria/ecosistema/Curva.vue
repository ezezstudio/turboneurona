<script setup>
/* Gráfica pequeña de una población a lo largo del tiempo. */
import { computed, ref } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { useAncho } from '../../../motor/usos.js';
const props = defineProps({ nombre: String, clave: String, color: String, historia: Array });
const caja = ref(),
  ancho = useAncho(caja, 300),
  encima = ref(null);
const H = 74,
  VENTANA = 120;
const tope = computed(() => Math.max(10, ...props.historia.map(p => p[props.clave])) * 1.1);
const inicio = computed(() => Math.max(0, props.historia.at(-1).mes - VENTANA));
const X = m => ((m - inicio.value) / VENTANA) * (ancho.value - 8) + 2;
const Y = v => H - 2 - (v / tope.value) * (H - 10);
const linea = computed(() =>
  props.historia.map((p, i) => `${i ? 'L' : 'M'}${X(p.mes).toFixed(1)} ${Y(p[props.clave]).toFixed(1)}`).join(''),
);
const ahora = computed(() => props.historia.at(-1));
function mira(ev) {
  const m = ((ev.offsetX - 2) / (ancho.value - 8)) * VENTANA + inicio.value;
  encima.value = props.historia.reduce((a, b) => (Math.abs(b.mes - m) < Math.abs(a.mes - m) ? b : a));
}
const punto = computed(() => encima.value || ahora.value);
</script>

<template>
  <figure>
    <figcaption>
      <strong>{{ nombre }}</strong><span
        >{{ encima ? `año ${numero(encima.mes / 12, 1)}: ` : '' }}{{ numero(Math.round(punto[clave])) }}</span
      >
    </figcaption>
    <div ref="caja">
      <svg
        :height="H"
        width="100%"
        role="img"
        :aria-label="`${nombre} en los últimos 10 años`"
        @pointermove="mira"
        @pointerleave="encima = null"
      >
        <path :d="`M0 ${H - 1}H${ancho}`" stroke="#cbd5e1" />
        <path :d="linea" fill="none" :stroke="color" stroke-width="2" stroke-linejoin="round" />
        <path v-if="encima" :d="`M${X(punto.mes)} 0V${H}`" stroke="#94a3b8" />
        <circle :cx="X(punto.mes)" :cy="Y(punto[clave])" r="4.5" :fill="color" stroke="#fff" stroke-width="2" />
      </svg>
    </div>
  </figure>
</template>

<style scoped>
figure {
  margin: 0 0 16px;
}
figcaption {
  display: flex;
  justify-content: space-between;
  margin-bottom: 2px;
}
span {
  font-variant-numeric: tabular-nums;
}
svg {
  display: block;
  overflow: visible;
}
</style>
