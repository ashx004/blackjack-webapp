import "./styles/home.css";
import PlayingCard from "../components/PlayingCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <h1>
        Welcome to Blackjack!
        <PlayingCard rank="2" suit="hearts"/>
      </h1>
      <div className="buttons">
        <Link href="/single-player">Play a single-player game of Blackjack</Link>
      </div>
    </div>
  )
}
