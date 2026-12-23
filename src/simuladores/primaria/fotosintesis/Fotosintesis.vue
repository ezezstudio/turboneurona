<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const E = reactive({ luz: 50, agua: 40, co2: 5, t: 0, total: 0 });
/* Manda lo que más escasea (factor limitante) */
const ritmo = computed(() => {
  const m = Math.min(E.luz, E.agua, E.co2);
  return Math.round((100 * (1 - Math.exp(-m / 32))) / (1 - Math.exp(-100 / 32)));
});
const freno = computed(() => {
  const l = [
    ['luz', E.luz],
    ['agua', E.agua],
    ['dióxido de carbono', E.co2],
  ].sort((a, b) => a[1] - b[1]);
  return l[0][1] >= 95 ? 'nada, está a tope' : l[0][1] === l[1][1] ? `${l[0][0]} y ${l[1][0]}` : l[0][0];
});
useReloj(dt => {
  E.t += dt;
  E.total += dt * ritmo.value * 0.12;
});
const burbujas = computed(() => {
  const n = Math.ceil(ritmo.value / 5);
  return Array.from({ length: n }, (_, i) => {
    const f = (E.t * 0.28 + i * 0.618) % 1;
    return {
      i,
      x: 610 + ((i * 53) % 90) + f * 170 + 14 * Math.sin(E.t * 2 + i),
      y: 210 - f * 190 + ((i * 37) % 80),
      r: 9 + (i % 4),
      o: f < 0.1 ? f * 10 : f > 0.85 ? (1 - f) / 0.15 : 1,
    };
  });
});
const entra = computed(() =>
  Array.from({ length: Math.ceil(E.co2 / 12) }, (_, i) => {
    const f = (E.t * 0.25 + i * 0.37) % 1;
    return { i, x: 930 - f * 270, y: 330 + ((i * 61) % 110) - f * 60, o: f > 0.85 ? (1 - f) / 0.15 : 1 };
  }),
);
const gotas = computed(() =>
  Array.from({ length: Math.ceil(E.agua / 12) }, (_, i) => {
    const f = (E.t * 0.3 + i / 8) % 1;
    return { i, x: 480 + 4 * Math.sin(i), y: 480 - f * 170 };
  }),
);
const cielo = computed(
  () =>
    `rgb(${[
      [21, 29, 58],
      [196, 229, 248],
    ]
      .reduce((a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, E.luz / 50))))
      .join()})`,
);
</script>

