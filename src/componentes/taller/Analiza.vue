<script setup>
/* Un texto por partes: se elige una etiqueta y se toca la parte a la que le toca. */
import { computed, ref } from 'vue';
import Message from 'primevue/message';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const etiquetas = reto.etiquetas.map(([id, nombre]) => ({ id, nombre })),
  COLOR = ['#fde68a', '#bae6fd', '#bbf7d0', '#ddd6fe', '#fecdd3', '#fed7aa', '#a5f3fc', '#e2e8f0'];
const n = ref(0),
  cual = ref(etiquetas[0].id),
  hechas = ref([]),
  aviso = ref(null);
const trozos = computed(() => reto.textos[n.value]),
  completa = computed(() => trozos.value.every((t, i) => t[1] === null || hechas.value.includes(i)));
const nombre = id => etiquetas.find(e => e.id === id).nombre,
  color = id => COLOR[etiquetas.findIndex(e => e.id === id)];
function toca(i) {
  const [t, e, porque] = trozos.value[i];
  if (hechas.value.includes(i)) return;
  if (e === cual.value) {
    hechas.value = [...hechas.value, i];
    aviso.value = { tipo: 'success', texto: `«${t}»: ${nombre(e).toLowerCase()}. ${porque ?? ''}` };
    if (completa.value && n.value === reto.textos.length - 1) emit('hecho');
  } else {
    aviso.value = {
      tipo: 'warn',
      texto: `«${t}» no es ${nombre(cual.value).toLowerCase()}. ${reto.falla ?? 'Vuelve a mirar los datos.'}`,
    };
    emit('fallo');
  }
}
function sigue() {
  n.value++;
  hechas.value = [];
  aviso.value = null;
}
</script>

<template>
  <Opciones v-model="cual" :opciones="etiquetas" etiqueta="Etiqueta" />
  <p class="nota cuantas">{{ n + 1 }} de {{ reto.textos.length }}</p>
  <div class="texto">
    <template v-for="([t, e], i) in trozos" :key="`${n}-${i}`"
      ><span v-if="e === null" class="suelto">{{ t }}</span
      ><button v-else type="button" :style="hechas.includes(i) ? { background: color(e) } : undefined" @click="toca(i)">
        {{ t }}<small>{{ hechas.includes(i) ? nombre(e) : ' ' }}</small>
      </button></template
    >
  </div>
  <div class="aviso" role="status">
    <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
  </div>
  <Button v-if="completa && n < reto.textos.length - 1" label="Siguiente" icon="pi pi-arrow-right" @click="sigue" />
</template>

<style scoped>
.cuantas {
  margin-top: 14px;
}
.texto {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
  margin-top: 8px;
  padding: 18px;
  font-size: 1.25rem;
  background: #fffdf6;
  border: 2px solid var(--p-surface-200);
  border-radius: 6px;
}
button {
  min-height: 44px;
  padding: 6px 10px 4px;
  font-size: inherit;
  color: inherit;
  background: #fff;
  border: 2px solid var(--p-surface-300);
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  border-color: var(--p-primary-color);
}
small {
  display: block;
  min-height: 1.4em;
  font-size: 0.95rem;
  font-weight: 700;
}
.suelto {
  padding: 8px 2px;
}
@media (max-width: 640px) {
  .texto {
    padding: 12px;
    font-size: 1.1rem;
  }
}
</style>
