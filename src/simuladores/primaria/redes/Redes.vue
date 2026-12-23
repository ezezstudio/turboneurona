<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { FLECHAS, SERES, TIPOS, come, comido, consecuencias } from './modelo.js';
import Animal from '../../../componentes/Animal.vue';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'unir', nombre: 'Unir la red' },
  { id: 'quitar', nombre: 'Quitar una especie' },
];
const E = reactive({ modo: 'unir', unidas: [], desde: null, sel: 'hierba', aviso: null, fuera: null });
const ser = id => SERES.find(s => s.id === id);
const modo = computed({
  get: () => E.modo,
  set: v => {
    E.modo = v;
    E.desde = E.fuera = E.aviso = null;
    if (v === 'quitar') E.unidas = FLECHAS.map((_, i) => i);
  },
});
const cambios = computed(() => (E.fuera ? consecuencias(E.fuera) : {}));
const DICE = { fuera: 'ha desaparecido', muere: 'se queda sin comida', baja: 'habrá menos', sube: 'habrá más' };
const resumen = computed(() =>
  ['muere', 'baja', 'sube']
    .map(k => [k, Object.keys(cambios.value).filter(id => cambios.value[id] === k)])
    .filter(q => q[1].length),
);
function toca(id) {
  E.sel = id;
  if (E.modo === 'quitar') {
    E.fuera = E.fuera === id ? null : id;
    return;
  }
  if (!E.desde) {
    E.desde = id;
    E.aviso = { tipo: 'info', texto: `${ser(id).nombre}. ¿Quién se lo come?` };
    return;
  }
  if (E.desde === id) {
    E.desde = null;
    E.aviso = null;
    return;
  }
  const k = FLECHAS.findIndex(f => f[0] === E.desde && f[1] === id),
    rev = FLECHAS.some(f => f[1] === E.desde && f[0] === id),
    a = ser(E.desde).nombre,
    b = ser(id).nombre;
  if (k >= 0) {
    if (!E.unidas.includes(k)) E.unidas.push(k);
    E.aviso = { tipo: 'success', texto: `${a} → ${b}. ¡Bien!` };
  } else
    E.aviso = {
      tipo: 'warn',
      texto: rev
        ? `Es al revés: toca primero la comida (${b.toLowerCase()}).`
        : `En esta red, ${a.toLowerCase()} y ${b.toLowerCase()} no van unidos.`,
    };
  E.desde = null;
}
const recta = ([a, b]) => {
  const p = ser(a),
    q = ser(b),
    d = Math.hypot(q.x - p.x, q.y - p.y),
    u = (q.x - p.x) / d,
    v = (q.y - p.y) / d;
  return `M${p.x + u * 48} ${p.y + v * 48}L${q.x - u * 58} ${q.y - v * 58}`;
};
</script>

