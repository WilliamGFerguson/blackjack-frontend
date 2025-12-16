<script setup lang="ts">
import Card from './Card.vue';
import { useDeckStore } from '../../stores/deckStore';
import { computed } from 'vue';

const deckStore = useDeckStore()

const remainingCards = computed(() => {
  if (deckStore.deck.length > 10) return 10
  else return deckStore.deck.length
})
</script>

<template>
  <div class="relative w-27 h-36">
    <div v-for="index in remainingCards"
      :key="index"
      class="absolute h-full w-full bg-white rounded-lg top-0 left-0 border-1 border-neutral-950"
      :style="{
        transform: `translateX(${index * 3}px)`,
        zIndex: 40 - index
      }"
    ></div>
    <Card :display="false" class="relative z-41" />
  </div>
</template>

<style scoped>
</style>