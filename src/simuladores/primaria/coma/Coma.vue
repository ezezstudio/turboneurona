<script setup>
import { computed, reactive, watch } from 'vue';
import Message from 'primevue/message';
import { CASOS, escribe, lee } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ k: 0, comas: [], vistas: [] });
const caso = computed(() => CASOS[E.k]),
  lectura = computed(() => lee(caso.value, E.comas)),
  vista = l => E.vistas.includes(`${caso.value.id}|${l.c}`);
function abre(k) {
  E.k = k;
  E.comas = [];
}
function toca(i) {
  E.comas = E.comas.includes(i) ? E.comas.filter(q => q !== i) : [...E.comas, i];
}
watch(
  lectura,
  l => {
    if (!l) return;
    const k = `${caso.value.id}|${l.c}`;
    if (!E.vistas.includes(k)) E.vistas.push(k);
  },
  { immediate: true },
);
</script>

<template>
  <Simulador
    titulo="La coma que lo cambia todo"
    pestana="Sentidos"
    :misiones="MISIONES"
    :estado="() => ({ vistas: E.vistas.slice() })"
  >
    <Opciones
      :model-value="E.k"
      :opciones="
        CASOS.map((c, id) => ({
          id,
          nombre: `Frase ${id + 1}`,
          hecho: c.lecturas.every(l => E.vistas.includes(`${c.id}|${l.c}`)),
        }))
      "
      etiqueta="Frase"
      @update:model-value="abre"
    />
    <div class="frase">
      <template v-for="(p, i) in caso.palabras" :key="i"
        ><span>{{ p }}</span
        ><button
          v-if="i < caso.palabras.length - 1"
          type="button"
          :class="{ puesta: E.comas.includes(i + 1) }"
          :aria-pressed="E.comas.includes(i + 1)"
          :aria-label="`Coma después de ${p}`"
          @click="toca(i + 1)"
        >
          {{ E.comas.includes(i + 1) ? ',' : '' }}</button
        ><span v-else class="punto">{{ caso.fin }}</span></template
      >
    </div>
    <p class="nota">Toca los huecos entre las palabras para poner o quitar una coma.</p>
    <div role="status" class="dice">
      <p class="escrita">«{{ escribe(caso, E.comas) }}»</p>
      <Message v-if="lectura" severity="info"><strong>Quiere decir:</strong> {{ lectura.dice }}</Message
      ><Message v-else severity="warn">{{
        E.comas.length
          ? 'Esa coma no va ahí: separa palabras que tienen que ir juntas.'
          : 'Sin comas no se entiende bien. Prueba a poner alguna.'
      }}</Message>
    </div>
    <template #principal>
      <h2 class="lema">Lo que puede decir</h2>
      <ul>
        <li v-for="l in caso.lecturas" :key="l.c">{{ vista(l) ? l.dice : 'Te falta descubrir otro sentido.' }}</li>
      </ul>
      <template v-if="caso.lecturas.every(vista)"
        ><h2>La regla</h2>
        <p>{{ caso.regla }}</p></template
      >
      <Datos
        :filas="[
          ['Sentidos descubiertos', `${E.vistas.length} de ${CASOS.reduce((a, c) => a + c.lecturas.length, 0)}`],
        ]"
      />
    </template>
    <template #mas
      ><h2>Dónde no va nunca</h2>
      <p>
        Entre el sujeto y el verbo. «Mi hermana, juega al baloncesto» está mal escrito, aunque al hablar hagas una
        pausa.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.frase {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 4px;
  margin: 22px 0 10px;
  padding: 26px 22px;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  background: #fef7f5;
  border-radius: 6px;
}
.frase button {
  width: 44px;
  height: 54px;
  padding: 0;
  font-size: 2.5rem;
  line-height: 0.6;
  font-weight: 700;
  color: #dc2626;
  background: #fff;
  border: 2px dashed #e0b4ab;
  border-radius: 6px;
  cursor: pointer;
}
.frase button.puesta {
  border: 2px solid #dc2626;
}
.punto {
  margin-left: -4px;
}
.dice {
  min-height: 130px;
  margin-top: 18px;
  display: grid;
  gap: 12px;
  align-content: start;
}
.escrita {
  font-size: 1.25rem;
}
ul {
  padding-left: 20px;
  margin: 0 0 18px;
}
li {
  margin-bottom: 8px;
}
@media (max-width: 640px) {
  .frase {
    font-size: 1.5rem;
    padding: 16px 12px;
  }
  .frase button {
    width: 40px;
    height: 44px;
  }
}
</style>
