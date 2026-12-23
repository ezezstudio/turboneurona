<script setup>
import { computed, reactive } from 'vue';
import { G2R, base, pinta as globo, superficie, textura } from '../../../motor/globo.js';
import { numero } from '../../../motor/lienzo.js';
import { MISIONES } from './misiones.js';

const BIOMAS = {
  selva: {
    nombre: 'Selva',
    suelo: '#3c7a35',
    fondo: '#2f6a3a',
    cielo: '#bfe3ea',
    arbol: 'selva',
    n: 26,
    texto: 'Calor y lluvia todo el año. Es donde viven más especies de animales y plantas.',
    vive: 'Monos, tucanes y jaguares',
    lluvia: 'Muchísima',
  },
  sabana: {
    nombre: 'Sabana',
    suelo: '#cfae56',
    fondo: '#c4a14c',
    cielo: '#cfe8f3',
    arbol: 'acacia',
    n: 6,
    texto: 'Calor siempre, con una estación de lluvias y otra seca. Hay hierba alta y pocos árboles.',
    vive: 'Leones, jirafas y elefantes',
    lluvia: 'Solo una parte del año',
  },
  desierto: {
    nombre: 'Desierto',
    suelo: '#e6c07a',
    fondo: '#d9ac60',
    cielo: '#d9ecf5',
    arbol: 'cactus',
    n: 5,
    texto: 'Casi nunca llueve. De día hace mucho calor y de noche refresca mucho.',
    vive: 'Camellos, escorpiones y zorros del desierto',
    lluvia: 'Casi nada',
  },
  mediterraneo: {
    nombre: 'Mediterráneo',
    suelo: '#b6b25d',
    fondo: '#8b9a50',
    cielo: '#c3e3f5',
    arbol: 'encina',
    n: 13,
    texto: 'Veranos secos y calurosos e inviernos suaves.',
    vive: 'Conejos, jabalíes y linces',
    lluvia: 'En otoño y primavera',
  },
  bosque: {
    nombre: 'Bosque templado',
    suelo: '#7fae5a',
    fondo: '#5f9150',
    cielo: '#c9e2f0',
    arbol: 'roble',
    n: 18,
    texto: 'Llueve todo el año y las estaciones se notan mucho. Los árboles pierden la hoja en otoño.',
    vive: 'Ciervos, zorros y ardillas',
    lluvia: 'Todo el año',
  },
  taiga: {
    nombre: 'Taiga',
    suelo: '#7d9a72',
    fondo: '#4f7360',
    cielo: '#d3e2ec',
    arbol: 'abeto',
    n: 24,
    texto: 'Inviernos muy largos y fríos. Los abetos aguantan la nieve gracias a su forma de cono.',
    vive: 'Osos, lobos y alces',
    lluvia: 'Poca, muchas veces nieve',
  },
  tundra: {
    nombre: 'Tundra',
    suelo: '#a9ab7e',
    fondo: '#8f967a',
    cielo: '#dbe7ee',
    arbol: 'musgo',
    n: 22,
    texto: 'El suelo está helado casi todo el año. No crecen árboles, solo musgos y matas pequeñas.',
    vive: 'Renos, zorros árticos y liebres',
    lluvia: 'Poca, en forma de nieve',
  },
  nieve: {
    nombre: 'Nieve y hielo',
    suelo: '#f4f8fb',
    fondo: '#dce8f1',
    cielo: '#cfe0ec',
    arbol: 'hielo',
    n: 9,
    texto: 'Todo el año está cubierto de nieve o hielo. Casi no crece nada.',
    vive: 'Muy pocos seres vivos',
    lluvia: 'Nieve',
  },
};
const E = reactive({ lat: 50, alt: 0 });
const temp = computed(() => -20 + 47 * Math.cos(E.lat * G2R) - (6.5 * E.alt) / 1000);
const b = computed(() => {
  const a = Math.abs(E.lat),
    t = temp.value;
  const id =
    t < -3
      ? 'nieve'
      : t < 2.5 || (E.alt >= 3000 && t < 8)
        ? 'tundra'
        : a > 53 || (t < 7 && E.alt > 500)
          ? 'taiga'
          : a <= 11
            ? 'selva'
            : a <= 18
              ? 'sabana'
              : a <= 31
                ? 'desierto'
                : a <= 42
                  ? 'mediterraneo'
                  : 'bosque';
  return { id, ...BIOMAS[id] };
});
const zona = computed(() => {
  const a = Math.abs(E.lat);
  return a < 23.5 ? 'Zona cálida' : a < 66.5 ? 'Zona templada' : 'Zona fría';
});
const lat = computed(() => (E.lat === 0 ? '0° (ecuador)' : `${Math.abs(E.lat)}° ${E.lat > 0 ? 'norte' : 'sur'}`));
const matas = computed(() =>
  Array.from({ length: b.value.n }, (_, i) => {
    const f = i / b.value.n;
    return { i, x: 25 + ((i * 0.618 + 0.13 * (i % 3)) % 1) * 590, y: 265 + f * 150, s: 0.55 + f * 0.8 };
  }),
);
function esfera(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  const r = Math.min(w, h) / 2 - 6,
    N = [0, 1, 0],
    s = [0, 0, 1],
    q = base(N, s);
  globo(ctx, w / 2, h / 2, r, textura('tierra'), { n: N, s, giro: -10 * G2R, noche: 0.5 });
  const franja = (g, c, a) => {
    const p = superficie(q, g * G2R, Math.PI / 2);
    ctx.strokeStyle = c;
    ctx.lineWidth = a;
    ctx.beginPath();
    ctx.moveTo(w / 2 - p[0] * r, h / 2 - p[1] * r);
    ctx.lineTo(w / 2 + p[0] * r, h / 2 - p[1] * r);
    ctx.stroke();
  };
  for (const g of [-66.5, -23.5, 23.5, 66.5]) franja(g, 'rgba(255,255,255,.8)', 1.5);
  franja(0, '#fde047', 2);
  franja(E.lat, '#e11d48', 5);
}
</script>

