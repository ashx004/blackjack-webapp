import Card, { RANKS, SUITS } from "./card";

export default class Deck {
  private cards: Card[];

  constructor() {
    this.cards = [];
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        const card = { rank: rank, suit: suit };
        this.cards.push(card);
      }
    }
    this.shuffle();
  }

  // fisher yates shuffle algorithm
  shuffle(): void {
    for (let i = this.cards.length - 1; i < 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  drawCard(): Card | undefined {
    return this.cards.pop();
  }
}
