import Card from "./card";

export type Hand = Card[];

type Player = {
  hand: Hand;
  name: string;
  bet: number;
  isDealer?: boolean;
};

export default Player;
