import PlayingCard from "./PlayingCard";
import Player from "../lib/player";
import '../app/styles/player-view.css';

export default function PlayerView({ player }: { player: Player }) {
  const hand = player.getHand();
  const name = player.name;
  const bet = player.bet;

  return (
    <div className="container">
      <div className="heading">
        <h1>Name: {name}</h1>
        {/* dealer should not have a bet displayed */}
        {name !== "Dealer" &&
          <h1>Bet: {bet}</h1>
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
