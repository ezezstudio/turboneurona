<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { PALABRAS, regla, TIPOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 0, paso: 0, fallo: '', limpia: true, hechas: [], racha: 0 });
const w = computed(() => PALABRAS[E.id]);
function elige(id) {
  Object.assign(E, { id, paso: 0, fallo: '', limpia: true });
}
function mal(t) {
  E.fallo = t;
  E.limpia = false;
  E.racha = 0;
}
function silaba(i) {
  if (E.paso) return;
  if (i === w.value.t) {
    E.paso = 1;
    E.fallo = '';
  } else mal(`Prueba a decirla con fuerza en «${w.value.sil[i]}». No suena bien, ¿verdad?`);
}
function tipo(id) {
  if (id === w.value.tipo) {
    E.paso = 2;
    E.fallo = '';
  } else mal('Cuenta desde el final: última, penúltima, antepenúltima.');
}
function tilde(si) {
  if (si === w.value.tilde) {
    E.paso = 3;
    E.fallo = '';
    if (!E.hechas.includes(E.id)) E.hechas.push(E.id);
    if (E.limpia) E.racha++;
  } else mal(`Fíjate en la última letra: «${w.value.sin.at(-1)}».`);
}
function otra() {
  const q = PALABRAS.filter(p => !E.hechas.includes(p.id));
  elige((q.length ? q : PALABRAS)[Math.floor(Math.random() * (q.length || PALABRAS.length))].id);
}
</script>

<template>
  <Simulador
    titulo="Laboratorio de tildes"
    pestana="Las reglas"
    :misiones="MISIONES"
    :estado="() => ({ hechas: E.hechas.map(i => PALABRAS[i]), racha: E.racha })"
  >
    <Opciones
      :model-value="E.id"
      :opciones="
        PALABRAS.map(p => ({
          id: p.id,
          nombre: E.hechas.includes(p.id) ? p.palabra : p.sin,
          hecho: E.hechas.includes(p.id),
        }))
      "
      etiqueta="Palabra"
      @update:model-value="elige"
    />
    <div class="silabas" role="group" aria-label="Sílabas">
      <button
        v-for="(s, i) in w.sil"
        :key="i"
        type="button"
        :class="{ fuerte: E.paso && i === w.t }"
        :disabled="!!E.paso"
        @click="silaba(i)"
      >
        {{ s }}
      </button>
    </div>
    <div class="paso">
      <template v-if="E.paso === 0"
        ><p><strong>1.</strong> ¿Qué sílaba suena más fuerte? Tócala.</p></template
      >
      <template v-else-if="E.paso === 1"
        ><p><strong>2.</strong> ¿Qué tipo de palabra es?</p>
        <div class="fila">
          <Button v-for="t in TIPOS" :key="t.id" :label="t.nombre" severity="secondary" @click="tipo(t.id)" /></div
      ></template>
      <template v-else-if="E.paso === 2"
        ><p><strong>3.</strong> Termina en «{{ w.sin.at(-1) }}». ¿Lleva tilde?</p>
        <div class="fila">
          <Button label="Lleva tilde" severity="secondary" @click="tilde(true)" /><Button
            label="No lleva"
            severity="secondary"
            @click="tilde(false)"
          /></div
      ></template>
      <template v-else
        ><p class="final">{{ w.palabra }}</p>
        <p>{{ regla(w) }}</p>
        <div class="fila"><Button label="Otra palabra" icon="pi pi-refresh" @click="otra" /></div
      ></template>
      <div role="status">
        <Message v-if="E.fallo" severity="warn">{{ E.fallo }}</Message>
      </div>
    </div>
    <template #principal>
      <dl>
        <dt>Agudas</dt>
        <dd>La fuerte es la última sílaba. Llevan tilde si acaban en vocal, n o s.</dd>
        <dt>Llanas</dt>
        <dd>La fuerte es la penúltima. Llevan tilde si no acaban en vocal, n o s.</dd>
        <dt>Esdrújulas</dt>
        <dd>La fuerte es la antepenúltima. Llevan tilde siempre.</dd>
      </dl>
      <Datos
        :filas="[
          ['Palabras resueltas', `${E.hechas.length} de ${PALABRAS.length}`],
          ['Seguidas sin fallos', E.racha],
        ]"
      />
    </template>
    <template #mas
      ><h2>Mayúsculas</h2>
      <p>También llevan tilde: Álvaro, África, CAMIÓN.</p></template
    >
  </Simulador>
</template>

<style scoped>
.silabas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 26px 0 18px;
}
.silabas button {
  min-width: 100px;
  padding: 18px 22px;
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--p-surface-900);
  background: #fff;
  border: 3px solid #a16207;
  border-radius: 6px;
  cursor: pointer;
}
.silabas button:disabled {
  cursor: default;
  border-color: var(--p-surface-300);
}
.silabas button.fuerte {
  background: #fde047;
  border-color: #a16207;
}
.paso {
  display: grid;
  gap: 14px;
  min-height: 190px;
  align-content: start;
  font-size: 1.1rem;
}
.final {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
}
dl {
  margin: 0;
}
dt {
  font-weight: 700;
}
dd {
  margin: 0 0 14px;
}
@media (max-width: 640px) {
  .silabas button {
    min-width: 70px;
    padding: 12px 14px;
    font-size: 1.5rem;
  }
}
</style>
