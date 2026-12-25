<script setup>
import { computed, reactive } from 'vue';
import { useReloj } from '../../../motor/usos.js';
import { dia, nueva } from './modelo.js';
import { MISIONES } from './misiones.js';

const COSAS = [
  { id: 'agua', nombre: 'Agua', op: ['Nada', 'La justa', 'Demasiada'] },
  { id: 'luz', nombre: 'Luz', op: ['A oscuras', 'Con luz'] },
  { id: 'calor', nombre: 'Temperatura', op: ['Frío', '20 °C', 'Mucho calor'] },
];
const SUELO = [
  { id: true, nombre: 'Tierra' },
  { id: false, nombre: 'Algodón' },
];
const E = reactive({
  m: [
    { agua: 1, luz: 1, calor: 1, tierra: true },
    { agua: 0, luz: 1, calor: 1, tierra: true },
  ],
  p: [nueva(), nueva()],
  faltan: 0,
  t: 0,
});
const pasa = () => {
  E.p = E.p.map((p, i) => dia(p, E.m[i]));
};
useReloj(dt => {
  if (!E.faltan) return;
  E.t += dt;
  if (E.t > 0.22) {
    E.t = 0;
    E.faltan--;
    pasa();
  }
});
const difs = computed(() => ['agua', 'luz', 'calor', 'tierra'].filter(k => E.m[0][k] !== E.m[1][k]));
function reinicia() {
  E.p = [nueva(), nueva()];
  E.faltan = 0;
}
const mezcla = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
const verde = p => (p.muerta ? '#9a7b4f' : mezcla([214, 206, 110], [63, 145, 66], p.verde * p.salud));
const hojas = p =>
  Array.from({ length: Math.min(9, Math.floor(p.alto / 4)) }, (_, i) => ({
    i,
    y: 300 - (i + 1) * 4 * 5.4,
    l: i % 2 ? 1 : -1,
    s: Math.min(1, (p.alto - (i + 1) * 4) / 8 + 0.35),
  }));
const nota = computed(() =>
  !difs.value.length
    ? 'Las dos macetas son iguales.'
    : difs.value.length === 1
      ? 'Solo cambia una cosa: es un experimento justo.'
      : 'Cambian varias cosas a la vez: no sabrás cuál es la causa.',
);
</script>

