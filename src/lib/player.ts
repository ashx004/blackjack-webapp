import Card from "./card";

export type Hand = Card[];

type Player = {
  hand: Hand;
  name: string;
  bet: number;
};

export default Player;
