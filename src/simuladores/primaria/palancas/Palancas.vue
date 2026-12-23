<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const MODOS = [
    { id: 'palanca', nombre: 'Palanca' },
    { id: 'poleas', nombre: 'Poleas' },
  ],
  CUERDAS = [
    { id: 1, nombre: '1 polea fija' },
    { id: 2, nombre: '2 cuerdas' },
    { id: 4, nombre: '4 cuerdas' },
  ];
const E = reactive({ modo: 'palanca', apoyo: 5, fuerza: 30, g: -1, cuerdas: 1, tiro: 10, alto: 0 });
/* Barra de 10 partes: la piedra en la 0 y tú en la 10. g = inclinación, de -1 (piedra abajo) a 1. */
const mia = computed(() => E.fuerza * (10 - E.apoyo)),
  suya = computed(() => 60 * E.apoyo),
  hace = computed(() => 40 / E.cuerdas);
const sube = computed(() => (E.modo === 'palanca' ? mia.value > suya.value : E.tiro >= hace.value));
useReloj(dt => {
  const meta = Math.sign(mia.value - suya.value);
  E.g += limita(meta - E.g, -dt * 1.6, dt * 1.6);
  E.alto = limita(E.alto + (E.tiro >= hace.value ? 1 : -1) * dt * (E.tiro >= hace.value ? 0.5 : 1.2), 0, 1);
});
const X = 130,
  U = 70,
  ax = computed(() => X + E.apoyo * U),
  giro = computed(() => {
    const brazo = Math.max(E.apoyo, 10 - E.apoyo) * U;
    return ((Math.asin(Math.min(0.5, 84 / brazo)) * 180) / Math.PI) * E.g;
  });
/* Saco: sube 120 px por metro. Las cuerdas van de la polea de arriba a la de abajo. */
const ys = computed(() => 300 - E.alto * 120);
</script>

