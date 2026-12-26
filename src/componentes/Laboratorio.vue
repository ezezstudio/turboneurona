<script setup>
/* Página de un simulador que se describe con datos. El objeto `lab` va en su index.js:
     inicio      estado al entrar
     mandos      ['id', 'Nombre', mínimo, máximo, paso, unidad | v => texto, condición?], { id, nombre, opciones: [[id, nombre]] } o { boton, icono, hace(E), principal?, si?, no? }
     titular     un mando de opciones que va junto al título (opcional)
     calcula(E)  lo que sale de las cuentas; se junta con el estado para dibujar y para las misiones
     dibuja(s)   el dibujo, como texto SVG de 960 × alto, con las funciones de motor/trazos.js
     anima(E, segundos)  si algo se mueve; con `continuo` lleva además un botón de pausa
     toca(E, x, y), mueve(E, pieza, x, y), pulsa(E, x, y)  si el dibujo se toca
     etiqueta(s), nota, dice(s)  descripción del dibujo, instrucción fija y mensaje de lo que pasa
     oye(s)      frase en inglés que se puede escuchar (opcional)
     panel(s, curso)  primera pestaña: { lema, cifra: [rótulo, valor], texto, datos }
     misiones    [texto, pista, logro, prueba(s)] */
import { computed, reactive } from 'vue';
import Escucha from './Escucha.vue';
import { calma } from '../motor/lienzo.js';
import { estado, mandos, misiones } from '../motor/laboratorio.js';
import { useReloj } from '../motor/usos.js';

const { lab } = defineProps({ lab: Object });
const nuevo = () => structuredClone(lab.inicio);
const E = reactive({ ...nuevo(), pausa: !!lab.continuo && calma });
const s = computed(() => estado(lab, E));
const MANDOS = mandos(lab),
  MISIONES = misiones(lab),
  titular = lab.titular && mandos({ mandos: [lab.titular] })[0];
const hay = lista => MANDOS.filter(m => lista.includes(m.tipo) && (!m.si || m.si(s.value)));
const valor = (v, ...a) => (typeof v === 'function' ? v(...a) : v);
const parrafos = t => (t ? [t].flat() : []);
const empieza = () => {
  Object.assign(E, nuevo());
};
if (lab.anima)
  useReloj(dt => {
    if (!E.pausa) lab.anima(E, Math.min(dt, 0.05));
  });
</script>

<template>
  <Simulador :pestana="lab.pestana" :misiones="MISIONES" :estado="() => s">
    <template v-if="titular" #titular
      ><Opciones v-model="E[titular.id]" :opciones="titular.opciones" :etiqueta="titular.nombre"
    /></template>
    <Tablero
      recorta
      :ancho="960"
      :alto="lab.alto ?? 480"
      :etiqueta="valor(lab.etiqueta, s)"
      :toca="lab.toca && ((x, y) => lab.toca(E, x, y))"
      :mueve="(p, x, y) => lab.mueve?.(E, p, x, y)"
      @pulsa="(x, y) => lab.pulsa?.(E, x, y)"
      ><g v-html="lab.dibuja(s)"></g
    ></Tablero>
    <p v-if="lab.nota" class="nota">{{ valor(lab.nota, s) }}</p>
    <p v-if="lab.dice" class="dice" role="status">{{ lab.dice(s) }}</p>
    <div v-for="m in hay(['opciones'])" :key="m.id" class="elige">
      <span>{{ m.nombre }}</span><Opciones v-model="E[m.id]" :opciones="m.opciones" :etiqueta="m.nombre" />
    </div>
    <div v-if="hay(['cantidad']).length" class="mandos cantidades">
      <Deslizador
        v-for="m in hay(['cantidad'])"
        :key="m.id"
        v-model="E[m.id]"
        :nombre="valor(m.nombre, s)"
        :valor="m.dice(E[m.id])"
        :min="m.min"
        :max="m.max"
        :step="m.paso"
      />
    </div>
    <div class="mandos fila">
      <Button
        v-for="m in hay(['boton'])"
        :key="m.icono + m.boton"
        :label="valor(m.boton, s)"
        :icon="valor(m.icono, s)"
        :severity="m.principal ? undefined : 'secondary'"
        :disabled="!!m.no?.(s)"
        @click="m.hace(E)"
      />
      <Button
        v-if="lab.continuo"
        :label="E.pausa ? 'Seguir' : 'Pausa'"
        :icon="E.pausa ? 'pi pi-play' : 'pi pi-pause'"
        severity="secondary"
        @click="E.pausa = !E.pausa"
      />
      <Escucha v-if="lab.oye" :texto="lab.oye(s)" />
      <Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="empieza" />
    </div>
    <template #principal="{ curso }"
      ><template v-for="p in [lab.panel(s, curso)]" :key="0">
        <h2 v-if="p.lema" class="lema">{{ p.lema }}</h2>
        <template v-if="p.cifra"
          ><p>{{ p.cifra[0] }}</p>
          <p class="cifra">{{ p.cifra[1] }}</p></template
        >
        <p v-for="t in parrafos(p.texto)" :key="t">{{ t }}</p>
        <Datos v-if="p.datos" :filas="p.datos" /> </template
    ></template>
  </Simulador>
</template>

<style scoped>
.elige {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin-top: 14px;
}
.elige span {
  font-weight: 700;
}
.mandos.fila {
  gap: 8px;
}
.cantidades > .deslizador {
  flex-basis: 220px;
}
</style>
