export type GameResultObj = {
  winner: GameWinner
  result: ResultType
}

export type GameWinner = "player" | "dealer" | "none"

export type ResultType = "blackjack" | "playerBusted" | "dealerBusted" | "highScore" | "draw" | "inProgress"