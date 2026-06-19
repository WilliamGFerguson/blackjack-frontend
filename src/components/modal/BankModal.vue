<script setup lang="ts">
import Button from '../inputs/Button.vue';
import NumberInput from '../inputs/NumberInput.vue';
import { useAppStore } from '../../stores/appStore';
import { usePlayerStore } from '../../stores/playerStore';
import Modal from './Modal.vue';

const appStore = useAppStore()
const playerStore = usePlayerStore()

</script>

<template>
   <Modal>
      <div class="flex flex-col gap-4 p-5 rounded-lg bg-neutral-800 border-2 border-amber-500">
         <b class="text-xl capitalize">{{ appStore.modalAction }}</b>
         <p>Select the amount to {{ appStore.modalAction }}</p>
         <div>
            <NumberInput v-model="playerStore.transactionAmount" />
            <b class="pl-2.5 py-1 text-center w-min text-2xl">$</b>
         </div>
         <div class="flex gap-3">
            <Button text="Confirm" color="green" @click="playerStore.confirmTransaction" />
            <Button text="Cancel" @click="appStore.toggleBankModal" />
         </div>
      </div>
   </Modal>
</template>