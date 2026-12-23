<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

/* Cada plato: c cajas de peso oculto x, y p kilos en pesas */
const NIVELES = [
  { x: 4, i: { c: 1, p: 3 }, d: { c: 0, p: 7 } },
  { x: 5, i: { c: 2, p: 3 }, d: { c: 0, p: 13 } },
  { x: 6, i: { c: 2, p: 1 }, d: { c: 1, p: 7 } },
  { x: 3, i: { c: 4, p: 2 }, d: { c: 1, p: 11 } },
];
const OPCIONES = NIVELES.map((_, i) => ({ id: i + 1, nombre: `Nivel ${i + 1}` }));
const copia = n => ({ i: { ...NIVELES[n - 1].i }, d: { ...NIVELES[n - 1].d } });
const E = reactive({ nivel: 1, ...copia(1), pasos: [] });
const nivel = computed({
  get: () => E.nivel,
  set: n => {
    E.nivel = n;
    reinicia();
  },
});
function reinicia() {
  Object.assign(E, copia(E.nivel), { pasos: [] });
}
const x = computed(() => NIVELES[E.nivel - 1].x);
const peso = l => l.c * x.value + l.p;
const giro = computed(() => Math.max(-9, Math.min(9, (peso(E.d) - peso(E.i)) * 2)));
const escribe = l =>
  [l.c && (l.c === 1 ? 'caja' : `${l.c} × caja`), (l.p || !l.c) && l.p]
    .filter(v => v || (v === 0 && !l.c && !l.p))
    .slice(0, l.c ? 2 : 1)
    .join(' + ');
const igualdad = computed(() => `${escribe(E.i)} ${giro.value ? '≠' : '='} ${escribe(E.d)}`);
const resuelto = computed(
  () => !giro.value && ((E.i.c === 1 && !E.i.p && !E.d.c) || (E.d.c === 1 && !E.d.p && !E.i.c)),
);
/* Entre cuántos se puede repartir lo que queda */
const entre = computed(() => {
  const a = [E.i, E.d].find(l => l.c > 1 && !l.p),
    b = a === E.i ? E.d : E.i;
  return a && !b.c && b.p % a.c === 0 && !giro.value ? a.c : 0;
});
function haz(texto, f) {
  E.pasos.push({ antes: igualdad.value, texto });
  f();
}
const quitaP = () =>
  haz('Quitar 1 kg de los dos lados', () => {
    E.i.p--;
    E.d.p--;
  });
const quitaC = () =>
  haz('Quitar una caja de los dos lados', () => {
    E.i.c--;
    E.d.c--;
  });
const reparte = () => {
  const k = entre.value;
  haz(`Repartir entre ${k}`, () => {
    for (const l of [E.i, E.d]) {
      l.c /= k;
      l.p /= k;
    }
  });
};
const solo = () =>
  haz('Quitar 1 kg solo de la izquierda', () => {
    E.i.p--;
  });
const cosas = l => {
  const o = [
    ...Array.from({ length: l.c }, () => ({ caja: true })),
    ...Array.from({ length: Math.floor(l.p / 5) }, () => ({ kg: 5 })),
    ...Array.from({ length: l.p % 5 }, () => ({ kg: 1 })),
  ];
  const fila = 4;
  return o.map((v, i) => ({
    ...v,
    x: ((i % fila) - (Math.min(fila, o.length - Math.floor(i / fila) * fila) - 1) / 2) * 62,
    y: -30 - Math.floor(i / fila) * 60,
  }));
};
const plato = lado => {
  const a = (giro.value * Math.PI) / 180,
    s = lado === 'i' ? -1 : 1;
  return { x: 480 + s * 300 * Math.cos(a), y: 110 + s * 300 * Math.sin(a) };
};
</script>

