<script setup>
import { computed, onBeforeUnmount, reactive, watch } from 'vue';
import Message from 'primevue/message';
import { cuenta, ejecuta, lee, MAPAS, ORDENES } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  mapa: 1,
  prog: [],
  en: null,
  r: { ...lee(MAPAS[0].m).s },
  vueltas: 0,
  marcha: false,
  ahora: [-1, -1],
  aviso: null,
  llega: false,
  rapido: false,
});
const mapa = computed(() => MAPAS.find(m => m.id === E.mapa)),
  filas = computed(() => mapa.value.m.length),
  meta = computed(() => lee(mapa.value.m).g),
  n = computed(() => cuenta(E.prog)),
  L = 80;
const casillas = computed(() => mapa.value.m.flatMap((f, y) => [...f].map((c, x) => ({ c, x, y }))));
const VECES = [...[2, 3, 4, 5, 6, 7, 8].map(v => ({ id: v, nombre: `${v}` })), { id: 'meta', nombre: 'hasta la meta' }];
let hora;
function para() {
  clearTimeout(hora);
  E.marcha = false;
  E.ahora = [-1, -1];
}
function salida() {
  para();
  const s = lee(mapa.value.m).s;
  Object.assign(E, { r: { ...s }, vueltas: 0, aviso: null, llega: false });
}
watch(
  () => E.mapa,
  () => {
    E.prog = [];
    E.en = null;
    salida();
  },
);
function mete(t) {
  if (n.value >= 20) {
    E.aviso = { tipo: 'warn', texto: 'El programa ya es muy largo. ¿Puedes usar «Repite»?' };
    return;
  }
  salida();
  if (t === 'rep') {
    E.prog.push({ t, n: 2, dentro: [] });
    E.en = E.prog.length - 1;
  } else (E.en === null ? E.prog : E.prog[E.en].dentro).push({ t });
}
function quita(i, k) {
  salida();
  if (k === undefined) {
    E.prog.splice(i, 1);
    E.en = null;
  } else E.prog[i].dentro.splice(k, 1);
}
function arranca() {
  salida();
  if (!n.value) {
    E.aviso = { tipo: 'info', texto: 'El programa está vacío. Añade alguna orden.' };
    return;
  }
  E.marcha = true;
  const g = ejecuta(mapa.value.m, JSON.parse(JSON.stringify(E.prog)));
  const paso = () => {
    const { value: p, done } = g.next();
    if (done) return para();
    const giro = ((p.d - E.r.d + 6) % 4) - 2;
    E.vueltas += giro === -2 ? 2 : giro;
    E.r = { x: p.x, y: p.y, d: p.d };
    E.ahora = [p.orden, p.dentro];
    if (p.choca) {
      para();
      E.ahora = [p.orden, p.dentro];
      E.aviso = { tipo: 'error', texto: '¡Pum! El robot ha chocado en la orden marcada.' };
      return;
    }
    if (p.fin) {
      para();
      E.llega = p.llega;
      E.aviso = p.llega
        ? { tipo: 'success', texto: `¡Ha llegado con ${n.value} ${n.value === 1 ? 'orden' : 'órdenes'}!` }
        : { tipo: 'warn', texto: 'El programa ha terminado y el robot no está en la meta.' };
      return;
    }
    hora = setTimeout(paso, p.nada ? 60 : E.rapido ? 110 : 330);
  };
  hora = setTimeout(paso, 250);
}
onBeforeUnmount(para);
const ALTERNA = [
  { id: false, nombre: 'Normal' },
  { id: true, nombre: 'Rápido' },
];
</script>

