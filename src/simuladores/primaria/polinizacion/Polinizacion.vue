<script setup>
import { computed, reactive } from 'vue';
import { useReloj } from '../../../motor/usos.js';
import { MISIONES } from './misiones.js';

const ESP = {
  cerezo: { nombre: 'cerezo', petalo: '#fff1f5', borde: '#e58aa8', r: 1, fruto: 'cereza' },
  calabaza: { nombre: 'calabaza', petalo: '#fbbf24', borde: '#c27803', r: 1.35, fruto: 'calabaza' },
  tomate: { nombre: 'tomate', petalo: '#fde68a', borde: '#ca8a04', r: 0.8, fruto: 'tomate' },
};
const SITIOS = [
  ['cerezo', 120, 190],
  ['calabaza', 270, 330],
  ['cerezo', 400, 150],
  ['tomate', 520, 300],
  ['calabaza', 640, 180],
  ['cerezo', 700, 350],
  ['tomate', 330, 220],
  ['calabaza', 130, 360],
  ['tomate', 590, 90],
];
const flores = () => SITIOS.map(([e, x, y], i) => ({ i, e, x, y, f: 0, lista: false }));
const E = reactive({
  x: 440,
  y: 60,
  polen: null,
  de: null,
  fl: flores(),
  t: 0,
  dentro: null,
  cruces: 0,
  viento: 0,
  aviso: 'Arrastra la abeja hasta una flor.',
});
useReloj(dt => {
  E.t += dt;
  if (E.viento > 0) E.viento += dt;
  for (const f of E.fl) if (f.lista && f.f < 1) f.f = Math.min(1, f.f + dt / 2.5);
});
const frutos = computed(() => {
  const r = { cerezo: 0, calabaza: 0, tomate: 0 };
  for (const f of E.fl) if (f.f >= 1) r[f.e]++;
  return r;
});
const total = computed(() => Object.values(frutos.value).reduce((a, b) => a + b));
function visita(f) {
  if (f.lista) {
    E.aviso = 'Esta flor ya está polinizada. Está haciendo su fruto.';
    return;
  }
  if (E.polen === f.e && E.de !== f.i) {
    f.lista = true;
    E.de = f.i;
    E.aviso = `¡Polinizada! El polen era de otra flor de ${ESP[f.e].nombre}.`;
    return;
  }
  if (E.polen && E.polen !== f.e) {
    E.cruces++;
    E.aviso = `El polen de ${ESP[E.polen].nombre} no sirve en una flor de ${ESP[f.e].nombre}. La abeja se lleva ahora el de ${ESP[f.e].nombre}.`;
  } else E.aviso = `La abeja se ha llenado de polen de ${ESP[f.e].nombre}. Búscale otra flor igual.`;
  E.polen = f.e;
  E.de = f.i;
}
function mueve(_, x, y) {
  E.x = Math.max(20, Math.min(940, x));
  E.y = Math.max(20, Math.min(450, y));
  const f = E.fl.find(q => Math.hypot(q.x - E.x, q.y - E.y) < 38);
  if (f?.i !== E.dentro) {
    E.dentro = f?.i ?? null;
    if (f) visita(f);
  }
}
function pulsa(x, y) {
  const f = E.fl.find(q => Math.hypot(q.x - x, q.y - y) < 46);
  if (f) {
    E.dentro = null;
    mueve(0, f.x, f.y);
  }
}
</script>

