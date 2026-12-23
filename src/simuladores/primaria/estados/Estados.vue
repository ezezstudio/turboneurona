<script setup>
import { computed, reactive, shallowRef } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { FIN, SUSTANCIAS, situa } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'frio', nombre: 'Enfriar' },
  { id: 'para', nombre: 'Parar' },
  { id: 'calor', nombre: 'Calentar' },
];
const E = reactive({ id: 'agua', q: 1, modo: 'para', fue: false, t: 0, curva: [] });
const s = computed(() => SUSTANCIAS.find(q => q.id === E.id)),
  h = computed(() => situa(E.q, s.value));
const nombre = computed(() => {
  const [a, b, c] = s.value.estados;
  return [a, `${a} y ${b[0].toLowerCase() + b.slice(1)}`, b, `${b} y ${c[0].toLowerCase() + c.slice(1)}`, c][h.value.k];
});
/* 54 partículas. Cada una es sólida, líquida o gas según cuánto haya cambiado ya. */
const N = 54,
  R = 15,
  X0 = 60,
  X1 = 540,
  Y0 = 40,
  Y1 = 400;
const P = Array.from({ length: N }, (_, i) => ({
  x: 165 + (i % 9) * 32,
  y: Y1 - R - Math.floor(i / 9) * 30,
  vx: 0,
  vy: 0,
  a: Math.random() * 6.3,
}));
const vista = shallowRef([]);
function paso(dt) {
  const { solido, gas, k, f } = h.value,
    frio = k === 0 ? 0.25 + f * 0.75 : 1,
    calor = k === 2 ? 0.6 + f * 0.8 : 1;
  P.forEach((p, i) => {
    const tipo = i < N * solido - 0.01 ? 's' : N - 1 - i < N * gas - 0.01 ? 'g' : 'l';
    if (tipo === 's') {
      const x = 165 + (i % 9) * 32,
        y = Y1 - R - Math.floor(i / 9) * 30,
        v = Math.min(1, dt * 5);
      p.a += dt * 14;
      p.x += (x + 2.6 * frio * Math.sin(p.a) - p.x) * v;
      p.y += (y + 2.6 * frio * Math.cos(p.a * 1.3) - p.y) * v;
      p.vx = p.vy = 0;
    } else if (tipo === 'l') {
      p.vx += (Math.random() - 0.5) * 1500 * calor * dt;
      p.vy += ((Math.random() - 0.5) * 1100 * calor + 620) * dt;
      const z = Math.exp(-dt * 2.4);
      p.vx *= z;
      p.vy *= z;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    } else {
      const v = Math.hypot(p.vx, p.vy) || 1,
        meta = 230 + (k === 4 ? f * 120 : 0);
      if (v < 30) {
        p.vx = Math.cos(p.a) * 60;
        p.vy = -120;
      }
      const z = 1 + (meta / v - 1) * Math.min(1, dt * 3);
      p.vx *= z;
      p.vy *= z;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    p.tipo = tipo;
  });
  for (let n = 0; n < 2; n++)
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const a = P[i],
          b = P[j];
        if (a.tipo === 's' && b.tipo === 's') continue;
        const dx = b.x - a.x,
          dy = b.y - a.y,
          d = Math.hypot(dx, dy) || 1,
          m = 2 * R + 1 - d;
        if (m > 0) {
          const ax = ((dx / d) * m) / 2,
            ay = ((dy / d) * m) / 2;
          if (a.tipo !== 's') {
            a.x -= ax;
            a.y -= ay;
          }
          if (b.tipo !== 's') {
            b.x += ax;
            b.y += ay;
          }
          if (a.tipo === 'g' && b.tipo === 'g') {
            [a.vx, b.vx] = [b.vx, a.vx];
            [a.vy, b.vy] = [b.vy, a.vy];
          }
        }
      }
  for (const p of P) {
    if (p.x < X0 + R || p.x > X1 - R) {
      p.x = limita(p.x, X0 + R, X1 - R);
      p.vx *= -1;
    }
    if (p.y < Y0 + R || p.y > Y1 - R) {
      p.y = limita(p.y, Y0 + R, Y1 - R);
      p.vy *= p.tipo === 'g' ? -1 : -0.2;
    }
  }
  vista.value = P.map(p => ({ x: p.x, y: p.y, tipo: p.tipo }));
}
useReloj(dt => {
  paso(dt);
  const d = E.modo === 'calor' ? 1 : E.modo === 'frio' ? -1.4 : 0;
  E.q = limita(E.q + d * dt, 0, FIN);
  if (h.value.k === 4) E.fue = true;
  if (d) {
    E.t += dt;
    if (E.t - (E.curva.at(-1)?.t ?? -1) > 0.25) E.curva = [...E.curva.slice(-239), { t: E.t, v: h.value.temp }];
  }
});
function cambia(id) {
  E.id = id;
  E.q = id === 'oxigeno' ? FIN : 1;
  E.modo = 'para';
  E.curva = [];
  E.t = 0;
  E.fue = false;
}
const eje = computed(() => {
  const t0 = E.curva[0]?.t ?? 0,
    [a, , , d] = s.value.t;
  return { x: t => 652 + ((t - t0) * 280) / Math.max(30, E.t - t0), y: v => 380 - ((v - a) * 270) / (d - a) };
});
const altura = computed(() => 40 + (300 * (h.value.temp - s.value.t[0])) / (s.value.t[3] - s.value.t[0]));
</script>

