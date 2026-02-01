import { HomeClient } from '@/components/HomeClient';
import { getMatchesData } from '@/lib/fetchMatches';

export default async function HomePage() {
  const matches = await getMatchesData();

  return <HomeClient initialMatches={matches} />;
}
