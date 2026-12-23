<script setup>
import { computed, reactive } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';
import Datos from '../../../componentes/Datos.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { BANCO, escribe, revisa } from './modelo.js';
import { MISIONES } from './misiones.js';

const SUJETOS = [
  { id: 'grupo', nombre: 'Con nombre' },
  { id: 'pronombre', nombre: 'Con pronombre' },
  { id: 'nada', nombre: 'Sin sujeto' },
];
const HUECOS = { grupo: ['det', 'nombre', 'adj'], pronombre: ['pron'], nada: [] };
const vacia = () => ({ det: null, nombre: null, adj: null, pron: null, verbo: null, comp: null });
const E = reactive({
  tipo: 'grupo',
  piezas: { ...vacia(), nombre: BANCO.nombre.piezas[1], verbo: BANCO.verbo.piezas[5] },
});

/* Solo cuentan las piezas de los huecos que se ven */
const visibles = computed(() => [...HUECOS[E.tipo], 'verbo', 'comp']);
const frase = computed(() => ({ ...vacia(), ...Object.fromEntries(visibles.value.map(k => [k, E.piezas[k]])) }));
const r = computed(() => revisa(frase.value));
const TONO = { bien: 'success', error: 'warn', incompleta: 'secondary' };
const TITULO = { bien: '¡Concuerda!', error: 'Algo no concuerda.', incompleta: 'Aún no está completa.' };
const pon = (k, p) => {
  E.piezas[k] = E.piezas[k] === p ? null : p;
};
const NUM = { s: 'singular', p: 'plural' },
  GEN = { m: 'masculino', f: 'femenino' };
const analisis = computed(() => {
  const f = frase.value,
    o = [];
  const suj = [f.pron, f.det, f.nombre, f.adj]
    .filter(Boolean)
    .map(p => p.t)
    .join(' ');
  o.push(
    ['Sujeto', suj || (r.value.tacito ? 'Omitido' : '–')],
    [
      'Predicado',
      [f.verbo, f.comp]
        .filter(Boolean)
        .map(p => p.t)
        .join(' ') || '–',
    ],
  );
  if (f.nombre) o.push([`«${f.nombre.t}»`, `${GEN[f.nombre.g]}, ${NUM[f.nombre.n]}`]);
  if (f.verbo) o.push([`«${f.verbo.t}»`, `${f.verbo.per}.ª persona, ${NUM[f.verbo.n]}`]);
  return o;
});
</script>

<template>
  <Simulador
    titulo="Constructor de oraciones"
    pestana="Análisis"
    :misiones="MISIONES"
    :estado="() => ({ ...frase, ...r })"
  >
    <template #titular><Opciones v-model="E.tipo" :opciones="SUJETOS" etiqueta="Tipo de sujeto" /></template>

    <div class="frase">
      <div v-if="HUECOS[E.tipo].length" class="grupo sujeto">
        <div class="huecos">
          <button
            v-for="k in HUECOS[E.tipo]"
            :key="k"
            type="button"
            class="hueco"
            :class="[k, { lleno: E.piezas[k], mala: r.malas.has(k) }]"
            :aria-label="`${BANCO[k].nombre}: ${E.piezas[k]?.t || 'vacío'}`"
            @click="E.piezas[k] = null"
          >
            <span>{{ E.piezas[k]?.t || ' ' }}</span><small>{{ BANCO[k].nombre }}</small>
          </button>
        </div>
        <p>Sujeto</p>
      </div>
      <div class="grupo predicado">
        <div class="huecos">
          <button
            v-for="k in ['verbo', 'comp']"
            :key="k"
            type="button"
            class="hueco"
            :class="[k, { lleno: E.piezas[k], mala: r.malas.has(k) }]"
            :aria-label="`${BANCO[k].nombre}: ${E.piezas[k]?.t || 'vacío'}`"
            @click="E.piezas[k] = null"
          >
            <span>{{ E.piezas[k]?.t || ' ' }}</span><small>{{ BANCO[k].nombre }}</small>
          </button>
        </div>
        <p>Predicado</p>
      </div>
    </div>
    <div role="status" class="veredicto">
      <Message :severity="TONO[r.estado]"
        ><strong>{{ TITULO[r.estado] }}</strong> {{ r.mensaje }}</Message
      >
    </div>

    <div class="banco">
      <section v-for="k in visibles" :key="k">
        <h2>{{ BANCO[k].nombre }}</h2>
        <div>
          <button
            v-for="p in BANCO[k].piezas"
            :key="p.t"
            type="button"
            class="pieza"
            :class="k"
            :aria-pressed="E.piezas[k] === p"
            @click="pon(k, p)"
          >
            {{ p.t }}
          </button>
        </div>
      </section>
    </div>

    <template #principal>
      <p class="escrita">{{ escribe(frase) || '…' }}</p>
      <Datos :filas="analisis" />
      <div class="pila">
        <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="E.piezas = vacia()" />
      </div>
    </template>
    <template #mas>
      <h2>¿Qué es concordar?</h2>
      <p>
        El determinante y el adjetivo van en el mismo género y número que el nombre. El verbo va en el mismo número y
        persona que el sujeto.
      </p>
      <h2>Cómo encontrar el sujeto</h2>
      <p>Cambia el verbo de singular a plural. La parte de la oración que también tenga que cambiar es el sujeto.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.frase {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding-top: 8px;
}
.grupo {
  flex: 1 1 auto;
}
.huecos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.grupo > p {
  margin-top: 10px;
  padding-top: 4px;
  text-align: center;
  font-weight: 700;
  border-top: 3px solid;
}
.sujeto > p {
  color: #0369a1;
}
.predicado > p {
  color: #9a3412;
}
.hueco {
  --c: #64748b;
  flex: 1 1 auto;
  display: grid;
  gap: 2px;
  min-width: 112px;
  padding: 14px 16px 8px;
  color: inherit;
  background: #fff;
  border: 2px dashed var(--p-surface-300);
  border-radius: 6px;
  cursor: pointer;
}
.hueco span {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
}
.hueco small {
  font-size: 0.95rem;
  color: var(--p-surface-600);
}
.hueco.lleno {
  border: 2px solid var(--c);
  background: color-mix(in srgb, var(--c) 9%, #fff);
}
.hueco.mala {
  border: 2px dashed #b45309;
  background: #fef3c7;
}
.det {
  --c: #7c3aed;
}
.nombre,
.pron {
  --c: #0369a1;
}
.adj {
  --c: #15803d;
}
.verbo {
  --c: #c2410c;
}
.comp {
  --c: #a16207;
}
.veredicto {
  margin: 18px 0 22px;
  min-height: 52px;
}
.banco {
  display: grid;
  gap: 14px;
}
.banco section {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 12px;
  align-items: baseline;
}
.banco section > div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pieza {
  min-height: 44px;
  padding: 6px 16px;
  font-size: 1.1rem;
  color: inherit;
  background: #fff;
  border: 1px solid var(--p-surface-300);
  border-left: 5px solid var(--c);
  border-radius: 4px;
  cursor: pointer;
}
.pieza:hover {
  background: var(--p-surface-50);
}
.pieza[aria-pressed='true'] {
  background: color-mix(in srgb, var(--c) 16%, #fff);
  border-color: var(--c);
  font-weight: 700;
}
.escrita {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.35;
}
@media (max-width: 640px) {
  .banco section {
    grid-template-columns: 1fr;
    gap: 2px;
  }
  .hueco {
    min-width: 96px;
    padding-inline: 10px;
  }
  .hueco span {
    font-size: 1.25rem;
  }
}
</style>
