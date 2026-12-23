<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

const E = reactive({ a: 60, visible: true, transportador: true, aOjo: false });
const CX = 480,
  CY = 270,
  R = 200,
  L = 230;
const P = (g, r) => [CX + r * Math.cos((g * Math.PI) / 180), CY - r * Math.sin((g * Math.PI) / 180)];
const TIPOS = [
  [1, 'Ángulo nulo', 'Los dos lados están uno encima del otro.'],
  [90, 'Ángulo agudo', 'Mide menos de 90°.'],
  [91, 'Ángulo recto', 'Mide justo 90°, como la esquina de una hoja.'],
  [180, 'Ángulo obtuso', 'Mide más de 90° y menos de 180°.'],
  [181, 'Ángulo llano', 'Mide 180° y parece una línea recta.'],
  [360, 'Ángulo cóncavo', 'Mide más de 180°.'],
  [361, 'Ángulo completo', 'Ha dado la vuelta entera: 360°.'],
];
const tipo = computed(() => TIPOS.find(t => E.a < t[0]));
const arco = computed(() => {
  const [x, y] = P(E.a, 62);
  return E.a >= 360
    ? `M${CX + 62} ${CY}A62 62 0 1 0 ${CX - 62} ${CY}A62 62 0 1 0 ${CX + 62} ${CY}`
    : `M${CX} ${CY}H${CX + 62}A62 62 0 ${E.a > 180 ? 1 : 0} 0 ${x} ${y}z`;
});
const toca = (x, y) => {
  const [a, b] = P(E.a, L);
  return Math.hypot(x - a, y - b) < 36 ? 'lado' : null;
};
function mueve(k, x, y) {
  let g = Math.round((Math.atan2(CY - y, x - CX) * 180) / Math.PI);
  if (g < 0) g += 360;
  E.a = g;
  if (!E.visible) E.aOjo = true;
}
function esconde() {
  E.visible = !E.visible;
  if (!E.visible) {
    E.transportador = false;
    E.aOjo = false;
  }
}
const marcas = Array.from({ length: 72 }, (_, i) => i * 5);
</script>

<template>
  <Simulador titulo="Medidor de ángulos" pestana="El ángulo" :misiones="MISIONES" :estado="() => ({ ...E })">
    <Tablero
      :ancho="960"
      :alto="540"
      :etiqueta="E.visible ? `Ángulo de ${E.a} grados` : 'Ángulo con la medida escondida'"
      :toca="toca"
      :mueve="mueve"
    >
      <g v-if="E.transportador">
        <circle :cx="CX" :cy="CY" :r="R" fill="#dcebf7" stroke="#5b87ad" stroke-width="2" />
        <path
          v-for="g in marcas"
          :key="g"
          :d="`M${P(g, R).join(' ')}L${P(g, g % 10 ? R - 9 : R - 17).join(' ')}`"
          stroke="#5b87ad"
          stroke-width="1.6"
        />
        <text
          v-for="g in marcas.filter(g => g % 30 === 0)"
          :key="'t' + g"
          :x="P(g, R - 34)[0]"
          :y="P(g, R - 34)[1] + 6"
          text-anchor="middle"
          font-size="18"
          fill="#1e3a52"
          >{{ g }}</text
        >
      </g>
      <path v-if="E.a === 90" :d="`M${CX + 44} ${CY}v-44h-44`" fill="#fbc3a8" stroke="#c2410c" stroke-width="3" /><path
        v-else
        :d="arco"
        fill="#fbc3a8"
        stroke="#c2410c"
        stroke-width="3"
      />
      <path
        :d="`M${CX + L} ${CY}H${CX}L${P(E.a, L).join(' ')}`"
        fill="none"
        stroke="#b4232a"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle class="asa" :cx="P(E.a, L)[0]" :cy="P(E.a, L)[1]" r="16" stroke-width="5" />
      <text v-if="E.visible" x="30" y="60" font-size="46" font-weight="700" fill="#1e293b">{{ E.a }}°</text>
    </Tablero>
    <div class="mandos">
      <Button
        :label="E.visible ? 'Esconder la medida' : 'Enseñar la medida'"
        :icon="E.visible ? 'pi pi-eye-slash' : 'pi pi-eye'"
        @click="esconde"
      />
      <Button
        v-if="E.visible"
        :label="E.transportador ? 'Quitar el transportador' : 'Poner el transportador'"
        severity="secondary"
        @click="E.transportador = !E.transportador"
      />
      <Deslizador
        v-model="E.a"
        nombre="Abertura"
        :valor="E.visible ? `${E.a}°` : 'escondida'"
        :min="0"
        :max="360"
        @update:model-value="E.visible || (E.aOjo = true)"
      />
    </div>
    <template #principal>
      <template v-if="E.visible"
        ><h2 class="lema">{{ tipo[1] }}</h2>
        <p>{{ tipo[2] }}</p>
        <Datos
          :filas="[
            [
              'Para llegar a uno recto',
              E.a < 90 ? `faltan ${90 - E.a}°` : E.a === 90 ? 'ya lo es' : `sobran ${E.a - 90}°`,
            ],
            ['Para la vuelta completa', `faltan ${360 - E.a}°`],
          ]"
      /></template>
      <template v-else
        ><h2 class="lema">¿Cuánto mide?</h2>
        <p>Piensa un número y luego enseña la medida para ver si has acertado.</p></template
      >
    </template>
    <template #mas>
      <h2>Los lados no importan</h2>
      <p>Un ángulo mide cuánto se abren los lados, no lo largos que son.</p>
      <h2>¿Por qué 360?</h2>
      <p>
        La costumbre viene de Babilonia. Es un número muy cómodo, porque se puede dividir entre 2, 3, 4, 5, 6, 8, 9, 10
        y 12.
      </p>
    </template>
  </Simulador>
</template>
