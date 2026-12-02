import Card from '../lib/card';
import Image from 'next/image';

export default function PlayingCard({ rank, suit }: Card) {
  const imagePath = `/card-svgs/${rank}_of_${suit}.svg`;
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
