<script setup lang="ts">

const props = defineProps<{
  rank?: string,
  suit?: string,
  display: boolean
}>()
</script>

<template>
  <div class="px-1 py-0.5 w-27 h-36 rounded-lg font-bold text-2xl bg-white border-1 border-neutral-700" :class="props.suit === '♦' || props.suit === '♥' ? 'text-red-500' : 'text-black'">
    <div v-if="props.display" class="h-full grid grid-cols-3">
      <p>{{ props.rank }}</p>
      <p class="self-center flex justify-center text-7xl font-serif">{{ props.suit }}</p>
      <p class="rotate-180">{{ props.rank }}</p>
    </div>
    <div v-else class="card-back h-full"></div>
  </div>
</template>

<style scoped>
.card-back {
  background-image: url(../../assets/card_red.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 107%;
}
</style>