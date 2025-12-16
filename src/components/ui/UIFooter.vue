<script setup lang="ts">
import ChipContainer from './ChipContainer.vue';
import SideContainer from './SideContainer.vue';
import Button from '../inputs/Button.vue';
import { useAppStore } from '../../stores/appStore';
import { usePlayerStore } from '../../stores/playerStore';

const appStore = useAppStore()
const playerStore = usePlayerStore()
</script>

<template>
   <div class="w-full py-3 grid grid-cols-3 items-center absolute bottom-0">
      <SideContainer side="left">
         <div class="flex flex-col gap-1">
            <b>Total Win</b>
            <p class="bg-neutral-500/30 rounded-2xl py-1 w-35 self-center justify-self-center">{{ playerStore.totalWin }}</p>
         </div>
         <div class="flex flex-col gap-1">
            <b>Total Bet</b>
            <p class="bg-neutral-500/30 rounded-2xl py-1 w-35 self-center justify-self-center">{{ playerStore.totalBet }}</p>
         </div>
      </SideContainer>

      <ChipContainer />

      <SideContainer side="right">
         <div class="flex flex-col gap-1">
            <b>Balance</b>
            <p class="bg-neutral-500/30 rounded-2xl py-1 w-35 self-center justify-self-center">{{ playerStore.player.balance }}</p>
         </div>
         <div class="flex flex-col gap-2">
            <b>Bank</b>
            <div class="flex gap-5 justify-center">
               <Button text="Deposit" color="green" @click="appStore.toggleBankModal('deposit')" />
               <Button text="Withdraw" @click="appStore.toggleBankModal('withdraw')" />
            </div>
         </div>
      </SideContainer>
    </div>
</template>

<style scoped>
</style>