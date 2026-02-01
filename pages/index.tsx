import { useState, useMemo, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { GetStaticProps } from 'next';
import { styled } from '@linaria/react';
import { Match, FilterType } from '@/lib/types';
import { getMatchesData } from '@/lib/fetchMatches';
import { filterMatches, getFilterCounts } from '@/lib/filterMatches';
import { FilterBar } from '@/components/FilterBar';
import { MatchList } from '@/components/MatchList';
import { colors } from '../styles/theme';

const INITIAL_PAGE_SIZE = 10;
const PAGE_SIZE = 10;

interface HomeProps {
  matches: Match[];
}

const Main = styled.main`
  min-height: 100vh;
  background-color: ${colors.backgroundDark};
`;

export default function Home({ matches }: HomeProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  // Reset visible count when filter changes (e.g. Upcoming / Ended show first page)
  useEffect(() => {
    setVisibleCount(INITIAL_PAGE_SIZE);
  }, [activeFilter]);

  const filteredMatches = useMemo(
    () => filterMatches(matches, activeFilter),
    [matches, activeFilter]
  );

  const visibleMatches = useMemo(
    () => filteredMatches.slice(0, visibleCount),
    [filteredMatches, visibleCount]
  );

  const hasMore = visibleCount < filteredMatches.length;

  const loadMore = useCallback(() => {
    setVisibleCount((c) => c + PAGE_SIZE);
  }, []);

  const filterCounts = useMemo(() => getFilterCounts(matches), [matches]);

  return (
    <>
      <Head>
        <title>Live Score - Football Matches</title>
        <meta name="description" content="Live football scores and match results" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Main>
        <FilterBar
          activeFilter={activeFilter}
          counts={filterCounts}
          onFilterChange={setActiveFilter}
        />
        <MatchList
          matches={visibleMatches}
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      </Main>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const matches = await getMatchesData();
    
    return {
      props: {
        matches,
      },
      // Revalidate every 60 seconds to keep data fresh
      revalidate: 60,
    };
  } catch (error) {
    console.error('Error fetching matches:', error);
    
    // Return empty matches array on error
    return {
      props: {
        matches: [],
      },
      revalidate: 60,
    };
  }
};
