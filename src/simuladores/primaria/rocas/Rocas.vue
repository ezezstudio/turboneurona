<script setup>
import { computed, reactive } from 'vue';
import { FORMAS, MUESTRAS } from './datos.js';
import { MISIONES } from './misiones.js';

const PRUEBAS = [
  { id: 'una', nombre: 'Rayar con la uña' },
  { id: 'moneda', nombre: 'Rayar con una moneda' },
  { id: 'vidrio', nombre: '¿Raya el vidrio?' },
  { id: 'acido', nombre: 'Echar vinagre' },
  { id: 'iman', nombre: 'Acercar un imán' },
  { id: 'brillo', nombre: 'Mirar el brillo' },
];
const E = reactive({ k: 0, hechas: {}, nombradas: [], ultima: null });
const m = computed(() => MUESTRAS[E.k]),
  hechas = computed(() => E.hechas[m.value.id] || []);
const lista = [3, 0, 7, 5, 1, 8, 4, 2, 6]; /* orden en la bandeja, para no dar pistas */
const resultado = (q, p) =>
  ({
    una: q.dureza <= 2 ? 'Se raya con la uña: es muy blanda.' : 'La uña no le hace nada.',
    moneda: q.dureza <= 3 ? 'La moneda la raya.' : 'La moneda no la raya: es dura.',
    vidrio: q.dureza >= 6 ? 'Raya el vidrio: es muy dura.' : 'No raya el vidrio.',
    acido: q.acido ? '¡Hace burbujas!' : 'No pasa nada.',
    iman: q.iman ? '¡El imán se pega!' : 'El imán no la atrae.',
    brillo: `Brillo: ${q.brillo.toLowerCase()}.`,
  })[p];
function prueba(p) {
  E.ultima = p;
  if (!hechas.value.includes(p)) E.hechas[m.value.id] = [...hechas.value, p];
}
function elige(k) {
  E.k = k;
  E.ultima = null;
}
const opciones = computed(() => {
  const o = [m.value];
  for (let i = 1; o.length < 4; i++) o.push(MUESTRAS[(E.k + i * 2) % 9]);
  return o.sort((a, b) => a.nombre.localeCompare(b.nombre)).map(q => ({ id: q.id, nombre: q.nombre }));
});
const motas = computed(() =>
  m.value.motas
    ? Array.from({ length: 46 }, (_, i) => ({
        x: 70 + ((i * 71) % 170),
        y: 70 + ((i * 47) % 150),
        r: 3 + (i % 4) * 1.6,
        c: m.value.motas[i % m.value.motas.length],
      }))
    : [],
);
</script>

