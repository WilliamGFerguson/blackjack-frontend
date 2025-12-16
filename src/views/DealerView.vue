<script setup lang="ts">
import { useGameStore } from '../stores/gameStore';
import Card from '../components/ui/Card.vue';
import Deck from '../components/ui/Deck.vue';
import Score from '../components/ui/Score.vue';
import EmptyCards from '../components/ui/EmptyCards.vue';

const gameStore = useGameStore()

const displayScore = () => {
  return gameStore.gamePhase === 'dealer' || gameStore.gamePhase === 'end'
}
</script>

<template>
  <div class="h-[25%] w-full py-5 px-10 grid grid-cols-3 text-neutral-100">
    <h1>Blackjack</h1>
    <div class="justify-self-center flex flex-col items-center gap-5">
      <Score :score="displayScore() ? gameStore.dealer.score : '--'" />
      <div class="flex gap-2 h-36">
        <Card v-if="gameStore.dealer.hand.length > 0" v-for="card in gameStore.dealer.hand" :rank="card.rank" :suit="card.suit" :display="card.display" />
        <EmptyCards v-else v-for="_ in 2" />
      </div>
    </div>
    <div class="flex justify-end pr-40">
      <Deck />
    </div>
  </div>
</template>