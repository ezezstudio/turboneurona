<script setup>
import { computed, reactive } from 'vue';
import { TIERRAS, mapaX, mapaY } from '../../../motor/mundo.js';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

/* h: horas de diferencia con el meridiano 0, en invierno (hemisferio norte) */
const LUGARES = [
  { id: 'losangeles', nombre: 'Los Ángeles', lon: -118, lat: 34, h: -8, pais: 'Estados Unidos' },
  { id: 'nuevayork', nombre: 'Nueva York', lon: -74, lat: 41, h: -5, pais: 'Estados Unidos' },
  { id: 'buenosaires', nombre: 'Buenos Aires', lon: -58, lat: -35, h: -3, pais: 'Argentina' },
  { id: 'canarias', nombre: 'Canarias', lon: -16, lat: 28, h: 0, pais: 'España', abajo: true },
  { id: 'madrid', nombre: 'Madrid', lon: -4, lat: 40, h: 1, pais: 'España' },
  { id: 'cairo', nombre: 'El Cairo', lon: 31, lat: 30, h: 2, pais: 'Egipto' },
  { id: 'nairobi', nombre: 'Nairobi', lon: 37, lat: -1, h: 3, pais: 'Kenia' },
  { id: 'delhi', nombre: 'Nueva Delhi', lon: 77, lat: 29, h: 5.5, pais: 'India' },
  { id: 'pekin', nombre: 'Pekín', lon: 116, lat: 40, h: 8, pais: 'China' },
  { id: 'tokio', nombre: 'Tokio', lon: 140, lat: 35, h: 9, pais: 'Japón', abajo: true },
  { id: 'brisbane', nombre: 'Brisbane', lon: 153, lat: -27, h: 10, pais: 'Australia' },
];
const E = reactive({ madrid: 10, lugar: 'nuevayork', anda: false });
const DIAS = ['domingo', 'lunes', 'martes'];
const en = l => {
  const t = E.madrid - 1 + l.h;
  return { t: ((t % 24) + 24) % 24, salto: Math.floor(t / 24) };
};
const reloj = t => {
  const m = Math.round(t * 60) % 1440;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};
const l = computed(() => LUGARES.find(q => q.id === E.lugar)),
  alli = computed(() => en(l.value)),
  dif = computed(() => l.value.h - 1);
/* Longitud donde es mediodía */
const sol = computed(() => (((12 - (E.madrid - 1)) * 15 + 540) % 360) - 180);
const noches = computed(() => {
  const c = mapaX(sol.value) + 180;
  return [c - 720, c - 360, c, c + 360].map(x => x - 90).filter(x => x < 360 && x > -180);
});
useReloj(dt => {
  if (E.anda) {
    E.madrid = (E.madrid + dt * 1.5) % 24;
  }
});
const hora = computed({
  get: () => (Math.round(E.madrid * 2) / 2) % 24,
  set: v => {
    E.anda = false;
    E.madrid = v;
  },
});
const momento = t =>
  t < 6
    ? 'Casi todo el mundo duerme.'
    : t < 9
      ? 'Es hora de levantarse.'
      : t < 14
        ? 'Es por la mañana.'
        : t < 20
          ? 'Es por la tarde.'
          : t < 23
            ? 'Ya es de noche.'
            : 'Es hora de dormir.';
const difTexto = computed(() => {
  const h = Math.abs(dif.value),
    t = `${Math.floor(h)} ${Math.floor(h) === 1 ? 'hora' : 'horas'}${h % 1 ? ' y media' : ''}`;
  return !h ? 'La misma hora' : `${t} ${dif.value > 0 ? 'más' : 'menos'}`;
});
</script>

<template>
  <Simulador
    titulo="Husos horarios"
    pestana="Qué hora es"
    :misiones="MISIONES"
    :estado="() => ({ madrid: hora, lugar: E.lugar, alli: (Math.round(alli.t * 2) / 2) % 24, salto: alli.salto })"
  >
    <Tablero recorta :ancho="360" :alto="160" etiqueta="Mapa del mundo con zonas de día y de noche">
      <rect width="360" height="160" fill="#a9d6f0" /><path :d="TIERRAS" fill="#6ba368" />
      <path
        :d="Array.from({ length: 25 }, (_, i) => `M${i * 15 - 7.5} 0V160`).join('')"
        stroke="#fff"
        stroke-width=".4"
        opacity=".75"
      />
      <rect v-for="x in noches" :key="x" :x="x" width="180" height="160" fill="#0b1540" opacity=".55" />
      <g :transform="`translate(${mapaX(sol)} 9)`"
        ><circle r="5" fill="#fbbf24" stroke="#92400e" stroke-width=".5"
      /></g>
      <g
        v-for="q in LUGARES"
        :key="q.id"
        role="button"
        tabindex="0"
        :aria-label="q.nombre"
        @click="E.lugar = q.id"
        @keydown.enter="E.lugar = q.id"
      >
        <circle :cx="mapaX(q.lon)" :cy="mapaY(q.lat)" r="8" fill="transparent" /><circle
          :cx="mapaX(q.lon)"
          :cy="mapaY(q.lat)"
          :r="q.id === E.lugar ? 3.6 : 2.4"
          :fill="q.id === E.lugar ? '#e11d48' : q.id === 'madrid' ? '#0369a1' : '#fff'"
          stroke="#1e293b"
          stroke-width=".7"
        />
        <text
          :x="mapaX(q.lon)"
          :y="mapaY(q.lat) + (q.abajo ? 10.5 : -5.5)"
          text-anchor="middle"
          font-size="7.4"
          font-weight="700"
          fill="#fff"
          stroke="#0f172a"
          stroke-width="1.8"
          paint-order="stroke"
          >{{ reloj(en(q).t) }}</text
        >
      </g>
    </Tablero>
    <div class="mandos">
      <Button
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        :label="E.anda ? 'Pausa' : 'Pasar el día'"
        @click="E.anda = !E.anda"
      /><Deslizador v-model="hora" nombre="Hora en Madrid" :valor="reloj(hora)" :min="0" :max="23.5" :step="0.5" />
    </div>
    <div class="mandos"><Opciones v-model="E.lugar" :opciones="LUGARES" etiqueta="Lugar" /></div>
    <template #principal>
      <h2 class="lema">{{ l.nombre }}, {{ l.pais }}</h2>
      <p class="cifra">{{ reloj(alli.t) }} del {{ DIAS[alli.salto + 1] }}</p>
      <p>{{ momento(alli.t) }}</p>
      <Datos
        :filas="[
          ['En Madrid', `${reloj(E.madrid)} del lunes`],
          ['Diferencia con Madrid', difTexto],
        ]"
      />
    </template>
    <template #mas>
      <h2>La Tierra gira</h2>
      <p>
        Tarda 24 horas en dar una vuelta. Por eso se reparte en 24 husos: mientras a unos les da el sol, en el otro lado
        es de noche.
      </p>
      <h2>Hacia el este, más tarde</h2>
      <p>
        El sol sale antes en el este. Si viajas hacia el este tienes que adelantar el reloj; hacia el oeste, atrasarlo.
      </p>
      <h2>Horas de invierno</h2>
      <p>
        Aquí usamos el horario de invierno de España. Algunos países cambian la hora en verano y otros no, así que la
        diferencia puede variar.
      </p>
    </template>
  </Simulador>
</template>
