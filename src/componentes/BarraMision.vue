<script setup>
/* La misión de ahora, fija abajo en las pantallas estrechas, para verla mientras se mueve el dibujo.
   Al tocar «Misión 1 de 6» salen los números, para ir a otra. `m` sale de useMisiones(). */
import { ref } from 'vue';
import Button from 'primevue/button';
import NumerosMision from './NumerosMision.vue';

const { m } = defineProps({ m: { type: Object, required: true } });
const abierta = ref(false);

/* La pista se quita volviendo a tocar su botón */
function pista() {
  if (m.aviso?.tipo === 'info') m.aviso = null;
  else m.pista();
}
</script>

<template>
  <section class="barra-mision" :class="{ bien: m.lograda }" aria-label="Misiones">
    <div class="arriba">
      <button type="button" class="cual" :aria-expanded="abierta" @click="abierta = !abierta">
        Misión {{ m.actual + 1 }} de {{ m.lista.length
        }}<span class="pi" :class="abierta ? 'pi-angle-down' : 'pi-angle-up'" aria-hidden="true"></span>
      </button>
      <Button v-if="m.lograda" :label="m.todas ? 'Repetir las misiones' : 'Siguiente misión'" @click="m.siguiente" />
      <Button v-else label="Pista" severity="secondary" :aria-pressed="m.aviso?.tipo === 'info'" @click="pista" />
    </div>
    <NumerosMision v-if="abierta" :m="m" @elige="abierta = false" />
    <p v-if="!m.lograda" class="reto">{{ m.mision.texto }}</p>
    <div role="status">
      <p v-if="m.aviso" :class="m.aviso.tipo"><strong v-if="m.lograda">¡Conseguido!</strong> {{ m.aviso.texto }}</p>
    </div>
  </section>
</template>

<style scoped>
.barra-mision {
  position: fixed;
  inset: auto 0 0;
  z-index: 10;
  max-height: 60vh;
  overflow-y: auto;
  padding: 4px max(var(--lado, 28px), calc(50vw - 430px)) calc(10px + env(safe-area-inset-bottom));
  background: #fff;
  border-top: 3px solid var(--p-primary-color);
}
.barra-mision.bien {
  background: #f0fdf4;
  border-color: #15803d;
}
.arriba {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.cual {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--p-primary-color);
  background: none;
  border: 0;
  cursor: pointer;
}
.bien .cual {
  color: #15803d;
}
.barra-mision ol {
  margin: 4px 0 8px;
}
.reto {
  font-size: 1.1rem;
  line-height: 1.35;
}
.info,
.warn {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--p-surface-200);
  color: var(--p-surface-600);
}
.warn {
  color: #b91c1c;
}
@media (max-width: 640px) {
  .barra-mision {
    --lado: 16px;
  }
}
</style>
