import { defineStore } from "pinia";
import { ref } from "vue";
import { Player } from "../models/Player";
import { chipsData } from "../utils/chipsData";
import { useAppStore } from "./appStore";
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

export const usePlayerStore = defineStore('player', () => {
   const player = ref<Player>(Player.load())
   const transactionAmount = ref<number>(0)
   const selectedChip = ref<number>(1)
   const totalBet = ref<number>(0)
   const totalWin = ref<number>(0)

   const updateBet = () => {
      if (!isValidBet()) {
         toast("Not enough funds", { type: 'error', autoClose: 3000 })
         return
      }
      totalBet.value += selectedChip.value
   }

   const isValidBet = () => {
      return totalBet.value + selectedChip.value <= player.value.balance
   }

   const placeBet = () => {
      player.value.balance -= totalBet.value
   }

   const clearBet = () => {
      totalBet.value = 0
   }

   const confirmTransaction = ():void => {
      const appStore = useAppStore()
      const result = processTransaction(appStore.modalAction)
      if (result.success) {
         appStore.toggleBankModal()
         transactionAmount.value = 0
         toast(result.message, { type: 'success', autoClose: 3000 })
      } else {
         toast(result.message, { type: 'error', autoClose: 3000 })
      }
   }

   const processTransaction = (type: string) => {
      const value = transactionAmount.value
      const error = validateAmount(value)
      if (error) return { success: false, message: error }

      if (type === "deposit") {
         if (player.value.balance + value > 1000) {
            return {success: false, message: "Balance can't be over $1000.00"}
         }

         player.value.deposit(value)
         return {success: true, message: `Deposit successful.`}
      }

      if (type === "withdraw") {
         if (player.value.balance - value < 0) {
            return {success: false, message: "Not enough funds"}
         }

         player.value.withdraw(value)
         return {success: true, message: `Withdraw successful.`}
      }

      return {success: false, message: "Invalid bank action"}
   }

   const validateAmount = (value: number, { min = 1, max = 1000 } = {}):string | null => {
      if (isNaN(value) || value < min || value > max) {
         return `Amount must be between ${min} and ${max}`
      }
      return null
   }

   const getHighChipValue = () => {
      const valids: number[] = []
      chipsData.forEach(chip => {
         if (chip.value <= totalBet.value) {
            valids.push(chip.value)
         }
      })

      if (valids.length === 0) return 0
      
      return Math.max(...valids)
   }

   const getHighChipColor = () => {
      const chip = chipsData.find(chip => chip.value === getHighChipValue())
      return chip?.color || "black"
   }

   return {
      player,
      transactionAmount,
      selectedChip,
      totalBet,
      totalWin,
      updateBet,
      placeBet,
      clearBet,
      confirmTransaction,
      getHighChipValue,
      getHighChipColor
   }
})