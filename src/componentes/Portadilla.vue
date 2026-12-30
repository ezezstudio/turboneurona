<script setup>
/* Imagen de la portada. El simulador se descarga y se dibuja cuando está a punto de verse.
   Los laboratorios enseñan su propia escena sin rótulos; los demás, el `dibujo` de su ficha. */
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import { cargaFicha } from '../simuladores/catalogo.js';
import { FUENTE, lienzo } from '../motor/lienzo.js';
import { estado } from '../motor/laboratorio.js';

const { ficha } = defineProps({ ficha: Object });
const hueco = ref();
const canvas = ref();
/* Si es un canvas, aparece cuando ya se puede pintar */
const conCanvas = ref(false);
/* { caja, svg } de un laboratorio */
const escena = shallowRef(null);
let L, vigia;

const escenaDe = lab => ({
  caja: lab.recorte ?? `0 0 960 ${lab.alto ?? 480}`,
  svg: lab.dibuja(estado(lab, { ...structuredClone(lab.inicio), ...lab.muestra })),
});
async function dibuja() {
  /* Si no se puede descargar, se queda el hueco gris: el enlace sigue funcionando */
  const todo = await cargaFicha(ficha.id).catch(() => null);
  if (!todo) return;
  if (!todo.dibujo) {
    escena.value = escenaDe(todo.lab);
    return;
  }
  /* Hay dibujos con letras: se espera a que esté la fuente */
  await document.fonts.load(`700 16px ${FUENTE}`).catch(() => {});
  conCanvas.value = true;
  await nextTick();
  if (!canvas.value) return;
  const pinta = () => {
    if (L?.w) todo.dibujo(L.ctx, L.w, L.h);
  };
  L = lienzo(canvas.value, pinta);
  pinta();
}
onMounted(() => {
  vigia = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      vigia.disconnect();
      dibuja();
    },
    { rootMargin: '400px' },
  );
  vigia.observe(hueco.value);
});
onBeforeUnmount(() => {
  vigia.disconnect();
  L?.suelta();
});
</script>

<template>
  <div ref="hueco" class="portadilla" aria-hidden="true">
    <svg v-if="escena" :viewBox="escena.caja" preserveAspectRatio="xMidYMid slice" v-html="escena.svg"></svg>
    <canvas v-else-if="conCanvas" ref="canvas"></canvas>
  </div>
</template>

<style scoped>
.portadilla {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: var(--p-surface-100);
  border-radius: 6px;
}
svg,
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
svg :deep(text) {
  display: none;
}
</style>
