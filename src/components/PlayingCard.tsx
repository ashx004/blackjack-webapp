import { Card } from '@/src/lib/types';
import Image from 'next/image';

export default function PlayingCard({ card }: { card: Card }) {
  const imagePath = `/card-svgs/${card.rank}_of_${card.suit}.svg`;
  return (
    <div className="container">
      <Image
        src={imagePath}
        alt={imagePath}
        width={100}
        height={100}
      />
    </div>
  )
}
