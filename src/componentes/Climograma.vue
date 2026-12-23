<script setup>
/* Climograma escolar: barras de lluvia y línea de temperatura. La escala de la lluvia
   es el doble que la de la temperatura (P = 2T), como en los libros de texto. */
import { computed } from 'vue';
const props = defineProps({ t: Array, p: Array, titulo: String, tope: { type: Number, default: 180 }, marca: Number });
const X = i => 74 + i * 34,
  Y = v => 262 - (v * 230) / props.tope;
const lineas = computed(() =>
  Array.from({ length: props.tope / 20 + 1 }, (_, i) => i * 20).filter(v => v % 40 === 0 || v === 20),
);
defineExpose({ X, Y });
</script>

<template>
  <svg viewBox="0 0 540 300" class="climograma" role="img" :aria-label="titulo">
    <g v-for="v in lineas" :key="v">
      <path :d="`M56 ${Y(v)}H466`" :stroke="v ? '#e2e8f0' : '#64748b'" stroke-width="1.5" />
      <text x="50" :y="Y(v) + 5" text-anchor="end" fill="#1d4ed8">{{ v }}</text>
      <text x="472" :y="Y(v) + 5" fill="#b91c1c">{{ v / 2 }}</text>
    </g>
    <text x="4" y="18" fill="#1d4ed8" font-weight="700">Lluvia (mm)</text>
    <text x="536" y="18" text-anchor="end" fill="#b91c1c" font-weight="700">Temp. (°C)</text>
    <rect v-if="marca !== undefined" :x="X(marca) - 17" y="28" width="34" height="250" fill="#fef3c7" />
    <rect
      v-for="(v, i) in p"
      :key="i"
      :x="X(i) - 12"
      :y="Y(v)"
      width="24"
      :height="Math.max(0, Y(0) - Y(v))"
      fill="#3b82f6"
    />
    <path
      v-if="t"
      :d="'M' + t.map((v, i) => `${X(i)} ${Y(v * 2)}`).join('L')"
      fill="none"
      stroke="#dc2626"
      stroke-width="4"
      stroke-linejoin="round"
    />
    <circle v-for="(v, i) in t || []" :key="'t' + i" :cx="X(i)" :cy="Y(v * 2)" r="4.5" fill="#dc2626" />
    <text v-for="(m, i) in 'EFMAMJJASOND'" :key="'m' + i" :x="X(i)" y="286" text-anchor="middle" fill="#334155">
      {{ m }}
    </text>
    <slot :X="X" :Y="Y" />
  </svg>
</template>

<style scoped>
.climograma {
  display: block;
  width: 100%;
}
text {
  font-size: 15px;
}
</style>
