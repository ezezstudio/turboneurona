<script setup>
import { computed, reactive } from 'vue';
import Button from 'primevue/button';
import Datos from '../../../componentes/Datos.vue';
import Deslizador from '../../../componentes/Deslizador.vue';
import Escena from '../../../componentes/Escena.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { limita, plural, useReloj } from '../../../motor/usos.js';
import { MES, calcula } from './modelo.js';
import { MISIONES } from './misiones.js';
import { dePerfil, desdeArriba, desdeCasa, medidas, sitio } from './escenas.js';

const LUGARES = [
  { id: 'norte', nombre: 'Desde España' },
  { id: 'sur', nombre: 'Desde Argentina' },
];
const E = reactive({ angulo: 48, altura: 4, lugar: 'norte', anda: false });
const c = computed(() => calcula(E));
const dia = computed({
  get: () => Math.round((E.angulo / 360) * MES * 10) / 10,
  set: v => {
    E.anda = false;
    E.angulo = limita((v / MES) * 360, 0, 359.9);
  },
});
const alturaTexto = computed(() =>
  Math.abs(E.altura) < 0.15 ? 'justo en línea' : E.altura > 0 ? 'por encima' : 'por debajo',
);
const titulo = computed(() => {
  const e = c.value.eclipse;
  return e ? `Eclipse ${e.total ? 'total' : 'parcial'} de ${e.tipo === 'sol' ? 'Sol' : 'Luna'}` : c.value.nombre;
});
const porque = computed(() => {
  const e = c.value.eclipse;
  if (!e) return c.value.porque;
  return e.tipo === 'sol'
    ? 'La Luna se ha puesto justo entre el Sol y la Tierra, y nos tapa el Sol.'
    : 'La Tierra se ha puesto justo entre el Sol y la Luna, y le hace sombra.';
});

const agarra = {
  toca(x, y, w, h) {
    const M = medidas(w, h),
      [a, b] = sitio(M, E.angulo);
    return Math.hypot(x - a, y - b) < M.rl + 16;
  },
  mueve(x, y, dx, dy, w, h) {
    const M = medidas(w, h);
    E.anda = false;
    E.angulo = ((Math.atan2(y - M.cy, -(x - M.cx)) * 180) / Math.PI + 360) % 360;
  },
};
useReloj(dt => {
  if (E.anda) E.angulo = (E.angulo + dt * 24) % 360;
});
</script>

<template>
  <Simulador
    titulo="Fases de la Luna y eclipses"
    pestana="Qué se ve"
    :misiones="MISIONES"
    :estado="() => ({ ...E, ...c })"
  >
    <template #titular><Opciones v-model="E.lugar" :opciones="LUGARES" etiqueta="Desde dónde miras" /></template>
    <div class="doble">
      <div>
        <h2>Desde el espacio</h2>
        <Escena
          :pinta="(...a) => desdeArriba(...a, E)"
          :agarra="agarra"
          etiqueta="La Luna en su camino alrededor de la Tierra, vista desde arriba"
        />
      </div>
      <div>
        <h2>{{ c.eclipse?.tipo === 'sol' ? 'El Sol' : 'La Luna' }} desde casa</h2>
        <Escena :pinta="(...a) => desdeCasa(...a, E, c)" :etiqueta="titulo" />
      </div>
    </div>
    <div class="mandos">
      <Button
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        :label="E.anda ? 'Pausa' : 'Dar la vuelta'"
        @click="E.anda = !E.anda"
      />
      <Deslizador
        v-model="dia"
        nombre="Días desde la luna nueva"
        :valor="plural(Math.round(dia), 'día', 'días')"
        :min="0"
        :max="29.5"
        :step="0.1"
      />
      <Deslizador v-model="E.altura" nombre="Altura de la Luna" :valor="alturaTexto" :min="-5" :max="5" :step="0.1" />
    </div>
    <h2 class="perfil">De perfil: ¿pasa por la sombra?</h2>
    <Escena :pinta="(...a) => dePerfil(...a, E)" alto="150px" etiqueta="Sol, Tierra y Luna vistos de lado" />

    <template #principal>
      <div aria-live="polite">
        <h2 class="lema">{{ titulo }}</h2>
        <p>{{ porque }}</p>
      </div>
      <Datos
        :filas="[
          ['Parte iluminada que vemos', c.eclipse?.tipo === 'luna' ? 'Está en la sombra' : `${c.visible} %`],
          ['Vuelta completa', 'Unos 29 días y medio'],
        ]"
      />
    </template>
    <template #mas>
      <h2>La Luna no tiene luz propia</h2>
      <p>
        Siempre tiene media cara iluminada por el Sol. Lo que cambia es cuánto de esa mitad vemos desde la Tierra. La
        línea azul señala la parte que mira hacia nosotros.
      </p>
      <h2>¿Por qué no hay eclipses cada mes?</h2>
      <p>
        El camino de la Luna está un poco inclinado. Casi siempre pasa por encima o por debajo de la línea entre el Sol
        y la Tierra.
      </p>
      <h2>No mires nunca al Sol</h2>
      <p>Tampoco durante un eclipse, ni con gafas de sol. Hacen falta gafas especiales para eclipses.</p>
      <p class="nota">Los tamaños, las distancias y la altura de la Luna están exagerados para que se vean.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.perfil {
  margin-top: 18px;
}
</style>
