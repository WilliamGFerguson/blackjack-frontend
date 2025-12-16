<script setup lang="ts">
import { computed } from 'vue';
import { themesData } from '../../utils/themesData';
import { useAppStore } from '../../stores/appStore';

const appStore = useAppStore()

const props = defineProps<{
  color?: string
}>()

const styles = computed(() =>  themesData[appStore.currentTheme]['button'][props.color || 'default'])

const emit = defineEmits<{
  (e: 'click'): [void]
}>()
</script>

<template>
  <button 
    :class="styles" 
    class="bg-gradient-to-t flex flex-col justify-center items-center h-25 w-25 border-3 rounded-full text-xl" 
    @click="emit('click')"
    >
    <slot></slot>
  </button>
</template>

<style scoped>
</style>