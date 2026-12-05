import PlayingCard from "./PlayingCard";
import { Hand } from "../lib/player";
import { getHandScore } from "../lib/game";
import '../app/styles/player-view.css';

type PlayerViewProps = {
  name: string;
  hand: Hand;
  bet: number;
  isDealer?: boolean;
};

export default function PlayerView({ name, hand, bet, isDealer}: PlayerViewProps) {
  return (
    <div className="container">
      <div className="heading">
        <h1>Name: {name}</h1>
        {/* dealer should not have a bet displayed */}
        {!isDealer &&
          <>
            <h1>Bet: {bet}</h1>
            <h1>Hand score: {getHandScore(hand)}</h1>
          </>
        }
      </div>
      <div className="cards">
        {hand.map((card, index) => (
          <PlayingCard key={index} rank={card.rank} suit={card.suit} isHole={card.isHole} />
        ))}
      </div>
    </div>
  )
}
