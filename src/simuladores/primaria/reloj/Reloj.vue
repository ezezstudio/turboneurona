<script setup>
import { computed, reactive } from 'vue';
import { MISIONES } from './misiones.js';

/* Minutos desde medianoche */
const E = reactive({ sale: 545, llega: 630 });
const RELOJES = [
  ['sale', 'Salida', 240],
  ['llega', 'Llegada', 720],
];
const mod = n => ((n % 1440) + 1440) % 1440;
const dos = n => String(n).padStart(2, '0');
const digital = m => `${Math.floor(m / 60)}:${dos(m % 60)}`;
const HORAS = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once'];
const MIN = {
  0: 'en punto',
  5: 'y cinco',
  10: 'y diez',
  15: 'y cuarto',
  20: 'y veinte',
  25: 'y veinticinco',
  30: 'y media',
  35: 'menos veinticinco',
  40: 'menos veinte',
  45: 'menos cuarto',
  50: 'menos diez',
  55: 'menos cinco',
};
function palabras(m) {
  const h = Math.floor(m / 60),
    n = m % 60,
    q = (n > 30 ? h + 1 : h) % 24,
    i = q % 12;
  return `${i === 1 ? 'La' : 'Las'} ${HORAS[i]} ${MIN[n]}${q < 6 ? ' de la madrugada' : q < 12 ? ' de la mañana' : q < 21 ? ' de la tarde' : ' de la noche'}`;
}
const dura = computed(() => mod(E.llega - E.sale));
const duracion = computed(() => {
  const h = Math.floor(dura.value / 60),
    m = dura.value % 60;
  return [h && `${h} h`, (m || !h) && `${m} min`].filter(Boolean).join(' ');
});
const P = (cx, a, r) => [cx + r * Math.sin(a), 235 - r * Math.cos(a)];
const agujas = m => ({ h: (m / 720) * 2 * Math.PI, m: ((m % 60) / 60) * 2 * Math.PI });
const toca = (x, y) => {
  const r = RELOJES.find(q => Math.hypot(x - q[2], y - 235) < 200);
  if (!r) return null;
  const a = agujas(E[r[0]]),
    d = (g, l) => {
      const p = P(r[2], g, l);
      return Math.hypot(p[0] - x, p[1] - y);
    };
  return `${r[0]}|${d(a.h, 82) < d(a.m, 140) ? 'h' : 'm'}`;
};
function mueve(k, x, y) {
  const [q, aguja] = k.split('|'),
    cx = RELOJES.find(r => r[0] === q)[2],
    g = (Math.atan2(x - cx, 235 - y) / (2 * Math.PI) + 1) % 1;
  if (aguja === 'h') {
    let d = Math.floor(g * 12) - (Math.floor(E[q] / 60) % 12);
    if (d > 6) d -= 12;
    if (d < -6) d += 12;
    E[q] = mod(E[q] + d * 60);
    return;
  }
  let d = ((Math.round(g * 12) * 5) % 60) - (E[q] % 60);
  if (d > 30) d -= 60;
  if (d < -30) d += 60;
  E[q] = mod(E[q] + d);
}
/* Tramos para contar la duración: hasta la hora en punto, horas enteras y resto */
const tramos = computed(() => {
  const a = E.sale,
    fin = a + dura.value,
    o = [];
  let t = a;
  const p = Math.min(fin, Math.ceil(a / 60) * 60);
  if (p > t) {
    o.push([t, p]);
    t = p;
  }
  const q = Math.floor(fin / 60) * 60;
  if (q > t) {
    o.push([t, q]);
    t = q;
  }
  if (fin > t) o.push([t, fin]);
  return o.map(([i, f]) => ({
    i,
    f,
    x: 40 + ((i - a) / dura.value) * 880,
    w: ((f - i) / dura.value) * 880,
    texto: f - i >= 60 && (f - i) % 60 === 0 ? `${(f - i) / 60} h` : `${f - i} min`,
  }));
});
</script>

