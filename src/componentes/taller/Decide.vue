<script setup>
/* Una situación por pasos: cada decisión mueve los medidores, que van de 0 a 100. */
import { computed, reactive, ref } from 'vue';
import Message from 'primevue/message';
import { limita } from '../../motor/usos.js';
const { reto } = defineProps({ reto: Object });
const emit = defineEmits(['hecho', 'fallo']);
const m = reactive(Object.fromEntries(reto.medidores.map(([id, , v]) => [id, v])));
const n = ref(0),
  pasa = ref(null),
  paso = computed(() => reto.pasos[n.value]),
  logrado = computed(() => !paso.value && reto.meta(m));
function elige([, efectos, texto]) {
  const antes = { ...m };
  for (const [id, d] of Object.entries(efectos)) m[id] = limita(m[id] + d, 0, 100);
  pasa.value = { texto, antes };
}
function sigue() {
  n.value++;
  pasa.value = null;
  if (!paso.value) emit(reto.meta(m) ? 'hecho' : 'fallo');
}
</script>

<template>
  <ul class="medidores">
    <li v-for="[id, nombre] in reto.medidores" :key="id">
      <span>{{ nombre }}</span>
      <div class="barra" role="meter" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="m[id]" :aria-label="nombre">
        <i :style="{ width: `${m[id]}%` }"></i>
      </div>
      <b
        >{{ m[id]
        }}<small v-if="pasa && m[id] !== pasa.antes[id]">
          ({{ m[id] > pasa.antes[id] ? '+' : '−' }}{{ Math.abs(m[id] - pasa.antes[id]) }})</small
        ></b
      >
    </li>
  </ul>
  <template v-if="paso"
    ><p class="nota">{{ n + 1 }} de {{ reto.pasos.length }}</p>
    <p class="caso">{{ paso.texto }}</p>
    <div v-if="!pasa" class="ops">
      <Button v-for="o in paso.ops" :key="o[0]" :label="o[0]" severity="secondary" @click="elige(o)" />
    </div>
    <div v-else role="status">
      <Message severity="info">{{ pasa.texto }}</Message><Button
        class="otro"
        label="Seguir"
        icon="pi pi-arrow-right"
        @click="sigue"
      /></div
  ></template>
  <div v-else role="status">
    <Message :severity="logrado ? 'success' : 'warn'"
      >{{ reto.fin(m) }}{{ logrado ? '' : ' Empieza de nuevo y prueba otras decisiones.' }}</Message
    >
  </div>
</template>

<style scoped>
.medidores {
  list-style: none;
  padding: 0;
  margin-bottom: 18px;
  display: grid;
  gap: 8px;
  max-width: 640px;
}
.medidores li {
  display: grid;
  grid-template-columns: 150px 1fr 84px;
  align-items: center;
  gap: 12px;
}
.barra {
  height: 18px;
  background: var(--p-surface-100);
  border-radius: 4px;
  overflow: hidden;
}
.barra i {
  display: block;
  height: 100%;
  background: var(--p-primary-color);
  transition: width 0.4s;
}
b {
  font-variant-numeric: tabular-nums;
}
small {
  font-size: 0.95rem;
  font-weight: 400;
}
.caso {
  max-width: 66ch;
  margin: 4px 0 14px;
  font-size: 1.25rem;
}
.ops {
  display: grid;
  gap: 8px;
  justify-items: start;
}
.ops :deep(.p-button) {
  text-align: left;
}
@media (max-width: 640px) {
  .medidores li {
    grid-template-columns: 104px 1fr 70px;
    gap: 8px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .barra i {
    transition: none;
  }
}
</style>
