export type Suit = "hearts" | "spades" | "diamonds" | "clubs";
export type Rank = "K" | "Q" | "J" | "A"
  | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";

export const SUITS: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
export const RANKS: Rank[] = ["K", "Q", "J", "A", "2", "3", "4",
  "5", "6", "7", "8", "9", "10"];

export type Card = {
  suit: Suit,
  rank: Rank,
}
