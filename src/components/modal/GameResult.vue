<script setup lang="ts">
import { useGameStore } from '../../stores/gameStore';
import Button from '../inputs/Button.vue';

const gameStore = useGameStore()
</script>

<template>
  <div class="fixed z-50 top-0 left-0 h-full w-full bg-neutral-900/50">
    <p>RESULT</p>
    <p>{{ gameStore.gameResult }}</p>
    <Button text="Continue" @click="gameStore.resetGame" />
  </div>
</template>