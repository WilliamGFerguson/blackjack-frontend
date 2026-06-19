import { defineStore } from "pinia";
import { computed, nextTick, ref, watch } from "vue";
import { usePlayerStore } from "./playerStore";
import { Player } from "../models/Player";
import type { GamePhase } from "../types/GamePhase";
import type { GameResultObj } from "../types/GameResult";
import type { GameWinner, ResultType } from "../types/GameResult";
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import utils from "../utils/utils";

export const useGameStore = defineStore('game', () => {
   const dealer = ref<Player>(new Player({name: "dealer"}))
   const gamePhase = ref<GamePhase>("bets")
   const gameEnded = computed(() => gamePhase.value === "end")
   const gameResult = ref<GameResultObj>({ winner: "none", result: "inProgress" })

   const playerBusted = computed(() => {
      const playerStore = usePlayerStore()
      return playerStore.player.score > 21
   })

   watch(gamePhase, (newPhase) => {
      switch(newPhase) {
         case "dealer":
            handleDealerTurn()
            break
         case "end":
            endGame()
            break
      }
   })

   const startGame = () => {
      const playerStore = usePlayerStore()
      changeGamePhaseTo("player")

      playerStore.player.hitCard(2)
      dealer.value.hitCard(2)
      dealer.value.hand[1].display = false

      dealer.value.calculateScore()
      playerStore.player.calculateScore()

      if (dealer.value.has21()) {
         dealer.value.hasBlackjack = true
      }

      if (playerStore.player.has21()) {
         playerStore.player.hasBlackjack = true
         dealer.value.hand[1].display = true
         dealer.value.calculateScore()
         changeGamePhaseTo("end")
      }
   }

   const changeGamePhaseTo = (phase: GamePhase) => {
      gamePhase.value = phase
   }

   const handleUserInput = (input: string) => {
      const playerStore = usePlayerStore()

      switch (input) {
         case "hit":
            playerStore.player.hitCard()
            handlePlayerTurn()
            break

         case "stand":
            changeGamePhaseTo("dealer")
            break

         case "double":
            if (playerStore.player.double()) {
               playerStore.player.hitCard()
               handlePlayerTurn()
               changeGamePhaseTo("dealer")
            }
            break

         default:
            toast("Invalid input", { type: 'error', autoClose: 3000 })
            break
      }
   }

   const handlePlayerTurn = () => {
      const playerStore = usePlayerStore()

      playerStore.player.calculateScore()
      if (playerStore.player.has21()) {
         changeGamePhaseTo("dealer")
         return
      } else if (playerStore.player.score > 21) {
         changeGamePhaseTo("end")
         return
      }
   }

   const handleDealerTurn = async () => {
      dealer.value.calculateScore()
      dealer.value.hand[1].display = true

      await nextTick()
      await utils.wait(150)

      while (dealer.value.score < 17) {
         if (dealer.value.score >= 17) {
            changeGamePhaseTo("end")
            return
         }
         
         dealer.value.hitCard()
         dealer.value.calculateScore()

         await nextTick()
         await utils.wait(500)
      }
      changeGamePhaseTo("end")
   }

   const endGame = () => {
      const playerStore = usePlayerStore()
      const player = playerStore.player
      
      if (player.hasBlackjack) {
         setGameResult("player", "blackjack")
         player.cashIn(playerStore.totalBet)
      }
      else if (dealer.value.score === 21 && dealer.value.hand.length === 2) {
         setGameResult("dealer", "blackjack")
      }
      else if (dealer.value.score > 21) {
         setGameResult("player", "dealerBusted")
         player.cashIn(playerStore.totalBet)
      }
      else if (player.score > 21) {
         setGameResult("dealer", "playerBusted")
      }
      else if (player.score > dealer.value.score) {
         setGameResult("player", "highScore")
         player.cashIn(playerStore.totalBet)
      }
      else if (player.score < dealer.value.score) {
         setGameResult("dealer", "highScore")
      }
      else {
         setGameResult("none", "draw")
      }
   }

   const setGameResult = (winner: GameWinner, reason: ResultType) => {
      gameResult.value.winner = winner
      gameResult.value.result = reason
   }

   const resetGame = () => {
      const playerStore = usePlayerStore()
      gamePhase.value = "bets"
      playerStore.totalBet = 0
      playerStore.player.reset()
      dealer.value.reset()
   }

   return {
      dealer,
      gamePhase,
      playerBusted,
      gameEnded,
      gameResult,
      startGame,
      handleUserInput,
      resetGame
   }
})