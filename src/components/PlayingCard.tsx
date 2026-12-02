import Card from '../lib/card';
import Image from 'next/image';

// a hole card is shown face down
export default function PlayingCard({ rank, suit, isHole }: Card) {
  // differentiate between whether the card should be face up or down
  let imagePath: string;
  if (isHole) imagePath = "card-svgs/card_back.svg";
  else imagePath = `/card-svgs/${rank}_of_${suit}.svg`;

  return (
    <div className="container">
      <Image
        src={imagePath}
        alt=""
        width={100}
        height={100}
      />
    </div>
  )
}
