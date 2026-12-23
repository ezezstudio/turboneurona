<script setup>
import { computed, reactive } from 'vue';
import { calma, numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const E = reactive({ d: 12, vuelta: 0, rueda: false });
const u = 660 / (Math.PI * 16),
  X0 = 120,
  SUELO = 330;
const largo = computed(() => Math.PI * E.d),
  r = computed(() => (E.d * u) / 2),
  avance = computed(() => E.vuelta * largo.value * u);
useReloj(dt => {
  if (E.rueda) {
    E.vuelta = calma ? 1 : Math.min(1, E.vuelta + dt * 0.4);
    if (E.vuelta >= 1) E.rueda = false;
  }
});
const punto = computed(() => {
  const a = Math.PI / 2 + E.vuelta * 2 * Math.PI;
  return [X0 + avance.value + r.value * Math.cos(a), SUELO - r.value + r.value * Math.sin(a)];
});
/* Parte del borde que ya ha tocado el suelo */
const usado = computed(() => {
  const a0 = Math.PI / 2,
    a1 = a0 + E.vuelta * 2 * Math.PI,
    cx = X0 + avance.value,
    cy = SUELO - r.value,
    q = a => `${cx + r.value * Math.cos(a)} ${cy + r.value * Math.sin(a)}`;
  return E.vuelta > 0.995
    ? `M${q(a0)}A${r.value} ${r.value} 0 1 1 ${q(a0 + Math.PI)}A${r.value} ${r.value} 0 1 1 ${q(a0)}`
    : `M${q(a0)}A${r.value} ${r.value} 0 ${E.vuelta > 0.5 ? 1 : 0} 1 ${q(a1)}`;
});
const vuelta = computed({
  get: () => Math.round(E.vuelta * 100),
  set: v => {
    E.rueda = false;
    E.vuelta = v / 100;
  },
});
</script>

<template>
  <Simulador titulo="El número pi" pestana="Medidas" :misiones="MISIONES" :estado="() => ({ ...E })">
    <Tablero :ancho="980" :alto="450" :etiqueta="`Círculo de ${E.d} centímetros que ha dado ${vuelta} % de una vuelta`">
      <path :d="`M20 ${SUELO}H960`" stroke="#475569" stroke-width="4" />
      <path v-if="E.vuelta" :d="`M${X0} ${SUELO}h${avance}`" stroke="#e11d48" stroke-width="11" />
      <circle :cx="X0" :cy="SUELO - r" :r="r" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6" />
      <circle :cx="X0 + avance" :cy="SUELO - r" :r="r" fill="#bfe0d1" stroke="#0f766e" stroke-width="5" /><path
        v-if="E.vuelta"
        :d="usado"
        fill="none"
        stroke="#e11d48"
        stroke-width="7"
        opacity=".9"
      />
      <path
        :d="`M${punto.join(' ')}L${2 * (X0 + avance) - punto[0]} ${2 * (SUELO - r) - punto[1]}`"
        stroke="#0f766e"
        stroke-width="4"
      /><circle :cx="punto[0]" :cy="punto[1]" r="8" fill="#e11d48" />
      <g v-for="k in 3" :key="k" :opacity="avance >= k * E.d * u - 1 ? 1 : 0.25"
        ><rect :x="X0 + (k - 1) * E.d * u" :y="SUELO + 24" :width="E.d * u - 3" height="30" fill="#0f766e" /><text
          :x="X0 + (k - 0.5) * E.d * u"
          :y="SUELO + 46"
          text-anchor="middle"
          font-size="20"
          font-weight="700"
          fill="#fff"
          >{{ k }}</text
        ></g
      >
      <g :opacity="E.vuelta > 0.995 ? 1 : 0.25"
        ><rect :x="X0 + 3 * E.d * u" :y="SUELO + 24" :width="(Math.PI - 3) * E.d * u" height="30" fill="#d97706" /><text
          :x="X0 + Math.PI * E.d * u + 8"
          :y="SUELO + 47"
          font-size="20"
          font-weight="700"
          fill="#92400e"
          >y 0,14</text
        ></g
      >
      <text :x="X0" :y="SUELO + 88" font-size="19" fill="#475569">Cada barra verde mide lo mismo que el diámetro.</text>
    </Tablero>
    <div class="mandos">
      <Button
        label="Dar una vuelta"
        icon="pi pi-play"
        @click="
          E.vuelta = 0;
          E.rueda = true;
        "
      />
      <Deslizador
        v-model="vuelta"
        nombre="Rodar"
        :valor="vuelta === 100 ? 'vuelta entera' : `${vuelta} %`"
        :min="0"
        :max="100"
      /><Deslizador v-model="E.d" nombre="Diámetro" :valor="`${E.d} cm`" :min="2" :max="16" />
    </div>
    <template #principal>
      <Datos
        :filas="[
          ['Diámetro', `${E.d} cm`],
          ['Longitud del borde', `${numero(largo, 1)} cm`],
        ]"
      />
      <p class="cifra">{{ numero(largo, 1) }} : {{ E.d }} = 3,14…</p>
      <p>Da igual el tamaño del círculo: siempre sale lo mismo.</p>
    </template>
    <template #mas>
      <h2>Un número que no se acaba</h2>
      <p>Pi empieza por 3,14159265 y sigue sin fin ni repetición. En clase usamos 3,14.</p>
      <h2>Para qué sirve</h2>
      <p>Si sabes el diámetro de una rueda, puedes saber cuánto avanza en cada vuelta: diámetro × 3,14.</p>
    </template>
  </Simulador>
</template>