<template>
  <Simulador
    titulo="Zonas climáticas del mundo"
    pestana="El paisaje"
    :misiones="MISIONES"
    :estado="() => ({ lat: E.lat, alt: E.alt, b })"
  >
    <div class="vista">
      <svg viewBox="0 0 640 430" class="paisaje" role="img" :aria-label="`Paisaje de ${b.nombre}`">
        <rect width="640" height="430" :fill="b.cielo" />
        <circle cx="560" cy="60" r="28" fill="#fde047" :opacity="b.id === 'nieve' ? 0.4 : 1" />
        <path
          v-if="E.alt >= 1000"
          :d="`M0 260L110 ${200 - E.alt / 45}L200 ${230 - E.alt / 70}L330 ${170 - E.alt / 40}L450 ${225 - E.alt / 80}L560 ${190 - E.alt / 50}L640 250V300H0z`"
          :fill="b.id === 'nieve' ? '#e8f0f6' : '#8d9198'"
        />
        <path d="M0 262Q100 225 210 252T430 246T640 256V430H0z" :fill="b.fondo" />
        <path d="M0 285Q160 262 330 284T640 278V430H0z" :fill="b.suelo" />
        <g v-for="m in matas" :key="m.i" :transform="`translate(${m.x} ${m.y}) scale(${m.s})`">
          <g v-if="b.arbol === 'selva'">
            <path d="M-3 0L-2 -70H3L4 0z" fill="#5a3d22" />
            <ellipse cy="-78" rx="34" ry="24" :fill="m.i % 2 ? '#1f6b2e' : '#2f8a3c'" />
            <ellipse cx="-15" cy="-62" rx="18" ry="12" fill="#3f9a46" />
          </g>
          <g v-else-if="b.arbol === 'acacia'">
            <path d="M-3 0L0 -40L-20 -62M0 -40L20 -62" stroke="#5a3d22" stroke-width="6" fill="none" />
            <ellipse cy="-68" rx="46" ry="12" fill="#6f8a34" />
          </g>
          <g v-else-if="b.arbol === 'cactus'">
            <path
              d="M0 0V-58M0 -24H-18V-42M0 -32H18V-50"
              stroke="#3f7d4a"
              stroke-width="12"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <g v-else-if="b.arbol === 'encina'">
            <path d="M-4 0V-28H4V0z" fill="#5a3d22" />
            <ellipse cy="-40" rx="28" ry="20" :fill="m.i % 3 ? '#56703a' : '#6b8443'" />
          </g>
          <g v-else-if="b.arbol === 'roble'">
            <path d="M-5 0V-36H5V0z" fill="#5a3d22" />
            <circle cy="-56" r="27" :fill="['#4f9441', '#66a84b', '#d08a35'][m.i % 3]" />
          </g>
          <g v-else-if="b.arbol === 'abeto'">
            <path d="M-4 0V-14H4V0z" fill="#5a3d22" />
            <path d="M0 -88L22 -48H12L28 -12H-28L-12 -48H-22z" fill="#255840" />
            <path v-if="m.i % 2" d="M0 -88L11 -68L0 -73L-11 -68z" fill="#fff" />
          </g>
          <g v-else-if="b.arbol === 'musgo'">
            <ellipse rx="22" ry="7" :fill="['#7f8a4a', '#a0704a', '#6f7f56'][m.i % 3]" />
          </g>
          <path v-else d="M-26 0L-10 -20L6 -12L20 -26L34 0z" fill="#c4d9e8" />
        </g>
      </svg>
      <Escena :pinta="esfera" alto="230px" etiqueta="Tu latitud en el globo" />
    </div>
    <div class="mandos">
      <Deslizador v-model="E.lat" nombre="Latitud" :valor="lat" :min="-90" :max="90" :step="5" /><Deslizador
        v-model="E.alt"
        nombre="Altitud"
        :valor="E.alt ? `${numero(E.alt)} m` : 'al nivel del mar'"
        :min="0"
        :max="6000"
        :step="250"
      />
    </div>
    <template #principal
      ><h2 class="lema">{{ b.nombre }}</h2>
      <p>{{ b.texto }}</p>
      <Datos
        :filas="[
          ['Zona', zona],
          ['Temperatura media', `unos ${Math.round(temp)} °C`],
          ['Lluvia', b.lluvia],
          ['Animales', b.vive],
        ]"
    /></template>
    <template #mas>
      <h2>Por qué hace más calor en el ecuador</h2>
      <p>Allí el sol da casi de frente todo el año. En los polos llega muy inclinado y calienta menos.</p>
      <h2>Subir es como ir al polo</h2>
      <p>
        Al subir una montaña el paisaje cambia igual que si viajaras hacia el polo: primero bosque, luego matas y al
        final nieve.
      </p>
      <p class="nota">
        Es un resumen: el mar, los vientos y las montañas hacen que en una misma latitud haya paisajes distintos.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.vista {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 230px;
  gap: 20px;
  align-items: center;
}
.paisaje {
  display: block;
  width: 100%;
  border-radius: 6px;
  max-height: calc(100vh - 280px);
}
.vista :deep(.lamina) {
  background: none;
  border: 0;
}
@media (max-width: 640px) {
  .vista {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
