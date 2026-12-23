<script setup>
/* Retos que se resuelven usando el propio simulador.
   lista = [{ texto, pista, logro, prueba(estado) -> bool }]
   Opcionales: alInstante (no espera a que todo esté quieto) y deTocar (avisa si
   se toca lo que no es). Quien decide cuándo comprobar es Simulador.vue. */
import { computed, ref } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';

const props = defineProps({ lista: { type: Array, required: true } });
const actual = ref(0);
const hechas = ref(new Set());
const lograda = ref(false);
const aviso = ref(null);
const mision = computed(() => props.lista[actual.value]);
const todas = computed(() => hechas.value.size === props.lista.length);

function ir(i) {
  actual.value = i;
  lograda.value = false;
  aviso.value = null;
}
function siguiente() {
  if (todas.value) hechas.value = new Set();
  ir(props.lista.findIndex((_, i) => !hechas.value.has(i)));
}
function comprueba(estado) {
  if (lograda.value || !mision.value.prueba(estado)) return false;
  lograda.value = true;
  hechas.value = new Set(hechas.value).add(actual.value);
  aviso.value = {
    tipo: 'success',
    texto: '¡Conseguido! ' + mision.value.logro + (todas.value ? ' Has completado todas las misiones.' : ''),
  };
  return true;
}
function corrige(texto) {
  if (!lograda.value) aviso.value = { tipo: 'warn', texto };
}
defineExpose({ comprueba, corrige, mision });
</script>

<template>
  <div class="misiones">
    <ol>
      <li v-for="(m, i) in lista" :key="i">
        <Button
          :label="hechas.has(i) ? undefined : String(i + 1)"
          :icon="hechas.has(i) ? 'pi pi-check' : undefined"
          rounded
          :outlined="i !== actual"
          :severity="hechas.has(i) ? 'success' : i === actual ? undefined : 'secondary'"
          :aria-label="`Misión ${i + 1}${hechas.has(i) ? ', conseguida' : ''}`"
          :aria-current="i === actual ? 'step' : undefined"
          @click="ir(i)"
        />
      </li>
    </ol>
    <p class="texto">{{ mision.texto }}</p>
    <div role="status">
      <Message v-if="aviso" :severity="aviso.tipo">{{ aviso.texto }}</Message>
    </div>
    <Button v-if="lograda" :label="todas ? 'Repetir las misiones' : 'Siguiente misión'" @click="siguiente" />
    <Button v-else label="Dame una pista" severity="secondary" @click="aviso = { tipo: 'info', texto: mision.pista }" />
  </div>
</template>

<style scoped>
.misiones {
  display: grid;
  gap: 16px;
  justify-items: start;
}
ol {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
ol :deep(.p-button) {
  width: 44px;
  height: 44px;
  padding: 0;
}
.texto {
  font-size: 1.25rem;
  line-height: 1.45;
}
</style>