<template>
  <Simulador
    titulo="Palancas y poleas"
    pestana="La fuerza"
    :misiones="MISIONES"
    :estado="
      () => ({
        modo: E.modo,
        sube,
        equilibrio: mia === suya,
        fuerza: E.modo === 'palanca' ? E.fuerza : E.tiro,
        cuerdas: E.cuerdas,
        arriba: E.alto >= 1,
      })
    "
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Máquina" /></template>
    <template v-if="E.modo === 'palanca'">
      <Tablero
        recorta
        :ancho="960"
        :alto="430"
        :etiqueta="`Palanca. ${mia === suya ? 'En equilibrio' : sube ? 'La piedra sube' : 'La piedra no se mueve'}`"
      >
        <rect width="960" height="430" fill="#eaf4fb" /><rect y="370" width="960" height="60" fill="#c8b08a" /><path
          :d="`M${ax} 278L${ax + 46} 370H${ax - 46}z`"
          fill="#0369a1"
        />
        <g :transform="`rotate(${giro} ${ax} 270)`"
          ><rect :x="X - 50" y="260" width="800" height="20" rx="4" fill="#7a5433" /><g
            stroke="#f1dcc0"
            stroke-width="3"
            ><path v-for="i in 11" :key="i" :d="`M${X + (i - 1) * U} 263v14`"
          /></g>
          <path
            :d="`M${X - 50} 260L${X - 42} 190L${X - 8} 162L${X + 34} 176L${X + 52} 260z`"
            fill="#6b7280"
            stroke="#374151"
            stroke-width="4" /><text :x="X" y="228" text-anchor="middle" font-size="22" font-weight="700" fill="#fff"
            >60 kg</text
          >
          <path
            v-if="E.fuerza"
            :d="`M${X + 10 * U} ${238 - 40 - E.fuerza}V244m-16 -18l16 18l16 -18`"
            fill="none"
            stroke="#1d4ed8"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
        /></g>
        <g font-size="21" font-weight="700" fill="#1e293b"
          ><text x="930" y="44" text-anchor="end">Tu fuerza: {{ E.fuerza }} kg</text
          ><text :x="ax" y="408" text-anchor="middle">Punto de apoyo</text></g
        >
      </Tablero>
      <div class="mandos">
        <Deslizador
          v-model="E.fuerza"
          nombre="Tu fuerza"
          :valor="`${E.fuerza} kg`"
          :min="0"
          :max="100"
          :step="5"
        /><Deslizador
          v-model="E.apoyo"
          nombre="Punto de apoyo"
          :valor="`a ${E.apoyo} de la piedra`"
          :min="1"
          :max="9"
          :step="1"
        />
      </div>
    </template>
    <template v-else>
      <Tablero
        recorta
        :ancho="960"
        :alto="470"
        :etiqueta="`Saco de 40 kilos con ${E.cuerdas} ${E.cuerdas === 1 ? 'cuerda' : 'cuerdas'}, a ${numero(E.alto, 1)} metros`"
      >
        <rect width="960" height="470" fill="#eaf4fb" /><rect y="430" width="960" height="40" fill="#c8b08a" /><rect
          x="180"
          y="20"
          width="560"
          height="22"
          fill="#7a5433"
        />
        <g stroke="#a16207" stroke-width="5" fill="none"
          ><template v-if="E.cuerdas === 1"><path :d="`M400 92V${ys}M476 92V${300 + E.alto * 60}`" /></template
          ><template v-else
            ><path
              v-for="i in E.cuerdas"
              :key="i"
              :d="`M${438 - (E.cuerdas - 1) * 19 + (i - 1) * 38} ${i === 1 ? 42 : 92}V${ys - 50}`" /><path
              :d="`M${438 + (E.cuerdas - 1) * 19} 92L620 92V${300 + E.alto * 60}`" /></template
        ></g>
        <g fill="#cbd5e1" stroke="#334155" stroke-width="5"
          ><template v-if="E.cuerdas === 1"
            ><path d="M438 42V92" /><circle cx="438" cy="92" r="38" /><circle
              cx="438"
              cy="92"
              r="6"
              fill="#334155" /></template
          ><template v-else
            ><path
              v-for="i in E.cuerdas / 2"
              :key="'a' + i"
              :d="`M${457 - (E.cuerdas - 1) * 19 + (i - 1) * 76 + 19} 42V92`" /><circle
              v-for="i in E.cuerdas / 2"
              :key="'b' + i"
              :cx="457 - (E.cuerdas - 1) * 19 + (i - 1) * 76 + 19"
              cy="92"
              r="19" /><circle
              v-for="i in E.cuerdas / 2"
              :key="'c' + i"
              :cx="457 - (E.cuerdas - 1) * 19 + (i - 1) * 76"
              :cy="ys - 50"
              r="19" /><circle cx="601" cy="92" r="19" /><path d="M601 42V73" /></template
        ></g>
        <path
          v-if="E.cuerdas > 1"
          :d="`M${400 - (E.cuerdas - 2) * 12} ${ys - 26}H${476 + (E.cuerdas - 2) * 12}M438 ${ys - 26}V${ys}`"
          stroke="#334155"
          stroke-width="6"
        />
        <g :transform="`translate(${E.cuerdas === 1 ? 400 : 438} ${ys})`"
          ><path
            d="M-14 0H14L48 40Q62 110 40 128H-40Q-62 110 -48 40z"
            fill="#d6b27a"
            stroke="#7a5433"
            stroke-width="4"
          /><text y="88" text-anchor="middle" font-size="24" font-weight="700" fill="#3b2a14">40 kg</text></g
        >
        <path
          :d="`M${E.cuerdas === 1 ? 476 : 620} ${300 + E.alto * 60}v${24 + E.tiro}m-15 -17l15 17l15 -17`"
          fill="none"
          stroke="#1d4ed8"
          stroke-width="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <g font-size="21" font-weight="700" fill="#1e293b"
          ><text x="930" y="84" text-anchor="end">Tiras con {{ E.tiro }} kg</text
          ><path d="M240 428V308m-10 0h20M230 428h20" stroke="#1e293b" stroke-width="3" /><text
            x="220"
            y="376"
            text-anchor="end"
            >1 m</text
          ></g
        >
      </Tablero>
      <div class="mandos">
        <Opciones v-model="E.cuerdas" :opciones="CUERDAS" etiqueta="Cuerdas que sujetan el saco" /><Deslizador
          v-model="E.tiro"
          nombre="Tu fuerza"
          :valor="`${E.tiro} kg`"
          :min="0"
          :max="50"
          :step="5"
        />
      </div>
    </template>
    <template #principal>
      <template v-if="E.modo === 'palanca'"
        ><h2 class="lema">{{ mia === suya ? 'En equilibrio' : sube ? 'La piedra sube' : 'La piedra no se mueve' }}</h2>
        <div class="cuentas">
          <p>
            Piedra: 60 × {{ E.apoyo }} = <strong>{{ suya }}</strong>
          </p>
          <p>
            Tú: {{ E.fuerza }} × {{ 10 - E.apoyo }} = <strong>{{ mia }}</strong>
          </p>
        </div>
        <p class="nota sep">Gana el número más grande.</p></template
      >
      <template v-else
        ><h2 class="lema">{{ sube ? 'El saco sube' : 'El saco no sube' }}</h2>
        <div class="cuentas">
          <p>
            40 kg : {{ E.cuerdas }} = <strong>{{ hace }} kg</strong>
          </p>
        </div>
        <Datos
          :filas="[
            ['Fuerza que hace falta', `${hace} kg`],
            ['El saco ha subido', `${numero(E.alto, 1)} m`],
            ['Cuerda recogida', `${numero(E.alto * E.cuerdas, 1)} m`],
          ]"
        />
        <p v-if="E.cuerdas === 1" class="nota sep">
          Una polea fija no ahorra fuerza, pero es más cómodo tirar hacia abajo.
        </p></template
      >
    </template>
    <template #mas
      ><h2>Palancas de casa</h2>
      <p>Las tijeras, el abrebotellas, la carretilla y las pinzas son palancas. Un balancín también.</p>
      <p class="nota">
        Las fuerzas se miden en newtons. Aquí usamos «kilos de fuerza», lo que pesa esa masa, para que se entienda
        mejor.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.sep {
  margin-top: 14px;
}
</style>
