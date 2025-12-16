<script setup lang="ts">
import Chip from '../inputs/Chip.vue';
import { chipsData } from '../../utils/chipsData';
</script>

<template>
   <div class="flex justify-center gap-2">
      <Chip v-for="chip in chipsData" :value="chip.value" :color="chip.color" :button="true" />
   </div>
</template>