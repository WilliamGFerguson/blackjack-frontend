import type { CardType } from "../types/CardType"
import { useDeckStore } from "../stores/deckStore"
import { usePlayerStore } from "../stores/playerStore"
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

export class Player {
   name: string
   balance: number
   hand: CardType[]
   score: number
   aceCount: number
   hasBlackjack: boolean

   constructor(player?: Partial<Player>) {
      this.name = player?.name ?? "player"
      this.balance = player?.balance ?? 0
      this.hand = []
      this.score = 0
      this.aceCount = 0
      this.hasBlackjack = false
   }

   calculateScore() {
      this.score = 0
      this.countAces()
      
      for (const card of this.hand) {
         this.score += card.value
      }

      while (this.aceCount > 0 && this.score > 21) {
         this.score -= 10
         this.aceCount--
      }
   }

   countAces() {
      this.aceCount = 0
      this.hand.forEach(card => {
         if (card.rank === "A") {
            this.aceCount++
         }
      })
   }

   async hitCard(amount: number = 1) {
      const deckStore = useDeckStore()
      if (deckStore.deck.length < amount) {
         await deckStore.resetDeck()
      }
      
      for (let i = 0; i < amount; i++) {
         const card = deckStore.deck.pop()
         if (card) {
            this.hand.push(card)
            deckStore.dealthCard.push(card)
         }
      }
   }

   double() {
      const playerStore = usePlayerStore()

      if (this.balance - playerStore.totalBet < 0) {
         toast("Not enough funds to double", { type: 'error', autoClose: 3000 })
         return false
      }

      playerStore.player.balance -= playerStore.totalBet
      playerStore.totalBet *= 2
      return true
   }

   has21() {
      return this.score === 21
   }

   cashIn(amount: number) {
      if (this.hasBlackjack) {
         this.balance += amount + (amount * 1.5)
      } else {
         this.balance += amount * 2
      }
   }

   deposit(amount: number) {
      this.balance += amount
      this.save()
   }

   withdraw(amount: number) {
      this.balance -= amount
      this.save()
   }

   save() {
      localStorage.setItem('player', JSON.stringify(this))
   }

   static load(): Player {
      const raw = localStorage.getItem('player')
      if (!raw) {
         const player = new Player()
         localStorage.setItem('player', JSON.stringify(player))
         return player
      }

      try {
         return new Player(JSON.parse(raw))
      } catch {
         return new Player()
      }
   }

   reset() {
      this.hand = []
      this.score = 0
      this.aceCount = 0
      this.hasBlackjack = false
   }
}