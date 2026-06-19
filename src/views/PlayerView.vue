<script setup lang="ts">
import { usePlayerStore } from '../stores/playerStore';
import Card from '../components/Card.vue';
import Score from '../components/Score.vue';
import BetContainer from '../components/BetContainer.vue';
import UIFooter from '../components/UIFooter.vue';
import GameBtnContainer from '../components/GameBtnContainer.vue';
import EmptyCards from '../components/EmptyCards.vue';

const playerStore = usePlayerStore();
</script>

<template>
  <div class="h-[75%] flex flex-col items-center pt-8 gap-5 text-neutral-100">
    <GameBtnContainer />
    <div class="flex flex-col items-center gap-5">
      <Score :score="playerStore.player.score" />
      <div class="flex gap-2 h-36">
        <Card v-if="playerStore.player.hand.length > 0" v-for="card in playerStore.player.hand" :rank="card.rank" :suit="card.suit" :display="card.display" />
        <EmptyCards v-else v-for="_ in 2" />
      </div>
    </div>
    <BetContainer />
    <UIFooter />
  </div>
</template>