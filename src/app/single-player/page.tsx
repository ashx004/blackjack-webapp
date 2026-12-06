"use client";

import { useState, useRef } from 'react';
import Deck from '@/src/lib/deck';
import { Hand } from '@/src/lib/player';
import { hasBust, hasNaturalBlackjack, getHandScore, Phase } from '@/src/lib/game';
import '../styles/single-player.css';
import PlayerView from '@/src/components/PlayerView';

export default function SinglePlayer() {
  const [playerHand, setPlayerHand] = useState<Hand>([]);
  const [dealerHand, setDealerHand] = useState<Hand>([]);
  const [bet, setBet] = useState(0);
  const [betInput, setBetInput] = useState(0);
  const [name, setName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [balance, setBalance] = useState(100);
  const [phase, setPhase] = useState<Phase>("bet");
  // state of the deck does not matter for the page view
  const deck = useRef<Deck>(new Deck());

  function deal() {
    // ensure deck is properly created
    if (!deck.current) deck.current = new Deck();
    deck.current.shuffle();
    let newPlayerHand = [...playerHand];
    let newDealerHand = [...dealerHand];

    for (let i = 1; i <= 2; i++) {
      const playerCard = deck.current?.drawCard();
      if (playerCard) newPlayerHand = [...newPlayerHand, playerCard];

      const dealerCard = deck.current?.drawCard();
      if (dealerCard) {
        //  the second dealer card is the face down hole
        if (i == 2) dealerCard.isHole = true;
        newDealerHand = [...newDealerHand, dealerCard];
      }
    }

    const playerNaturalBlackjack = hasNaturalBlackjack(newPlayerHand);
    const dealerNaturalBlackjack = hasNaturalBlackjack(newDealerHand);

    if (playerNaturalBlackjack || dealerNaturalBlackjack) {
      newDealerHand[1].isHole = false;
      setPhase("end");
    }

    setPlayerHand(newPlayerHand);
    setDealerHand(newDealerHand);
  }

  // event handlers
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (nameInput === "Dealer") {
      alert("Name cannot be dealer. Please enter a different name");
      return;
    }

    if (nameInput.trim().length === 0 || betInput <= 0 || betInput > balance || !Number.isInteger(betInput)) {
      alert(`Improper inputs! Please input a non-empty name and/or a bet in the range of [1, ${balance}]`);
      return;
    }

    if (!name) setName(nameInput.trim());
    setBet(betInput);
    setPhase("player")
    setBalance(balance - betInput);
    deal();
  };

  const handleHit = () => {
    let newHand = [...playerHand];
    const card = deck.current.drawCard();
    if (card) newHand = [...newHand, card];
    setPlayerHand(newHand);

    if (hasBust(newHand)) {
      const newDealerHand = [...dealerHand];
      newDealerHand[1].isHole = false;
      setDealerHand(newDealerHand);
      setPhase('end');
    }
  };

  const handleStand = () => {
    dealerTurn();
  };

  const handleDoubleDown = () => {
    if (playerHand.length > 2) return;
    // case where the player literally cannot double their bet
    if (bet > balance) {
      alert("You do not have enough in your balance to double down");
      return;
    }

    const card = deck.current.drawCard();
    let newHand = [...playerHand];
    if (card) newHand = [...playerHand, card];

    setBalance(balance - bet);
    setBet(2 * bet);
    setPlayerHand(newHand);

    if (hasBust(newHand)) {
      const newDealerHand = [...dealerHand];
      newDealerHand[1].isHole = false;
      setDealerHand(newDealerHand);
      setPhase('end');
    }
    else handleStand();
  };

  const dealerTurn = async () => {
    setPhase("dealer");
    let newHand = [...dealerHand];
    newHand[1].isHole = false;
    setDealerHand(newHand);
    // reveal hole card and wait
    await new Promise((resolve) => setTimeout(resolve, 1000));

    while (getHandScore(newHand) < 17) {
      const card = deck.current.drawCard();
      if (card) newHand = [...newHand, card];
      setDealerHand(newHand);

      // waits between hits to show each card being drawn
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    setPhase("end");
  };

  const determineWinner = () => {
    const playerBust = hasBust(playerHand);
    const playerNatBlackjack = hasNaturalBlackjack(playerHand);
    const playerScore = getHandScore(playerHand);

    const dealerBust = hasBust(dealerHand);
    const dealerNatBlackjack = hasNaturalBlackjack(dealerHand);
    const dealerScore = getHandScore(dealerHand);

    // busting automatically loses the game
    if (playerBust) {
      return "Dealer";
    }

    // natural blackjack checks
    if (playerNatBlackjack && dealerNatBlackjack) {
      return "Tie";
    }

    if (dealerNatBlackjack) {
      return "Dealer";
    }

    if (playerNatBlackjack) {
      return name;
    }

    // score/dealer bust checks
    if (dealerBust || playerScore > dealerScore) {
      return name;
    }

    if (dealerScore > playerScore) {
      return "Dealer";
    }

    return "Tie";
  };

  const handleRestart = () => {
    // payout to player to update balance if they won
    const winner = determineWinner();
    if (winner === name) {
      const natBlackjack = hasNaturalBlackjack(playerHand);
      if (natBlackjack) setBalance(balance + 2.5 * bet);
      else setBalance(balance + 2 * bet);
    }
    else if (winner === "Tie") setBalance(balance + bet);
    // give the player some money if they dont have any left so they can still play
    else if (balance === 0) setBalance(20);

    setPlayerHand([]);
    setDealerHand([]);
    deck.current = new Deck();
    deck.current.shuffle();
    setPhase("bet");
    setBet(0);
  };


  return (
    <div className='container'>
      {/* betting screen */}
      {phase === "bet" &&
        <div className="forms">
          <form onSubmit={handleFormSubmit} noValidate>
            {!name &&
              <input
                type='text'
                placeholder='Name'
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              >
              </input>
            }
            <input
              type="number"
              placeholder="Bet"
              value={betInput}
              onChange={(e) => setBetInput(Number(e.target.value))}
            >
            </input>
            <button type="submit">Submit</button>
          </form>
          <p>Balance: {balance}</p>
        </div>
      }
      {/* true game screen */}
      {phase !== "bet" &&
        <div className="views">
          <PlayerView name='Dealer' hand={dealerHand} bet={0} isDealer={true} />
          {/* won't render on dealer turn or at the end of the game */}
          {phase === "player" &&
            <div className="buttons">
              <button onClick={handleHit}>Hit</button>
              <button onClick={handleStand}>Stand</button>
              {playerHand.length === 2 &&
                <button onClick={handleDoubleDown}>Double down</button>
              }
            </div>
          }
          {phase === "end" &&
            <>
              <p>Winner: {determineWinner()}</p>
              <button onClick={handleRestart}>Play again?</button>
            </>
          }
          <PlayerView name={name} hand={playerHand} bet={bet} />
        </div>
      }
   </div>
  )
}
