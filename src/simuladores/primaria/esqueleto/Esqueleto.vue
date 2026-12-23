<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { limita, useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'monta', nombre: 'Montar el esqueleto' },
  { id: 'brazo', nombre: 'Mover el brazo' },
];
const H = '#f4ead2',
  B = '#a08a5b';
/* Piezas: sitio en el cuerpo (x, y) y dónde esperan (ex, ey) */
const PIEZAS = [
  { id: 'craneo', nombre: 'Cráneo', x: 300, y: 70, ex: 640, ey: 90, dice: 'Protege el cerebro.' },
  {
    id: 'columna',
    nombre: 'Columna vertebral',
    x: 300,
    y: 232,
    ex: 900,
    ey: 160,
    dice: 'Son 33 vértebras, una encima de otra. Protege la médula.',
  },
  {
    id: 'costillas',
    nombre: 'Costillas',
    x: 300,
    y: 200,
    ex: 770,
    ey: 110,
    dice: 'Son 12 pares. Protegen el corazón y los pulmones.',
  },
  { id: 'pelvis', nombre: 'Pelvis', x: 300, y: 342, ex: 650, ey: 220, dice: 'Une la columna con las piernas.' },
  {
    id: 'humero',
    nombre: 'Húmeros',
    x: 300,
    y: 206,
    ex: 745,
    ey: 300,
    dice: 'Son los huesos del brazo, del hombro al codo.',
  },
  {
    id: 'radio',
    nombre: 'Cúbitos y radios',
    x: 300,
    y: 316,
    ex: 745,
    ey: 430,
    dice: 'Son dos huesos en cada antebrazo. Con ellos giras la mano.',
  },
  {
    id: 'femur',
    nombre: 'Fémures',
    x: 300,
    y: 418,
    ex: 630,
    ey: 380,
    dice: 'Son los huesos más largos y fuertes del cuerpo.',
  },
  { id: 'tibia', nombre: 'Tibias y peronés', x: 300, y: 535, ex: 630, ey: 520, dice: 'Van de la rodilla al tobillo.' },
  { id: 'pies', nombre: 'Huesos del pie', x: 300, y: 604, ex: 850, ey: 560, dice: 'Cada pie tiene 26 huesos.' },
];
const D = {
  craneo: 'M-34 -14Q-36 -50 0 -50Q36 -50 34 -14Q34 8 22 14L20 38Q0 48 -20 38L-22 14Q-34 8 -34 -14z',
  costillas: '',
  columna: '',
  pelvis: 'M-62 -34Q-30 -48 0 -20Q30 -48 62 -34Q66 0 34 12Q26 34 0 34Q-26 34 -34 12Q-66 0 -62 -34z',
  humero: 'M-92 -60a10 10 0 1 1 18 6L-94 52a10 10 0 1 1 -18 -4zM92 -60a10 10 0 1 0 -18 6L94 52a10 10 0 1 0 18 -4z',
  radio:
    'M-110 -52L-122 40L-114 42L-102 -50zM-98 -50L-108 42L-100 44L-90 -50zM110 -52L122 40L114 42L102 -50zM98 -50L108 42L100 44L90 -50zM-126 46h30l-4 30h-20zM126 46h-30l4 30h20z',
  femur: 'M-44 -58a11 11 0 1 1 19 7L-32 50a11 11 0 1 1 -21 0zM44 -58a11 11 0 1 0 -19 7L32 50a11 11 0 1 0 21 0z',
  tibia: 'M-52 -56h24L-34 50h-14zM-60 -50L-58 48L-54 48L-55 -50zM52 -56h-24L34 50h14zM60 -50L58 48L54 48L55 -50z',
  pies: 'M-30 -14V6H-76Q-78 -4 -52 -14zM30 -14V6H76Q78 -4 52 -14z',
};
const E = reactive({
  modo: 'monta',
  puestos: [],
  pos: Object.fromEntries(PIEZAS.map(p => [p.id, [p.ex, p.ey]])),
  sel: null,
  bic: 0,
  tri: 0,
  pesa: 0,
  ang: 172,
  doblado: false,
});
const R = {
  costillas: 78,
  columna: 24,
  craneo: 50,
  pelvis: 62,
  humero: 112,
  radio: 124,
  femur: 58,
  tibia: 60,
  pies: 70,
};
function toca(x, y) {
  if (E.modo !== 'monta') return null;
  let m = null,
    d0 = 1e9;
  for (const p of PIEZAS) {
    if (E.puestos.includes(p.id)) continue;
    const [a, b] = E.pos[p.id],
      h = p.id === 'columna' ? 130 : p.id === 'pies' ? 26 : 74,
      d = Math.hypot((x - a) / R[p.id], (y - b) / h);
    if (d < 1.15 && d < d0) {
      m = p.id;
      d0 = d;
    }
  }
  return m;
}
function mueve(id, x, y) {
  E.sel = id;
  E.pos[id] = [x, y];
}
function suelta(id) {
  const p = PIEZAS.find(q => q.id === id),
    [x, y] = E.pos[id];
  if (Math.hypot(x - p.x, y - p.y) < 55) {
    E.pos[id] = [p.x, p.y];
    E.puestos.push(id);
  }
}
function pulsa(x, y) {
  if (E.modo !== 'monta') return;
  const id = toca(x, y);
  if (id) E.sel = id;
}
const sel = computed(() => PIEZAS.find(p => p.id === E.sel));
function empieza() {
  E.puestos = [];
  for (const p of PIEZAS) E.pos[p.id] = [p.ex, p.ey];
}
/* Brazo: 175° estirado, 40° doblado. Cada músculo solo tira. */
const meta = computed(() => limita(172 - (E.bic - E.tri) * 1.35 + E.pesa * 7 * (E.bic > E.tri ? 1 : 0), 40, 175));
useReloj(dt => {
  E.ang += (meta.value - E.ang) * Math.min(1, dt * 4);
  if (E.ang < 60) E.doblado = true;
});
const brazo = computed(() => {
  const a = ((180 - E.ang) * Math.PI) / 180,
    cx = 480,
    cy = 320,
    L = 220;
  return { a, cx, cy, mx: cx + L * Math.cos(a), my: cy - L * Math.sin(a) };
});
</script>

