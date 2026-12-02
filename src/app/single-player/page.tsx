"use client";
import { useState, useEffect, useRef } from 'react';
import Deck from '@/src/lib/deck';
import Player, { Hand } from '@/src/lib/player';
import { hasBust, hasNaturalBlackjack, getHandScore } from '@/src/lib/game';
import '../styles/single-player.css';
import PlayerView from '@/src/components/PlayerView';

export default function SinglePlayer() {
  const [playerHand, setPlayerHand] = useState<Hand>([]);
  const [dealerHand, setDealerHand] = useState<Hand>([]);
  const [name, setName] = useState("");
  const [bet, setBet] = useState(0);
  const [playerAction, setPlayerAction] = useState(undefined);
  const [phase, setPhase] = useState<
    "bet" | "player" | "dealer" | "end"
    >("bet");
  const deck = useRef(new Deck());

  function startRound() {

  }

  // event handlers
  const handleHit = () => {

  }

  const handleStand = () => {

  }

  const handleDoubleDown = () => {

  }

  const handleSplit = () => {

  }

  return (
    <>
      {phase === "bet" && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            startRound();
          }}
        >
          <label htmlFor="bet">Bet amount</label>

          <input
            id="bet"
            type="number"
            min="1"
            value={bet}
            onChange={(event) => setBet(Number(event.target.value))}
          />

          <button type="submit" disabled={bet <= 0}>
            Place bet and deal
          </button>
        </form>
      )}
    </>
  )
}
