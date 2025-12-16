<script setup lang="ts">
import GameButton from '../inputs/GameButton.vue';
import PlusIcon from '../icons/PlusIcon.vue';
import StandIcon from '../icons/StandIcon.vue';
import DoubleIcon from '../icons/DoubleIcon.vue';
import { useGameStore } from '../../stores/gameStore';
import { usePlayerStore } from '../../stores/playerStore';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

const gameStore = useGameStore()
const playerStore = usePlayerStore()

const confirmBet = () => {
   if (playerStore.totalBet <= 0) {
      toast("Add chips to place a bet", { type: 'error', autoClose: 3000 })
      return
   }
   playerStore.placeBet()
   gameStore.startGame()
}
</script>

<template>
   <div class="h-25">
      <div v-if="gameStore.gamePhase === 'bets' && !gameStore.playerBusted" class="flex gap-4">
         <GameButton color="green" @click="confirmBet">
            Place Bet
         </GameButton>
         <GameButton @click="playerStore.clearBet" >
            Clear Bet
         </GameButton>
      </div>
      <div v-else-if="gameStore.gamePhase === 'player' && !gameStore.playerBusted" class="flex gap-4">
         <GameButton color="green" @click="gameStore.handleUserInput('hit')">
            <PlusIcon />
            Hit
         </GameButton>
         <GameButton color="red" @click="gameStore.handleUserInput('stand')" >
            <StandIcon />
            Stand
         </GameButton>
         <GameButton color="blue" @click="gameStore.handleUserInput('double')" >
            <DoubleIcon />
            Double
         </GameButton>
      </div>
   </div>
</template>