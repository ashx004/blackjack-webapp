import { Card, RANKS, SUITS } from './types';

export default class Deck {
  private cards: Card[] = [];

  constructor() {
    this.fillDeck();
  }

  fillDeck(): void {
    this.cards = SUITS.flatMap(suit => RANKS.map(rank => ({ suit, rank })));
  }

  /*
  * Fisher-Yates shuffle algorithm
  */
  shuffleDeck(): void {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  drawCard(): Card | null {
    return this.cards.pop() ?? null;
  }
}
