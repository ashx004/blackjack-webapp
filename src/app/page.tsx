import "./styles/home.css";
import PlayingCard from "../components/PlayingCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <h1 className="header">Welcome to Blackjack!</h1>
      <PlayingCard rank="ace" suit="spades"/>
      <div className="links">
        <Link href="/single-player">Play a single-player game of Blackjack</Link>
        <Link href="/multiplayer">Play a local multiplayer game on the same computer</Link>
        {/* target and rel props just cause the link to open in a new tab */}
        <Link href="https://bicyclecards.com/how-to-play/blackjack/" target="_blank" rel="noopener noreferrer">
          Learn how to play Blackjack
        </Link>
      </div>
    </div>
  )
}