<template>
  <Simulador
    titulo="Robot programable"
    pestana="El programa"
    :misiones="MISIONES"
    :estado="() => ({ mapa: E.mapa, llega: E.llega, ordenes: n })"
  >
    <Opciones v-model="E.mapa" :opciones="MAPAS" etiqueta="Mapa" />
    <div class="robot">
      <Tablero
        recorta
        :ancho="8 * L"
        :alto="filas * L"
        :etiqueta="`Robot en la columna ${E.r.x + 1}, fila ${E.r.y + 1}`"
      >
        <rect
          v-for="q in casillas"
          :key="`${q.x}-${q.y}`"
          :x="q.x * L + 1"
          :y="q.y * L + 1"
          :width="L - 2"
          :height="L - 2"
          :fill="q.c === '#' ? '#64748b' : '#f1f5f9'"
          rx="4"
        />
        <g :transform="`translate(${meta.x * L + 24},${meta.y * L + 12})`"
          ><path d="M0 0V58" stroke="#1e293b" stroke-width="5" /><path d="M2 0L40 15L2 30z" fill="#16a34a"
        /></g>
        <g
          class="cuerpo"
          :class="{ rapido: E.rapido }"
          :style="{
            transform: `translate(${(E.r.x + 0.5) * L}px,${(E.r.y + 0.5) * L}px) rotate(${E.vueltas * 90}deg)`,
          }"
          ><rect x="-24" y="-30" width="34" height="9" rx="3" fill="#1e293b" /><rect
            x="-24"
            y="21"
            width="34"
            height="9"
            rx="3"
            fill="#1e293b" /><rect x="-28" y="-23" width="48" height="46" rx="9" fill="#0369a1" /><circle
            cx="9"
            cy="-10"
            r="6"
            fill="#fff" /><circle cx="9" cy="10" r="6" fill="#fff" /><circle
            cx="11"
            cy="-10"
            r="2.800"
            fill="#0f172a" /><circle cx="11" cy="10" r="2.800" fill="#0f172a" /><path
            d="M22 -9L33 0L22 9z"
            fill="#fbbf24"
        /></g>
      </Tablero>
      <div class="prog">
        <p v-if="!E.prog.length" class="nota">Toca las órdenes de abajo para añadirlas aquí.</p>
        <ol>
          <li
            v-for="(o, i) in E.prog"
            :key="i"
            :class="{ ahora: E.ahora[0] === i && E.ahora[1] === -1, bucle: o.t === 'rep' }"
          >
            <div class="orden">
              <i :class="ORDENES[o.t][1]"></i><span v-if="o.t !== 'rep'">{{ ORDENES[o.t][0] }}</span
              ><label v-else
                >Repite
                <select v-model="o.n" aria-label="Cuántas veces" @change="salida">
                  <option v-for="v in VECES" :key="v.id" :value="v.id">
                    {{ v.nombre }}{{ v.id === 'meta' ? '' : ' veces' }}
                  </option>
                </select></label
              ><button type="button" :aria-label="`Quitar la orden ${i + 1}`" @click="quita(i)">
                <span class="pi pi-times"></span>
              </button>
            </div>
            <template v-if="o.t === 'rep'"
              ><ol>
                <li v-for="(q, k) in o.dentro" :key="k" :class="{ ahora: E.ahora[0] === i && E.ahora[1] === k }">
                  <div class="orden">
                    <i :class="ORDENES[q.t][1]"></i><span>{{ ORDENES[q.t][0] }}</span
                    ><button type="button" :aria-label="`Quitar la orden ${k + 1} del bucle`" @click="quita(i, k)">
                      <span class="pi pi-times"></span>
                    </button>
                  </div>
                </li>
              </ol>
              <Button
                :label="E.en === i ? 'Cerrar el bucle' : 'Añadir dentro'"
                size="small"
                :severity="E.en === i ? undefined : 'secondary'"
                class="mete"
                @click="E.en = E.en === i ? null : i"
            /></template>
          </li>
        </ol>
      </div>
    </div>
    <p class="donde">
      <strong>{{ E.en === null ? 'Añadir al programa' : 'Añadir dentro del bucle' }}</strong>
    </p>
    <div class="ordenes">
      <Button
        v-for="t in E.en === null ? ['av', 'iz', 'de', 'si', 'rep'] : ['av', 'iz', 'de', 'si']"
        :key="t"
        :label="ORDENES[t][0]"
        :icon="ORDENES[t][1]"
        severity="secondary"
        @click="mete(t)"
      />
    </div>
    <div class="mandos">
      <Button
        :label="E.marcha ? 'Parar' : 'Poner en marcha'"
        :icon="E.marcha ? 'pi pi-stop' : 'pi pi-play'"
        @click="E.marcha ? salida() : arranca()"
      /><Button
        label="Borrar todo"
        icon="pi pi-trash"
        severity="secondary"
        @click="
          E.prog = [];
          E.en = null;
          salida();
        "
      /><Opciones v-model="E.rapido" :opciones="ALTERNA" etiqueta="Velocidad" />
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
    </div>
    <template #principal
      ><p>Tu programa tiene</p>
      <p class="cifra">{{ n }} {{ n === 1 ? 'orden' : 'órdenes' }}</p>
      <p>El pico amarillo del robot indica hacia dónde mira.</p>
      <p>Si algo falla, busca la orden marcada, cámbiala y prueba otra vez.</p></template
    >
  </Simulador>
</template>

<style scoped>
.robot {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(230px, 1fr);
  gap: 20px;
  align-items: start;
}
.cuerpo {
  transition: transform 0.28s;
}
.cuerpo.rapido {
  transition-duration: 0.1s;
}
ol {
  display: grid;
  gap: 6px;
  padding: 0;
  margin: 0;
  list-style: none;
}
.prog {
  max-height: 430px;
  overflow-y: auto;
}
.orden {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 2px 0 12px;
  background: var(--p-surface-100);
  border-radius: 4px;
}
.orden span:not(.pi) {
  flex: 1;
  line-height: 1.25;
}
.orden label {
  flex: 1;
}
.orden button {
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  color: var(--p-surface-600);
  cursor: pointer;
}
select {
  padding: 4px;
  font: inherit;
  border: 1px solid var(--p-surface-300);
  border-radius: 4px;
  background: #fff;
}
.bucle {
  padding-left: 0;
  border-left: 5px solid #7c3aed;
}
.bucle > ol {
  margin: 6px 0 6px 16px;
}
.bucle > .orden {
  background: #ede9fe;
}
.ahora > .orden {
  background: #fde68a;
}
.mete {
  margin-left: 16px;
}
.donde {
  margin: 14px 0 8px;
}
.ordenes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
@media (max-width: 760px) {
  .robot {
    grid-template-columns: minmax(0, 1fr);
  }
  .prog {
    max-height: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cuerpo {
    transition: none;
  }
}
</style>