<template>
  <Simulador
    titulo="Cultiva una planta"
    pestana="Cuaderno"
    :misiones="MISIONES"
    :estado="() => ({ a: E.p[0], b: E.p[1], ca: { ...E.m[0] }, cb: { ...E.m[1] }, difs, dia: E.p[0].dia })"
  >
    <div class="macetas">
      <section v-for="(p, i) in E.p" :key="i">
        <h2>Maceta {{ i + 1 }}</h2>
        <svg
          viewBox="0 0 440 400"
          class="cuadro"
          role="img"
          :aria-label="`Maceta ${i + 1}: ${Math.round(p.alto)} centímetros`"
        >
          <rect width="440" height="400" :fill="E.m[i].luz ? '#d7eef9' : '#2b3350'" />
          <g v-if="E.m[i].luz"><circle cx="382" cy="56" r="28" fill="#fbbf24" /></g>
          <rect y="376" width="440" height="24" fill="#b08a5e" />
          <g transform="translate(60 0)" :fill="E.m[i].luz ? '#334155' : '#e2e8f0'" font-size="15">
            <path
              v-for="k in 6"
              :key="k"
              :d="`M0 ${300 - (k - 1) * 54}h12`"
              :stroke="E.m[i].luz ? '#334155' : '#e2e8f0'"
              stroke-width="2"
            />
            <text v-for="k in 6" :key="'t' + k" x="-8" :y="305 - (k - 1) * 54" text-anchor="end">
              {{ (k - 1) * 10 }}
            </text>
            <text x="-8" y="332" text-anchor="end">cm</text>
          </g>
          <g :transform="`rotate(${p.muerta ? 62 : (1 - p.salud) * 22} 220 300)`">
            <path
              v-if="p.alto > 0.3"
              :d="`M220 304Q${222 + p.alto / 5} ${300 - p.alto * 2.7} 220 ${300 - p.alto * 5.4}`"
              :stroke="verde(p)"
              :stroke-width="E.m[i].luz ? 9 : 5"
              fill="none"
              stroke-linecap="round"
            />
            <g
              v-for="h in hojas(p)"
              :key="h.i"
              :transform="`translate(220 ${h.y}) scale(${h.l * h.s} ${h.s}) rotate(${p.salud < 0.6 ? 40 : 0})`"
            >
              <path d="M0 0Q14 -34 62 -30Q58 6 0 0z" :fill="verde(p)" stroke="rgba(0,0,0,.25)" stroke-width="1.5" />
            </g>
            <g v-if="p.alto > 28 && !p.muerta" :transform="`translate(220 ${296 - p.alto * 5.4})`">
              <circle
                v-for="k in 5"
                :key="k"
                :cx="13 * Math.cos(k * 1.257)"
                :cy="13 * Math.sin(k * 1.257)"
                r="10"
                fill="#f9a8d4"
                stroke="#be185d"
              />
              <circle r="8" fill="#facc15" />
            </g>
          </g>
          <path d="M150 300H290L276 380H164z" fill="#c2643a" />
          <rect x="142" y="290" width="156" height="20" rx="3" fill="#a9502b" />
          <ellipse
            cx="220"
            cy="292"
            rx="68"
            ry="7"
            :fill="E.m[i].tierra ? (E.m[i].agua === 0 ? '#9c7a55' : '#5b3a20') : '#f8fafc'"
          />
          <g v-if="p.brote < 1">
            <rect x="166" y="318" width="108" height="50" rx="6" :fill="E.m[i].tierra ? '#6b4526' : '#e8edf2'" />
            <ellipse
              cx="220"
              cy="340"
              :rx="13 + 5 * p.brote"
              :ry="8 + 4 * p.brote"
              fill="#f0dfb8"
              stroke="#8a6c3a"
              stroke-width="2"
            />
            <path
              v-if="p.brote > 0.2"
              :d="`M222 348q6 ${14 * p.brote} 0 ${20 * p.brote}`"
              stroke="#f8f1dc"
              stroke-width="5"
              fill="none"
              stroke-linecap="round"
            />
          </g>
          <ellipse v-if="E.m[i].agua === 2" cx="220" cy="382" rx="104" ry="9" fill="#5aa0de" />
        </svg>
        <p class="dice" role="status">{{ p.porque || 'La semilla está plantada.' }}</p>
        <div v-for="c in COSAS" :key="c.id" class="fila">
          <span>{{ c.nombre }}</span><Opciones
            v-model="E.m[i][c.id]"
            :opciones="c.op.map((nombre, id) => ({ id, nombre }))"
            :etiqueta="`${c.nombre} de la maceta ${i + 1}`"
          />
        </div>
        <div class="fila">
          <span>Suelo</span
          ><Opciones v-model="E.m[i].tierra" :opciones="SUELO" :etiqueta="`Suelo de la maceta ${i + 1}`" />
        </div>
      </section>
    </div>
    <div class="mandos">
      <Button label="Pasar 5 días" icon="pi pi-step-forward" :disabled="!!E.faltan" @click="E.faltan = 5" /><Button
        label="Pasar 15 días"
        icon="pi pi-forward"
        severity="secondary"
        :disabled="!!E.faltan"
        @click="E.faltan = 15"
      /><Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="reinicia" />
    </div>
    <template #principal
      ><p>Han pasado</p>
      <p class="cifra">{{ E.p[0].dia }} días</p>
      <Datos
        :filas="
          E.p.map((p, i) => [
            `Maceta ${i + 1}`,
            p.muerta ? 'se ha muerto' : p.brote < 1 ? 'sin brotar' : `${Math.round(p.alto)} cm`,
          ])
        "
      />
      <p class="justo">{{ nota }}</p></template
    >
    <template #mas
      ><h2>Un experimento justo</h2>
      <p>Para saber qué hace una cosa, cambia solo esa y deja todo lo demás igual. Así lo hacen los científicos.</p>
      <h2>¿De qué se alimenta?</h2>
      <p>La planta fabrica su comida con luz, agua y aire. De la tierra solo toma agua y minerales.</p>
      <p class="nota">
        En casa puedes probarlo con semillas de judía (frijol, alubia o poroto) y vasos de yogur. Tardan algo más o
        menos según la semilla.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.macetas {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.cuadro {
  display: block;
  width: 100%;
  max-height: 38vh;
  border-radius: 6px;
  margin-top: 6px;
}
.fila {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  flex-wrap: wrap;
}
.fila > span {
  min-width: 98px;
}
.justo {
  margin-top: 16px;
}
@media (max-width: 640px) {
  .macetas {
    gap: 12px;
  }
  .fila > span {
    min-width: 100%;
  }
}
</style>
