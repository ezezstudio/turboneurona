<script setup>
/* La pestaña «Misiones»: retos que se resuelven usando el propio simulador. `m` sale de useMisiones(). */
import Button from 'primevue/button';
import Message from 'primevue/message';
import NumerosMision from './NumerosMision.vue';

defineProps({ m: { type: Object, required: true } });
</script>

<template>
  <div class="misiones">
    <NumerosMision :m="m" />
    <p class="reto">{{ m.mision.texto }}</p>
    <div role="status">
      <Message v-if="m.aviso" :severity="m.aviso.tipo"
        >{{ m.lograda ? '¡Conseguido! ' : '' }}{{ m.aviso.texto }}</Message
      >
    </div>
    <Button v-if="m.lograda" :label="m.todas ? 'Repetir las misiones' : 'Siguiente misión'" @click="m.siguiente" />
    <Button v-else label="Dame una pista" severity="secondary" @click="m.pista" />
  </div>
</template>

<style scoped>
.misiones {
  display: grid;
  gap: 16px;
  justify-items: start;
}
.reto {
  font-size: 1.25rem;
  line-height: 1.45;
}
</style>
