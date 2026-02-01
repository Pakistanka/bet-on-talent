import { Match } from './types';

const SPORTS_JSON_URL = 'https://raw.githubusercontent.com/spinbet/fe-interview-test/master/data/sports.json';

/**
 * Fetches match data from the GitHub repository
 * @returns Promise<Match[]> Array of match objects
 */
export async function fetchMatches(): Promise<Match[]> {
  try {
    const response = await fetch(SPORTS_JSON_URL);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch matches: ${response.statusText}`);
    }
    
    const data: Match[] = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching matches:', error);
    throw error;
  }
}

/**
 * Fetches matches for server-side rendering
 * Can be used in getStaticProps or getServerSideProps
 */
export async function getMatchesData(): Promise<Match[]> {
  return fetchMatches();
}
