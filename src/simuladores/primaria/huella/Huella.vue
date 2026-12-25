<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { PREGUNTAS, agua, co2, suma } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  r: { cole: 'coche', comida: 'pollo', lavado: 'larga', casa: 'manga', sobras: 'tirar', dientes: 'abre' },
  cambios: 0,
});
const C = computed(() => co2(E.r)),
  A = computed(() => agua(E.r)),
  tc = computed(() => suma(C.value)),
  ta = computed(() => suma(A.value));
function pon(id, v) {
  if (E.r[id] !== v) {
    E.r[id] = v;
    E.cambios++;
  }
}
</script>

<template>
  <Simulador
    titulo="Tu huella ecológica"
    pestana="El resultado"
    :misiones="MISIONES"
    :estado="() => ({ r: { ...E.r }, cambios: E.cambios, co2: tc, agua: ta })"
  >
    <div class="preguntas">
      <div v-for="p in PREGUNTAS" :key="p.id">
        <strong>{{ p.nombre }}</strong><Opciones
          :model-value="E.r[p.id]"
          :opciones="p.op.map(([id, nombre]) => ({ id, nombre }))"
          :etiqueta="p.nombre"
          @update:model-value="v => pon(p.id, v)"
        />
      </div>
    </div>
    <h2 class="sub">Dióxido de carbono de un día</h2>
    <dl class="barras">
      <template v-for="q in C.filter(q => q.id !== 'dientes')" :key="q.id"
        ><dt>{{ q.nombre }}</dt>
        <dd><span :style="{ width: `${(q.v / 3.5) * 78}%` }"></span>{{ numero(q.v, 1) }} kg</dd></template
      >
    </dl>
    <template #principal
      ><p>Cada día</p>
      <p class="cifra">{{ numero(tc, 1) }} kg de CO₂</p>
      <p class="cifra agua">{{ numero(ta) }} litros de agua</p>
      <Datos
        :filas="[
          ['En un año serían', `${numero(Math.round((tc * 365) / 10) * 10)} kg de CO₂`],
          ['Un árbol tarda en absorber lo de hoy', `unos ${numero(Math.round((tc / 20) * 365))} días`],
          ['Cubos de agua de 10 litros', numero(ta / 10, 0)],
        ]"
    /></template>
    <template #mas
      ><h2>Qué es la huella ecológica</h2>
      <p>
        Es lo que nuestra forma de vivir le pide al planeta: energía, agua, terreno y materiales, y los residuos que
        deja.
      </p>
      <h2>El agua que no se ve</h2>
      <p>Aquí solo contamos la que sale por las tuberías. Para fabricar ropa o cultivar comida se usa muchísima más.</p>
      <h2>No todo depende de ti</h2>
      <p>Los gobiernos y las empresas tienen que hacer la mayor parte. Pero lo que haces en casa también cuenta.</p>
      <p class="nota">
        Las cantidades son estimaciones redondeadas para comparar. Se cuenta que un árbol absorbe unos 20 kg de CO₂ al
        año.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.preguntas {
  display: grid;
  gap: 12px;
}
.preguntas > div {
  display: grid;
  grid-template-columns: 230px 1fr;
  align-items: center;
  gap: 4px 16px;
}
.sub {
  margin: 22px 0 8px;
}
.barras {
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 6px 16px;
}
.barras dd {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-weight: 700;
  border-left: 2px solid var(--p-surface-300);
  min-height: 26px;
}
.barras span {
  height: 18px;
  background: #0f766e;
  border-radius: 0 4px 4px 0;
  transition: width 0.3s;
}
.agua {
  color: #1d4ed8;
  margin-bottom: 14px;
}
@media (max-width: 640px) {
  .preguntas > div,
  .barras {
    grid-template-columns: 1fr;
  }
}
</style>
