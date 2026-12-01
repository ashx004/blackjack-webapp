import "./styles/home.css";

export default function Home() {
  return (
    <div className="container">
      <h1>
        Welcome to Blackjack!
      </h1>
      <div className="buttons">
        <a href="/play">Play</a>
        <a href="/rules">Rules</a>
      </div>
    </div>
  )
}