<template>
  <Simulador
    titulo="Polinización"
    pestana="El campo"
    :misiones="MISIONES"
    :estado="() => ({ polen: !!E.polen, frutos, total, cruces: E.cruces, viento: E.viento > 2 })"
  >
    <Tablero
      recorta
      :ancho="960"
      :alto="480"
      etiqueta="Un campo con flores y una abeja"
      :toca="(x, y) => (Math.hypot(x - E.x, y - E.y) < 60 ? 'abeja' : null)"
      :mueve="mueve"
      @pulsa="pulsa"
    >
      <rect width="960" height="480" fill="#d3ecf8" /><path
        d="M0 250Q240 215 480 245T960 235V480H0z"
        fill="#8cc07a"
      /><path d="M0 400Q300 380 960 405V480H0z" fill="#6ba368" />
      <g v-for="f in E.fl" :key="f.i" :transform="`translate(${f.x} ${f.y})`"
        ><path
          :d="`M0 10Q${f.i % 2 ? 14 : -14} 60 0 ${480 - f.y}`"
          stroke="#3f8a3c"
          stroke-width="6"
          fill="none" /><path d="M0 60q28 -22 44 2q-24 14 -44 -2z" fill="#4aa04a" />
        <g v-if="f.f < 1" :transform="`scale(${ESP[f.e].r * (1 - f.f)})`"
          ><ellipse
            v-for="k in 5"
            :key="k"
            cx="0"
            cy="-20"
            rx="13"
            ry="19"
            :transform="`rotate(${k * 72})`"
            :fill="ESP[f.e].petalo"
            :stroke="ESP[f.e].borde"
            stroke-width="2.5" /><circle r="9" fill="#a3b83a" /><circle
            v-for="k in 6"
            :key="'e' + k"
            :cx="12 * Math.cos(k * 1.047)"
            :cy="12 * Math.sin(k * 1.047)"
            r="3.4"
            fill="#e29a00"
        /></g>
        <g v-if="f.f > 0" :transform="`scale(${f.f})`"
          ><template v-if="f.e === 'cerezo'"
            ><path d="M0 -26Q-14 -8 -14 8M0 -26Q14 -8 14 10" stroke="#5c7a2e" stroke-width="3" fill="none" /><circle
              cx="-14"
              cy="14"
              r="14"
              fill="#c81e3a" /><circle cx="15" cy="17" r="14" fill="#b0152f" /></template
          ><template v-else-if="f.e === 'calabaza'"
            ><path d="M0 -20q3 -14 12 -16" stroke="#4d7c2a" stroke-width="7" fill="none" /><ellipse
              cx="-18"
              cy="6"
              rx="20"
              ry="26"
              fill="#ea7a1a" /><ellipse cx="18" cy="6" rx="20" ry="26" fill="#ea7a1a" /><ellipse
              cy="6"
              rx="17"
              ry="28"
              fill="#f59331"
              stroke="#c75f0c"
              stroke-width="2" /></template
          ><template v-else
            ><circle cy="4" r="22" fill="#dc2626" /><path
              d="M0 -16L-14 -20L-6 -10L0 -4L6 -10L14 -20z"
              fill="#3f8a3c" /></template></g
      ></g>
      <g transform="translate(860 430)"
        ><g
          v-for="i in 6"
          :key="i"
          :transform="`translate(${(i - 1) * 24 - 70} ${(i % 2) * 12}) rotate(${E.viento ? 14 + 8 * Math.sin(E.t * 5 + i) : 2 * Math.sin(E.t + i)})`"
          ><path d="M0 40V-110" stroke="#c49a2c" stroke-width="4" /><ellipse
            v-for="k in 6"
            :key="k"
            :cx="k % 2 ? 7 : -7"
            :cy="-112 + k * 9"
            rx="8"
            ry="5"
            fill="#e3b93c"
            stroke="#a87b12" /></g
      ></g>
      <g v-if="E.viento" fill="#e29a00"
        ><circle
          v-for="i in 24"
          :key="i"
          :cx="800 + ((i * 47 + E.viento * 90) % 200) - 40"
          :cy="300 + ((i * 29) % 80) + 10 * Math.sin(E.t * 3 + i)"
          r="3" /></g
      ><text x="860" y="470" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">Trigo</text>
      <g :transform="`translate(${E.x} ${E.y + 3 * Math.sin(E.t * 4)})`" style="cursor: grab"
        ><ellipse
          cx="-6"
          cy="-20"
          rx="11"
          ry="19"
          fill="#fff"
          opacity=".85"
          stroke="#94a3b8"
          :transform="`rotate(${-22 + 16 * Math.sin(E.t * 40)})`" /><ellipse
          cx="8"
          cy="-20"
          rx="11"
          ry="19"
          fill="#fff"
          opacity=".85"
          stroke="#94a3b8"
          :transform="`rotate(${16 - 16 * Math.sin(E.t * 40)})`" /><ellipse
          rx="28"
          ry="17"
          fill="#f5b301"
          stroke="#3b2a0a"
          stroke-width="2.5" /><path d="M-10 -15V15M2 -16V16M13 -14V14" stroke="#3b2a0a" stroke-width="6" /><circle
          cx="30"
          cy="-2"
          r="11"
          fill="#3b2a0a" /><circle cx="34" cy="-4" r="3" fill="#fff" /><path
          d="M34 -12q6 -10 12 -10M30 -13q2 -10 8 -13"
          stroke="#3b2a0a"
          stroke-width="2.5"
          fill="none" />
        <g v-if="E.polen" :fill="ESP[E.polen].borde" stroke="#fff"
          ><circle v-for="i in 9" :key="i" :cx="-22 + i * 4.6" :cy="13 + (i % 3) * 4" r="4.5" /></g
      ></g>
    </Tablero>
    <p class="dice" role="status">{{ E.aviso }}</p>
    <div class="mandos">
      <Button
        label="Soplar"
        icon="pi pi-cloud"
        severity="secondary"
        @click="
          E.viento = 0.01;
          E.aviso = 'El viento lleva el polen de una espiga a otra.';
        "
      /><Button
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        @click="
          E.fl = flores();
          E.polen = E.de = E.dentro = null;
          E.viento = 0;
        "
      />
    </div>
    <template #principal
      ><p>Frutos conseguidos</p>
      <p class="cifra">{{ total }}</p>
      <Datos
        :filas="[
          ['Polen que lleva', E.polen ? `de ${ESP[E.polen].nombre}` : 'ninguno'],
          ['Cerezas', frutos.cerezo],
          ['Calabazas', frutos.calabaza],
          ['Tomates', frutos.tomate],
        ]"
    /></template>
    <template #mas
      ><h2>Por qué van las abejas</h2>
      <p>Buscan néctar y polen para comer. Al ir de flor en flor transportan el polen sin querer.</p>
      <h2>De la flor al fruto</h2>
      <p>
        Los estambres tienen el polen. Cuando llega al pistilo de otra flor de la misma especie, el ovario se convierte
        en fruto, con semillas dentro.
      </p>
      <p class="nota">
        También polinizan las mariposas, algunos escarabajos, los colibríes y los murciélagos. Las tomateras se apañan
        casi siempre solas, y los abejorros las ayudan.
      </p></template
    >
  </Simulador>
</template>