<template>
  <Simulador
    titulo="Estados de la materia"
    pestana="Qué pasa"
    :misiones="MISIONES"
    :estado="() => ({ id: E.id, k: h.k, modo: E.modo, fue: E.fue })"
  >
    <template #titular
      ><Opciones :model-value="E.id" :opciones="SUSTANCIAS" etiqueta="Sustancia" @update:model-value="cambia"
    /></template>
    <Tablero recorta :ancho="960" :alto="500" :etiqueta="`${nombre}, a ${numero(h.temp)} grados`">
      <rect width="960" height="500" fill="#f1f5f9" /><rect
        :x="X0"
        :y="Y0"
        :width="X1 - X0"
        :height="Y1 - Y0"
        fill="#fff"
      /><path d="M60 30V400H540V30" fill="none" stroke="#475569" stroke-width="8" stroke-linejoin="round" />
      <circle
        v-for="(p, i) in vista"
        :key="i"
        :cx="p.x"
        :cy="p.y"
        :r="R"
        :fill="s.color"
        stroke="#fff"
        stroke-width="2"
      />
      <g v-if="E.modo === 'calor'" fill="#f97316"
        ><path
          v-for="i in 7"
          :key="i"
          :d="`M${110 + i * 47} 496q-22 -30 4 -${62 + 12 * Math.sin(E.t * 9 + i * 2)}q28 34 0 62z`"
      /></g>
      <g v-if="E.modo === 'frio'" fill="#bfe3f7" stroke="#5aa6cf" stroke-width="3"
        ><rect v-for="i in 7" :key="i" :x="88 + (i - 1) * 62" y="428" width="48" height="42" rx="6"
      /></g>
      <g
        ><rect x="566" y="40" width="26" height="350" rx="13" fill="#fff" stroke="#475569" stroke-width="3" /><circle
          cx="579"
          cy="400"
          r="24"
          fill="#dc2626"
          stroke="#475569"
          stroke-width="3" /><rect x="573" :y="390 - altura" width="12" :height="altura" fill="#dc2626"
      /></g>
      <g font-size="17" fill="#475569"
        ><path d="M652 100V380H934" fill="none" stroke="#94a3b8" stroke-width="2" /><g
          v-for="v in [s.t[1], s.t[2]]"
          :key="v"
          ><path :d="`M652 ${eje.y(v)}H934`" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6" /><text
            x="934"
            :y="eje.y(v) - 8"
            text-anchor="end"
            >{{ numero(v) }} °C</text
          ></g
        ><text x="652" y="82" font-weight="700" fill="#1e293b">Temperatura</text
        ><text x="934" y="410" text-anchor="end">Tiempo</text></g
      >
      <path
        v-if="E.curva.length > 1"
        :d="'M' + E.curva.map(c => `${eje.x(c.t).toFixed(1)} ${eje.y(c.v).toFixed(1)}`).join('L')"
        fill="none"
        stroke="#0369a1"
        stroke-width="4"
        stroke-linejoin="round"
      />
    </Tablero>
    <div class="mandos"><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Fuego o hielo" /></div>
    <template #principal>
      <p class="cifra">{{ numero(h.temp) }} °C</p>
      <h2 class="lema">{{ nombre }}</h2>
      <p>
        {{
          [
            'Las partículas están juntas y ordenadas. Solo vibran en su sitio.',
            'Las partículas se sueltan de su sitio poco a poco. La temperatura no cambia hasta que termina.',
            'Las partículas están juntas, pero se mueven y resbalan unas sobre otras.',
            'Las partículas escapan del líquido. La temperatura no cambia hasta que termina.',
            'Las partículas están separadas y van muy deprisa. Ocupan todo el recipiente.',
          ][h.k]
        }}
      </p>
      <Datos
        :filas="[
          ['Se funde a', `${numero(s.t[1])} °C`],
          ['Hierve a', `${numero(s.t[2])} °C`],
        ]"
      />
    </template>
    <template #mas
      ><h2>Cómo se llama cada cambio</h2>
      <p>
        De sólido a líquido, fusión. De líquido a gas, vaporización. De gas a líquido, condensación. De líquido a
        sólido, solidificación.
      </p>
      <p class="nota">
        Las partículas de verdad son tan pequeñas que en una gota de agua hay más de mil trillones.
      </p></template
    >
  </Simulador>
</template>
