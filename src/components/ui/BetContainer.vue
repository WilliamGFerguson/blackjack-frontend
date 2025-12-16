<script setup lang="ts">
import { usePlayerStore } from '../../stores/playerStore';
import { useGameStore } from '../../stores/gameStore';
import Chip from '../inputs/Chip.vue';

const playerStore = usePlayerStore()
const gameStore = useGameStore()
</script>

<template>
   <button
      class="h-35 w-35 rounded-full bg-neutral-900/40 hover:bg-neutral-900/30 text-neutral-100/20 hover:text-neutral-100/30 text-3xl border-2"
      @click="playerStore.updateBet"
      :disabled="gameStore.gamePhase !== 'bets'"
   >
      <p v-if="playerStore.totalBet === 0">DROP CHIP</p>
      <Chip v-else :value="playerStore.getHighChipValue()" class="justify-self-center" :color="playerStore.getHighChipColor()" :button="false" />
   </button>
</template>