import { defineStore } from "pinia";
import { ref } from "vue";
import type { CardType } from "../types/CardType";

const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const suits = ['♥', '♦', '♣', '♠']
const faces = ['10', 'J', 'Q', 'K']

export const useDeckStore = defineStore('deck', () => {
  const deck = ref<CardType[]>([])
  const dealthCard = ref<CardType[]>([])

  const initializeDeck = () => {
    deck.value = create()
    shuffleDeck()
  }

  const shuffleDeck = async () => {
    if (deck.value.length === 0) {
      await resetDeck()
    }
    for (let i = 0; i < deck.value.length; i++) {
      const j = getRandom(0, i)
      const temp = deck.value[i]
      deck.value[i] = deck.value[j]
      deck.value[j] = temp
    }
  }

  const resetDeck = async () => {
    deck.value = await create()
    dealthCard.value = []
  }

  return {
    deck,
    dealthCard,
    initializeDeck,
    shuffleDeck,
    resetDeck
  }
})

const create = () => {
  const newDeck: { rank: string; value: number; suit: string, display: boolean }[] = []
  suits.forEach(suit => {
    for (let i = 0; i < ranks.length; i++) {
      let value = i + 1
      if (faces.includes(ranks[i])) {
        value = 10
      }
      if (ranks[i] === "A") {
        value = 11
      }
      const card = {
        rank: ranks[i],
        value: value,
        suit: suit,
        display: true
      }
      newDeck.push(card)
    }
  })
  return newDeck
}

const getRandom = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
}