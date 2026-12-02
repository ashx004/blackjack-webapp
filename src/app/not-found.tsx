import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'Could not find the requested resource.',
};

export default function NotFound() {
  return (
    <div className="justify-center align-middle">
      <h2>Route Not Found</h2>
      <p>Could not find the requested resource.</p>
      <Link href="/">Click here to return home</Link>
    </div>
  );
}
