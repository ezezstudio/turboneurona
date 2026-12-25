<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Button from 'primevue/button';
import Logo from './componentes/Logo.vue';
import Opciones from './componentes/Opciones.vue';
import { comoOpciones, explicados, useCursoDe } from './motor/curso.js';
import Reportar from './componentes/Reportar.vue';
import Pie from './componentes/Pie.vue';
import { direccion } from './paginas.js';
import { portada } from './rutas.js';
import sitio from '../sitio.config.js';
import { nivelDe } from './simuladores/niveles.js';

const ruta = useRoute(),
  ficha = computed(() => ruta.meta.ficha),
  nivel = computed(() => nivelDe(ruta.meta.nivel)),
  curso = useCursoDe(ficha);
const cursos = computed(() => comoOpciones(explicados(ficha.value)));
</script>

<template>
  <header class="cabecera">
    <nav aria-label="Dónde estás">
      <router-link to="/" class="marca" :aria-label="sitio.nombre"
        ><Logo /><span>{{ sitio.nombre }}</span></router-link
      ><template v-if="nivel"
        ><span class="pi pi-angle-right" aria-hidden="true"></span
        ><router-link :to="direccion(nivel.id)" class="nivel">{{ nivel.nombre }}</router-link></template
      >
    </nav>
    <div v-if="ficha" class="derecha">
      <div v-if="cursos.length > 1" class="curso">
        <span>Curso</span><Opciones v-model="curso" :opciones="cursos" etiqueta="Curso de las explicaciones" />
      </div>
      <router-link v-slot="{ href, navigate }" :to="portada(nivel.id)" custom>
        <Button
          as="a"
          :href="href"
          label="Ver todos"
          aria-label="Ver todos"
          class="corto"
          icon="pi pi-th-large"
          severity="secondary"
          text
          @click="navigate"
        />
      </router-link>
    </div>
    <router-link v-else-if="nivel" v-slot="{ href, navigate }" to="/" custom
      ><Button
        as="a"
        :href="href"
        label="Cambiar de nivel"
        aria-label="Cambiar de nivel"
        class="corto"
        icon="pi pi-sort-alt"
        severity="secondary"
        text
        @click="navigate"
    /></router-link>
  </header>
  <router-view :key="ruta.path" />
  <Reportar v-if="ficha" :key="ruta.path" :pagina="ruta.meta.pagina.ruta" :curso="curso" />
  <Pie :nivel="nivel" />
</template>
