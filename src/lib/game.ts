// useful functions and types for game states and rules
import { Hand } from "./player";

type Phase = "bet" | "player" | "dealer" | "end";

// TODO: splitting
// undefined represents player has not taken an action yet
type PlayerAction = "hit" | "doubleDown" | "stand" | undefined;

export function getHandScore(hand: Hand): number {
  let score = 0;
  let aces = 0;

  for (const card of hand) {
    switch (card.rank) {
      case "queen":
      case "king":
      case "jack":
        score += 10;
        break;

      case "ace":
        score += 1;
        aces += 1;
        break

      default:
        score += Number(card.rank);
        break;
    }
  }

  // soft/hard ace handling
  // an ace is scored as 11 iff it would not cause the hand to bust
  // otherwise it is scored as 1
  if (score + 10 <= 21 && aces > 0) score += 10;
  return score;
}

// a hand has busted if its score exceeds 21
export function hasBust(hand: Hand): boolean {
  return getHandScore(hand) <= 21;
}

// a hand is a natural blackjack if on the initial draw it contains an ace and a 10-value card
export function hasNaturalBlackjack(hand: Hand): boolean {
  return hand.some(card => card.rank === "ace") &&
    // all these cards are of value 10
    hand.some(card => ["10", "queen", "king", "jack"].includes(card.rank));
}
