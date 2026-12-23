<script setup>
import { computed, reactive } from 'vue';
import { plural, useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const TIPOS = [
  { id: 'choque', nombre: 'Chocan dos continentes' },
  { id: 'hunde', nombre: 'Océano contra continente' },
  { id: 'separan', nombre: 'Se separan' },
  { id: 'rozan', nombre: 'Se rozan' },
];
const INFO = {
  choque: {
    titulo: 'Nace una cordillera',
    texto: 'Ninguno de los dos continentes se hunde. La corteza se arruga y sube.',
    ej: 'Himalaya, Alpes y Pirineos',
    volcan: 'Casi nunca',
    sismo: 'Sí',
    anos: 50,
  },
  hunde: {
    titulo: 'Una placa se hunde',
    texto:
      'La placa del océano pesa más y se mete por debajo. Se forma una fosa muy honda en el mar y una fila de volcanes en tierra.',
    ej: 'Andes y Japón',
    volcan: 'Muchos',
    sismo: 'Sí, y muy fuertes',
    anos: 50,
  },
  separan: {
    titulo: 'Se crea suelo nuevo',
    texto: 'Al separarse, sube magma y tapa el hueco. Cuando se enfría, es suelo nuevo de océano.',
    ej: 'Centro del Atlántico e Islandia',
    volcan: 'Sí, casi todos bajo el mar',
    sismo: 'Sí, suaves',
    anos: 50,
  },
  rozan: {
    titulo: 'Terremotos',
    texto: 'Las placas se deslizan de lado. Ni se crea suelo ni se destruye, pero dan tirones.',
    ej: 'Falla de San Andrés, en California',
    volcan: 'No',
    sismo: 'Sí',
    anos: 5,
  },
};
const E = reactive({ id: 'choque', t: 0, anda: false, tiembla: 0 });
const i = computed(() => INFO[E.id]);
const tipo = computed({
  get: () => E.id,
  set: v => {
    E.id = v;
    E.t = 0;
    E.anda = false;
  },
});
const pct = computed({
  get: () => Math.round(E.t * 100),
  set: v => {
    E.anda = false;
    E.t = v / 100;
  },
});
useReloj(dt => {
  if (E.anda) {
    E.t = Math.min(1, E.t + dt * 0.22);
    if (E.t >= 1) E.anda = false;
  }
  if (E.anda || E.tiembla > 0) E.tiembla = E.anda ? (E.tiembla + dt * 1.6) % 1 : Math.max(0, E.tiembla - dt);
});
const temblor = computed(() =>
  E.id === 'rozan' && E.anda ? Math.sin(E.tiembla * 40) * 3 * (E.tiembla > 0.7 ? 1 : 0) : 0,
);
/* Perfil de la cordillera: suma de picos que crecen con el tiempo */
const PICOS = [
  [-190, 40, 60],
  [-120, 85, 55],
  [-55, 150, 60],
  [0, 205, 52],
  [62, 165, 58],
  [128, 95, 55],
  [195, 45, 60],
];
const perfil = computed(() => {
  const t = E.t,
    a = [];
  for (let x = -480; x <= 480; x += 8) {
    let h = 0;
    for (const [c, al, an] of PICOS)
      h = Math.max(h, al * t * Math.max(0, 1 - Math.abs(x - c * (1.25 - 0.25 * t)) / an));
    a.push([480 + x, 215 - h]);
  }
  return a;
});
const poli = p => p.map(q => q.join(' ')).join('L');
const raiz = computed(() => 60 + 90 * E.t);
/* Bandas de suelo nuevo al separarse */
const bandas = computed(() =>
  Array.from({ length: 6 }, (_, k) => {
    const g = E.t * 270,
      a = (g * k) / 6,
      b = (g * (k + 1)) / 6;
    return { k, a, b };
  }).filter(q => q.b - q.a > 0.5),
);
const hundida = computed(() => {
  const t = E.t,
    L = 60 + 330 * t;
  return `M-20 262H420Q470 262 ${470 + L * 0.55} ${270 + L * 0.62}l-34 34Q${455} 312 400 312H-20z`;
});
const sismos = computed(() =>
  E.t < 0.06
    ? []
    : {
        choque: [
          [440, 300],
          [540, 330],
          [490, 380],
        ],
        hunde: [
          [520, 330],
          [580, 390],
          [640, 450],
        ].slice(0, 1 + Math.floor(E.t * 2.9)),
        separan: [[480, 330]],
        rozan: [
          [480, 190],
          [480, 330],
          [480, 420],
        ],
      }[E.id],
);
</script>

<template>
  <Simulador
    titulo="Placas, volcanes y terremotos"
    pestana="Qué ocurre"
    :misiones="MISIONES"
    :estado="() => ({ id: E.id, t: E.t })"
  >
    <Opciones v-model="tipo" :opciones="TIPOS" etiqueta="Cómo se mueven las placas" />
    <Tablero :ancho="960" :alto="480" :etiqueta="i.titulo">
      <template v-if="E.id !== 'rozan'"
        ><rect width="960" height="480" fill="#bfe0f3" /><rect y="300" width="960" height="180" fill="#d9531e"
      /></template>
      <template v-if="E.id === 'choque'">
        <path
          :d="`M0 330V215L${poli(perfil)}V330H${480 + 150}L480 ${330 + raiz}L${480 - 150} 330z`"
          fill="#8b6a45"
          stroke="#4a3520"
          stroke-width="3"
        />
        <path
          :d="`M480 ${215 - 205 * E.t}L${480 + 8 * E.t} 300L480 ${330 + raiz}`"
          fill="none"
          stroke="#4a3520"
          stroke-width="4"
          stroke-dasharray="10 7"
        />
        <path
          v-if="E.t > 0.45"
          :d="`M${480 - 19} ${215 - 205 * E.t + 62}L480 ${215 - 205 * E.t}L${480 + 19} ${215 - 205 * E.t + 62}l-9 -10l-9 10l-9 -10z`"
          fill="#fff"
        />
        <g fill="#5f9a3a"
          ><rect y="211" :width="280 - 10 * E.t" height="8" /><rect :x="680 + 10 * E.t" y="211" width="280" height="8"
        /></g>
      </template>
      <template v-else-if="E.id === 'hunde'">
        <rect y="190" width="470" height="76" fill="#3b82c4" /><path
          :d="hundida"
          fill="#5b5f6b"
          stroke="#2b2f3a"
          stroke-width="3"
        />
        <path
          :d="`M408 262Q440 ${262 - 44} 470 190L560 176L620 ${176 - 70 * E.t}L${648} ${176 - 105 * E.t}L${676} ${176 - 70 * E.t}L760 172H980V330H520z`"
          fill="#8b6a45"
          stroke="#4a3520"
          stroke-width="3"
        />
        <g v-if="E.t > 0.4"
          ><path :d="`M648 ${176 - 105 * E.t}V400`" stroke="#f97316" :stroke-width="10 * E.t" /><path
            :d="`M640 ${176 - 105 * E.t}q8 -26 16 0z`"
            fill="#f97316" /><g v-if="E.t > 0.6" fill="#6b7280" opacity=".75"
            ><circle :cx="656" :cy="50 - 10 * E.t" r="18" /><circle :cx="676" :cy="30" r="24" /><circle
              :cx="706"
              :cy="24"
              r="20" /></g
        ></g>
        <text x="190" y="235" font-size="24" fill="#fff" font-weight="700">Océano</text
        ><text x="470" y="320" font-size="20" fill="#1f2937" font-weight="700" text-anchor="middle"></text>
      </template>
      <template v-else-if="E.id === 'separan'">
        <path
          :d="`M-10 ${215}H${480 - 270 * E.t}V330H-10zM970 215H${480 + 270 * E.t}V330H970z`"
          fill="#8b6a45"
          stroke="#4a3520"
          stroke-width="3"
        /><g v-if="E.t > 0.05"
          ><path :d="`M${480 - 270 * E.t} 200H${480 + 270 * E.t}V290H${480 - 270 * E.t}z`" fill="#3b82c4" />
          <g v-for="b in bandas" :key="b.k"
            ><rect
              :x="480 - b.b"
              :y="282 - 26 * (1 - b.k / 5)"
              :width="b.b - b.a + 0.6"
              :height="50 + 26 * (1 - b.k / 5)"
              :fill="b.k % 2 ? '#5b5f6b' : '#747986'" /><rect
              :x="480 + b.a - 0.6"
              :y="282 - 26 * (1 - b.k / 5)"
              :width="b.b - b.a + 0.6"
              :height="50 + 26 * (1 - b.k / 5)"
              :fill="b.k % 2 ? '#5b5f6b' : '#747986'"
          /></g>
          <path d="M466 400L476 250H484L494 400z" fill="#f97316" /><path d="M470 254q10 -22 20 0z" fill="#f97316"
        /></g>
        <text v-if="E.t > 0.5" x="480" y="236" text-anchor="middle" font-size="22" font-weight="700" fill="#fff"
          >Océano nuevo</text
        >
      </template>
      <template v-else>
        <g :transform="`translate(${temblor} ${-temblor})`"
          ><rect width="480" height="480" fill="#a9c77c" /><g :transform="`translate(0 ${-90 * E.t})`"
            ><path d="M-20 250H480" stroke="#4b5563" stroke-width="26" /><path
              d="M-20 250H480"
              stroke="#fff"
              stroke-width="3"
              stroke-dasharray="22 16" /><g fill="#3f7a35"
              ><circle
                v-for="[x, y] in [
                  [90, 130],
                  [250, 340],
                  [370, 420],
                  [170, 480],
                  [390, 160],
                  [60, 390],
                ]"
                :key="x"
                :cx="x"
                :cy="y"
                r="20" /></g></g
        ></g>
        <g :transform="`translate(${-temblor} ${temblor})`"
          ><rect x="480" width="480" height="480" fill="#c9b77c" /><g :transform="`translate(0 ${90 * E.t})`"
            ><path d="M480 250H980" stroke="#4b5563" stroke-width="26" /><path
              d="M480 250H980"
              stroke="#fff"
              stroke-width="3"
              stroke-dasharray="22 16" /><g fill="#3f7a35"
              ><circle
                v-for="[x, y] in [
                  [590, 150],
                  [730, 330],
                  [870, 90],
                  [820, 420],
                  [640, 20],
                  [900, 230],
                ]"
                :key="x"
                :cx="x"
                :cy="y"
                r="20" /></g></g
        ></g>
        <path
          d="M480 0L474 80L486 160L475 240L485 320L476 400L480 480"
          fill="none"
          stroke="#3f2d1a"
          stroke-width="7"
        /><text x="20" y="34" font-size="22" font-weight="700" fill="#1f2937">Visto desde arriba</text>
      </template>
      <g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"
        ><template v-if="E.id === 'rozan'"
          ><path d="M430 300V180m-20 24l20 -24l20 24" /><path d="M530 180V300m-20 -24l20 24l20 -24"
        /></template>
        <template v-else-if="E.id === 'separan'"
          ><path d="M170 272H60m24 -20l-24 20l24 20" /><path d="M790 272H900m-24 -20l24 20l-24 20" /></template
        ><template v-else
          ><path d="M60 288H170m-24 -20l24 20l-24 20" /><path d="M900 288H790m24 -20l-24 20l24 20" /></template
      ></g>
      <g v-for="[x, y] in sismos" :key="`${x}${y}`" :transform="`translate(${x} ${y})`"
        ><circle r="24" fill="none" stroke="#7f1d1d" stroke-width="2.5" /><circle
          r="15"
          fill="none"
          stroke="#7f1d1d"
          stroke-width="3" /><circle r="7" fill="#7f1d1d"
      /></g>
    </Tablero>
    <div class="mandos">
      <Button
        :label="E.anda ? 'Pausa' : E.t >= 1 ? 'Repetir' : 'Avanzar el tiempo'"
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        @click="
          E.t >= 1 && (E.t = 0);
          E.anda = !E.anda;
        "
      /><Deslizador
        v-model="pct"
        nombre="Tiempo"
        :valor="
          E.t ? plural(Math.max(1, Math.round(E.t * i.anos)), 'millón de años', 'millones de años') : 'el principio'
        "
        :min="0"
        :max="100"
      />
    </div>
    <p class="nota">Los círculos oscuros marcan dónde hay terremotos. El dibujo no está a escala.</p>
    <template #principal
      ><h2 class="lema">{{ i.titulo }}</h2>
      <p>{{ i.texto }}</p>
      <Datos
        :filas="[
          ['Volcanes', i.volcan],
          ['Terremotos', i.sismo],
          ['Pasa en', i.ej],
        ]"
    /></template>
    <template #mas>
      <h2>Un puzle que se mueve</h2>
      <p>
        La capa de fuera de la Tierra está rota en placas. Se mueven unos centímetros al año, más o menos lo que crecen
        las uñas.
      </p>
      <h2>¿Y en España?</h2>
      <p>
        La placa africana empuja a la euroasiática. Por eso hay terremotos en el sur, sobre todo en Granada y Murcia.
        Los volcanes de Canarias son distintos: el magma sube por el medio de una placa.
      </p>
    </template>
  </Simulador>
</template>
