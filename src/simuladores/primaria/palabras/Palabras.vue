<script setup>
import { computed, reactive, watch } from 'vue';
import Message from 'primevue/message';
import { PALABRAS, PREFIJOS, RAICES, SUFIJOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ pre: 'nada', raiz: 'zapato', suf: 'nada', vistas: ['zapato'] });
const pre = computed(() => (E.pre === 'nada' ? '' : E.pre)),
  suf = computed(() => (E.suf === 'nada' ? '' : E.suf));
const r = computed(() => PALABRAS[`${pre.value}|${E.raiz}|${suf.value}`]);
const familia = computed(() =>
  Object.entries(PALABRAS)
    .filter(([k]) => k.split('|')[1] === E.raiz)
    .map(([, q]) => q.palabra),
);
const idea = (l, id) => l.find(q => q.id === id).idea;
watch(r, q => {
  if (q && !E.vistas.includes(q.palabra)) E.vistas.push(q.palabra);
});
</script>

<template>
  <Simulador
    titulo="Fábrica de palabras"
    pestana="La familia"
    :misiones="MISIONES"
    :estado="() => ({ pre, suf, palabra: r?.palabra, clase: r?.clase, vistas: E.vistas.length })"
  >
    <div class="piezas">
      <div v-if="pre" class="pieza pre">
        <span>{{ pre }}</span><small>{{ idea(PREFIJOS, E.pre) }}</small>
      </div>
      <div class="pieza raiz">
        <span>{{ E.raiz }}</span><small>raíz</small>
      </div>
      <div v-if="suf" class="pieza suf">
        <span>{{ suf }}</span><small>{{ idea(SUFIJOS, E.suf) }}</small>
      </div>
    </div>
    <div role="status" class="sale">
      <Message v-if="r" severity="success"
        ><strong class="grande">{{ r.palabra }}</strong> ({{ r.clase }}). {{ r.dice }}.</Message
      ><Message v-else severity="warn">Esa mezcla no es una palabra de uso normal. Cambia alguna pieza.</Message>
    </div>
    <h2>Prefijo</h2>
    <Opciones v-model="E.pre" :opciones="PREFIJOS" etiqueta="Prefijo" />
    <h2>Raíz</h2>
    <Opciones v-model="E.raiz" :opciones="RAICES" etiqueta="Raíz" />
    <h2>Sufijo</h2>
    <Opciones v-model="E.suf" :opciones="SUFIJOS" etiqueta="Sufijo" />
    <template #principal>
      <h2 class="lema">Familia de «{{ E.raiz }}»</h2>
      <ul>
        <li v-for="p in familia" :key="p" :class="{ falta: !E.vistas.includes(p) }">
          {{ E.vistas.includes(p) ? p : '…' }}
        </li>
      </ul>
      <Datos :filas="[['Palabras descubiertas', `${E.vistas.length} de ${Object.keys(PALABRAS).length}`]]" />
    </template>
    <template #mas
      ><h2>Las piezas cambian un poco</h2>
      <p>
        Al unir las piezas, a veces cambia una letra: feliz + dad da «felicidad», y zapato + ero pierde la o. También
        puede aparecer o desaparecer una tilde.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.piezas {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 104px;
  align-items: stretch;
}
.pieza {
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 12px 22px;
  color: #fff;
  border-radius: 6px;
}
.pieza span {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.3;
}
.pre {
  background: #7c3aed;
}
.raiz {
  background: #15803d;
}
.suf {
  background: #c2410c;
}
.sale {
  min-height: 66px;
  margin-top: 14px;
}
.grande {
  font-size: 1.25rem;
}
.escena > h2 {
  margin: 16px 0 8px;
}
ul {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 16px;
  list-style: none;
  padding: 0;
  margin: 10px 0;
}
li {
  font-weight: 700;
}
.falta {
  color: var(--p-surface-500);
}
@media (max-width: 640px) {
  .pieza {
    padding: 10px 14px;
  }
  .pieza span {
    font-size: 1.5rem;
  }
}
</style>