<template>
  <Simulador titulo="Reloj y duración" pestana="El viaje" :misiones="MISIONES" :estado="() => ({ ...E, dura })">
    <Tablero
      :ancho="960"
      :alto="560"
      :etiqueta="`Salida ${digital(E.sale)}, llegada ${digital(E.llega)}`"
      :toca="toca"
      :mueve="mueve"
    >
      <g v-for="[k, n, cx] in RELOJES" :key="k">
        <text :x="cx" y="26" text-anchor="middle" font-size="24" font-weight="700" fill="#1e293b"
          >{{ n }}: {{ digital(E[k]) }}</text
        >
        <circle :cx="cx" cy="235" r="188" fill="#fff" stroke="#334155" stroke-width="9" />
        <path
          v-for="i in 60"
          :key="i"
          :d="`M${P(cx, (i * Math.PI) / 30, 180).join(' ')}L${P(cx, (i * Math.PI) / 30, i % 5 ? 173 : 164).join(' ')}`"
          stroke="#334155"
          :stroke-width="i % 5 ? 2 : 5"
        />
        <text
          v-for="i in 12"
          :key="'t' + i"
          :x="P(cx, (i * Math.PI) / 6, 142)[0]"
          :y="P(cx, (i * Math.PI) / 6, 142)[1] + 10"
          text-anchor="middle"
          font-size="29"
          font-weight="700"
          fill="#1e293b"
          >{{ i }}</text
        >
        <path
          :d="`M${cx} 235L${P(cx, agujas(E[k]).h, 80).join(' ')}`"
          stroke="#334155"
          stroke-width="13"
          stroke-linecap="round"
        /><path
          :d="`M${cx} 235L${P(cx, agujas(E[k]).m, 124).join(' ')}`"
          stroke="#e11d48"
          stroke-width="7"
          stroke-linecap="round"
        /><circle :cx="cx" cy="235" r="11" fill="#334155" />
      </g>
      <g v-for="t in tramos" :key="t.i"
        ><rect :x="t.x" y="462" :width="Math.max(1, t.w - 3)" height="40" fill="#0369a1" rx="3" /><text
          v-if="t.w > 62"
          :x="t.x + t.w / 2"
          y="489"
          text-anchor="middle"
          font-size="20"
          font-weight="700"
          fill="#fff"
          >{{ t.texto }}</text
        ><text v-if="t.w > 50" :x="t.x" y="530" text-anchor="middle" font-size="18" fill="#475569">{{
          digital(mod(t.i))
        }}</text></g
      >
      <text v-if="dura" x="920" y="530" text-anchor="middle" font-size="18" fill="#475569">{{ digital(E.llega) }}</text>
    </Tablero>
    <div class="mandos">
      <Deslizador v-model="E.sale" nombre="Salida" :valor="digital(E.sale)" :min="0" :max="1435" :step="5" /><Deslizador
        v-model="E.llega"
        nombre="Llegada"
        :valor="digital(E.llega)"
        :min="0"
        :max="1435"
        :step="5"
      />
    </div>
    <p class="nota">Arrastra las agujas. La roja marca los minutos y la oscura, las horas.</p>
    <template #principal>
      <p class="cifra">{{ duracion }}</p>
      <p>{{ E.llega < E.sale ? 'Llega al día siguiente.' : 'Es lo que tarda desde que sale hasta que llega.' }}</p>
      <Datos
        :filas="[
          ['Sale', palabras(E.sale)],
          ['Llega', palabras(E.llega)],
          ['En minutos', `${dura} min`],
        ]"
      />
    </template>
    <template #mas>
      <h2>Contar por trozos</h2>
      <p>
        Para saber cuánto dura algo, cuenta los minutos hasta la hora en punto, luego las horas enteras y al final los
        minutos que quedan.
      </p>
      <h2>Reloj de 24 horas</h2>
      <p>
        Después de las 12 del mediodía seguimos contando: la 1 de la tarde son las 13:00. Para volver al reloj de
        agujas, resta 12.
      </p>
    </template>
  </Simulador>
</template>
