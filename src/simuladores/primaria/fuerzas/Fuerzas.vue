<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { agarre, avanza, SUELOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ suelo: 'madera', masa: 10, empuje: 0, v: 0, x: 0, roza: 0, solo: 0, igual: 0 });
const s = computed(() => SUELOS.find(q => q.id === E.suelo)),
  max = computed(() => agarre(s.value, E.masa)),
  lado = computed(() => 90 + E.masa * 3);
useReloj(dt => {
  const r = avanza(E.v, E.empuje, max.value, E.masa, dt);
  /* A 12 m/s ya no acelera más: así no se sale de la vista */
  E.v = Math.min(12, r.v);
  E.roza = r.roza;
  E.x += E.v * dt;
  E.solo = E.v > 0 && !E.empuje ? E.solo + E.v * dt : 0;
  E.igual = E.v > 0.05 && E.empuje === max.value ? E.igual + dt : 0;
});
function para() {
  E.empuje = 0;
  E.v = 0;
  E.x = 0;
}
function cambia(id) {
  E.suelo = id;
  para();
}
const M = 90,
  marcas = computed(() => {
    const a = Math.floor(E.x) - 5;
    return Array.from({ length: 13 }, (_, i) => a + i)
      .filter(m => m >= 0)
      .map(m => ({ m, x: 430 + (m - E.x) * M }));
  });
const largo = f => (f ? 26 + f * 1.45 : 0);
</script>

<template>
  <Simulador
    titulo="Fuerzas y rozamiento"
    pestana="Medidas"
    :misiones="MISIONES"
    :estado="
      () => ({
        suelo: E.suelo,
        masa: E.masa,
        empuje: E.empuje,
        max,
        mueve: E.v > 0.05,
        solo: Math.floor(E.solo),
        igual: Math.floor(E.igual),
      })
    "
  >
    <template #titular
      ><Opciones :model-value="E.suelo" :opciones="SUELOS" etiqueta="Suelo" @update:model-value="cambia"
    /></template>
    <Tablero
      recorta
      :ancho="960"
      :alto="430"
      :etiqueta="E.v ? `La caja va a ${numero(E.v, 1)} metros por segundo` : 'La caja está quieta'"
    >
      <rect width="960" height="430" fill="#eaf4fb" /><rect y="300" width="960" height="130" :fill="s.color" /><path
        d="M0 300H960"
        :stroke="s.raya"
        stroke-width="5"
      />
      <g v-for="q in marcas" :key="q.m" :transform="`translate(${q.x} 300)`"
        ><path d="M0 0v18" :stroke="s.raya" stroke-width="4" /><text
          y="48"
          text-anchor="middle"
          font-size="18"
          fill="#334155"
          >{{ q.m }} m</text
        ><path
          :d="`M${30 + ((q.m * 37) % 40)} ${72 + ((q.m * 23) % 40)}h${14 + ((q.m * 7) % 16)}`"
          :stroke="s.raya"
          stroke-width="4"
          stroke-linecap="round"
      /></g>
      <rect
        :x="430 - lado / 2"
        :y="300 - lado"
        :width="lado"
        :height="lado"
        rx="5"
        fill="#d97757"
        stroke="#7c3a22"
        stroke-width="4"
      /><text x="430" :y="308 - lado / 2" text-anchor="middle" font-size="25" font-weight="700" fill="#fff"
        >{{ E.masa }} kg</text
      >
      <g fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"
        ><path
          v-if="E.empuje"
          :d="`M${430 + lado / 2 + 8} ${300 - lado * 0.6}h${largo(E.empuje)}m-18 -16l18 16l-18 16`"
          stroke="#1d4ed8" /><path
          v-if="E.roza"
          :d="`M${430 - lado / 2 - 8} 282h${-largo(E.roza)}m18 -16l-18 16l18 16`"
          stroke="#b91c1c"
      /></g>
      <g font-size="22" font-weight="700"
        ><text x="930" y="44" text-anchor="end" fill="#1d4ed8">Empuje: {{ E.empuje }} N</text
        ><text x="30" y="44" fill="#b91c1c">Rozamiento: {{ E.roza }} N</text></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-model="E.empuje"
        nombre="Empuje"
        :valor="`${E.empuje} N`"
        :min="0"
        :max="150"
        :step="1"
      /><Deslizador v-model="E.masa" nombre="Masa de la caja" :valor="`${E.masa} kg`" :min="5" :max="20" :step="5" />
    </div>
    <div class="mandos">
      <Button label="Soltar" icon="pi pi-stop" @click="E.empuje = 0" /><Button
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        @click="para"
      />
    </div>
    <template #principal>
      <p>Velocidad</p>
      <p class="cifra">{{ numero(E.v, 1) }} m/s</p>
      <p>
        {{
          !E.v
            ? E.empuje
              ? 'Empujas, pero el rozamiento empuja lo mismo hacia el otro lado.'
              : 'Nadie la empuja.'
            : E.empuje > max
              ? E.v >= 12
                ? 'Va a la velocidad máxima de este simulador.'
                : 'Cada vez va más deprisa.'
              : E.empuje === max
                ? 'Las fuerzas se compensan: va siempre igual.'
                : 'El rozamiento gana y la frena.'
        }}
      </p>
      <Datos
        :filas="[
          ['Empuje', `${E.empuje} N`],
          ['Rozamiento ahora', `${E.roza} N`],
          ['Rozamiento máximo', `${max} N`],
        ]"
      />
    </template>
    <template #mas
      ><h2>El rozamiento ayuda</h2>
      <p>Sin rozamiento no podrías andar: resbalarías. Las suelas y los neumáticos llevan dibujo para agarrar más.</p>
      <h2>¿Y para reducirlo?</h2>
      <p>Se usan ruedas, aceite o superficies muy lisas.</p></template
    >
  </Simulador>
</template>
