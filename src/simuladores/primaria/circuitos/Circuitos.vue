<script setup>
import { computed, reactive, ref } from 'vue';
import Button from 'primevue/button';
import Message from 'primevue/message';
import Datos from '../../../componentes/Datos.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { calma, numero } from '../../../motor/lienzo.js';
import { plural, useReloj } from '../../../motor/usos.js';
import { COLS, EJEMPLOS, FILAS, HUECOS, resumen } from './modelo.js';
import { MISIONES } from './misiones.js';
import Pieza from './Pieza.vue';

const HERRAMIENTAS = [
  { id: 'mano', nombre: 'Mano', icono: 'pi pi-arrow-up-left' },
  { id: 'cable', nombre: 'Cable' },
  { id: 'pila', nombre: 'Pila' },
  { id: 'bombilla', nombre: 'Bombilla' },
  { id: 'interruptor', nombre: 'Interruptor' },
  { id: 'borrar', nombre: 'Borrar', icono: 'pi pi-eraser' },
];
const L = 100,
  M = 50;
const piezas = reactive(structuredClone(EJEMPLOS.inicio));
const util = ref('cable'),
  fase = ref(0);
const r = computed(() => resumen(piezas));
useReloj(dt => {
  if (!calma && r.value.encendidas) fase.value = (fase.value + dt) % 1000;
});

function carga(cual) {
  for (const k in piezas) delete piezas[k];
  Object.assign(piezas, structuredClone(EJEMPLOS[cual] || {}));
}
function toca(h) {
  const p = piezas[h.id];
  if (util.value === 'borrar') {
    delete piezas[h.id];
    return;
  }
  /* Con la mano, o repitiendo la misma pieza: el interruptor cambia y la pila se da la vuelta */
  if (p && (util.value === 'mano' || util.value === p.tipo)) {
    if (p.tipo === 'interruptor') p.abierto = !p.abierto;
    if (p.tipo === 'pila') p.vuelta = !p.vuelta;
    return;
  }
  if (util.value !== 'mano') piezas[h.id] = { tipo: util.value };
}
const lugar = h => `translate(${M + h.x * L} ${M + h.y * L})${h.vertical ? ' rotate(90)' : ''}`;
const brillo = id => Math.min(1, ((r.value.tension[id] || 0) / 2.2) ** 1.6);
const nombre = h => {
  const p = piezas[h.id];
  return `${p ? p.tipo + (p.tipo === 'interruptor' ? (p.abierto ? ' abierto' : ' cerrado') : '') : 'hueco vacío'}, fila ${h.y + 1}, columna ${h.x + 1}${h.vertical ? ', vertical' : ''}`;
};
/* Puntos que se mueven con la corriente */
const puntos = computed(() => {
  const o = [];
  if (r.value.corto) return o;
  for (const h of HUECOS) {
    const i = r.value.corriente[h.id];
    if (!i) continue;
    const paso = (((fase.value * i * 6) % 1) + 1) % 1;
    for (const k of [0, 0.5]) {
      const u = ((k + paso) % 1) * L;
      o.push({ x: M + h.x * L + (h.vertical ? 0 : u), y: M + h.y * L + (h.vertical ? u : 0) });
    }
  }
  return o;
});
const texto = computed(() => {
  const s = r.value;
  if (s.corto)
    return ['¡Cortocircuito!', 'La corriente ha encontrado un camino sin ninguna bombilla y pasa sin control.'];
  if (!s.nPilas) return ['Falta una pila', 'La pila es la que empuja la corriente.'];
  if (!s.bombillas) return ['Pon una bombilla', 'Así verás si pasa la corriente.'];
  if (!s.encendidas)
    return s.cerrando
      ? ['Interruptor abierto', 'El camino está cortado. Tócalo con la mano para cerrarlo.']
      : ['El circuito está abierto', 'Sigue el camino desde la pila: tiene que volver a ella sin huecos.'];
  if (s.encendidas < s.bombillas) return ['Pasa corriente', 'Hay alguna bombilla fuera del camino.'];
  return ['El circuito está cerrado', 'La corriente sale de la pila, enciende las bombillas y vuelve.'];
});
</script>

