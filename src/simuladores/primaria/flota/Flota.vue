<script setup>
import { computed, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { LIQUIDOS, MATERIALES } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 'libre', gramos: 500, vol: 300, liquido: 'agua', y: 330, v: 0, t: 0, min: false, max: false });
const mat = computed(() => MATERIALES.find(m => m.id === E.id)),
  liq = computed(() => LIQUIDOS.find(l => l.id === E.liquido));
const masa = computed(() => (mat.value.d ? Math.round(mat.value.d * E.vol) : E.gramos)),
  densidad = computed(() => mat.value.d ?? E.gramos / E.vol);
const SUP = 170,
  FONDO = 460,
  lado = computed(() => Math.cbrt(E.vol) * 18);
const dentro = computed(() => limita((E.y + lado.value - SUP) / lado.value, 0, 1));
const peso = computed(() => masa.value * 0.0098),
  empuje = computed(() => liq.value.d * E.vol * dentro.value * 0.0098);
const caso = computed(() =>
  Math.abs(densidad.value - liq.value.d) < 0.001 ? 'igual' : densidad.value < liq.value.d ? 'flota' : 'hunde',
);
/* La flecha crece con la fuerza, pero sin salirse del dibujo */
const flecha = f => 22 + (88 * f) / (f + 5);
useReloj(dt => {
  E.t += dt;
  const n = 4,
    h = dt / n;
  for (let i = 0; i < n; i++) {
    const a = 420 * (1 - (liq.value.d * dentro.value) / densidad.value);
    E.v = (E.v + limita(a, -900, 420) * h) * Math.exp(-h * (dentro.value > 0 ? 3.2 : 0.2));
    E.y += E.v * h;
    if (E.y + lado.value > FONDO) {
      E.y = FONDO - lado.value;
      E.v = Math.min(0, E.v);
    }
  }
});
watch(
  () => [E.id, E.vol],
  () => {
    if (E.id === 'madera') {
      if (E.vol <= 150) E.min = true;
      if (E.vol >= 700) E.max = true;
    }
  },
);
</script>

<template>
  <Simulador
    titulo="¿Flota o se hunde?"
    pestana="Medidas"
    :misiones="MISIONES"
    :estado="() => ({ id: E.id, masa, densidad, liquido: E.liquido, maderas: E.min && E.max })"
  >
    <template #titular><Opciones v-model="E.id" :opciones="MATERIALES" etiqueta="Material" /></template>
    <Tablero recorta :ancho="960" :alto="480" :etiqueta="`Un bloque en ${liq.nombre.toLowerCase()}: ${caso}`">
      <rect width="960" height="480" fill="#f1f5f9" /><rect
        x="120"
        :y="SUP"
        width="720"
        :height="FONDO - SUP"
        :fill="liq.color"
      />
      <g :transform="`translate(${480 - lado / 2} ${E.y})`"
        ><rect :width="lado" :height="lado" rx="5" :fill="mat.color" stroke="#334155" stroke-width="3"
      /></g>
      <rect x="120" :y="SUP" width="720" :height="FONDO - SUP" :fill="liq.color" opacity=".32" /><path
        :d="`M120 ${SUP}H840`"
        stroke="#fff"
        stroke-width="3"
      /><path d="M120 90V460H840V90" fill="none" stroke="#475569" stroke-width="8" stroke-linejoin="round" />
      <g fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"
        ><path :d="`M480 ${E.y + lado / 2}v${flecha(peso)}m-13 -14l13 14l13 -14`" stroke="#b91c1c" /><path
          v-if="empuje > 0.01"
          :d="`M480 ${E.y + lado / 2}v${-flecha(empuje)}m-13 14l13 -14l13 14`"
          stroke="#1d4ed8"
      /></g>
      <g font-size="21" font-weight="700"
        ><text x="150" y="126" fill="#b91c1c">↓ Peso</text><text x="150" y="156" fill="#1d4ed8">↑ Empuje</text
        ><text x="815" y="156" text-anchor="end" fill="#1e293b">{{ liq.nombre }}</text></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-if="!mat.d"
        v-model="E.gramos"
        nombre="Masa"
        :valor="`${numero(E.gramos)} g`"
        :min="50"
        :max="1000"
        :step="10"
      /><Deslizador v-model="E.vol" nombre="Volumen" :valor="`${E.vol} cm³`" :min="50" :max="800" :step="10" />
    </div>
    <div class="mandos"><Opciones v-model="E.liquido" :opciones="LIQUIDOS" etiqueta="Líquido" /></div>
    <template #principal>
      <h2 class="lema">{{ { flota: 'Flota', hunde: 'Se hunde', igual: 'Se queda donde está' }[caso] }}</h2>
      <p>Densidad del bloque</p>
      <p class="cifra">{{ numero(densidad, 2) }} g/cm³</p>
      <p>{{ numero(masa) }} g : {{ E.vol }} cm³</p>
      <Datos
        :filas="[
          [`Densidad: ${liq.nombre.toLowerCase()}`, `${numero(liq.d, 2)} g/cm³`],
          ['Parte que asoma', caso === 'flota' ? `${Math.round(100 * (1 - densidad / liq.d))} %` : 'nada'],
          ['Peso', `${numero(peso, 1)} N`],
          ['Empuje', `${numero(empuje, 1)} N`],
        ]"
      />
    </template>
    <template #mas
      ><h2>La regla</h2>
      <p>Si el bloque es menos denso que el líquido, flota. Si es más denso, se hunde. Da igual lo grande que sea.</p>
      <h2>¿Y los barcos de hierro?</h2>
      <p>Un barco está hueco. Contando el aire que lleva dentro, es menos denso que el agua.</p></template
    >
  </Simulador>
</template>
