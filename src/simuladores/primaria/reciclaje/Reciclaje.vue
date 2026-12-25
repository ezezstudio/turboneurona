<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { CAJAS, COSAS, TARDA } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'separa', nombre: 'Separar' },
  { id: 'tarda', nombre: 'Cuánto tarda' },
];
const E = reactive({ modo: 'separa', bien: 0, mal: 0, orden: [], error: '' });
const mezclados = [3, 0, 4, 1, 2].map(i => TARDA[i]),
  hecho = computed(() => E.orden.length === TARDA.length);
function toca(q) {
  if (E.orden.includes(q.n)) return;
  if (q.n === E.orden.length + 1) {
    E.orden.push(q.n);
    E.error = '';
  } else E.error = `Hay algo que desaparece antes que ${q.nombre.toLowerCase()}.`;
}
</script>

<template>
  <Simulador
    titulo="Reciclaje y residuos"
    pestana="Tu cuenta"
    :misiones="MISIONES"
    :estado="() => ({ bien: E.bien, mal: E.mal, orden: hecho })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué haces" /></template>
    <Clasifica
      v-show="E.modo === 'separa'"
      :cosas="COSAS"
      :cajas="CAJAS"
      @cambio="
        c => {
          E.bien = c.bien;
          E.mal = c.mal;
        }
      "
    />
    <div v-if="E.modo === 'tarda'" class="tarda">
      <p>Alguien tira esto en el campo. Tócalos en orden: primero el que antes desaparece.</p>
      <div class="fila">
        <Button
          v-for="q in mezclados"
          :key="q.n"
          :label="q.nombre"
          :severity="E.orden.includes(q.n) ? 'success' : 'secondary'"
          :disabled="E.orden.includes(q.n)"
          @click="toca(q)"
        />
      </div>
      <div role="status" class="aviso">
        <Message v-if="E.error" severity="warn">{{ E.error }}</Message>
      </div>
      <ol>
        <li v-for="q in TARDA" :key="q.n" :class="{ vacio: !E.orden.includes(q.n) }">
          <template v-if="E.orden.includes(q.n)"
            ><span class="tira" :style="{ width: `${q.n * 18}%` }"></span><strong>{{ q.nombre }}</strong
            ><span>{{ q.tiempo }}</span></template
          ><span v-else>{{ q.n }}.º</span>
        </li>
      </ol>
      <Button v-if="hecho" label="Repetir" icon="pi pi-undo" severity="secondary" @click="E.orden = []" />
    </div>
    <template #principal
      ><Datos
        :filas="[
          ['Bien colocados', `${E.bien} de ${COSAS.length}`],
          ['Fallos', E.mal],
        ]"
      />
      <h2 class="tres">Las tres erres</h2>
      <p><strong>Reducir:</strong> gastar menos cosas.</p>
      <p><strong>Reutilizar:</strong> usarlas más veces.</p>
      <p><strong>Reciclar:</strong> convertirlas en otras nuevas.</p>
      <p>Van en ese orden: el mejor residuo es el que no se produce.</p></template
    >
    <template #mas
      ><h2>Qué se hace con ello</h2>
      <p>
        Con las latas se fabrican latas nuevas. Con las botellas de plástico, tela para ropa. Con los restos de comida,
        abono para el campo.
      </p>
      <p class="nota">
        Los colores son los más habituales en España. En otros países cambian: mira los de tu ciudad. Lo que tarda cada
        cosa es una estimación: depende del sol, la humedad y el lugar.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.tarda {
  max-width: 760px;
}
ol {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
  margin-bottom: 16px;
}
li {
  position: relative;
  display: flex;
  justify-content: space-between;
  min-height: 52px;
  align-items: center;
  padding: 6px 14px;
  border-radius: 6px;
  background: var(--p-surface-50);
  overflow: hidden;
}
li > * {
  position: relative;
}
.tira {
  position: absolute;
  inset: 0 auto 0 0;
  background: #f3c98b;
}
.vacio {
  background: #fff;
  border: 2px dashed var(--p-surface-300);
}
.tres {
  margin-top: 22px;
}
</style>
