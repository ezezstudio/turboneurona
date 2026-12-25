<script setup>
import { computed, reactive } from 'vue';
import { bits, CORAZON, PESOS, vale } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'numero', nombre: 'Números' },
  { id: 'letra', nombre: 'Letras' },
  { id: 'dibujo', nombre: 'Dibujo' },
];
const E = reactive({ modo: 'numero', b: bits(0), palabra: '', dib: CORAZON.map(bits), propio: false, dobla: [] });
const n = computed(() => vale(E.b)),
  suma = computed(() => PESOS.filter((_, i) => E.b[i]).join(' + ') || '0'),
  signo = computed(() => (n.value > 32 && n.value < 127 ? String.fromCharCode(n.value) : ''));
const simple = computed(() => E.b.join('').replace(/^0+(?=.)/, ''));
function modo(id) {
  E.modo = id;
  E.b = bits(id === 'letra' ? 65 : 0);
  E.dobla = [];
}
function cambia(i) {
  E.b[i] = E.b[i] ? 0 : 1;
  E.dobla = [n.value];
}
function izquierda() {
  if (E.b[0]) return;
  E.b = [...E.b.slice(1), 0];
  E.dobla.push(n.value);
}
function derecha() {
  E.b = [0, ...E.b.slice(0, 7)];
  E.dobla = [n.value];
}
function pinta(f, c) {
  E.dib[f][c] = E.dib[f][c] ? 0 : 1;
  E.propio = true;
}
const cuadros = computed(() => E.dib.flat().filter(Boolean).length),
  simetrico = computed(() => E.dib.every(f => f.join('') === [...f].reverse().join('')));
</script>

