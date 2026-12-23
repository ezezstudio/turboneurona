<script setup>
import Muestra from '../../../src/componentes/Muestra.vue';
import { AZUL, circ, rect } from '../../../src/motor/trazos.js';

const lab = {
  inicio: { r: 60 },
  mandos: [['r', 'Radio', 20, 120, 10, 'px']],
  alto: 280,
  etiqueta: s => `Círculo de radio ${s.r}`,
  dibuja: s => rect(0, 0, 960, 280, '#f8fafc') + circ(480, 140, s.r, AZUL),
};
</script>

<template>
  <Muestra :lab="lab" />
</template>