<template>
  <Simulador
    titulo="Esqueleto y músculos"
    pestana="Qué es"
    :misiones="MISIONES"
    :estado="
      () => ({
        puestos: [...E.puestos],
        angulo: E.modo === 'brazo' ? Math.round(E.ang) : 120,
        doblado: E.doblado,
        pesa: E.pesa,
      })
    "
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué haces" /></template>
    <Tablero
      v-if="E.modo === 'monta'"
      key="m"
      recorta
      :ancho="1000"
      :alto="640"
      etiqueta="Esqueleto para montar"
      :toca="toca"
      :mueve="mueve"
      @suelta="suelta"
      @pulsa="pulsa"
    >
      <rect width="1000" height="640" fill="#24405f" /><path
        d="M262 60Q258 14 300 14Q342 14 338 60Q336 100 318 112L320 132Q396 136 406 172L440 400L412 404L380 230L372 350L384 600H314L304 420H296L286 600H216L228 350L220 230L188 404L160 400L194 172Q204 136 280 132L282 112Q264 100 262 60z"
        fill="#355a80"
        stroke="#4f78a2"
        stroke-width="2"
      />
      <g
        v-for="p in PIEZAS.filter(q => !E.puestos.includes(q.id))"
        :key="'h' + p.id"
        :transform="`translate(${p.x} ${p.y})`"
        fill="none"
        stroke="#9dbbd9"
        stroke-width="2"
        stroke-dasharray="6 6"
        ><path v-if="D[p.id]" :d="D[p.id]"
      /></g>
      <g
        v-for="p in [...PIEZAS].sort((a, b) => (a.id === E.sel) - (b.id === E.sel))"
        :key="p.id"
        :transform="`translate(${E.pos[p.id].join(' ')})`"
        :fill="H"
        :stroke="E.sel === p.id ? '#38bdf8' : B"
        stroke-width="2.5"
        stroke-linejoin="round"
      >
        <path v-if="D[p.id]" :d="D[p.id]" /><g v-if="p.id === 'craneo'" fill="#24405f" stroke="none"
          ><circle cx="-13" cy="-10" r="9" /><circle cx="13" cy="-10" r="9" /><path d="M0 2l-5 10h10z" /><path
            d="M-14 26h28"
            stroke="#24405f"
            stroke-width="3"
        /></g>
        <g v-if="p.id === 'columna'"
          ><rect v-for="i in 15" :key="i" x="-11" :y="-128 + i * 14" width="22" height="11" rx="4"
        /></g>
        <g v-if="p.id === 'costillas'" fill="none" :stroke="H" stroke-width="7" stroke-linecap="round"
          ><path
            v-for="i in 6"
            :key="i"
            :d="`M-6 ${-58 + i * 16}Q${-62 - i * 2} ${-70 + i * 17} -${48 + i * 2} ${-34 + i * 16}Q-34 ${-24 + i * 15} -8 ${-34 + i * 14}M6 ${-58 + i * 16}Q${62 + i * 2} ${-70 + i * 17} ${48 + i * 2} ${-34 + i * 16}Q34 ${-24 + i * 15} 8 ${-34 + i * 14}`" /><path
            d="M-86 -62H86"
            stroke-width="9" /><path d="M0 -58V46" stroke-width="13"
        /></g>
      </g>
    </Tablero>
    <Tablero v-else key="b" recorta :ancho="960" :alto="500" etiqueta="Brazo con bíceps y tríceps">
      <rect width="960" height="500" fill="#eef4fb" />
      <path d="M130 130H200V430H130z" fill="#e8c3a6" /><path
        d="M150 260H480"
        stroke="#efd3bc"
        stroke-width="150"
        stroke-linecap="round"
      /><path
        :d="`M480 ${brazo.cy - 20}L${brazo.mx} ${brazo.my - 14}`"
        stroke="#efd3bc"
        stroke-width="86"
        stroke-linecap="round"
      />
      <path :d="`M210 268L476 306`" :stroke="B" stroke-width="30" stroke-linecap="round" /><path
        :d="`M210 268L476 306`"
        :stroke="H"
        stroke-width="24"
        stroke-linecap="round"
      />
      <g :transform="`rotate(${-(180 - E.ang)} 480 320)`"
        ><path d="M462 322H700M500 304H700" :stroke="B" stroke-width="21" stroke-linecap="round" /><path
          d="M462 322H700M500 304H700"
          :stroke="H"
          stroke-width="15"
          stroke-linecap="round" /><path
          d="M706 296h50M706 306h62M706 317h62M706 328h50M706 292l24 -26"
          :stroke="H"
          stroke-width="9"
          stroke-linecap="round" /><g v-if="E.pesa" transform="translate(740 312)" fill="#334155"
          ><rect x="-10" y="-46" width="20" height="92" /><rect
            :x="-20 - E.pesa"
            :y="-58 - E.pesa * 2"
            :width="40 + E.pesa * 2"
            :height="22 + E.pesa * 2"
            rx="5" /><rect :x="-20 - E.pesa" y="36" :width="40 + E.pesa * 2" :height="22 + E.pesa * 2" rx="5" /></g
      ></g>
      <path
        :d="`M220 250Q340 ${236 - (62 * (180 - E.ang)) / 140 - 24} ${480 + 52 * Math.cos(brazo.a)} ${306 - 52 * Math.sin(brazo.a)}Q350 ${268} 220 250z`"
        :fill="E.bic > E.tri ? '#dc2626' : '#e59a90'"
        stroke="#7f1d1d"
        stroke-width="3"
      />
      <path
        :d="`M222 286Q340 ${364 - (34 * (180 - E.ang)) / 140} 462 330Q340 ${312} 222 286z`"
        :fill="E.tri > E.bic ? '#dc2626' : '#e59a90'"
        stroke="#7f1d1d"
        stroke-width="3"
      />
      <g font-size="22" font-weight="700" fill="#1e293b"
        ><text :x="E.ang < 90 ? 235 : 320" :y="E.ang < 90 ? 208 : 184" text-anchor="middle">Bíceps</text
        ><text x="320" y="396" text-anchor="middle">Tríceps</text
        ><text x="480" y="372" text-anchor="middle" font-size="18">codo</text></g
      >
    </Tablero>
    <div v-if="E.modo === 'brazo'" class="mandos">
      <Deslizador
        v-model="E.bic"
        nombre="Encoger el bíceps"
        :valor="`${E.bic} %`"
        :min="0"
        :max="100"
        :step="5"
      /><Deslizador
        v-model="E.tri"
        nombre="Encoger el tríceps"
        :valor="`${E.tri} %`"
        :min="0"
        :max="100"
        :step="5"
      /><Deslizador v-model="E.pesa" nombre="Pesa" :valor="E.pesa ? `${E.pesa} kg` : 'sin pesa'" :min="0" :max="8" />
    </div>
    <div v-else class="mandos">
      <strong>{{ E.puestos.length }} de {{ PIEZAS.length }} piezas</strong
      ><Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="empieza" />
    </div>
    <template #principal>
      <template v-if="E.modo === 'monta'"
        ><template v-if="sel"
          ><h2 class="lema">{{ sel.nombre }}</h2>
          <p>{{ sel.dice }}</p></template
        >
        <p v-else>Toca una pieza para saber cómo se llama, y arrástrala a su sitio.</p>
        <Message v-if="E.puestos.length === PIEZAS.length" severity="success">¡Esqueleto completo!</Message></template
      >
      <template v-else
        ><Datos
          :filas="[
            ['Bíceps', E.bic > E.tri ? 'encogido y gordo' : 'relajado'],
            ['Tríceps', E.tri > E.bic ? 'encogido' : 'relajado'],
            ['Ángulo del codo', `${Math.round(E.ang)}°`],
          ]"
        />
        <p class="nota">Encoge uno y relaja el otro. Si tiran los dos a la vez, el brazo no se mueve.</p></template
      >
    </template>
    <template #mas
      ><h2>Para qué sirve el esqueleto</h2>
      <p>
        Sostiene el cuerpo, protege los órganos y permite que nos movamos. Dentro de algunos huesos se fabrica la
        sangre.
      </p>
      <h2>Huesos, músculos y tendones</h2>
      <p>
        Los músculos se unen a los huesos por los tendones. Los sitios donde se juntan dos huesos se llaman
        articulaciones.
      </p></template
    >
  </Simulador>
</template>