<template>
  <Simulador
    titulo="Números binarios"
    pestana="El número"
    :misiones="MISIONES"
    :estado="
      () => ({
        modo: E.modo,
        n,
        dobla: E.dobla.slice(-3),
        palabra: E.palabra.length,
        cuadros,
        simetrico,
        propio: E.propio,
      })
    "
  >
    <template #titular
      ><Opciones :model-value="E.modo" :opciones="MODOS" etiqueta="Qué formar" @update:model-value="modo"
    /></template>
    <template v-if="E.modo !== 'dibujo'">
      <div class="luces">
        <button
          v-for="(p, i) in PESOS"
          :key="p"
          type="button"
          :class="{ si: E.b[i] }"
          :aria-pressed="!!E.b[i]"
          :aria-label="`Bombilla de ${p}`"
          @click="cambia(i)"
        >
          <strong>{{ p }}</strong><svg viewBox="0 0 80 110" aria-hidden="true">
            <path
              d="M40 6a32 32 0 0 1 20 57q-5 5-5 13H25q0-8-5-13A32 32 0 0 1 40 6z"
              :fill="E.b[i] ? '#fde047' : '#e2e8f0'"
              :stroke="E.b[i] ? '#a16207' : '#94a3b8'"
              stroke-width="3"
            />
            <path d="M27 82H53M29 91H51M33 100H47" stroke="#64748b" stroke-width="6" stroke-linecap="round" /></svg
          ><b>{{ E.b[i] }}</b>
        </button>
      </div>
      <p class="resultado" aria-live="polite">
        {{ suma }} = <strong>{{ n }}</strong><span v-if="E.modo === 'letra'" class="letra">{{ signo || '?' }}</span>
      </p>
      <div class="mandos">
        <Button
          label="Mover a la izquierda"
          icon="pi pi-arrow-left"
          severity="secondary"
          :disabled="!!E.b[0]"
          @click="izquierda"
        /><Button label="Mover a la derecha" icon="pi pi-arrow-right" severity="secondary" @click="derecha" /><Button
          label="Apagar todo"
          severity="secondary"
          @click="
            E.b = bits(0);
            E.dobla = [];
          "
        />
      </div>
      <div v-if="E.modo === 'letra'" class="mandos">
        <Button
          label="Añadir"
          icon="pi pi-plus"
          :disabled="!signo"
          @click="E.palabra = (E.palabra + signo).slice(-12)"
        /><Button label="Borrar la palabra" icon="pi pi-trash" severity="secondary" @click="E.palabra = ''" /><span
          class="palabra"
          >{{ E.palabra || '…' }}</span
        >
      </div>
    </template>
    <template v-else>
      <div class="dibujo">
        <template v-for="(f, y) in E.dib" :key="y"
          ><button
            v-for="(v, x) in f"
            :key="x"
            type="button"
            class="px"
            :class="{ si: v }"
            :aria-pressed="!!v"
            :aria-label="`Fila ${y + 1}, columna ${x + 1}`"
            @click="pinta(y, x)"
          ></button
          ><span>{{ vale(f) }}</span></template
        >
      </div>
      <div class="mandos">
        <Button
          label="Borrar todo"
          icon="pi pi-trash"
          severity="secondary"
          @click="
            E.dib = CORAZON.map(() => bits(0));
            E.propio = true;
          "
        /><Button
          label="Corazón"
          severity="secondary"
          @click="
            E.dib = CORAZON.map(bits);
            E.propio = false;
          "
        />
      </div>
    </template>
    <template #principal>
      <template v-if="E.modo !== 'dibujo'"
        ><p>En binario</p>
        <p class="cifra">{{ simple }}</p>
        <p>En nuestros números es {{ n }}.</p>
        <p v-if="E.modo === 'letra'">
          {{
            signo
              ? `El código ${n} es «${signo}».`
              : 'Ese código no es una letra. Las mayúsculas van del 65 al 90, y las minúsculas, del 97 al 122.'
          }}
        </p>
        <p v-else>Cada bombilla vale el doble que la de su derecha.</p></template
      >
      <template v-else
        ><h2 class="lema">8 números, un dibujo</h2>
        <p>Cada fila es un número de 8 bits. Con estos ocho se puede guardar el dibujo entero:</p>
        <p class="lista">{{ E.dib.map(vale).join(', ') }}</p></template
      >
    </template>
    <template #mas
      ><h2>Encendido o apagado</h2>
      <p>
        Las computadoras u ordenadores funcionan con millones de interruptores diminutos que solo pueden estar en dos
        posiciones. Por eso usan números con solo dos cifras, 0 y 1.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.luces {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
  padding: 20px 14px;
  background: #1e293b;
  border-radius: 6px;
}
.luces button {
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 6px 0;
  border: 0;
  background: none;
  color: #cbd5e1;
  font: inherit;
  cursor: pointer;
  border-radius: 6px;
}
.luces button:hover {
  background: #334155;
}
.luces strong {
  font-size: 1.25rem;
}
.luces b {
  font-size: 2rem;
  line-height: 1;
}
.luces .si {
  color: #fde047;
}
.luces svg {
  width: min(100%, 84px);
}
.resultado {
  margin: 18px 0 0;
  font-size: 1.5rem;
}
.resultado strong {
  font-size: 2rem;
}
.letra {
  display: inline-block;
  min-width: 2em;
  margin-left: 20px;
  padding: 2px 14px;
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  background: #fef3c7;
  border-radius: 6px;
}
.palabra {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.dibujo {
  display: grid;
  grid-template-columns: repeat(8, 1fr) 3.2rem;
  gap: 4px;
  max-width: 500px;
  align-items: center;
}
.px {
  aspect-ratio: 1;
  padding: 0;
  border: 1px solid var(--p-surface-300);
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
}
.px.si {
  background: #be185d;
  border-color: #be185d;
}
.dibujo span {
  text-align: right;
  font-weight: 700;
}
.lista {
  font-weight: 700;
}
@media (max-width: 640px) {
  .luces {
    gap: 2px;
    padding: 12px 4px;
  }
  .luces strong {
    font-size: 1rem;
  }
  .luces b {
    font-size: 1.5rem;
  }
  .resultado {
    font-size: 1.25rem;
  }
}
</style>