<template>
  <Simulador titulo="Circuitos eléctricos" :misiones="MISIONES" :estado="() => ({ ...r })">
    <template #titular>
      <div class="ejemplos">
        <Button label="En serie" severity="secondary" @click="carga('serie')" /><Button
          label="En paralelo"
          severity="secondary"
          @click="carga('paralelo')"
        /><Button label="Vaciar" icon="pi pi-trash" severity="secondary" @click="carga()" />
      </div>
    </template>
    <div class="caja" role="group" aria-label="Elige una pieza">
      <button v-for="h in HERRAMIENTAS" :key="h.id" type="button" :aria-pressed="util === h.id" @click="util = h.id">
        <i v-if="h.icono" :class="h.icono"></i
        ><svg v-else viewBox="-4 -30 108 60" aria-hidden="true">
          <Pieza :p="{ tipo: h.id, abierto: h.id === 'interruptor' }" /></svg
        >{{ h.nombre }}
      </button>
    </div>
    <svg
      class="tablero"
      :viewBox="`0 0 ${(COLS - 1) * L + 2 * M} ${(FILAS - 1) * L + 2 * M}`"
      role="group"
      aria-label="Tablero"
    >
      <g
        v-for="h in HUECOS"
        :key="h.id"
        :transform="lugar(h)"
        class="hueco"
        role="button"
        tabindex="0"
        :aria-label="nombre(h)"
        @click="toca(h)"
        @keydown.enter="toca(h)"
        @keydown.space.prevent="toca(h)"
      >
        <path d="M50 -44L94 0L50 44L6 0Z" fill="transparent" class="zona" />
        <path v-if="!piezas[h.id]" d="M12 0H88" class="guia" />
        <Pieza v-else :p="piezas[h.id]" :brillo="piezas[h.id].tipo === 'bombilla' ? brillo(h.id) : 0" />
      </g>
      <g pointer-events="none">
        <template v-for="y in FILAS" :key="y">
          <circle v-for="x in COLS" :key="x" :cx="M + (x - 1) * L" :cy="M + (y - 1) * L" r="7" fill="#475569" />
        </template>
        <circle
          v-for="(p, i) in puntos"
          :key="i"
          :cx="p.x"
          :cy="p.y"
          r="4.5"
          fill="#fff36b"
          stroke="#7c4a03"
          stroke-width="1.5"
        />
      </g>
    </svg>
    <p class="nota">
      Elige una pieza y toca un hueco entre dos puntos. Con la mano, toca una pila para darle la vuelta, o un
      interruptor para abrirlo y cerrarlo.
    </p>
    <template #principal>
      <div aria-live="polite">
        <Message v-if="r.corto" severity="error" class="peligro">{{ texto[0] }} {{ texto[1] }}</Message
        ><template v-else
          ><h2 class="lema">{{ texto[0] }}</h2>
          <p>{{ texto[1] }}</p></template
        >
      </div>
      <Datos
        :filas="[
          ['Pilas', r.nPilas],
          ['Bombillas encendidas', `${r.encendidas} de ${r.bombillas}`],
          ...r.luces.map((v, i) => [
            `Luz de la bombilla ${i + 1}`,
            r.corto || v < 0.3 ? 'Apagada' : v < 0.9 ? 'Floja' : v < 1.8 ? 'Normal' : 'Muy fuerte',
          ]),
        ]"
      />
    </template>
    <template #mas>
      <h2>Con los enchufes no se juega</h2>
      <p>
        Una pila pequeña tiene 1,5 voltios. Un enchufe de casa tiene 230: puede matar. Experimenta solo con pilas y con
        una persona adulta.
      </p>
      <h2>En serie y en paralelo</h2>
      <p>
        En <strong>serie</strong> hay un solo camino y las bombillas se reparten la fuerza de la pila. En
        <strong>paralelo</strong> cada bombilla tiene su camino.
      </p>
      <p class="nota">
        Los puntos amarillos van del polo + al −, que es como se dibuja la corriente. Los electrones, en realidad, van
        al revés.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.ejemplos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.caja {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 12px;
}
.caja button {
  display: grid;
  justify-items: center;
  align-content: end;
  gap: 2px;
  min-height: 76px;
  padding: 6px 2px;
  font-size: 0.95rem;
  color: inherit;
  background: #fff;
  border: 1px solid var(--p-surface-300);
  border-radius: 6px;
  cursor: pointer;
}
.caja button:hover {
  background: var(--p-surface-50);
}
.caja button[aria-pressed='true'] {
  border-color: var(--p-primary-color);
  box-shadow: inset 0 0 0 1px var(--p-primary-color);
  background: var(--p-primary-50);
}
.caja svg {
  width: min(100%, 72px);
  height: 40px;
}
.caja i {
  font-size: 1.25rem;
  height: 34px;
}
.tablero {
  display: block;
  width: 100%;
  max-height: calc(100vh - 290px);
  min-height: 280px;
  background: #f1f5f4;
  border-radius: 6px;
  margin-bottom: 12px;
}
.hueco {
  cursor: pointer;
  outline: none;
}
.guia {
  stroke: #cbd5d3;
  stroke-width: 4;
  stroke-dasharray: 2 10;
  stroke-linecap: round;
}
.hueco:hover .zona {
  fill: rgb(3 105 161 / 0.1);
}
.hueco:focus-visible .zona {
  fill: rgb(3 105 161 / 0.22);
}
@media (max-width: 640px) {
  .caja {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .tablero {
    min-height: 0;
  }
}
</style>
