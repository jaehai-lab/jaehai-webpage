import { Metadata } from 'next';
import HomeClient from '@/app/_components/client/HomeClient';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <HomeClient />;
}
