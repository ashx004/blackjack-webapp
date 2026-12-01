import { Card } from "./types";

export class Hand {
  private cards: Card[] = [];

  addCard(card: Card) {
    this.cards.push(card);
  }

  getHandScore(): number {
    let handScore: number = 0;
    // trace aces to see if we need to handle hard/soft ace condition
    let aces: number = 0;

    for (const card of this.cards) {
      switch (card.rank) {
        case "king":
        case "queen":
        case "jack":
          handScore += 10;
          break;
        case "ace":
          handScore += 1;
          aces += 1;
          break;
        default:
          handScore += Number(card.rank);
          break;
      }
    }

    // hard/soft ace handling
    if (handScore + 10 <= 21 && aces > 0) handScore += 10;
    return handScore;
  }

  hasBusted(): boolean {
    return this.getHandScore() <= 21;
  }

  // someone has natural blackjack if they draw a face card/10, and an ace
  hasNaturalBlackjack(): boolean {
    return this.cards.some(card => card.rank === "ace") &&
      this.cards.some(card => ["king", "queen", "jack", "10"].includes(card.rank));
  }
}
