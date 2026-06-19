<script setup lang="ts">
import { useGameStore } from '../../stores/gameStore';
import Button from '../inputs/Button.vue';

const gameStore = useGameStore()
</script>

<template>
  <div class="absolute bg-neutral-900 p-3 flex flex-col gap-3 items-center rounded-xl">
    <p>RESULT (todo)</p>
    <p>{{ gameStore.gameResult }}</p>
    <Button text="Continue" @click="gameStore.resetGame" />
  </div>
</template>