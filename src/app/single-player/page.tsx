"use client";

import { useState, useEffect, useRef } from 'react';
import Deck from '@/src/lib/deck';
import { Hand } from '@/src/lib/player';
import { hasBust, hasNaturalBlackjack, getHandScore, Phase } from '@/src/lib/game';
import '../styles/single-player.css';
import PlayerView from '@/src/components/PlayerView';

export default function SinglePlayer() {
  const [playerHand, setPlayerHand] = useState<Hand>([]);
  const [dealerHand, setDealerHand] = useState<Hand>([]);
  const [bet, setBet] = useState<number | "">('');
  const [balance, setBalance] = useState(100);
  const [payout, setPayout] = useState(0);
  const [name, setName] = useState("");
  const [phase, setPhase] = useState<Phase>("bet");
  // game state flags
  const [playerBust, setPlayerBust] = useState(false);
  const [dealerBust, setDealerBust] = useState(false);
  const [playerHasNatBlackjack, setPlayerHasNatBlackjack] = useState(false);
  const [dealerHasNatBlackjack, setDealerHasNatBlackjack] = useState(false);
  // state of the deck does not matter for the page view
  const deck = useRef<Deck | null>(null);

  // shuffling deck on mount so shuffles do not occur on every re-render
  useEffect(() => {
    if (!deck.current) deck.current = new Deck();
    deck.current.shuffle();
  }, []);

  const handleRoundStart = () => {
    console.log(name, bet);
    // transition to player turn
    setPhase("player");
    for (let i = 1; i <= 2; i++) {
      const playerCard = deck.current?.drawCard();
      if (playerCard) setPlayerHand([...playerHand, playerCard]);

      const dealerCard = deck.current?.drawCard();
      if (dealerCard) {
        // second card dealt for dealer is the hole card
        if (i === 2) dealerCard.isHole = true;
        setDealerHand([...dealerHand, dealerCard]);
      }

      setPlayerHasNatBlackjack(hasNaturalBlackjack(playerHand));
      setDealerHasNatBlackjack(hasNaturalBlackjack(dealerHand));
    }
  }

  const handleHit = () => {
    const newCard = deck.current?.drawCard();
    if (newCard) setPlayerHand([...playerHand, newCard]);
    if (hasBust(playerHand)) {
      setPlayerBust(true);
      handleStand();
    }
  }

  const dealerHit = () => {
    const newCard = deck.current?.drawCard();
    if (newCard) setDealerHand([...dealerHand, newCard]);
    if (hasBust(dealerHand)) {
      setDealerBust(true);
      handleStand();
    }
  }

  const handleStand = () => {
    setPhase("dealer");
  }

  const handleDealerStand = () => {
    setPhase("end");
  }

  const handleDoubleDown = () => {
    const newCard = deck.current?.drawCard();
    if (newCard) setPlayerHand([...playerHand, newCard]);
    if (bet) setBet(2 * bet);
    handleStand();
  }

  const handleEnd = () => {

  }

  // TODO: implement this (after core gameplay)
  const handleSplit = () => {}

  return (
    <div className="container">
      {phase === "bet" &&
        <div className="forms">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="string"
              value={name}
              required
              onChange={(e) => setName(e.target.value === '' ? '': e.target.value)}
            />
            <button type="submit">Submit name</button>
            <input
              type="number"
              value={bet}
              min={1}
              max={balance}
              required
              onChange={(e) => {
                setBet(e.target.value === '' ? '' : Number(e.target.value));
                setBalance(balance - Math.floor(Number(bet)));
              }}
            />
            <button type="submit" onClick={handleRoundStart}>Submit bet</button>
          </form>
        </div>
      }
      {phase !== "bet" &&
        <div className="card-container">
          <PlayerView name={"Dealer"} hand={dealerHand} bet={0} isDealer={true} />
          <div className="buttons">
            <button onClick={handleHit}>Hit</button>
            <button onClick={handleDoubleDown}>Double down</button>
            <button onClick={handleSplit}>Split</button>
            <button onClick={handleStand}>Stand</button>
          </div>
          <PlayerView name={name} hand={playerHand} bet={Number(bet)} />
          <p>Hand score: {getHandScore(playerHand)}</p>
        </div>
      }
    </div>
  )
}
