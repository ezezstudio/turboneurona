<script setup>
import { computed, reactive } from 'vue';
import { calma, numero } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const MUNDOS = [
  {
    id: 'tierra',
    nombre: 'Tierra',
    en: 'la Tierra',
    g: 9.8,
    cielo: '#a9d6f0',
    suelo: '#6ba368',
    texto: 'Es la gravedad a la que está acostumbrado tu cuerpo.',
    aire: 1,
  },
  {
    id: 'luna',
    nombre: 'Luna',
    en: 'la Luna',
    g: 1.62,
    cielo: '#0b1020',
    suelo: '#a7a6ab',
    texto: 'Atrae 6 veces menos que la Tierra. Los astronautas avanzaban dando saltitos.',
    aire: 0,
  },
  {
    id: 'marte',
    nombre: 'Marte',
    en: 'Marte',
    g: 3.71,
    cielo: '#e3b48c',
    suelo: '#b5532d',
    texto: 'Atrae algo más de la tercera parte que la Tierra.',
    aire: 0.1,
  },
  {
    id: 'jupiter',
    nombre: 'Júpiter',
    en: 'Júpiter',
    g: 24.8,
    cielo: '#e9d6b8',
    suelo: '#b0714a',
    texto: 'En Júpiter no hay suelo donde saltar, solo gas. Imagina una plataforma sobre las nubes.',
    aire: 1,
  },
];
const V = 2.8; /* m/s al despegar: unos 40 cm en la Tierra */
const E = reactive({ id: 'luna', masa: 35, accion: null, t: 0, saltos: [], caidas: [], pluma: [] });
const m = computed(() => MUNDOS.find(q => q.id === E.id)),
  alto = q => (V * V) / 2 / q.g,
  vuelo = q => (2 * V) / q.g,
  cae = q => Math.sqrt((2 * 3) / q.g);
const mundo = computed({
  get: () => E.id,
  set: v => {
    E.id = v;
    E.accion = null;
  },
});
/* En el dibujo, 1 m = 130 unidades */
const M = 130,
  SUELO = 440;
/* Con aire la pluma cae despacio, a velocidad casi fija */
const caidaPluma = (q, t) =>
  q.aire ? Math.min(3, Math.min((q.g * t * t) / 2, (q.aire === 1 ? 0.7 : 2.2) * t)) : (q.g * t * t) / 2;
const fin = computed(() => {
  const l = [MUNDOS[0], m.value];
  return E.accion === 'salto'
    ? Math.max(...l.map(vuelo))
    : E.accion === 'pluma'
      ? Math.max(...l.map(q => (q.aire ? (q.aire === 1 ? 4.6 : 1.7) : cae(q))))
      : Math.max(...l.map(cae));
});
function haz(a) {
  E.accion = a;
  E.t = 0;
}
useReloj(dt => {
  if (!E.accion || E.t >= fin.value) return;
  E.t = calma ? fin.value : Math.min(fin.value, E.t + dt);
  if (E.t >= fin.value) {
    const l = { salto: 'saltos', pelota: 'caidas', pluma: 'pluma' }[E.accion];
    if (!E[l].includes(E.id)) E[l].push(E.id);
  }
});
const lados = computed(() =>
  (E.id === 'tierra' ? [MUNDOS[0]] : [MUNDOS[0], m.value]).map((q, i, a) => {
    const t = E.t,
      h = E.accion === 'salto' ? Math.max(0, V * t - (q.g * t * t) / 2) : 0,
      b = E.accion === 'pelota' || E.accion === 'pluma' ? Math.max(0, 3 - (q.g * t * t) / 2) : 3;
    return {
      ...q,
      x: i * 480 + (a.length === 1 ? 0 : 0),
      w: a.length === 1 ? 960 : 480,
      h,
      b,
      p: Math.max(0, 3 - caidaPluma(q, t)),
    };
  }),
);
const bascula = computed(() => (E.masa * m.value.g) / 9.8);
</script>

