import { ProfileData } from '@/types/profile';
import CVPageClient from './CVPageClient';

async function getData(): Promise<ProfileData> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/profile.json`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  return res.json();
}

export default async function CVPage() {
  const data = await getData();

  return <CVPageClient data={data} />;
}