<template>
  <Simulador
    titulo="La balanza de las igualdades"
    pestana="La igualdad"
    :misiones="MISIONES"
    :estado="() => ({ nivel: E.nivel, resuelto, torcida: !!giro })"
  >
    <template #titular><Opciones v-model="nivel" :opciones="OPCIONES" etiqueta="Nivel" /></template>
    <Tablero :ancho="960" :alto="480" :etiqueta="`Balanza: ${igualdad}`">
      <path d="M480 110V440" stroke="#64748b" stroke-width="16" /><path
        d="M360 446H600"
        stroke="#64748b"
        stroke-width="20"
        stroke-linecap="round"
      />
      <path
        class="brazo"
        d="M180 110H780"
        stroke="#334155"
        stroke-width="14"
        stroke-linecap="round"
        :style="{ transform: `rotate(${giro}deg)` }"
      /><circle cx="480" cy="110" r="15" fill="#334155" />
      <g
        v-for="l in ['i', 'd']"
        :key="l"
        class="plato"
        :style="{ transform: `translate(${plato(l).x}px, ${plato(l).y}px)` }"
      >
        <path d="M0 0L-138 250M0 0L138 250" stroke="#94a3b8" stroke-width="4" /><path
          d="M-155 250H155L125 274H-125z"
          fill="#475569"
        />
        <g v-for="(v, i) in cosas(E[l])" :key="i" :transform="`translate(${v.x} ${v.y + 250})`">
          <template v-if="v.caja"
            ><rect
              x="-27"
              y="-27"
              width="54"
              height="56"
              rx="3"
              fill="#d97706"
              stroke="#7c3f06"
              stroke-width="3"
            /><text y="12" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">{{
              resuelto ? x : '?'
            }}</text></template
          >
          <template v-else
            ><path v-if="v.kg === 5" d="M-23 29L-17 -14H-9V-24H9V-14H17L23 29z" fill="#0369a1" /><path
              v-else
              d="M-17 29L-12 0H-6V-9H6V0H12L17 29z"
              fill="#0f766e"
            /><text y="20" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">{{ v.kg }}</text></template
          >
        </g>
      </g>
    </Tablero>
    <div class="mandos">
      <Button label="Quitar 1 kg de los dos" :disabled="!E.i.p || !E.d.p" @click="quitaP" /><Button
        label="Quitar una caja de los dos"
        :disabled="!E.i.c || !E.d.c"
        @click="quitaC"
      /><Button :label="entre ? `Repartir entre ${entre}` : 'Repartir'" :disabled="!entre" @click="reparte" />
      <Button label="Solo de la izquierda" severity="secondary" :disabled="!E.i.p" @click="solo" /><Button
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        @click="reinicia"
      />
    </div>
    <template #principal>
      <p class="cifra igual" aria-live="polite">{{ igualdad }}</p>
      <p v-if="resuelto">
        <strong>La caja pesa {{ x }} kg.</strong>
      </p>
      <p v-else-if="giro">La balanza se ha torcido: los dos lados ya no pesan lo mismo.</p>
      <p v-else>Los dos platos pesan lo mismo. Deja una caja sola en un plato.</p>
      <ol v-if="E.pasos.length">
        <li v-for="(p, i) in E.pasos" :key="i">
          {{ p.antes }}<small>{{ p.texto }}</small>
        </li>
      </ol>
    </template>
    <template #mas>
      <h2>El signo igual es una balanza</h2>
      <p>
        El signo «=» no quiere decir «el resultado es». Quiere decir que lo de un lado vale lo mismo que lo del otro.
      </p>
      <h2>Hola, x</h2>
      <p>En secundaria, en vez de dibujar una caja escribirás una letra: x + 3 = 7. Se resuelve igual que aquí.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.brazo {
  transform-origin: 480px 110px;
  transition: transform 0.5s;
}
.plato {
  transition: transform 0.5s;
}
.igual {
  font-size: 1.5rem;
}
ol {
  padding: 0;
  margin-top: 16px;
  list-style: none;
}
li {
  padding: 6px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
small {
  display: block;
  color: var(--p-surface-600);
}
@media (prefers-reduced-motion: reduce) {
  .brazo,
  .plato {
    transition: none;
  }
}
</style>