<template>
  <Simulador
    titulo="Laboratorio de rocas y minerales"
    pestana="Tu cuaderno"
    :misiones="MISIONES"
    :estado="() => ({ m, pruebas: [...hechas], nombradas: E.nombradas.length })"
  >
    <div class="bandeja" role="group" aria-label="Muestras">
      <button
        v-for="(k, n) in lista"
        :key="k"
        type="button"
        :aria-pressed="E.k === k"
        :aria-label="`Muestra ${n + 1}`"
        @click="elige(k)"
      >
        <svg viewBox="20 30 270 220">
          <path
            :d="FORMAS[MUESTRAS[k].forma]"
            :fill="MUESTRAS[k].color"
            :stroke="MUESTRAS[k].borde"
            stroke-width="7"
            stroke-linejoin="round"
          /></svg
        ><span>{{ E.nombradas.includes(MUESTRAS[k].id) ? MUESTRAS[k].nombre : `Muestra ${n + 1}` }}</span>
      </button>
    </div>
    <div class="mesa">
      <svg viewBox="0 0 320 270" role="img" aria-label="Muestra ampliada">
        <defs>
          <clipPath id="roca"><path :d="FORMAS[m.forma]" /></clipPath>
        </defs>
        <ellipse cx="156" cy="240" rx="135" ry="14" fill="#0f172a" opacity=".12" />
        <path :d="FORMAS[m.forma]" :fill="m.color" :stroke="m.borde" stroke-width="4" stroke-linejoin="round" />
        <g clip-path="url(#roca)">
          <circle v-for="(c, i) in motas" :key="i" :cx="c.x" :cy="c.y" :r="c.r" :fill="c.c" />
          <g v-if="m.conchas" fill="none" stroke="#a59c80" stroke-width="3">
            <path
              d="M110 160a18 18 0 0 1 36 0zM119 160l4 -14M128 160v-17M137 160l-4 -14M180 110a14 14 0 0 1 28 0zM194 110v-13M170 196a5 5 0 1 0 5 -5a10 10 0 1 0 10 10"
            />
          </g>
          <path
            v-if="m.brillo.includes('metal') || m.brillo.includes('vidrio')"
            d="M95 100L125 78L112 150z"
            fill="#fff"
            opacity=".55"
          />
          <path
            v-if="(E.ultima === 'una' && m.dureza <= 2) || (E.ultima === 'moneda' && m.dureza <= 3)"
            d="M108 150L196 128"
            stroke="#fff"
            stroke-width="7"
            stroke-linecap="round"
          />
        </g>
        <g v-if="E.ultima === 'acido'">
          <path d="M190 8l14 26a16 16 0 1 1 -28 0z" fill="#fde68a" stroke="#a16207" stroke-width="2" />
          <g v-if="m.acido" fill="#fff" stroke="#64748b" stroke-width="2">
            <circle
              v-for="i in 14"
              :key="i"
              :cx="130 + ((i * 37) % 90)"
              :cy="70 + ((i * 23) % 50)"
              :r="4 + (i % 4) * 2"
            />
          </g>
        </g>
        <g v-if="E.ultima === 'iman'" :transform="m.iman ? 'translate(232 84)' : 'translate(262 20)'">
          <path d="M0 0v32a18 18 0 0 0 36 0V0H24v32a6 6 0 0 1 -12 0V0z" fill="#dc2626" />
          <path d="M0 0h12v10H0zM24 0h12v10H24z" fill="#e2e8f0" stroke="#64748b" />
        </g>
        <g v-if="E.ultima === 'vidrio'">
          <rect x="222" y="150" width="86" height="86" fill="#dbeafe" opacity=".85" stroke="#60a5fa" stroke-width="2" />
          <path v-if="m.dureza >= 6" d="M234 214L294 168" stroke="#1e3a8a" stroke-width="3" />
        </g>
      </svg>
      <div class="pruebas">
        <Button v-for="p in PRUEBAS" :key="p.id" :label="p.nombre" severity="secondary" @click="prueba(p.id)" />
        <p role="status">{{ E.ultima ? resultado(m, E.ultima) : 'Elige una prueba.' }}</p>
      </div>
    </div>
    <Respuesta
      v-if="hechas.length"
      pregunta="¿Qué crees que es?"
      :opciones="opciones"
      :correcta="m.id"
      :clave="m.id"
      :explica="`${m.tipo}. ${m.uso}`"
      falla="No encaja con las pruebas. Mira la tabla del cuaderno."
      @acierto="E.nombradas.includes(m.id) || E.nombradas.push(m.id)"
    />
    <template #principal>
      <h2>Lo que sabes de esta muestra</h2>
      <ul v-if="hechas.length">
        <li v-for="p in hechas" :key="p">{{ resultado(m, p) }}</li>
      </ul>
      <p v-else>Todavía nada. Hazle alguna prueba.</p>
      <h2 class="tabla">Tabla de ayuda</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Dureza</th>
            <th>Vinagre</th>
            <th>Imán</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="q in MUESTRAS" :key="q.id">
            <th>{{ q.nombre }}</th>
            <td>{{ q.dureza <= 2 ? 'uña' : q.dureza <= 3 ? 'moneda' : 'muy dura' }}</td>
            <td>{{ q.acido ? 'burbujas' : '–' }}</td>
            <td>{{ q.iman ? 'sí' : '–' }}</td>
          </tr>
        </tbody>
      </table>
      <p class="nota">Fíjate también en el brillo, en el color y en si tiene granitos o conchas.</p>
    </template>
    <template #mas>
      <h2>Mineral o roca</h2>
      <p>
        Un mineral está hecho de una sola cosa. Una roca suele ser una mezcla de minerales. En el granito se ven tres:
        cuarzo, feldespato y mica.
      </p>
      <h2>¿Con vinagre?</h2>
      <p>El vinagre es un ácido suave. En las rocas de verdad las burbujas son pequeñas y hay que mirar de cerca.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.bandeja {
  display: grid;
  grid-template-columns: repeat(9, minmax(0, 1fr));
  gap: 6px;
}
.bandeja button {
  padding: 6px 2px;
  font-size: 0.95rem;
  color: inherit;
  background: none;
  border: 2px solid transparent;
  border-radius: 6px;
  cursor: pointer;
}
.bandeja button[aria-pressed='true'] {
  border-color: var(--p-primary-color);
  background: var(--p-primary-50);
}
.bandeja svg {
  display: block;
  width: 100%;
  max-height: 62px;
}
.mesa {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 24px;
  align-items: center;
  margin: 16px 0;
}
.mesa > svg {
  width: 100%;
  max-height: 44vh;
}
.pruebas {
  display: grid;
  gap: 8px;
}
.pruebas p {
  min-height: 3em;
  font-weight: 700;
  font-size: 1.1rem;
  margin-top: 6px;
}
ul {
  padding-left: 1.2em;
}
.tabla {
  margin-top: 18px;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}
th,
td {
  padding: 4px;
  text-align: left;
  border-bottom: 1px solid var(--p-surface-200);
}
tbody th {
  font-weight: 400;
}
@media (max-width: 640px) {
  .bandeja {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .mesa {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .pruebas {
    grid-template-columns: 1fr 1fr;
  }
  .pruebas p {
    grid-column: 1 / -1;
  }
}
</style>