<template>
  <Simulador
    titulo="Fotosíntesis"
    pestana="La hoja"
    :misiones="MISIONES"
    :estado="() => ({ luz: E.luz, agua: E.agua, co2: E.co2, ritmo, total: Math.floor(E.total) })"
  >
    <Tablero recorta :ancho="960" :alto="520" etiqueta="Una planta al sol">
      <rect width="960" height="520" :fill="cielo" /><rect y="430" width="960" height="90" fill="#7a5433" />
      <circle cx="90" cy="84" r="50" fill="#fbbf24" :opacity="(E.luz / 100) * 0.9 + 0.1" /><g
        v-if="E.luz"
        stroke="#fbbf24"
        :stroke-width="2 + E.luz / 12"
        stroke-linecap="round"
        stroke-dasharray="26 18"
        :stroke-dashoffset="-E.t * 60"
        :opacity="0.3 + E.luz / 150"
        ><path d="M150 110L380 200M138 140L330 260M165 80L450 140"
      /></g>
      <path d="M480 430C484 360 474 320 482 280" stroke="#4d8b3a" stroke-width="18" fill="none" /><path
        d="M480 430Q440 460 400 500M480 430Q478 470 484 510M480 430Q525 460 560 498"
        stroke="#c9a77a"
        stroke-width="8"
        fill="none"
        stroke-linecap="round"
      />
      <path
        d="M482 300Q290 330 240 190Q400 130 482 300z"
        :fill="E.agua < 10 ? '#a9a24a' : '#4aa04a'"
        stroke="#256b2e"
        stroke-width="4"
      /><path
        d="M482 300Q500 90 720 130Q740 300 482 300z"
        :fill="E.agua < 10 ? '#b3ab50' : '#57b356'"
        stroke="#256b2e"
        stroke-width="4"
      /><path d="M482 298Q370 240 262 198M482 298Q600 200 706 146" stroke="#256b2e" stroke-width="4" fill="none" />
      <g fill="#2f8fe0"
        ><path
          v-for="g in gotas"
          :key="g.i"
          :d="`M${g.x} ${g.y - 11}q-10 14 0 18q10 -4 0 -18z`"
          stroke="#fff"
          stroke-width="1.5"
      /></g>
      <g v-for="b in entra" :key="'c' + b.i" :transform="`translate(${b.x} ${b.y})`" :opacity="b.o"
        ><circle r="16" fill="#475569" /><text text-anchor="middle" y="5" font-size="13" font-weight="700" fill="#fff"
          >CO₂</text
        ></g
      >
      <g v-for="b in burbujas" :key="'o' + b.i" :transform="`translate(${b.x} ${b.y})`" :opacity="b.o"
        ><circle :r="b.r + 4" fill="#fff" stroke="#2563eb" stroke-width="2.5" /><text
          text-anchor="middle"
          y="5"
          font-size="13"
          font-weight="700"
          fill="#1d4ed8"
          >O₂</text
        ></g
      >
      <g font-size="20" font-weight="700"
        ><text x="30" y="166" :fill="E.luz < 25 ? '#fff' : '#7c4a03'">Luz</text
        ><text x="575" y="500" fill="#fff">Agua</text
        ><text x="930" y="412" text-anchor="end" :fill="E.luz < 25 ? '#fff' : '#1e293b'">Dióxido de carbono</text
        ><text x="930" y="38" text-anchor="end" :fill="E.luz < 25 ? '#fff' : '#1d4ed8'">Oxígeno</text></g
      >
      <g v-if="E.luz === 0" transform="translate(90 84)"
        ><circle r="50" :fill="cielo" /><path d="M10 -36a38 38 0 1 0 24 58a32 32 0 0 1 -24 -58z" fill="#e2e8f0"
      /></g>
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-model="E.luz"
        nombre="Luz"
        :valor="E.luz ? `${E.luz} %` : 'de noche'"
        :min="0"
        :max="100"
        :step="5"
      /><Deslizador v-model="E.agua" nombre="Agua" :valor="`${E.agua} %`" :min="0" :max="100" :step="5" /><Deslizador
        v-model="E.co2"
        nombre="Dióxido de carbono"
        :valor="`${E.co2} %`"
        :min="0"
        :max="100"
        :step="5"
      />
    </div>
    <template #principal>
      <p>Ritmo de la fotosíntesis</p>
      <p class="cifra">{{ ritmo }} %</p>
      <div class="barra" aria-hidden="true"><span :style="{ width: ritmo + '%' }"></span></div>
      <Datos
        :filas="[
          ['Lo que la frena', freno],
          ['Burbujas de oxígeno', numero(Math.floor(E.total))],
          ['Respiración', 'siempre, día y noche'],
        ]"
      />
      <p class="nota">Con luz, la planta suelta mucho más oxígeno del que gasta al respirar.</p>
    </template>
    <template #mas
      ><h2>La receta</h2>
      <p>Agua + dióxido de carbono + luz dan azúcar y oxígeno. El azúcar es el alimento de la planta.</p>
      <h2>Por qué son verdes</h2>
      <p>Por la clorofila, la sustancia que atrapa la luz del sol.</p>
      <h2>¿Es malo dormir con plantas?</h2>
      <p>No. De noche gastan muy poco oxígeno, mucho menos que una persona.</p></template
    >
  </Simulador>
</template>

<style scoped>
.barra {
  height: 14px;
  margin: 6px 0 16px;
  background: var(--p-surface-100);
  border-radius: 4px;
  overflow: hidden;
}
.barra span {
  display: block;
  height: 100%;
  background: #15803d;
}
</style>
