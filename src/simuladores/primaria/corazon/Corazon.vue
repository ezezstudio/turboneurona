<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue';
import Button from 'primevue/button';
import Datos from '../../../componentes/Datos.vue';
import Escena from '../../../componentes/Escena.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Paso from '../../../componentes/Paso.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { useReloj } from '../../../motor/usos.js';
import { ACTIVIDADES, acerca } from './modelo.js';
import { MISIONES } from './misiones.js';
import { interior, persona } from './escenas.js';

const E = reactive({ act: 'sentado', pulso: 85, aire: 20, corrio: false });
const v = reactive({ fase: 0, corazon: 0, pulmon: 0, sangre: 0, t: 0 });
const actividad = computed(() => ACTIVIDADES.find(a => a.id === E.act));
const latido = computed(() => {
  const f = v.corazon % 1;
  return f < 0.15
    ? Math.sin((f / 0.15) * Math.PI)
    : f > 0.22 && f < 0.36
      ? 0.55 * Math.sin(((f - 0.22) / 0.14) * Math.PI)
      : 0;
});
const pecho = computed(() => 0.5 - 0.5 * Math.cos(v.pulmon * 2 * Math.PI));
useReloj(dt => {
  E.pulso = acerca(E.pulso, actividad.value.pulso, dt);
  E.aire = acerca(E.aire, actividad.value.aire, dt);
  if (E.pulso > 140) E.corrio = true;
  v.t += dt;
  v.corazon += (E.pulso / 60) * dt;
  v.pulmon += (E.aire / 60) * dt;
  v.sangre = (v.sangre + (E.pulso / 60) * dt * 0.045) % 1;
  v.fase += dt * (E.act === 'correr' ? 10 : E.act === 'andar' ? 5 : 0);
});
const vista = computed(() => ({
  act: E.act,
  fase: v.fase,
  t: v.t,
  sangre: v.sangre,
  latido: latido.value,
  pecho: pecho.value,
}));

/* Medir el pulso propio: contar 15 segundos y multiplicar por 4 */
const medida = reactive({ quedan: 0, listo: false, cuenta: 20, resultado: 0 });
let reloj;
function empieza() {
  clearInterval(reloj);
  Object.assign(medida, { quedan: 15, listo: false, resultado: 0 });
  reloj = setInterval(() => {
    if (--medida.quedan <= 0) {
      clearInterval(reloj);
      medida.listo = true;
    }
  }, 1000);
}
onBeforeUnmount(() => clearInterval(reloj));
</script>

<template>
  <Simulador titulo="Corazón y respiración" :misiones="MISIONES" :estado="() => ({ ...E, medido: medida.resultado })">
    <template #titular><Opciones v-model="E.act" :opciones="ACTIVIDADES" etiqueta="Qué hace" /></template>
    <div class="doble">
      <div>
        <h2>Por fuera</h2>
        <Escena
          :pinta="(...a) => persona(...a, vista)"
          alto="clamp(300px, calc(100vh - 330px), 480px)"
          :etiqueta="`Actividad: ${actividad.nombre}`"
        />
      </div>
      <div>
        <h2>Por dentro</h2>
        <Escena
          :pinta="(...a) => interior(...a, vista)"
          alto="clamp(300px, calc(100vh - 330px), 480px)"
          etiqueta="La sangre va del corazón a los pulmones, vuelve, y sale hacia los músculos"
        />
      </div>
    </div>
    <div class="cifras">
      <p>
        <strong>{{ Math.round(E.pulso) }}</strong> latidos por minuto
      </p>
      <p>
        <strong>{{ Math.round(E.aire) }}</strong> respiraciones por minuto
      </p>
    </div>
    <template #principal>
      <div aria-live="polite">
        <h2 class="lema">{{ actividad.nombre }}</h2>
        <p>{{ actividad.texto }}</p>
      </div>
      <Datos
        :filas="[
          ['Sangre roja viva', 'Lleva mucho oxígeno'],
          ['Sangre morada', 'Lleva poco oxígeno'],
        ]"
      />
      <div class="pila">
        <h2>Mide tu pulso</h2>
        <p>
          Pon dos dedos en la muñeca o en el cuello. Cuando notes los latidos, empieza y cuéntalos durante 15 segundos.
        </p>
        <Button
          v-if="!medida.quedan"
          :label="medida.listo ? 'Repetir' : 'Empezar'"
          icon="pi pi-stopwatch"
          :severity="medida.listo ? 'secondary' : undefined"
          @click="empieza"
        />
        <p v-else class="cuenta" role="timer">{{ medida.quedan }}</p>
        <template v-if="medida.listo">
          <Paso v-model="medida.cuenta" nombre="Latidos que has contado" :min="5" :max="60" />
          <Button label="Calcular" @click="medida.resultado = medida.cuenta * 4" />
          <p v-if="medida.resultado">
            <strong>{{ medida.cuenta }} × 4 = {{ medida.cuenta * 4 }} latidos por minuto.</strong>
          </p>
        </template>
      </div>
    </template>
    <template #mas>
      <h2>Trabajan en equipo</h2>
      <p>
        Los pulmones cogen oxígeno del aire. La sangre lo recoge y el corazón la empuja hasta los músculos, que lo usan
        para moverse.
      </p>
      <h2>La sangre nunca es azul</h2>
      <p>La que vuelve de los músculos es roja oscura. Aquí la pintamos morada para distinguirla.</p>
      <p class="nota">
        Las cifras son orientativas, para una persona de unos 10 años. Cada cuerpo es distinto, y aquí los cambios van
        más deprisa que en la realidad.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.cifras {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 14px;
}
.cifras strong {
  font-size: 2rem;
  line-height: 1.1;
  margin-right: 6px;
  font-variant-numeric: tabular-nums;
}
.cuenta {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1;
}
</style>
