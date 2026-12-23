<script setup>
import { computed, reactive } from 'vue';
import { limita } from '../../../motor/usos.js';
import { CUERPOS, pliega } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 'cubo', t: 0.35, yaw: -0.5, pitch: 0.75 });
const cuerpo = computed(() => CUERPOS.find(c => c.id === E.id));
const pct = computed({
  get: () => Math.round(E.t * 100),
  set: v => {
    E.t = v / 100;
  },
});

function pinta(ctx, w, h) {
  ctx.fillStyle = '#eef3fa';
  ctx.fillRect(0, 0, w, h);
  const caras = pliega(cuerpo.value, E.t),
    todos = caras.flat();
  const m = [0, 1, 2].map(k => {
    const v = todos.map(p => p[k]);
    return (Math.min(...v) + Math.max(...v)) / 2;
  });
  const radio = Math.max(...todos.map(p => Math.hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]))),
    u = (Math.min(w, h) * 0.44) / radio;
  const [cy, sy, cp, sp] = [Math.cos(E.yaw), Math.sin(E.yaw), Math.cos(E.pitch), Math.sin(E.pitch)];
  const gira = p => {
    const x = p[0] - m[0],
      y = p[1] - m[1],
      z = p[2] - m[2],
      a = x * cy - y * sy,
      b = x * sy + y * cy;
    return [a, b * cp + z * sp, z * cp - b * sp];
  };
  caras
    .map((c, i) => {
      const q = c.map(gira),
        [a, b, d] = q,
        n = [0, 1, 2].map(k => {
          const i1 = (k + 1) % 3,
            i2 = (k + 2) % 3;
          return (b[i1] - a[i1]) * (d[i2] - a[i2]) - (b[i2] - a[i2]) * (d[i1] - a[i1]);
        });
      const luz = Math.abs(n[0] * 0.3 + n[1] * 0.5 + n[2] * 0.81) / Math.hypot(...n);
      return { q, z: q.reduce((s, p) => s + p[2], 0) / q.length, luz, lado: cuerpo.value.caras[i].lado };
    })
    .sort((a, b) => a.z - b.z)
    .forEach(({ q, luz, lado }) => {
      ctx.beginPath();
      q.forEach(p => ctx.lineTo(w / 2 + p[0] * u, h / 2 - p[1] * u));
      ctx.closePath();
      ctx.fillStyle = lado ? `hsl(208 62% ${38 + 34 * luz}%)` : `hsl(34 85% ${40 + 27 * luz}%)`;
      ctx.fill();
      const curva = cuerpo.value.curvo && lado;
      ctx.strokeStyle = curva ? ctx.fillStyle : '#14304d';
      ctx.lineWidth = curva ? 1 : 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();
    });
}
const agarra = {
  toca: () => true,
  mueve: (x, y, dx, dy) => {
    E.yaw += dx * 0.01;
    E.pitch = limita(E.pitch + dy * 0.01, -1.5, 1.5);
  },
};
</script>

<template>
  <Simulador titulo="Cuerpos geométricos" pestana="El cuerpo" :misiones="MISIONES" :estado="() => ({ cuerpo, t: E.t })">
    <Opciones v-model="E.id" :opciones="CUERPOS" etiqueta="Cuerpo" />
    <Escena
      :pinta="pinta"
      :agarra="agarra"
      alto="clamp(280px, calc(100vh - 340px), 520px)"
      :etiqueta="`${cuerpo.nombre}, plegado al ${pct} %`"
    />
    <div class="mandos">
      <Deslizador
        v-model="pct"
        nombre="Plegar"
        :valor="pct === 0 ? 'abierto' : pct === 100 ? 'cerrado' : `${pct} %`"
        :min="0"
        :max="100"
      />
      <p class="nota">Arrastra el dibujo para girarlo.</p>
    </div>
    <template #principal>
      <h2 class="lema">{{ cuerpo.nombre }}</h2>
      <p>{{ cuerpo.texto }}</p>
      <Datos
        v-if="cuerpo.c"
        :filas="[
          ['Caras', cuerpo.c],
          ['Vértices', cuerpo.v],
          ['Aristas', cuerpo.a],
        ]"
      />
      <Datos
        v-else
        :filas="[
          ['Piezas del recortable', cuerpo.curva],
          ['Tiene superficie curva', 'Sí'],
        ]"
      />
      <p class="nota leyenda"><i class="base"></i>Bases<i class="lado"></i>Laterales</p>
    </template>
    <template #mas>
      <h2>Caras, aristas y vértices</h2>
      <p>
        Las caras son las superficies planas. Donde se juntan dos caras hay una arista. Donde se juntan varias aristas
        hay un vértice.
      </p>
      <h2>Una regla sorprendente</h2>
      <p>En los cuerpos de caras planas de aquí, caras más vértices menos aristas siempre da 2. ¡Compruébalo!</p>
    </template>
  </Simulador>
</template>

<style scoped>
.leyenda {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}
.leyenda i {
  width: 18px;
  height: 18px;
  border-radius: 4px;
}
.base {
  background: #eda43b;
}
.lado {
  background: #4f94cf;
  margin-left: 14px;
}
</style>
