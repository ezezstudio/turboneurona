<script setup>
import { computed, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const TRAMOS = {
  alto: { nombre: 'Curso alto', pend: 80, texto: 'El río nace en la montaña. Baja muy deprisa y desgasta el fondo.' },
  medio: {
    nombre: 'Curso medio',
    pend: 30,
    texto: 'La pendiente es más suave. El río transporta piedras y arena, y hace curvas.',
  },
  bajo: {
    nombre: 'Curso bajo',
    pend: 6,
    texto: 'Es casi llano. El río va despacio, se ensancha y suelta la arena y el barro que llevaba.',
  },
};
const E = reactive({ sitio: 12, pend: 80, agua: 45, hondo: 0, capa: 0, anos: 0, anda: false, fase: 0 });
const tramo = computed(() => (E.sitio < 36 ? 'alto' : E.sitio < 70 ? 'medio' : 'bajo'));
watch(
  tramo,
  t => {
    E.pend = TRAMOS[t].pend;
    E.hondo = E.capa = E.anos = 0;
    E.anda = false;
  },
  { flush: 'sync' },
);
const veloz = computed(() => 0.25 + 3.6 * Math.sqrt(E.pend / 100) * (0.35 + 0.65 * Math.cbrt(E.agua / 100)));
const carga = computed(() =>
  veloz.value > 3
    ? 'Rocas grandes'
    : veloz.value > 2.1
      ? 'Cantos rodados'
      : veloz.value > 1.2
        ? 'Arena y grava'
        : 'Barro fino',
);
const hace = computed(() =>
  veloz.value > 2.1
    ? 'Erosiona: desgasta el fondo'
    : veloz.value > 1.4
      ? 'Transporta lo que lleva'
      : 'Deposita arena y barro',
);
useReloj(dt => {
  E.fase = (E.fase + dt * veloz.value) % 1000;
  if (!E.anda) return;
  E.anos += dt * 20;
  if (veloz.value > 2.1) E.hondo = Math.min(1, E.hondo + dt * 0.11 * (veloz.value - 1.5));
  else if (veloz.value < 1.4) E.capa = Math.min(1, E.capa + dt * 0.16 * (1.9 - veloz.value));
  if (E.anos >= 200) E.anda = false;
});
/* Perfil del río, visto de lado: pendiente fuerte al principio y casi nada al final */
const perfil = x => 34 + 150 * (1 - Math.exp(-x / 200));
const linea = Array.from({ length: 61 }, (_, i) => `${20 + i * 15.3} ${perfil(i * 15.3).toFixed(1)}`).join('L');
const barca = computed(() => {
  const x = (E.sitio / 100) * 860 + 10;
  return { x: 20 + x, y: perfil(x) };
});
/* Corte del valle */
const valle = computed(() => {
  const h = E.hondo,
    y0 = 330,
    fondo = y0 + 100 * h,
    a = tramo.value === 'alto' ? 32 : tramo.value === 'medio' ? 62 : 96;
  return {
    fondo,
    a,
    d: `M0 ${y0}H${480 - a - 105 * h}L${480 - a * (1 - 0.35 * h)} ${fondo + 22}H${480 + a * (1 - 0.35 * h)}L${480 + a + 105 * h} ${y0}H960V520H0z`,
  };
});
const nivel = computed(() => valle.value.fondo + 18 - E.agua * 0.24);
const desborda = computed(() => tramo.value !== 'alto' && E.agua >= 85);
const ancho = computed(() => {
  const { a } = valle.value,
    h = E.hondo,
    t = limita((valle.value.fondo + 22 - nivel.value) / (22 + 100 * h), 0, 1),
    inf = a * (1 - 0.35 * h);
  return inf + (a + 105 * h - inf) * t;
});
const piedras = computed(() => {
  const r = { 'Rocas grandes': 11, 'Cantos rodados': 7, 'Arena y grava': 3.5, 'Barro fino': 1.6 }[carga.value],
    n = r > 8 ? 5 : r > 5 ? 9 : 22;
  return Array.from({ length: n }, (_, i) => ({
    i,
    r,
    x: ((i * 137 + E.fase * 60) % (2 * ancho.value * 0.8)) - ancho.value * 0.8,
    y: r < 2 ? -((i * 7) % Math.max(8, valle.value.fondo + 14 - nivel.value)) : -r,
  }));
});
</script>

<template>
  <Simulador
    titulo="Un río, de la montaña al mar"
    pestana="El río"
    :misiones="MISIONES"
    :estado="() => ({ tramo, hondo: E.hondo, capa: E.capa, carga, agua: E.agua })"
  >
    <Tablero
      :ancho="960"
      :alto="520"
      :etiqueta="`Río en el ${TRAMOS[tramo].nombre.toLowerCase()}`"
      :toca="(x, y) => (y < 230 ? 'barca' : null)"
      :mueve="
        (k, x) => {
          E.sitio = limita(Math.round((x - 30) / 8.6), 0, 100);
        }
      "
    >
      <rect width="960" height="232" fill="#c5e4f6" /><path :d="`M0 20L${linea}L960 190V232H0z`" fill="#7fa65a" /><path
        d="M0 18L20 8L52 40L74 74L34 52z"
        fill="#fff"
      /><path :d="`M${linea}`" fill="none" stroke="#2f7fd1" stroke-width="8" /><path
        d="M890 186H960V232H890z"
        fill="#2f7fd1"
      />
      <path d="M330 60V215M622 60V215" stroke="#1e293b" stroke-width="2" stroke-dasharray="6 6" opacity=".5" /><g
        font-size="20"
        font-weight="700"
        fill="#1e293b"
        text-anchor="middle"
        ><text x="200" y="28">Curso alto</text><text x="476" y="28">Curso medio</text
        ><text x="770" y="28">Curso bajo</text></g
      ><text x="925" y="216" font-size="18" fill="#fff" text-anchor="middle" font-weight="700">Mar</text>
      <g :transform="`translate(${barca.x} ${barca.y - 4})`"
        ><path d="M-26 -14H26L16 2H-16z" fill="#b91c1c" stroke="#450a0a" stroke-width="2" /><path
          d="M0 -14V-50L24 -20H0"
          fill="#fff"
          stroke="#450a0a"
          stroke-width="2"
      /></g>
      <rect y="232" width="960" height="288" fill="#dceefa" /><path
        d="M0 232H960"
        stroke="#fff"
        stroke-width="6"
      /><text x="16" y="262" font-size="19" font-weight="700" fill="#1e293b">El valle, cortado</text>
      <path
        v-if="desborda"
        :d="`M${tramo === 'bajo' ? 60 : 210} 330H${tramo === 'bajo' ? 900 : 750}V318H${tramo === 'bajo' ? 60 : 210}z`"
        fill="#5aa0de"
      />
      <path
        :d="`M${480 - ancho} ${nivel}H${480 + ancho}L${480 + valle.a} ${valle.fondo + 24}H${480 - valle.a}z`"
        fill="#5aa0de"
      /><g :transform="`translate(480 ${valle.fondo + 21})`"
        ><circle v-for="p in piedras" :key="p.i" :cx="p.x" :cy="p.y" :r="p.r" fill="#6b5a45"
      /></g>
      <path :d="valle.d" fill="#a58460" /><path
        d="M0 420H960M0 470H960"
        stroke="#8a6c4b"
        stroke-width="3"
        opacity=".5"
      />
      <g v-if="E.capa > 0.02" fill="#e8cf94" stroke="#b99b5b" stroke-width="1.5"
        ><path
          :d="`M${480 - valle.a} ${352 - 18 * E.capa}L${480 - valle.a - 190} 330V${330 - 26 * E.capa}Q${480 - valle.a - 80} ${330 - 34 * E.capa} ${480 - valle.a} ${352 - 18 * E.capa}z`" /><path
          :d="`M${480 + valle.a} ${352 - 18 * E.capa}L${480 + valle.a + 190} 330V${330 - 26 * E.capa}Q${480 + valle.a + 80} ${330 - 34 * E.capa} ${480 + valle.a} ${352 - 18 * E.capa}z`"
      /></g>
    </Tablero>
    <div class="mandos">
      <Button
        :label="E.anda ? 'Pausa' : 'Dejar pasar el tiempo'"
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        @click="
          E.anos >= 200 && (E.anos = E.hondo = E.capa = 0);
          E.anda = !E.anda;
        "
      /><Deslizador v-model="E.sitio" nombre="Barca" :valor="TRAMOS[tramo].nombre" :min="0" :max="100" />
    </div>
    <div class="mandos">
      <Deslizador
        v-model="E.pend"
        nombre="Pendiente"
        :valor="E.pend < 15 ? 'casi llano' : E.pend < 50 ? 'suave' : 'fuerte'"
        :min="1"
        :max="100"
      /><Deslizador
        v-model="E.agua"
        nombre="Caudal"
        :valor="E.agua < 25 ? 'poca agua' : E.agua < 70 ? 'normal' : 'crecida'"
        :min="5"
        :max="100"
      />
    </div>
    <template #principal
      ><h2 class="lema">{{ TRAMOS[tramo].nombre }}</h2>
      <p>{{ TRAMOS[tramo].texto }}</p>
      <Datos
        :filas="[
          ['Velocidad del agua', `${numero(veloz, 1)} m/s`],
          ['Puede mover', carga],
          ['Ahora', hace],
          ['Valle excavado', `${Math.round(E.hondo * 100)} %`],
          ['Arena depositada', `${Math.round(E.capa * 100)} %`],
        ]"
    /></template>
    <template #mas>
      <h2>Tres trabajos</h2>
      <p>
        Un río erosiona (desgasta), transporta (lleva) y sedimenta (deja). Todo depende de lo deprisa que vaya el agua.
      </p>
      <h2>El delta</h2>
      <p>
        A veces el río deja tanta arena al llegar al mar que forma tierra nueva. Es lo que pasa en el delta del Ebro.
      </p>
      <p class="nota">Tallar un valle de verdad lleva miles de años. Aquí va mucho más deprisa.</p>
    </template>
  </Simulador>
</template>
