"use client";
import { useState } from 'react';
import Deck from '@/src/lib/deck';
import Player from '@/src/lib/player';
import PlayingCard from '@/src/components/PlayingCard';

export default function SinglePlayer() {
  const [bet, setBet] = useState(0);
  const [phase, setPhase] = useState("bet");
  const [playerAction, setPlayerAction] = useState(undefined);

  const player = new Player();
  const dealer = new Player();
  const deck = new Deck();

  function dealCards(player: Player, dealer: Player) {
    for (let i = 0; i < 2; i++) {
      const card = deck.drawCard();
      if (card !== undefined) player.draw(card);
    }
  }


  return (
    <div>
      This is single player page
    </div>
  )
}
