<script setup lang="ts">
import { onMounted } from 'vue';
import DealerView from './views/DealerView.vue';
import PlayerView from './views/PlayerView.vue';
import { Player } from './models/Player';
import BankModal from './components/modal/BankModal.vue';
import GameResult from './components/modal/GameResult.vue';
import { useAppStore } from './stores/appStore';
import { usePlayerStore } from './stores/playerStore';
import { useDeckStore } from './stores/deckStore';
import { useGameStore } from './stores/gameStore';

const appStore = useAppStore()
const playerStore = usePlayerStore()
const deckStore = useDeckStore()
const gameStore = useGameStore()

onMounted(() => {
  playerStore.player = Player.load()
  deckStore.initializeDeck()
})

//TODO
/*
BUG
Ca montre le score du dealer quand il ne faut pas
Quand je double, bust ET que le dealer bust, je gagne quand meme
Draw ne redonne pas le bet
Le reset du deck quand il est vide

Update total win
i18n / formater $$
section settings
  - changer le theme
  - changer couleur des cartes
*/
</script>

<template>
  <div class="main-container relative h-screen w-screen">
    <GameResult v-if="gameStore.gamePhase === 'end'" />
    <BankModal v-if="appStore.showBankModal"/>
    <DealerView />
    <PlayerView />
  </div>
</template>

<style scoped>
.main-container {
  background-image: url('./assets/table.png');
  background-size: cover;
  background-position-y: bottom;
  background-position-x: center;
}
</style>