<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { HITOS, temperatura } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ ppm: 350, t: 0, vista: temperatura(350) });
const T = computed(() => temperatura(E.ppm));
useReloj(dt => {
  E.t += dt;
  E.vista += (T.value - E.vista) * Math.min(1, dt * 2.2);
});
const N = computed(() => Math.round(E.ppm / 16));
const mol = computed(() =>
  Array.from({ length: N.value }, (_, i) => ({
    i,
    x: (i * 383 + 40 * Math.sin(E.t * 0.3 + i)) % 960,
    y: 130 + ((i * 71) % 170),
  })),
);
/* Rayos de calor que suben: unos rebotan en los gases y vuelven */
const vuelve = computed(() => (E.ppm === 0 ? 0 : limita(0.5 + 0.11 * Math.log2(E.ppm / 280), 0.2, 0.8)));
const rayos = computed(() =>
  Array.from({ length: 12 }, (_, i) => {
    const f = (E.t * 0.32 + i * 0.29) % 1,
      rebota = (((i * 5) % 12) + 0.5) / 12 < vuelve.value,
      x0 = 210 + i * 44,
      alto = 170 + ((i * 37) % 90);
    return rebota
      ? f < 0.5
        ? { i, x: x0 + f * 90, y: 400 - f * 2 * alto, g: -1, r: false }
        : { i, x: x0 + f * 90, y: 400 - (1 - f) * 2 * alto, g: 1, r: true }
      : { i, x: x0 + f * 70, y: 400 - f * 420, g: -1, r: false };
  }),
);
const hielo = computed(() => limita(1 - (E.vista - 12) / 7, 0.08, 1)),
  helada = computed(() => limita((8 - E.vista) / 20, 0, 1)),
  mar = computed(() => limita((E.vista - 13.9) * 6, -14, 26));
const mezcla = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
</script>

<template>
  <Simulador
    titulo="Efecto invernadero"
    pestana="El planeta"
    :misiones="MISIONES"
    :estado="() => ({ ppm: E.ppm, t: T })"
  >
    <Tablero
      recorta
      :ancho="960"
      :alto="520"
      etiqueta="El sol calienta el suelo y los gases del aire retienen parte del calor"
    >
      <rect width="960" height="520" fill="#0f2348" /><rect
        y="100"
        width="960"
        height="420"
        :fill="mezcla([32, 64, 112], [150, 200, 236], E.ppm ? 0.8 : 0)"
      /><circle cx="70" cy="60" r="46" fill="#fbbf24" />
      <g
        stroke="#fde047"
        stroke-width="7"
        stroke-linecap="round"
        stroke-dasharray="30 22"
        :stroke-dashoffset="-E.t * 80"
        ><path d="M116 86L300 392M128 70L520 392M90 108L150 392"
      /></g>
      <path d="M0 400Q180 372 380 398T640 410V520H0z" :fill="mezcla([90, 150, 82], [238, 244, 249], helada)" /><rect
        x="600"
        :y="432 - mar"
        width="360"
        height="120"
        :fill="mezcla([47, 127, 209], [214, 232, 243], helada)"
      />
      <g :transform="`translate(790 ${434 - mar})`"
        ><path
          :d="`M${-130 * hielo} 0L${-90 * hielo} ${-70 * hielo}L${-30 * hielo} ${-104 * hielo}L${30 * hielo} ${-62 * hielo}L${80 * hielo} ${-84 * hielo}L${130 * hielo} 0z`"
          fill="#f4fafd"
          stroke="#a9c9dd"
          stroke-width="3"
      /></g>
      <g v-for="m in mol" :key="m.i" :transform="`translate(${m.x} ${m.y})`"
        ><circle cx="-9" r="6" fill="#dc2626" /><circle cx="9" r="6" fill="#dc2626" /><circle r="7" fill="#334155"
      /></g>
      <g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"
        ><path
          v-for="r in rayos"
          :key="r.i"
          :d="`M${r.x} ${r.y}v${-34 * r.g}m-10 ${(34 - 10) * r.g}l10 ${10 * r.g}l10 ${-10 * r.g}`"
          :stroke="r.r ? '#ef4444' : '#fb923c'"
      /></g>
      <g font-size="20" font-weight="700"
        ><text x="130" y="40" fill="#fde047">Luz del sol</text
        ><text x="944" y="40" text-anchor="end" fill="#fdba74">Calor que escapa</text
        ><text x="944" y="70" text-anchor="end" fill="#fca5a5">Calor que vuelve</text></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-model="E.ppm"
        nombre="Dióxido de carbono en el aire"
        :valor="`${E.ppm} partes por millón`"
        :min="0"
        :max="1000"
        :step="5"
      />
    </div>
    <div class="mandos">
      <Opciones v-model="E.ppm" :opciones="HITOS.map(h => ({ id: h.ppm, nombre: h.nombre }))" etiqueta="Momento" />
    </div>
    <template #principal
      ><p>Temperatura media de la Tierra</p>
      <p class="cifra">{{ numero(T, 1).replace('-', '−') }} °C</p>
      <Datos
        :filas="[
          ['Comparada con 1800', `${T >= 13.9 ? '+' : '−'}${numero(Math.abs(T - 13.9), 1)} °C`],
          ['Hielo', T < 0 ? 'todo helado' : T < 14.5 ? 'mucho' : T < 17 ? 'se está derritiendo' : 'queda muy poco'],
          ['Nivel del mar', T < 13.5 ? 'más bajo' : T < 14.5 ? 'como en 1800' : 'más alto'],
        ]"
      />
      <p class="nota">
        Es la temperatura a la que se llegaría a la larga: la Tierra tarda muchos años en calentarse del todo.
      </p></template
    >
    <template #mas
      ><h2>Cómo funciona</h2>
      <p>
        La luz del sol atraviesa el aire y calienta el suelo. El suelo devuelve ese calor, y algunos gases lo retienen,
        como hace el plástico de un invernadero con el aire caliente.
      </p>
      <h2>Qué podemos hacer</h2>
      <p>
        Gastar menos energía, producirla con sol y viento, movernos en transporte público y cuidar los bosques, que
        toman dióxido de carbono.
      </p>
      <p class="nota">
        Modelo muy sencillo: 3 °C más cada vez que se dobla el dióxido de carbono. Los científicos creen que serán entre
        2,5 y 4. El iceberg del dibujo no sube el mar al derretirse; lo que lo sube es el hielo que está sobre la tierra
        y que el agua caliente ocupa más.
      </p></template
    >
  </Simulador>
</template>
