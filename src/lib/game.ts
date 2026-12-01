import { Hand } from "./hand";

type Phase = "betting" | "playerTurn"
  | "dealerTurn" | "roundOver";

// FSM approach
export type GameState = {
  phase: Phase;
  playerHands: Hand[];
  dealerHand: Hand;
  currentPlayer: number;
}
