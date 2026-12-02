type Suit = "hearts" | "diamonds" | "clubs" | "spades";
type Rank = "king" | "queen" | "jack" | "ace" | "2" | "3"
  | "4" | "5" | "6" | "7" | "8" | "9" | "10"

export const SUITS: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
export const RANKS: Rank[] = ["king", "queen", "jack", "ace",
  "2", "3", "4", "5", "6", "7", "8", "9", "10"];

type Card = {
  rank: Rank;
  suit: Suit;
};

export default Card;
