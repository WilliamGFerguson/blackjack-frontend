<script setup lang="ts">
const props = defineProps<{
   score: number | string
}>()
</script>

<template>
   <p class="h-10 w-40 bg-neutral-900/40 flex justify-center items-center rounded-lg text-inherit font-bold text-2xl">{{ props.score }}</p>
</template>