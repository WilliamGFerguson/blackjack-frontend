<script setup lang="ts">
const emit = defineEmits<{
   (e: 'update:modelValue', value: number): void
}>()
</script>

<template>
   <input
      type="number" min="0" max="9999" placeholder="0"
      class="w-[90%] py-2 px-3 text-xl outline-1 outline-amber-500 focus:outline-amber-400 rounded-sm"
      @input="emit('update:modelValue', Number(($event.target as HTMLInputElement).value))"
   >
</template>