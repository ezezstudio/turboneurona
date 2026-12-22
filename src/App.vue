<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Button from 'primevue/button';
import Opciones from './componentes/Opciones.vue';
import { CURSOS, useCursoDe } from './motor/curso.js';
import { portada } from './rutas.js';
import { SIMULADORES } from './simuladores/catalogo.js';

const ruta = useRoute(), ficha = computed(() => SIMULADORES.find(s => `/${s.id}` === ruta.path)), curso = useCursoDe(ficha);
</script>

<template>
  <header class="cabecera">
    <router-link :to="portada" class="marca">Simuladores de Primaria</router-link>
    <div v-if="ficha" class="derecha">
      <div class="curso"><span>Curso</span><Opciones v-model="curso" :opciones="CURSOS" etiqueta="Curso de las explicaciones" /></div>
      <router-link v-slot="{ href, navigate }" :to="portada" custom>
        <Button as="a" :href="href" label="Ver todos" icon="pi pi-th-large" severity="secondary" text @click="navigate" />
      </router-link>
    </div>
  </header>
  <router-view />
</template>
