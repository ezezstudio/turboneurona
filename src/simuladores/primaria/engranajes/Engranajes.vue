<script setup>
import { computed, reactive, ref, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { DIENTES, encaja, radio, rueda } from './modelo.js';
import { MISIONES } from './misiones.js';

const COLORES = ['#3b82c4', '#e0a52e', '#4f9d69'],
  NOMBRES = ['Primera', 'Segunda', 'Tercera'];
const E = reactive({ n: 2, z: [16, 16, 16], a: 0, gira: true, medias: [16] });
useReloj(dt => {
  if (E.gira) E.a += ((dt * 10) / 60) * 2 * Math.PI;
});
const k = ref(1);
const ruedas = computed(() => {
  const l = [];
  let x = 0,
    a = E.a;
  for (let i = 0; i < E.n; i++) {
    const z = E.z[i];
    if (i) {
      x += radio(E.z[i - 1]) + radio(z);
      a = encaja(a, E.z[i - 1], z);
    }
    l.push({ i, z, x, a, d: rueda(z), vueltas: ((E.a / 2 / Math.PI) * E.z[0]) / z, rpm: (10 * E.z[0]) / z });
  }
  const total = radio(l[0].z) + x + radio(l.at(-1).z);
  /* las ruedas crecen hasta llenar el dibujo */ k.value = Math.min(
    1.6,
    900 / (total + 16),
    300 / (2 * radio(Math.max(...l.map(r => r.z))) + 16),
  );
  return l.map(r => ({ ...r, x: 480 + (r.x + radio(l[0].z) - total / 2) * k.value }));
});
const ultima = computed(() => ruedas.value.at(-1));
watch(
  () => [E.n, E.z[0], E.z[2]],
  () => {
    E.medias = [E.z[1]];
  },
);
watch(
  () => E.z[1],
  z => {
    if (E.n === 3 && !E.medias.includes(z)) E.medias.push(z);
  },
);
</script>

<template>
  <Simulador
    titulo="Engranajes"
    pestana="Las vueltas"
    :misiones="MISIONES"
    :estado="() => ({ n: E.n, razon: E.z[0] / ultima.z, rpm: ultima.rpm, medias: E.n === 3 ? E.medias.length : 0 })"
  >
    <template #titular
      ><Opciones
        v-model="E.n"
        :opciones="[
          { id: 2, nombre: '2 ruedas' },
          { id: 3, nombre: '3 ruedas' },
        ]"
        etiqueta="Cuántas ruedas"
    /></template>
    <Tablero recorta :ancho="960" :alto="400" :etiqueta="`${E.n} ruedas dentadas engranadas`">
      <rect width="960" height="400" fill="#f1f5f9" />
      <g v-for="r in ruedas" :key="r.i" :transform="`translate(${r.x} 200)`"
        ><g :transform="`rotate(${(r.a * 180) / Math.PI}) scale(${k})`"
          ><path :d="r.d" :fill="COLORES[r.i]" stroke="#334155" stroke-width="3" stroke-linejoin="round" /><circle
            :cx="radio(r.z) * 0.62"
            r="5"
            fill="#1e293b" /></g
        ><circle r="15" fill="#fff" stroke="#334155" stroke-width="3" />
        <path
          :d="
            r.i % 2
              ? 'M22 -192A40 40 0 0 0 -22 -192m16 -3l-16 3l2 -17'
              : 'M-22 -192A40 40 0 0 1 22 -192m-16 -3l16 3l-2 -17'
          "
          transform="translate(0 20)"
          fill="none"
          stroke="#1e293b"
          stroke-width="5"
          stroke-linecap="round"
          stroke-linejoin="round"
        /><text y="190" text-anchor="middle" font-size="26" font-weight="700" fill="#1e293b">{{ r.z }}</text></g
      >
    </Tablero>
    <div class="zs">
      <div v-for="i in E.n" :key="i">
        <strong>{{ NOMBRES[i - 1] }} rueda: dientes</strong
        ><Opciones
          v-model="E.z[i - 1]"
          :opciones="DIENTES"
          :etiqueta="`Dientes de la ${NOMBRES[i - 1].toLowerCase()} rueda`"
        />
      </div>
    </div>
    <div class="mandos">
      <Button
        :label="E.gira ? 'Pausa' : 'Girar'"
        :icon="E.gira ? 'pi pi-pause' : 'pi pi-play'"
        @click="E.gira = !E.gira"
      /><Button label="Contar desde cero" icon="pi pi-undo" severity="secondary" @click="E.a = 0" />
    </div>
    <template #principal>
      <h2 class="lema">
        {{
          E.z[0] === ultima.z
            ? 'Giran igual de rápido'
            : ultima.z < E.z[0]
              ? `La última va ${numero(E.z[0] / ultima.z, 2)} veces más rápido`
              : `La última va ${numero(ultima.z / E.z[0], 2)} veces más despacio`
        }}
      </h2>
      <p>La primera y la última giran hacia {{ E.n === 3 ? 'el mismo lado' : 'lados contrarios' }}.</p>
      <Datos
        :filas="
          ruedas.map(r => [
            `${NOMBRES[r.i]}: ${numero(r.rpm, 1)} por minuto`,
            `${numero(Math.floor(r.vueltas * 10 + 1e-9) / 10, 1)} vueltas`,
          ])
        "
      />
    </template>
    <template #mas
      ><h2>Dónde hay engranajes</h2>
      <p>
        En un reloj de agujas, en un exprimidor, en una batidora de mano y en la caja de cambios de un coche. En una
        bici, las ruedas dentadas no se tocan: las une la cadena, y por eso giran hacia el mismo lado.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.zs {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 28px;
  margin-top: 14px;
}
.zs strong {
  display: block;
  margin-bottom: 4px;
}
</style>
