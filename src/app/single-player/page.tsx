"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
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

  const handleRoundStart = () => {
    // transition to player turn
    setPhase("player");
    let newPlayerHand = [...playerHand];
    let newDealerHand = [...dealerHand];
    for (let i = 1; i <= 2; i++) {
      const playerCard = deck.current?.drawCard();
      if (playerCard) newPlayerHand = [...newPlayerHand, playerCard];

      const dealerCard = deck.current?.drawCard();
      if (dealerCard) {
        // second card dealt for dealer is the hole card
        if (i === 2) dealerCard.isHole = true;
        newDealerHand = [...newDealerHand, dealerCard];
      }

      setPlayerHand(newPlayerHand);
      setDealerHand(newDealerHand);
      setPlayerHasNatBlackjack(hasNaturalBlackjack(playerHand));
      setDealerHasNatBlackjack(hasNaturalBlackjack(dealerHand));
    }
  }

  const handleHit = () => {
    let newHand = [...playerHand];
    const newCard = deck.current?.drawCard();
    if (newCard) newHand = [...newHand, newCard];

    if (hasBust(newHand)) {
      setPlayerBust(true);
      setPhase("dealer");
    }
    setPlayerHand(newHand);
  }

  const dealerTurn = useCallback(() => {
    let newHand = [...dealerHand];
    // "flipping" hole card to reveal its normal image
    // will be flipped on state rerendering the page
    newHand[1].isHole = false;
    // dealer must draw until they hit at least 17
    while (getHandScore(newHand) < 17) {
      const newCard = deck.current?.drawCard();
      if (newCard) newHand = [...newHand, newCard];
    }

    if (hasBust(newHand)) setDealerBust(true);
    setDealerHand(newHand);
    setPhase("end");
  },  [dealerHand]);

  const handleStand = () => {
    setPhase("dealer");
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
  const handleSplit = () => { }

  // create and shuffle deck on mount
  // prevents nextjs freaking out about Math.random() call in shuffle
  useEffect(() => {
      if (!deck.current) deck.current = new Deck();
      deck.current.shuffle();
    }, []);

  // work done in dealer and end phase
  // useEffect is better because the dealer's turn and endgame
  // should play without user input
  useEffect(() => {
    if (phase === "dealer") dealerTurn();
    if (phase === "end") handleEnd();
    else return;
  }, [phase, dealerTurn, handleEnd]);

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
          {/* render buttons only if its the players turn */}
          {phase === "player" && !playerBust &&
            <div className="buttons">
              <button onClick={handleHit}>Hit</button>
              <button onClick={handleDoubleDown}>Double down</button>
              <button onClick={handleSplit}>Split</button>
              <button onClick={handleStand}>Stand</button>
            </div>
          }
          <PlayerView name={name} hand={playerHand} bet={Number(bet)} />
          {/* phase === "dealer" && dealerTurn()
          */}
        </div>
      }
    </div>
  )
}
