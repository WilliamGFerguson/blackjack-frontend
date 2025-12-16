<script setup lang="ts">
import { computed } from 'vue';
import { themesData } from '../../utils/themesData';
import { useAppStore } from '../../stores/appStore';

const appStore = useAppStore()

const props = defineProps<{
   text: string
   color?: string
}>()

const styles = computed(() => themesData[appStore.currentTheme]['button'][props.color || 'default'])

const emit = defineEmits<{
   (e: 'click'): void
}>()
</script>

<template>
   <button 
      :class="styles" 
      class="w-30 border-2 rounded-lg py-1 px-4 text-base bg-gradient-to-t" 
      @click="emit('click')"
      >
      {{ props.text }}
   </button>
</template>