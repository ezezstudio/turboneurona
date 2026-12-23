<script setup>
/* Dibujo SVG con coordenadas propias (ancho × alto) y piezas que se arrastran.
   toca(x, y) devuelve qué pieza hay ahí, o null; mueve(pieza, x, y) la mueve.
   recorta: no deja que el dibujo se salga de sus límites.
   @pulsa(x, y) al tocar sin arrastrar. */
import { onBeforeUnmount, onMounted, ref, useId } from 'vue';
const props = defineProps({
  ancho: Number,
  alto: Number,
  etiqueta: String,
  toca: Function,
  mueve: Function,
  recorta: Boolean,
});
const emit = defineEmits(['pulsa', 'suelta']);
const svg = ref(),
  borde = useId();
let pieza = null,
  movido = false;

function punto(ev) {
  const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.value.getScreenCTM().inverse());
  return [p.x, p.y];
}
const hay = ev => props.toca?.(...punto(ev)) ?? null;
function baja(ev) {
  if (ev.button) return;
  movido = false;
  pieza = hay(ev);
  if (pieza !== null) svg.value.setPointerCapture(ev.pointerId);
}
function mueve(ev) {
  if (pieza === null) {
    if (props.toca) svg.value.style.cursor = hay(ev) === null ? '' : 'grab';
    return;
  }
  movido = true;
  props.mueve?.(pieza, ...punto(ev));
}
function sube() {
  if (pieza !== null) emit('suelta', pieza);
  pieza = null;
}
/* En el móvil, la página solo deja de desplazarse si se agarra una pieza */
const frena = ev => {
  if (ev.touches.length === 1 && hay(ev.touches[0]) !== null) ev.preventDefault();
};
onMounted(() => svg.value.addEventListener('touchstart', frena, { passive: false }));
onBeforeUnmount(() => svg.value.removeEventListener('touchstart', frena));
</script>

<template>
  <svg
    ref="svg"
    class="lienzo"
    :class="{ grande: ancho >= 850 }"
    :viewBox="`0 0 ${ancho} ${alto}`"
    role="group"
    :aria-label="etiqueta"
    @pointerdown="baja"
    @pointermove="mueve"
    @pointerup="sube"
    @pointercancel="sube"
    @click="
      ev => {
        if (!movido) emit('pulsa', ...punto(ev));
      }
    "
  >
    <template v-if="recorta">
      <clipPath :id="borde"><rect :width="ancho" :height="alto" rx="6" /></clipPath>
      <g :clip-path="`url(#${borde})`"><slot /></g>
    </template>
    <slot v-else />
  </svg>
</template>
