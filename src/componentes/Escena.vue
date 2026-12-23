<script setup>
/* Canvas que se vuelve a pintar solo cuando cambia algo de lo que lee `pinta`.
   pinta(ctx, ancho, alto)
   agarra = { toca(x, y, w, h) -> bool, mueve(x, y, dx, dy, w, h) } para arrastrar cosas
   @pulsa(x, y, w, h) al hacer clic */
import { onBeforeUnmount, onMounted, ref, watchEffect } from 'vue';
import { arrastre, lienzo } from '../motor/lienzo.js';

const props = defineProps({
  pinta: { type: Function, required: true },
  etiqueta: String,
  agarra: Object,
  alto: { type: String, default: '330px' },
});
const emit = defineEmits(['pulsa']);
const canvas = ref(),
  medida = ref(0);
let L;

onMounted(() => {
  const avisa = () => {
    medida.value++;
  };
  L = lienzo(canvas.value, avisa);
  document.fonts.ready.then(avisa);
  if (props.agarra) {
    arrastre(canvas.value, {
      toca: (x, y) => props.agarra.toca(x, y, L.w, L.h),
      mueve: (x, y, dx, dy) => props.agarra.mueve(x, y, dx, dy, L.w, L.h),
    });
  }
  watchEffect(() => {
    if (medida.value >= 0 && L.w) props.pinta(L.ctx, L.w, L.h);
  });
});
onBeforeUnmount(() => L.suelta());

function pulsa(ev) {
  const r = canvas.value.getBoundingClientRect();
  emit('pulsa', ev.clientX - r.left, ev.clientY - r.top, L.w, L.h);
}
</script>

<template>
  <canvas
    ref="canvas"
    class="lamina"
    role="img"
    :aria-label="etiqueta"
    :style="{ height: alto }"
    @click="pulsa"
  ></canvas>
</template>
