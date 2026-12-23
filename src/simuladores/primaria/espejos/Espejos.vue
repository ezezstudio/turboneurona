<script setup>
import { computed, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { MEDIOS, NIVELES, rayo, refracta } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'espejos', nombre: 'Espejos' },
  { id: 'refraccion', nombre: 'Refracción' },
  { id: 'lentes', nombre: 'Lentes' },
];
const E = reactive({
  modo: 'espejos',
  nivel: 0,
  espejos: NIVELES[0].e.map(e => [...e]),
  ganados: [],
  angulo: 40,
  medio: 'agua',
  lente: 'convergente',
  grosor: 2,
});
const n = computed(() => NIVELES[E.nivel]),
  r = computed(() => rayo(n.value, E.espejos)),
  P = v => v * 100 + 80;
watch(
  () => r.value.da,
  da => {
    if (da && !E.ganados.includes(E.nivel)) E.ganados.push(E.nivel);
  },
  { flush: 'sync' },
);
function abre(k) {
  E.nivel = k;
  E.espejos = NIVELES[k].e.map(e => [...e]);
}
const medio = computed(() => MEDIOS.find(m => m.id === E.medio)),
  sale = computed(() => refracta(E.angulo, medio.value.n));
const dir = (g, l) => [Math.sin((g * Math.PI) / 180) * l, Math.cos((g * Math.PI) / 180) * l];
/* Lente en x = 330. Cuanto más gruesa, más cerca se juntan los rayos. La pantalla está a 360. */
const foco = computed(() => 1080 / E.grosor),
  enfocada = computed(() => E.lente === 'convergente' && Math.abs(foco.value - 360) < 1);
const RAYOS = [-96, -48, 0, 48, 96],
  finY = y => y * (1 - (360 / foco.value) * (E.lente === 'convergente' ? 1 : -1));
const formaLente = computed(() => {
  const g = 8 + E.grosor * 5;
  return E.lente === 'convergente'
    ? `M330 85Q${330 + g * 2} 220 330 355Q${330 - g * 2} 220 330 85z`
    : `M${330 - g} 85H${330 + g}Q${330 + 4 - g * 0.4} 220 ${330 + g} 355H${330 - g}Q${330 - 4 + g * 0.4} 220 ${330 - g} 85z`;
});
</script>

