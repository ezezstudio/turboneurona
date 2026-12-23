<script setup>
import { computed, reactive } from 'vue';
import { limita } from '../../../motor/usos.js';
import { caja1, caja2, ESQUINAS, FRENTES, txt, va } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
    { id: 1, nombre: 'Un punto' },
    { id: 2, nombre: 'Dos puntos' },
  ],
  VER = [
    { id: true, nombre: 'Con líneas' },
    { id: false, nombre: 'Sin líneas' },
  ];
const E = reactive({ modo: 1, x: 640, y: 220, a: 200, b: 800, fondo: 45, guias: true });
const f = computed(() => (E.modo === 1 ? [E.x, E.y] : [E.a, E.y])),
  g = computed(() => [E.b, E.y]),
  t = computed(() => E.fondo / 100);
const cajas = computed(() =>
  E.modo === 1
    ? FRENTES.map(q => ({ ...q, ...caja1(q.c, f.value, t.value) })).sort(
        (p, q) => Math.abs(q.c[0] + q.c[2] / 2 - E.x) - Math.abs(p.c[0] + p.c[2] / 2 - E.x),
      )
    : ESQUINAS.map(q => ({ ...q, ...caja2(q.c, f.value, g.value, t.value * 2) })),
);
const puntos = computed(() =>
  E.modo === 1
    ? [['x', E.x]]
    : [
        ['a', E.a],
        ['b', E.b],
      ],
);
const gente = computed(() => [0, 0.45, 0.7, 0.84].map(k => ({ p: va([320, 530], f.value, k), s: 1 - k })));
const toca = (x, y) => {
  const l = puntos.value.map(([k, v]) => [k, Math.hypot(v - x, E.y - y)]).sort((p, q) => p[1] - q[1])[0];
  return l[1] < 48 ? l[0] : null;
};
function mueve(k, x, y) {
  E[k] = Math.round(limita(x, 15, 945));
  E.y = Math.round(limita(y, 60, 500));
  if (E.modo === 2) {
    if (k === 'a') E.a = Math.min(E.a, 300);
    else E.b = Math.max(E.b, 690);
  }
}
const altura = computed(() => {
  const s = E.y;
  return s < 185
    ? ['Vista de pájaro', 'El horizonte está por encima de los tejados: los ves desde arriba.']
    : s > 420
      ? ['Vista de hormiga', 'El horizonte está casi en el suelo: todo se ve desde abajo.']
      : ['A pie de calle', 'El horizonte está a media altura, más o menos como tus ojos.'];
});
</script>

<template>
  <Simulador
    titulo="Taller de perspectiva"
    pestana="El dibujo"
    :misiones="MISIONES"
    :estado="() => ({ modo: E.modo, x: E.x, y: E.y, a: E.a, b: E.b })"
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Puntos de fuga" /></template>
    <Tablero
      recorta
      :ancho="960"
      :alto="560"
      :toca="toca"
      :mueve="mueve"
      etiqueta="Calle en perspectiva. Arrastra el punto rojo"
    >
      <rect width="960" height="560" fill="#dbeafe" /><rect :y="E.y" width="960" :height="560 - E.y" fill="#d3dec0" />
      <polygon v-if="E.modo === 1" :points="txt([f, [260, 560], [700, 560]])" fill="#b6bfca" /><polygon
        v-if="E.modo === 1"
        :points="txt([f, [472, 560], [488, 560]])"
        fill="#fff"
      />
      <template v-if="E.modo === 1"
        ><g v-for="(q, i) in [...gente].reverse()" :key="i" :transform="`translate(${q.p[0]},${q.p[1]}) scale(${q.s})`"
          ><circle cy="-96" r="14" fill="#7c4a2d" /><path d="M-15 -78H15L12 -34H8V0H-8V-34H-12z" fill="#7c3aed" /></g
      ></template>
      <g v-if="E.guias" stroke="#dc2626" stroke-width="1.600" stroke-dasharray="7 6"
        ><template v-for="q in cajas" :key="q.id"
          ><template v-for="(p, i) in q.guias" :key="i"
            ><path :d="`M${p}L${f}`" /><path v-if="E.modo === 2" :d="`M${p}L${g}`" /></template></template
      ></g>
      <g v-for="q in cajas" :key="q.id"
        ><polygon
          v-for="([k, l], i) in q.caras"
          :key="i"
          :points="txt(l)"
          :fill="q.k[k]"
          stroke="#1e293b"
          stroke-width="2.500"
          stroke-linejoin="round"
      /></g>
      <path :d="`M0 ${E.y}H960`" stroke="#0369a1" stroke-width="3" /><text
        :x="puntos[0][1] < 150 ? 480 : 14"
        :y="E.y - 12"
        font-size="20"
        font-weight="700"
        fill="#075985"
        class="rot"
        >Horizonte</text
      >
      <circle
        v-for="[k, v] in puntos"
        :key="k"
        :cx="v"
        :cy="E.y"
        r="15"
        fill="#dc2626"
        stroke="#fff"
        stroke-width="4"
      />
    </Tablero>
    <div class="mandos">
      <Deslizador
        v-model="E.y"
        nombre="Altura del horizonte"
        :valor="`${Math.round((500 - E.y) / 4.4)} %`"
        :min="60"
        :max="500"
        :step="5"
      /><Deslizador
        v-if="E.modo === 1"
        v-model="E.x"
        nombre="Punto de fuga"
        :valor="E.x < 420 ? 'a la izquierda' : E.x > 540 ? 'a la derecha' : 'en el centro'"
        :min="15"
        :max="945"
        :step="5"
      /><template v-else
        ><Deslizador v-model="E.a" nombre="Punto izquierdo" :valor="E.a" :min="15" :max="300" :step="5" /><Deslizador
          v-model="E.b"
          nombre="Punto derecho"
          :valor="E.b"
          :min="690"
          :max="945"
          :step="5" /></template
      ><Deslizador
        v-model="E.fondo"
        nombre="Largo de los edificios"
        :valor="`${E.fondo} %`"
        :min="10"
        :max="80"
        :step="5"
      />
    </div>
    <div class="mandos"><Opciones v-model="E.guias" :opciones="VER" etiqueta="Líneas de fuga" /></div>
    <template #principal
      ><h2 class="lema">{{ altura[0] }}</h2>
      <p>{{ altura[1] }}</p>
      <p v-if="E.modo === 1">
        Las líneas que se alejan van todas al mismo punto. Las personas son igual de altas, pero las lejanas se dibujan
        más pequeñas.
      </p>
      <p v-else>Los edificios se ven por una esquina. Las líneas de cada lado van a un punto distinto.</p></template
    >
    <template #mas
      ><h2>Para dibujarlo en papel</h2>
      <p>
        Traza el horizonte y marca un punto. Dibuja la cara de delante de un edificio con líneas rectas. Une sus
        esquinas con el punto, muy flojito, y corta donde quieras que acabe el edificio.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.rot {
  paint-order: stroke;
  stroke: #fff;
  stroke-width: 4px;
}
</style>
