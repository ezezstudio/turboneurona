<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { CIUDADES, CLIMAS, MESES, media } from '../../../datos/climas.js';
import mapa from '../../../datos/espana.json';
import { MISIONES } from './misiones.js';

const CON = [
  { id: 'temp', nombre: 'Temperatura' },
  { id: 'lluvia', nombre: 'Lluvia' },
];
const E = reactive({ id: 'palma', mes: 6, ver: 'temp' });
const c = computed(() => CIUDADES.find(q => q.id === E.id)),
  k = computed(() => CLIMAS[c.value.clima]);
const XY = q => (q.canarias ? [8 + q.x * 0.62, 73 + q.y * 0.75] : [q.x + 14, q.y + 4]);
const mezcla = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
/* Un solo tono para la lluvia; azul-blanco-rojo para la temperatura */
const color = q => {
  if (E.ver === 'lluvia') return mezcla([239, 246, 255], [29, 78, 216], Math.min(1, q.p[E.mes] / 170));
  const t = q.t[E.mes];
  return t < 12
    ? mezcla([37, 99, 235], [241, 245, 249], Math.max(0, t / 12))
    : mezcla([241, 245, 249], [220, 38, 38], Math.min(1, (t - 12) / 17));
};
const dato = q => (E.ver === 'temp' ? `${Math.round(q.t[E.mes])}°` : q.p[E.mes]);
const claro = q => (E.ver === 'lluvia' ? q.p[E.mes] < 85 : q.t[E.mes] > 5 && q.t[E.mes] < 21);
</script>

<template>
  <Simulador
    titulo="Climas de España"
    pestana="El clima"
    :misiones="MISIONES"
    :estado="() => ({ id: E.id, mes: E.mes })"
  >
    <template #titular><Opciones v-model="E.ver" :opciones="CON" etiqueta="Qué se ve en el mapa" /></template>
    <Tablero recorta :ancho="138" :alto="92" etiqueta="Mapa de España con siete lugares">
      <rect width="138" height="92" fill="#cfe6f4" /><g transform="translate(14 4)"
        ><path :d="mapa.francia + mapa.portugal" fill="#e7e2d6" /><path
          d="M-4 92L20 84L50 83L90 81L124 76V92z"
          fill="#e7e2d6" /><path :d="mapa.espana" fill="#f6e7c1" stroke="#a88b4a" stroke-width=".35"
      /></g>
      <rect x="1" y="69" width="50" height="22" fill="#cfe6f4" stroke="#64748b" stroke-width=".3" /><path
        :d="mapa.canarias"
        transform="translate(8 73) scale(.62 .75)"
        fill="#f6e7c1"
        stroke="#a88b4a"
        stroke-width=".5"
      />
      <g
        v-for="q in CIUDADES"
        :key="q.id"
        role="button"
        tabindex="0"
        :aria-label="`${q.nombre}: ${dato(q)}`"
        @click="E.id = q.id"
        @keydown.enter="E.id = q.id"
      >
        <circle
          :cx="XY(q)[0]"
          :cy="XY(q)[1] - (q.id === 'navacerrada' ? 3 : q.id === 'madrid' ? -3 : 0)"
          r="4.6"
          :fill="color(q)"
          :stroke="q.id === E.id ? '#0f172a' : '#64748b'"
          :stroke-width="q.id === E.id ? 1.1 : 0.4"
        />
        <text
          :x="XY(q)[0]"
          :y="XY(q)[1] + 1.4 - (q.id === 'navacerrada' ? 3 : q.id === 'madrid' ? -3 : 0)"
          text-anchor="middle"
          font-size="4"
          font-weight="700"
          :fill="claro(q) ? '#0f172a' : '#fff'"
          >{{ dato(q) }}</text
        >
      </g>
    </Tablero>
    <div class="mandos"><Deslizador v-model="E.mes" nombre="Mes" :valor="MESES[E.mes]" :min="0" :max="11" /></div>
    <div class="mandos"><Opciones v-model="E.id" :opciones="CIUDADES" etiqueta="Lugar" /></div>
    <template #principal>
      <h2 class="lema">{{ c.nombre }}</h2>
      <p>
        <strong>{{ k.nombre }}.</strong> {{ k.texto }}
      </p>
      <Climograma :t="c.t" :p="c.p" :marca="E.mes" :titulo="`Temperatura y lluvia de ${c.nombre}`" />
      <Datos
        :filas="[
          ['Temperatura media del año', `${numero(media(c.t), 1)} °C`],
          ['Lluvia en un año', `${numero(c.p.reduce((a, b) => a + b))} mm`],
          ['Del mes frío al caluroso', `${numero(Math.max(...c.t) - Math.min(...c.t), 1)} °C`],
        ]"
      />
      <h2 class="plantas">Plantas</h2>
      <p>{{ k.plantas }}</p>
    </template>
    <template #mas>
      <h2>Tres cosas que cambian el clima</h2>
      <p>
        La distancia al mar, que suaviza la temperatura. La altura: cuanto más subes, más frío hace. Y la latitud: el
        sur recibe el sol más de frente que el norte.
      </p>
      <h2>Tiempo y clima</h2>
      <p>El tiempo es lo que hace hoy. El clima es lo que suele hacer, y se calcula con los datos de muchos años.</p>
      <p class="nota">Datos medios de 1991 a 2020, de AEMET, consultados en Wikipedia.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.plantas {
  margin-top: 14px;
}
</style>
