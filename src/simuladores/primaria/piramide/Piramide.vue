<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { avanza, GRUPOS, inicia, INICIOS, mide } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  pais: 'maduro',
  hijos: 1.2,
  vida: 83,
  migra: 0,
  anos: 0,
  p: inicia(INICIOS[1]),
  inicio: mide(inicia(INICIOS[1])).total,
  sombra: inicia(INICIOS[1]),
});
function abre(id) {
  const q = INICIOS.find(x => x.id === id),
    p = inicia(q);
  Object.assign(E, { pais: id, hijos: q.hijos, vida: q.vida, migra: 0, anos: 0, p, inicio: mide(p).total, sombra: p });
}
function pasa(n) {
  for (let i = 0; i < n; i++) E.p = avanza(E.p, E);
  E.anos += n * 5;
}
const r = computed(() => mide(E.p)),
  k = computed(() => 330 / Math.max(45, ...E.p.h, ...E.p.m, ...E.sombra.h, ...E.sombra.m)),
  y = i => 500 - i * 24;
const contorno = computed(() => {
  const d = l => l.map((v, i) => `${v * k.value} ${y(i) + 22}L${v * k.value} ${y(i) - 2}`);
  return {
    h:
      'M' +
      d(E.sombra.h)
        .map(t =>
          t
            .split('L')
            .map(q => {
              const [a, b] = q.split(' ');
              return `${420 - a} ${b}`;
            })
            .join('L'),
        )
        .join('L'),
    m:
      'M' +
      d(E.sombra.m)
        .map(t =>
          t
            .split('L')
            .map(q => {
              const [a, b] = q.split(' ');
              return `${540 + +a} ${b}`;
            })
            .join('L'),
        )
        .join('L'),
  };
});
const forma = computed(() => {
  const { ninos, mayores } = r.value;
  return ninos > 30
    ? ['Población joven', 'Hay muchos niños. Harán falta escuelas y, dentro de unos años, trabajo.']
    : mayores > 20
      ? ['Población envejecida', 'Hay muchas personas mayores y pocas que se incorporan a trabajar.']
      : ['Población madura', 'Los grupos de edad se parecen bastante.'];
});
</script>

<template>
  <Simulador
    titulo="Pirámide de población"
    pestana="El país"
    :misiones="MISIONES"
    :estado="
      () => ({ pais: E.pais, hijos: E.hijos, anos: E.anos, total: r.total, inicio: E.inicio, mayores: r.mayores })
    "
  >
    <template #titular
      ><Opciones :model-value="E.pais" :opciones="INICIOS" etiqueta="País" @update:model-value="abre"
    /></template>
    <Tablero recorta :ancho="960" :alto="560" :etiqueta="`Pirámide de población después de ${E.anos} años`">
      <rect width="960" height="560" fill="#fff" />
      <g v-for="(g, i) in GRUPOS" :key="g"
        ><rect :x="420 - E.p.h[i] * k" :y="y(i)" :width="E.p.h[i] * k" height="20" fill="#2a78d6" class="barra" /><rect
          x="540"
          :y="y(i)"
          :width="E.p.m[i] * k"
          height="20"
          fill="#eb6834"
          class="barra"
        /><text x="480" :y="y(i) + 16" text-anchor="middle" font-size="15" fill="#475569">{{ g }}</text></g
      >
      <template v-if="E.anos"
        ><path :d="contorno.h" fill="none" stroke="#1e293b" stroke-width="2" stroke-dasharray="6 5" /><path
          :d="contorno.m"
          fill="none"
          stroke="#1e293b"
          stroke-width="2"
          stroke-dasharray="6 5"
      /></template>
      <g font-size="22" font-weight="700" fill="#1e293b"
        ><text x="30" y="36">Hombres</text><text x="930" y="36" text-anchor="end">Mujeres</text
        ><text x="480" y="26" text-anchor="middle" font-size="17" fill="#475569">Edad</text
        ><text x="30" y="548" font-size="17" font-weight="400" fill="#475569">{{
          E.anos ? 'A rayas, cómo era al principio' : 'Más larga, más personas'
        }}</text></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-model="E.hijos"
        nombre="Hijos por mujer"
        :valor="numero(E.hijos, 1)"
        :min="0.5"
        :max="6"
        :step="0.1"
      /><Deslizador
        v-model="E.vida"
        nombre="Esperanza de vida"
        :valor="`${E.vida} años`"
        :min="45"
        :max="90"
        :step="1"
      /><Deslizador
        v-model="E.migra"
        nombre="Llegan o se van"
        :valor="E.migra ? `${E.migra > 0 ? 'llegan' : 'se van'} ${Math.abs(E.migra)}.000 cada 5 años` : 'nadie'"
        :min="-40"
        :max="80"
        :step="5"
      />
    </div>
    <div class="mandos">
      <Button label="Pasar 5 años" icon="pi pi-step-forward" @click="pasa(1)" /><Button
        label="Pasar 25 años"
        icon="pi pi-forward"
        severity="secondary"
        @click="pasa(5)"
      /><Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="abre(E.pais)" />
    </div>
    <template #principal>
      <p>Han pasado {{ E.anos }} años</p>
      <h2 class="lema">{{ forma[0] }}</h2>
      <p>{{ forma[1] }}</p>
      <Datos
        :filas="[
          ['Habitantes', numero(r.total * 1000)],
          ['Al principio', numero(E.inicio * 1000)],
          ['De 0 a 14 años', `${numero(r.ninos)} %`],
          ['De 15 a 64 años', `${numero(r.adultos)} %`],
          ['De 65 o más', `${numero(r.mayores)} %`],
        ]"
      />
    </template>
    <template #mas
      ><h2>Cómo se lee</h2>
      <p>
        Cada barra es un grupo de edad. Abajo están los niños y arriba, los mayores. A la izquierda, los hombres; a la
        derecha, las mujeres, que suelen vivir más.
      </p>
      <p class="nota">Los dos países son inventados y el modelo está simplificado.</p></template
    >
  </Simulador>
</template>

<style scoped>
.barra {
  transition:
    x 0.4s,
    width 0.4s;
}
@media (prefers-reduced-motion: reduce) {
  .barra {
    transition: none;
  }
}
</style>
