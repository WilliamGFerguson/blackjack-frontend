import { defineStore } from "pinia";
import { ref } from "vue";

export const useAppStore = defineStore(('app'), () => {
  const currentTheme = ref<string>("darkLuxe")
  const showBankModal = ref<boolean>(false)
  const modalAction = ref<string>('deposit')

  const toggleBankModal = (action: string = 'deposit') => {
      modalAction.value = action
      showBankModal.value = !showBankModal.value
   }

  return {
    currentTheme,
    showBankModal,
    modalAction,
    toggleBankModal
  }
})