<template>
  <Simulador
    titulo="Gravedad en otros mundos"
    pestana="Qué notas"
    :misiones="MISIONES"
    :estado="() => ({ id: E.id, masa: E.masa, saltos: [...E.saltos], caidas: [...E.caidas], pluma: [...E.pluma] })"
  >
    <template #titular><Opciones v-model="mundo" :opciones="MUNDOS" etiqueta="Mundo" /></template>
    <Tablero :ancho="960" :alto="500" :etiqueta="`Salto en ${m.en} comparado con la Tierra`">
      <g v-for="q in lados" :key="q.id" :transform="`translate(${q.x} 0)`">
        <rect :width="q.w" height="500" :fill="q.cielo" /><g v-if="q.id === 'luna'" fill="#fff"
          ><circle v-for="i in 26" :key="i" :cx="(i * 97) % 470" :cy="(i * 61) % 380" :r="1 + (i % 3) * 0.6"
        /></g>
        <rect :y="SUELO" :width="q.w" height="60" :fill="q.suelo" />
        <g :stroke="q.id === 'luna' ? '#fff' : '#1e293b'" stroke-width="2" opacity=".5"
          ><path v-for="i in 3" :key="i" :d="`M14 ${SUELO - i * M}h16`" /></g
        ><g font-size="17" :fill="q.id === 'luna' ? '#fff' : '#1e293b'"
          ><text v-for="i in 3" :key="i" x="36" :y="SUELO - i * M + 6">{{ i }} m</text></g
        >
        <text
          :x="q.w / 2"
          y="34"
          text-anchor="middle"
          font-size="26"
          font-weight="700"
          :fill="q.id === 'luna' ? '#fff' : '#1e293b'"
          >{{ q.nombre }}</text
        >
        <path
          v-if="E.accion === 'salto' && E.t > vuelo(q) / 2"
          :d="`M${q.w / 2 - 70} ${SUELO - alto(q) * M}h140`"
          stroke="#e11d48"
          stroke-width="3"
          stroke-dasharray="8 6"
        />
        <g
          :transform="`translate(${q.w / 2 - (E.accion === 'pelota' || E.accion === 'pluma' ? 110 : 0)} ${SUELO - q.h * M})`"
        >
          <path
            :d="q.h > 0.02 ? 'M-12 -62L-24 -30L-12 -12M12 -62L24 -34L16 -14' : 'M-12 -62L-14 0M12 -62L14 0'"
            stroke="#1e3a5f"
            stroke-width="16"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          /><rect x="-24" y="-124" width="48" height="66" rx="14" fill="#e11d48" />
          <path
            :d="q.h > 0.02 ? 'M-20 -112L-46 -146M20 -112L46 -146' : 'M-20 -112L-34 -74M20 -112L34 -74'"
            stroke="#d29b76"
            stroke-width="12"
            stroke-linecap="round"
          /><circle cy="-148" r="24" fill="#d29b76" /><path
            d="M-24 -150a24 24 0 0 1 48 0q-24 -14 -48 0z"
            fill="#4a2c17"
          /><circle cx="-8" cy="-146" r="3" fill="#1e293b" /><circle cx="8" cy="-146" r="3" fill="#1e293b" /><path
            d="M-7 -136q7 6 14 0"
            stroke="#1e293b"
            stroke-width="2.5"
            fill="none"
          />
        </g>
        <g v-if="E.accion === 'pelota'"
          ><circle
            :cx="q.w / 2 + 50"
            :cy="SUELO - 16 - q.b * M"
            r="16"
            fill="#f59e0b"
            stroke="#7c2d12"
            stroke-width="3"
        /></g>
        <g v-if="E.accion === 'pluma'"
          ><g :transform="`translate(${q.w / 2 + 30} ${SUELO - 6 - q.b * M})`"
            ><path d="M0 0V-40" stroke="#92400e" stroke-width="7" /><rect
              x="-17"
              y="-54"
              width="34"
              height="18"
              rx="3"
              fill="#64748b" /></g
          ><g :transform="`translate(${q.w / 2 + 110} ${SUELO - 6 - q.p * M})`"
            ><path d="M0 0Q-18 -22 0 -52Q18 -22 0 0z" fill="#f8fafc" stroke="#64748b" stroke-width="2" /><path
              d="M0 4V-46"
              stroke="#64748b"
              stroke-width="2" /></g
        ></g>
      </g>
    </Tablero>
    <div class="mandos">
      <Button label="Saltar" icon="pi pi-arrow-up" @click="haz('salto')" /><Button
        label="Soltar una pelota"
        severity="secondary"
        @click="haz('pelota')"
      /><Button label="Soltar martillo y pluma" severity="secondary" @click="haz('pluma')" /><Deslizador
        v-model="E.masa"
        nombre="Masa de la persona"
        :valor="`${E.masa} kg`"
        :min="20"
        :max="80"
      />
    </div>
    <template #principal>
      <h2 class="lema">{{ m.nombre }}</h2>
      <p>{{ m.texto }}</p>
      <Datos
        :filas="[
          ['Subes al saltar', alto(m) >= 1 ? `${numero(alto(m), 1)} m` : `${Math.round(alto(m) * 100)} cm`],
          ['Estás en el aire', `${numero(vuelo(m), 1)} segundos`],
          ['La pelota cae 3 m en', `${numero(cae(m), 1)} segundos`],
          ['Tu masa', `${E.masa} kg`],
          ['Una báscula de casa marcaría', `${numero(bascula, bascula < 10 ? 1 : 0)} kg`],
        ]"
      />
    </template>
    <template #mas>
      <h2>Masa y peso</h2>
      <p>
        La masa es la cantidad de materia que tienes, y es la misma en todas partes. El peso es la fuerza con la que un
        planeta tira de ti.
      </p>
      <h2>¿Por qué cambia?</h2>
      <p>
        Depende de la masa del planeta y de su tamaño. La Luna tiene mucha menos masa que la Tierra, y por eso atrae
        menos.
      </p>
      <p class="nota">Suponemos que la persona salta siempre con el mismo impulso y sin traje espacial.</p>
    </template>
  </Simulador>
</template>
