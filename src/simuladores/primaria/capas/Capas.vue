<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const R = 6371;
const CAPAS = [
  {
    id: 'corteza',
    nombre: 'Corteza',
    hasta: 35,
    color: '#7a5230',
    estado: 'Sólida',
    de: 'Rocas como el granito y el basalto',
    texto:
      'Es una cáscara muy fina, donde vivimos. Bajo los continentes mide unos 35 km; bajo los océanos, solo unos 7.',
  },
  {
    id: 'manto',
    nombre: 'Manto',
    hasta: 2890,
    color: '#c2410c',
    estado: 'Sólido, pero se mueve despacio',
    de: 'Rocas muy calientes',
    texto: 'Es la capa más gruesa. Se mueve unos centímetros al año, y con él se mueven los continentes.',
  },
  {
    id: 'externo',
    nombre: 'Núcleo externo',
    hasta: 5150,
    color: '#f59e0b',
    estado: 'Líquido',
    de: 'Hierro y níquel fundidos',
    texto: 'Es un mar de metal líquido. Al moverse, crea el campo magnético de la Tierra.',
  },
  {
    id: 'interno',
    nombre: 'Núcleo interno',
    hasta: R,
    color: '#fef3c7',
    estado: 'Sólido',
    de: 'Hierro y níquel',
    texto: 'Es una bola de metal muy caliente. No se funde porque todo el peso de la Tierra la aprieta.',
  },
];
const PARADAS = [
  [0, 'Superficie'],
  [4, 'Mina más honda'],
  [12, 'Pozo de Kola'],
  [100, '100 km'],
  [2890, 'Fin del manto'],
  [5150, 'Núcleo interno'],
  [R, 'Centro'],
];
/* Temperatura aproximada: puntos [km, °C] unidos por rectas */
const TEMP = [
  [0, 15],
  [35, 700],
  [100, 1300],
  [660, 1600],
  [2890, 3700],
  [5150, 5100],
  [R, 5300],
];
const E = reactive({ km: 0, meta: null });
const capa = computed(() => CAPAS.find(c => E.km < c.hasta) || CAPAS[3]);
const temp = computed(() => {
  const i = Math.max(
      1,
      TEMP.findIndex(p => p[0] >= E.km),
    ),
    [a, b] = [TEMP[i - 1], TEMP[i]];
  return Math.round(a[1] + ((b[1] - a[1]) * (E.km - a[0])) / (b[0] - a[0]));
});
const y = km => 60 + (km / R) * 560;
const km = computed({
  get: () => E.km,
  set: v => {
    E.meta = null;
    E.km = v;
  },
});
useReloj(dt => {
  if (E.meta === null) return;
  const d = E.meta - E.km,
    p = Math.max(Math.abs(d) * 3, 40) * dt;
  if (Math.abs(d) <= p) {
    E.km = E.meta;
    E.meta = null;
  } else E.km += Math.sign(d) * p;
});
const lupa = k => 60 + (k / 50) * 560; /* recuadro de los primeros 50 km */
</script>

<template>
  <Simulador
    titulo="Viaje al centro de la Tierra"
    pestana="Dónde estás"
    :misiones="MISIONES"
    :estado="() => ({ km: E.km, capa: capa.id, temp })"
  >
    <Tablero
      recorta
      :ancho="960"
      :alto="640"
      :etiqueta="`Corte de la Tierra. Estás a ${Math.round(E.km)} km de profundidad, en la capa ${capa.nombre}`"
      :toca="(x, y) => (x < 700 ? 'broca' : null)"
      :mueve="
        (k, x, yy) => {
          km = Math.max(0, Math.min(R, Math.round(((yy - 60) / 560) * R)));
        }
      "
      @pulsa="
        (x, yy) => {
          if (x < 700) km = Math.max(0, Math.min(R, Math.round(((yy - 60) / 560) * R)));
        }
      "
    >
      <rect width="960" height="640" fill="#141829" />
      <circle
        v-for="(c, i) in CAPAS"
        :key="c.id"
        cx="350"
        cy="620"
        :r="((R - (CAPAS[i - 1]?.hasta || 0)) / R) * 560"
        :fill="c.color"
      />
      <rect y="620" width="720" height="20" fill="#141829" />
      <g font-size="23" font-weight="700" text-anchor="middle"
        ><text x="495" y="230" fill="#fff">Manto</text><text x="475" y="440" fill="#451a03">Núcleo externo</text
        ><text x="350" y="598" fill="#451a03" font-size="17">Núcleo interno</text></g
      >
      <path :d="`M350 20V${y(E.km)}`" stroke="#0f172a" stroke-width="12" /><path
        :d="`M350 20V${y(E.km)}`"
        stroke="#e2e8f0"
        stroke-width="5"
      /><path :d="`M334 ${y(E.km) - 4}H366L350 ${y(E.km) + 24}z`" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <rect x="720" width="240" height="640" fill="#1f2937" /><text
        x="840"
        y="34"
        text-anchor="middle"
        font-size="19"
        fill="#fff"
        >Los primeros</text
      ><text x="916" y="560" text-anchor="middle" font-size="19" fill="#fff">50 km</text>
      <rect x="760" y="60" width="90" :height="lupa(35) - 60" fill="#7a5230" /><rect
        x="760"
        :y="lupa(35)"
        width="90"
        :height="620 - lupa(35)"
        fill="#c2410c"
      /><path d="M760 60h90" stroke="#4d7c0f" stroke-width="8" />
      <g font-size="17" fill="#fff"
        ><g
          v-for="[k, n] in [
            [4, '4 km'],
            [12, '12 km'],
            [35, '35 km'],
          ]"
          :key="k"
          ><path :d="`M760 ${lupa(k)}h96`" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" /><text
            x="862"
            :y="lupa(k) + 6"
            font-size="18"
            >{{ n }}</text
          ></g
        ></g
      >
      <path v-if="E.km <= 50" :d="`M805 50V${lupa(E.km)}`" stroke="#e2e8f0" stroke-width="7" /><path
        v-else
        d="M805 50V620"
        stroke="#e2e8f0"
        stroke-width="7"
      />
    </Tablero>
    <div class="mandos">
      <Opciones
        :model-value="E.km"
        :opciones="PARADAS.map(([id, nombre]) => ({ id, nombre }))"
        etiqueta="Parada"
        @update:model-value="
          k => {
            E.meta = k;
          }
        "
      />
    </div>
    <div class="mandos">
      <Deslizador v-model="km" nombre="Profundidad" :valor="`${numero(Math.round(E.km))} km`" :min="0" :max="R" />
    </div>
    <template #principal>
      <h2 class="lema">{{ capa.nombre }}</h2>
      <p>{{ capa.texto }}</p>
      <Datos
        :filas="[
          ['Profundidad', `${numero(Math.round(E.km))} km`],
          ['Temperatura', `unos ${numero(temp > 100 ? Math.round(temp / 50) * 50 : temp)} °C`],
          ['Cómo está', capa.estado],
          ['De qué es', capa.de],
        ]"
      />
    </template>
    <template #mas>
      <h2>¿Cómo lo sabemos?</h2>
      <p>
        Nadie ha llegado al manto. Lo sabemos por los terremotos: sus ondas cruzan la Tierra y cambian de velocidad al
        pasar de una capa a otra.
      </p>
      <h2>Como una manzana</h2>
      <p>Si la Tierra fuera una manzana, la corteza sería más fina que la piel.</p>
      <p class="nota">Las temperaturas del interior son estimaciones.</p>
    </template>
  </Simulador>
</template>