<template>
  <Simulador
    titulo="Luz, espejos y lentes"
    pestana="El rayo"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, ganados: E.ganados.slice(), angulo: E.angulo, medio: E.medio, enfocada })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Experimento" /></template>
    <template v-if="E.modo === 'espejos'">
      <Tablero
        recorta
        :ancho="960"
        :alto="540"
        :etiqueta="r.da ? 'El rayo llega a la diana' : 'El rayo no llega a la diana'"
      >
        <rect width="960" height="540" fill="#0f172a" /><path d="M30 70h50" stroke="none" /><g
          stroke="#1e293b"
          stroke-width="2"
          ><path v-for="i in 10" :key="'v' + i" :d="`M${30 + (i - 1) * 100} 20V520`" /><path
            v-for="i in 6"
            :key="'h' + i"
            :d="`M30 ${20 + (i - 1) * 100}H930`"
        /></g>
        <rect
          v-for="(m, i) in n.m"
          :key="i"
          :x="P(m[0]) - 48"
          :y="m[1] * 100 + 22"
          width="96"
          height="96"
          fill="#475569"
        />
        <g
          :transform="`translate(${P(n.d[0])} ${n.d[1] * 100 + 70})`"
          fill="none"
          stroke-width="7"
          :stroke="r.da ? '#4ade80' : '#f87171'"
          ><circle r="34" /><circle r="17" /><circle r="4" :fill="r.da ? '#4ade80' : '#f87171'"
        /></g>
        <polyline
          :points="r.puntos.map(([x, y]) => `${P(x)},${y * 100 + 70}`).join(' ')"
          fill="none"
          stroke="#fde047"
          stroke-width="7"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
        <rect x="0" :y="n.f * 100 + 48" width="34" height="44" rx="5" fill="#e2e8f0" />
        <g
          v-for="(e, i) in E.espejos"
          :key="'e' + i"
          role="button"
          tabindex="0"
          :aria-label="`Girar el espejo ${i + 1}`"
          @click="e[2] = e[2] === '/' ? '\\' : '/'"
          @keydown.enter="e[2] = e[2] === '/' ? '\\' : '/'"
          ><circle :cx="P(e[0])" :cy="e[1] * 100 + 70" r="46" fill="#7dd3fc" opacity=".16" /><path
            :d="e[2] === '/' ? 'M-30 30L30 -30' : 'M-30 -30L30 30'"
            :transform="`translate(${P(e[0])} ${e[1] * 100 + 70})`"
            stroke="#e0f2fe"
            stroke-width="11"
            stroke-linecap="round"
        /></g>
      </Tablero>
      <div class="mandos">
        <Opciones
          :model-value="E.nivel"
          :opciones="NIVELES.map((_, id) => ({ id, nombre: `Nivel ${id + 1}`, hecho: E.ganados.includes(id) }))"
          etiqueta="Nivel"
          @update:model-value="abre"
        />
      </div>
    </template>
    <template v-else-if="E.modo === 'refraccion'">
      <Tablero
        recorta
        :ancho="960"
        :alto="480"
        :etiqueta="`El rayo entra con ${E.angulo} grados y sigue con ${numero(sale)}`"
      >
        <rect width="960" height="480" fill="#0f172a" /><rect
          y="240"
          width="960"
          height="240"
          :fill="medio.color"
        /><path d="M480 30V450" stroke="#94a3b8" stroke-width="3" stroke-dasharray="10 10" />
        <path
          :d="`M${480 - dir(E.angulo, 280)[0]} ${240 - dir(E.angulo, 280)[1]}L480 240`"
          stroke="#fde047"
          stroke-width="8"
          stroke-linecap="round"
        /><path
          :d="`M480 240l${dir(sale, 260)[0]} ${dir(sale, 260)[1]}`"
          stroke="#b45309"
          stroke-width="8"
          stroke-linecap="round"
        /><path
          v-if="E.angulo"
          :d="`M480 240l${dir(E.angulo, 260)[0]} ${dir(E.angulo, 260)[1]}`"
          stroke="#334155"
          stroke-width="3"
          stroke-dasharray="6 9"
        />
        <g font-size="22" font-weight="700"
          ><text x="500" y="180" fill="#fde047">{{ E.angulo }}°</text
          ><text x="462" y="345" text-anchor="end" fill="#1e293b">{{ numero(sale) }}°</text
          ><text x="930" y="50" text-anchor="end" fill="#e2e8f0">Aire</text
          ><text x="930" y="456" text-anchor="end" fill="#1e293b">{{ medio.nombre }}</text></g
        >
      </Tablero>
      <div class="mandos">
        <Opciones v-model="E.medio" :opciones="MEDIOS" etiqueta="Dónde entra la luz" /><Deslizador
          v-model="E.angulo"
          nombre="Inclinación del rayo"
          :valor="`${E.angulo}°`"
          :min="0"
          :max="80"
          :step="5"
        />
      </div>
    </template>
    <template v-else>
      <Tablero
        recorta
        :ancho="960"
        :alto="440"
        :etiqueta="enfocada ? 'Los rayos se juntan en la pantalla' : 'Los rayos no se juntan en la pantalla'"
      >
        <rect width="960" height="440" fill="#0f172a" /><path
          :d="formaLente"
          fill="#7dd3fc"
          opacity=".55"
          stroke="#e0f2fe"
          stroke-width="3"
        />
        <path
          v-for="y in RAYOS"
          :key="y"
          :d="`M20 ${220 + y}H330L690 ${220 + finY(y)}`"
          fill="none"
          stroke="#fde047"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <rect x="690" y="60" width="14" height="320" fill="#e2e8f0" /><rect
          x="688"
          :y="220 - Math.min(156, Math.max(5, Math.abs(finY(96))))"
          width="18"
          :height="2 * Math.min(156, Math.max(5, Math.abs(finY(96))))"
          fill="#fde047"
        />
        <g font-size="22" font-weight="700" fill="#e2e8f0"
          ><text x="330" y="410" text-anchor="middle">Lente</text
          ><text x="697" y="410" text-anchor="middle">Pantalla</text
          ><text x="728" y="228">{{ enfocada ? '¡Enfocada!' : 'Borrosa' }}</text></g
        >
      </Tablero>
      <div class="mandos">
        <Opciones
          v-model="E.lente"
          :opciones="[
            { id: 'convergente', nombre: 'Convergente' },
            { id: 'divergente', nombre: 'Divergente' },
          ]"
          etiqueta="Tipo de lente"
        /><Deslizador v-model="E.grosor" nombre="Potencia de la lente" :valor="E.grosor" :min="1" :max="6" :step="1" />
      </div>
    </template>
    <template #principal>
      <template v-if="E.modo === 'espejos'"
        ><h2 class="lema">{{ r.da ? '¡Diana!' : 'Aún no llega' }}</h2>
        <p>Toca los espejos para girarlos.</p>
        <Datos
          :filas="[
            ['Rebotes', r.puntos.length - 2],
            ['Niveles', `${E.ganados.length} de 3`],
          ]"
      /></template>
      <template v-else-if="E.modo === 'refraccion'"
        ><h2 class="lema">{{ E.angulo ? 'El rayo se tuerce' : 'El rayo sigue recto' }}</h2>
        <p>La línea fina muestra por dónde iría si no cambiara de material.</p>
        <Datos
          :filas="[
            ['Entra con', `${E.angulo}°`],
            ['Sigue con', `${numero(sale)}°`],
            ['Se desvía', `${numero(E.angulo - sale)}°`],
          ]"
      /></template>
      <template v-else
        ><h2 class="lema">{{ E.lente === 'convergente' ? 'Junta los rayos' : 'Separa los rayos' }}</h2>
        <p>
          {{
            E.lente === 'convergente'
              ? 'Es más gruesa por el centro. Una lupa es así.'
              : 'Es más gruesa por los bordes. La llevan las gafas para ver de lejos.'
          }}
        </p></template
      >
    </template>
    <template #mas
      ><h2>Tres palabras</h2>
      <p>
        Reflexión: la luz rebota. Refracción: la luz se desvía al pasar de un material a otro. Lente: un cristal con
        curvas que junta o separa los rayos.
      </p></template
    >
  </Simulador>
</template>
