<script setup lang="ts">
import { computed } from 'vue';
import { usePlayerStore } from '../../stores/playerStore';
import { useGameStore } from '../../stores/gameStore';
import ArrowDown from '../icons/ArrowDown.vue';

const playerStore = usePlayerStore()
const gameStore = useGameStore()

const props = defineProps<{
   value: number
   color: string
   button: boolean
}>()

const imgUrl = computed(() =>
  new URL(`../../assets/chip_${props.color}.png`, import.meta.url).href
)

const selectChip = (value: number) => {
   playerStore.selectedChip = value
   playerStore.updateBet()
}
</script>

<template>
   <button
      v-if="props.button"
      :style="{ '--chip-url': `url(${imgUrl})` }"
      :class="[
         'relative chip flex justify-center items-center min-h-22 min-w-22 border-2 border-white rounded-full bg-white drop-shadow-[5px_0px_7px_black] text-black text-2xl hover:scale-102 hover:drop-shadow-[7px_2px_9px_black]',
         { 'drop-shadow-[9px_4px_9px_black] scale-105 hover:scale-105 translate-y-[-.3rem] hover:drop-shadow-[9px_6px_9px_black]': playerStore.selectedChip === props.value },
         { 'cursor-default pointer-events-none': gameStore.gamePhase !== 'bets' }
      ]"
      @click="selectChip(props.value)"
   >
      <p class="font-bold">{{ props.value }}</p>
      <ArrowDown v-if="playerStore.selectedChip === props.value && gameStore.gamePhase === 'bets'" class="absolute top-[-1.3em]" />
   </button>
   <div v-else
      :style="{ '--chip-url': `url(${imgUrl})` }"
      class='chip flex justify-center items-center h-22 w-22 border-2 border-white rounded-full bg-white text-black text-2xl'
   >
      <p class="font-bold">{{ props.value }}</p>
   </div>
</template>

<style scoped>
.chip {
   background-image: var(--chip-url);
   background-size: cover;
}
</style>