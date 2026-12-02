import Card from "./card";

type Hand = Card[];

export default class Player {
  private hand: Hand = [];
  bet: number;
  name: string;
  hasBust: boolean = false;
  hasNaturalBlackjack: boolean = false

  constructor(name: string, bet: number) {
    this.name = name;
    this.bet = bet;
  }

  getHand(): Hand {
    return [...this.hand];
  }

  handScore(hand: Hand): number {
    let score: number = 0;
    let aces: number = 0;

    for (const card of hand) {
      switch (card.rank) {
        // 10 value cards
        case "queen":
        case "king":
        case "jack":
        case "10":
          score += 10;
          break;

        case "ace":
          score += 1;
          aces += 1;
          break;

        default:
          score += Number(card.rank);
      }
    }

    // soft/hard ace handling
    // an ace is scored as 11 unless it would cause the hand to bust (scored as 1)
    // track aces, and see if we can count the ace as its full value at the end
    if (score <= 21 && aces > 0) score += 10;
    return score;
  }

  checkHasBusted(): boolean {
    const score = this.handScore(this.hand);
    return score <= 21;
  }

  checkHasNaturalBlackjack(): boolean {
    return this.hand.some(card => card.rank === "ace")
      && this.hand.some(card => ["10", "king", "queen", "jack"]
        .includes(card.rank));
  }

  draw(card: Card): void {
    this.hand.push(card);
  }
}
