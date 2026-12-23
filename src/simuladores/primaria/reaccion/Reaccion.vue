<script setup>
import { computed, onBeforeUnmount, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'simple', nombre: 'Pulsar al verde' },
  { id: 'elegir', nombre: 'Elegir' },
];
const E = reactive({ modo: 'simple', fase: 'listo', ultimo: null, d: { simple: [], elegir: [] } });
let t0 = 0,
  reloj;
const modo = computed({
  get: () => E.modo,
  set: v => {
    clearTimeout(reloj);
    E.modo = v;
    E.fase = 'listo';
  },
});
const media = l => (l.length ? l.reduce((a, b) => a + b) / l.length : 0);
onBeforeUnmount(() => clearTimeout(reloj));
function espera() {
  E.fase = 'espera';
  clearTimeout(reloj);
  reloj = setTimeout(
    () => {
      if (E.modo === 'elegir' && Math.random() < 0.4) {
        E.fase = 'trampa';
        reloj = setTimeout(() => {
          E.fase = 'aguanta';
          reloj = setTimeout(espera, 900);
        }, 1300);
        return;
      }
      E.fase = 'ya';
      requestAnimationFrame(() => {
        t0 = performance.now();
      });
    },
    1200 + Math.random() * 2400,
  );
}
function pulsa() {
  if (E.fase === 'ya') {
    if (!t0) return;
    const t = Math.round(performance.now() - t0);
    t0 = 0;
    E.ultimo = t;
    E.d[E.modo] = [...E.d[E.modo], t].slice(-10);
    E.fase = 'hecho';
  } else if (E.fase === 'espera' || E.fase === 'trampa') {
    clearTimeout(reloj);
    E.fase = E.fase === 'trampa' ? 'engano' : 'pronto';
  } else if (E.fase !== 'aguanta') espera();
}
const TXT = {
  listo: ['Empezar', 'Pulsa aquí y prepárate.'],
  espera: ['Espera…', 'Todavía no.'],
  ya: ['¡Ahora!', 'Pulsa ya.'],
  trampa: ['Quieto', 'Naranja: no pulses.'],
  aguanta: ['¡Bien aguantado!', 'Sigue atento.'],
  hecho: ['', 'Pulsa para repetir.'],
  pronto: ['Demasiado pronto', 'Espera al verde. Pulsa para repetir.'],
  engano: ['Era naranja', 'Solo se pulsa con el verde. Pulsa para repetir.'],
};
const max = computed(() => Math.max(600, ...E.d.simple, ...E.d.elegir));
const m = computed(() => ({ simple: media(E.d.simple), elegir: media(E.d.elegir) }));
</script>

<template>
  <Simulador
    titulo="Tiempo de reacción"
    pestana="Tus datos"
    :misiones="MISIONES"
    :estado="() => ({ simple: E.d.simple.length, elegir: E.d.elegir.length })"
  >
    <template #titular><Opciones v-model="modo" :opciones="MODOS" etiqueta="Tipo de prueba" /></template>
    <button
      type="button"
      class="panel"
      :class="E.fase"
      aria-live="assertive"
      @pointerdown.prevent="pulsa"
      @keydown.space.prevent="$event.repeat || pulsa()"
      @keydown.enter.prevent="$event.repeat || pulsa()"
    >
      <strong>{{ E.fase === 'hecho' ? `${numero(E.ultimo / 1000, 3)} segundos` : TXT[E.fase][0] }}</strong><span>{{
        TXT[E.fase][1]
      }}</span>
    </button>
    <h2 class="sub">Tus intentos: {{ E.modo === 'simple' ? 'pulsar al verde' : 'elegir' }}</h2>
    <svg viewBox="0 0 760 190" class="graf" role="img" aria-label="Gráfico con el tiempo de cada intento">
      <g v-for="v in [0, 200, 400, 600].filter(v => v <= max)" :key="v">
        <path :d="`M56 ${160 - (v / max) * 146}H750`" stroke="#e2e8f0" stroke-width="1.5" />
        <text x="48" :y="165 - (v / max) * 146" text-anchor="end" font-size="14" fill="#64748b">
          {{ numero(v / 1000, 1) }}
        </text>
      </g>
      <g v-for="(v, i) in E.d[E.modo]" :key="i">
        <rect :x="78 + i * 67" :y="160 - (v / max) * 146" width="40" :height="(v / max) * 146" rx="4" fill="#0369a1" />
        <text :x="98 + i * 67" y="180" text-anchor="middle" font-size="14" fill="#334155">{{ i + 1 }}</text>
      </g>
      <path
        v-if="E.d[E.modo].length"
        :d="`M56 ${160 - (m[E.modo] / max) * 146}H750`"
        stroke="#e11d48"
        stroke-width="3"
        stroke-dasharray="8 6"
      />
    </svg>
    <p class="nota">En segundos. La línea roja es la media.</p>
    <div class="mandos">
      <Button
        label="Borrar los datos"
        icon="pi pi-trash"
        severity="secondary"
        @click="E.d = { simple: [], elegir: [] }"
      />
    </div>
    <template #principal
      ><Datos
        :filas="[
          ['Media al pulsar', m.simple ? `${numero(m.simple / 1000, 3)} s` : '–'],
          ['Media al elegir', m.elegir ? `${numero(m.elegir / 1000, 3)} s` : '–'],
          ['Tu mejor tiempo', E.d.simple.length ? `${numero(Math.min(...E.d.simple) / 1000, 3)} s` : '–'],
        ]"
      />
      <p v-if="m.simple" class="coche">
        En ese tiempo, un coche a 50 km/h recorre <strong>{{ numero((m.simple / 1000) * 13.9, 1) }} metros</strong>. Por
        eso hay que mirar antes de cruzar.
      </p></template
    >
    <template #mas
      ><h2>Qué pasa dentro</h2>
      <p>
        El ojo ve el verde, el nervio óptico avisa al cerebro, el cerebro decide y envía la orden por los nervios hasta
        los músculos del dedo.
      </p>
      <h2>Qué es normal</h2>
      <p>Lo habitual es tardar entre 0,25 y 0,4 segundos. Con sueño o distracciones se tarda más.</p>
      <p class="nota">
        La pantalla y el ratón añaden unas centésimas, así que tu tiempo real es un poco mejor.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.panel {
  display: grid;
  place-content: center;
  gap: 8px;
  width: 100%;
  height: clamp(200px, 36vh, 320px);
  color: #fff;
  background: #334155;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
}
.panel strong {
  font-size: 2.5rem;
  line-height: 1.2;
}
.panel span {
  font-size: 1.1rem;
}
.espera,
.aguanta {
  background: #475569;
}
.ya {
  background: #15803d;
}
.trampa {
  background: #c2570c;
}
.hecho {
  background: #0369a1;
}
.pronto,
.engano {
  background: #9f1239;
}
.sub {
  margin: 18px 0 4px;
}
.graf {
  display: block;
  width: 100%;
  max-width: 760px;
}
.coche {
  margin-top: 16px;
}
</style>
