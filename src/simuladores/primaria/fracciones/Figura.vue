<script setup>
/* Una fracción dibujada como pizza o como barra. Si pasa de 1, dibuja varias.
   `juntos` agrupa los trozos: con 3, el borde grueso marca cada 3. */
import { computed } from 'vue';

const props = defineProps({
  f: Object,
  tipo: String,
  color: { type: String, default: '#e2553d' },
  segundo: { type: Number, default: 0 },
  juntos: { type: Number, default: 1 },
  fija: Boolean,
});
const emit = defineEmits(['pon']);
const enteras = computed(() => Math.max(1, Math.ceil(props.f.n / props.f.d)));
const punto = (i, d, r = 96) => {
  const a = (i / d) * 2 * Math.PI - Math.PI / 2;
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
};
const trozo = (i, d) =>
  d === 1 ? 'M100 4a96 96 0 1 1-.01 0z' : `M100 100L${punto(i, d)}A96 96 0 ${d < 2 ? 1 : 0} 1 ${punto(i + 1, d)}Z`;
/* Los de la segunda fracción van con otro color, para ver de dónde sale cada uno */
const relleno = k => (k >= props.f.n ? '#fff' : k >= props.f.n - props.segundo ? '#2a78d6' : props.color);
const toca = k => {
  if (!props.fija) emit('pon', k + 1 === props.f.n ? k : k + 1);
};
</script>

<template>
  <div class="figuras" :class="tipo">
    <svg
      v-for="e in enteras"
      :key="e"
      :viewBox="tipo === 'pizza' ? '0 0 200 200' : '0 0 400 84'"
      role="img"
      :aria-label="`${f.n} de ${f.d}`"
    >
      <template v-if="tipo === 'pizza'">
        <circle cx="100" cy="100" r="99" fill="#d9a259" />
        <path
          v-for="i in f.d"
          :key="i"
          :d="trozo(i - 1, f.d)"
          :fill="relleno((e - 1) * f.d + i - 1)"
          :class="{ viva: !fija }"
          stroke="#7a4a1e"
          stroke-width="1.5"
          stroke-linejoin="round"
          @click="toca((e - 1) * f.d + i - 1)"
        />
        <template v-if="juntos > 1">
          <path
            v-for="i in f.d / juntos"
            :key="'g' + i"
            :d="`M100 100L${punto((i - 1) * juntos, f.d)}`"
            stroke="#3b2410"
            stroke-width="5"
            stroke-linecap="round"
          />
        </template>
      </template>
      <template v-else>
        <rect
          v-for="i in f.d"
          :key="i"
          :x="2 + ((i - 1) * 396) / f.d"
          y="2"
          :width="396 / f.d"
          height="80"
          :fill="relleno((e - 1) * f.d + i - 1)"
          :class="{ viva: !fija }"
          stroke="#7a4a1e"
          stroke-width="1.5"
          @click="toca((e - 1) * f.d + i - 1)"
        />
        <template v-if="juntos > 1">
          <path
            v-for="i in f.d / juntos + 1"
            :key="'g' + i"
            :d="`M${2 + ((i - 1) * juntos * 396) / f.d} 2v80`"
            stroke="#3b2410"
            stroke-width="4"
          />
        </template>
      </template>
    </svg>
  </div>
</template>

<style scoped>
.figuras {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
.pizza svg {
  width: min(100%, 290px);
}
.pizza svg:not(:only-child) {
  width: min(46%, 240px);
}
.barra svg {
  width: 100%;
}
.viva {
  cursor: pointer;
}
.viva:hover {
  filter: brightness(0.94);
}
</style>
