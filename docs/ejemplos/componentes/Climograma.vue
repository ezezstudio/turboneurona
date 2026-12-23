<script setup>
import { CIUDADES } from '../../../src/datos/climas.js';

/* t y p: temperatura en °C y lluvia en mm, de enero a diciembre */
const [lugar] = CIUDADES;
</script>

<template>
  <Climograma :t="lugar.t" :p="lugar.p" :titulo="lugar.nombre" />
</template>