<template>
  <Simulador
    titulo="Redes tróficas"
    pestana="Los seres"
    :misiones="MISIONES"
    :estado="() => ({ unidas: E.unidas.length, fuera: E.fuera, cambios })"
  >
    <template #titular><Opciones v-model="modo" :opciones="MODOS" etiqueta="Qué haces" /></template>
    <Tablero :ancho="960" :alto="520" etiqueta="Red de un bosque mediterráneo">
      <rect width="960" height="520" fill="#eef5e4" rx="6" /><defs
        ><marker
          id="punta-red"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
          ><path d="M0 0L10 5L0 10z" fill="#475569" /></marker
      ></defs>
      <path
        v-for="k in E.unidas"
        :key="k"
        :d="recta(FLECHAS[k])"
        stroke="#475569"
        stroke-width="4"
        marker-end="url(#punta-red)"
        :opacity="E.fuera && !FLECHAS[k].some(q => q === E.fuera) ? 0.25 : 1"
      />
      <g
        v-for="s in SERES"
        :key="s.id"
        :transform="`translate(${s.x} ${s.y})`"
        role="button"
        tabindex="0"
        :aria-label="s.nombre"
        @click="toca(s.id)"
        @keydown.enter="toca(s.id)"
        :opacity="['fuera', 'muere'].includes(cambios[s.id]) ? 0.3 : 1"
      >
        <circle
          r="44"
          fill="#fff"
          :stroke="E.desde === s.id ? '#0369a1' : TIPOS[s.tipo].color"
          :stroke-width="E.desde === s.id ? 9 : 5"
        /><Animal :id="s.id" x="-28" y="-28" width="56" height="56" /><text
          text-anchor="middle"
          y="66"
          font-size="20"
          font-weight="700"
          fill="#1e293b"
          class="rotulo"
          >{{ s.nombre }}</text
        >
        <g v-if="cambios[s.id] === 'sube' || cambios[s.id] === 'baja'" transform="translate(38 -36)"
          ><circle r="19" :fill="cambios[s.id] === 'sube' ? '#15803d' : '#b45309'" /><path
            :d="cambios[s.id] === 'sube' ? 'M0 10V-9M-8 -2L0 -10L8 -2' : 'M0 -10V9M-8 2L0 10L8 2'"
            stroke="#fff"
            stroke-width="4"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
        /></g>
      </g>
    </Tablero>
    <div class="aviso" role="status">
      <Message v-if="E.modo === 'unir' && E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
      <p v-else class="nota">
        {{
          E.modo === 'unir'
            ? 'Toca primero la comida y después quien se la come.'
            : 'Toca una especie para ver qué pasaría sin ella. Tócala otra vez para devolverla.'
        }}
      </p>
    </div>
    <div v-if="E.modo === 'unir'" class="mandos">
      <strong>{{ E.unidas.length }} de {{ FLECHAS.length }} flechas</strong
      ><Button label="Completar la red" severity="secondary" @click="E.unidas = FLECHAS.map((_, i) => i)" /><Button
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        @click="
          E.unidas = [];
          E.desde = E.aviso = null;
        "
      />
    </div>
    <template #principal>
      <template v-if="E.fuera"
        ><h2 class="lema">Sin {{ ser(E.fuera).nombre.toLowerCase() }}</h2>
        <p v-for="[k, ids] in resumen" :key="k">
          <strong>{{ ids.map(i => ser(i).nombre).join(', ') }}:</strong> {{ DICE[k] }}.
        </p>
        <p>Eso es solo lo primero que pasaría. Después cambiaría toda la red.</p></template
      >
      <template v-else
        ><h2 class="lema">{{ ser(E.sel).nombre }}</h2>
        <p>
          <strong>{{ TIPOS[ser(E.sel).tipo].nombre }}.</strong> {{ TIPOS[ser(E.sel).tipo].texto }}
        </p>
        <Datos
          v-if="E.unidas.length === FLECHAS.length"
          :filas="[
            [
              'Come',
              come(E.sel)
                .map(i => ser(i).nombre)
                .join(', ') || 'nada: usa la luz',
            ],
            [
              'Se lo come',
              comido(E.sel)
                .map(i => ser(i).nombre)
                .join(', ') || 'nadie',
            ],
          ]"
      /></template>
      <ul class="tipos">
        <li v-for="t in TIPOS" :key="t.nombre"><span :style="{ background: t.color }"></span>{{ t.nombre }}</li>
      </ul>
    </template>
    <template #mas
      ><h2>Cadena y red</h2>
      <p>
        Una cadena es un solo camino: hierba, conejo, zorro. En la naturaleza las cadenas se cruzan y forman una red.
      </p>
      <h2>Los que limpian</h2>
      <p>
        Faltan los descomponedores: hongos y bacterias que deshacen los restos de los seres vivos y devuelven sus
        minerales al suelo.
      </p>
      <p class="nota">La red está simplificada. En un bosque de verdad hay cientos de especies.</p></template
    >
  </Simulador>
</template>

<style scoped>
.rotulo {
  paint-order: stroke;
  stroke: #eef5e4;
  stroke-width: 6px;
}
.tipos {
  list-style: none;
  padding: 0;
  margin-top: 20px;
}
.tipos li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
}
.tipos span {
  width: 16px;
  height: 16px;
  border-radius: 50%;
}
</style>
