export type GameResultObj = {
  winner: GameWinner
  reason: WinReason
}

export type GameWinner = "player" | "dealer" | "none"

export type WinReason = "blackjack" | "playerBusted" | "dealerBusted" | "highScore" | "draw" | "inProgress"