<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
   side: string
}>()

const classStyles: Record<string, string> = {
   left: 'border-[2px_2px_2px_0] rounded-r-xl',
   right: 'border-[2px_0_2px_2px] rounded-l-xl'
}

const classes = computed(() => classStyles[props.side])
</script>

<template>
   <div :class="classes" class="h-22 p-1 bg-neutral-900/75 border-neutral-200/30 grid grid-cols-2 text-center text-xl">
      <slot></slot>
   </div>
</template>