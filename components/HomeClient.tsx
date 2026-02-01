'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { styled } from '@linaria/react';
import { Match, FilterType } from '@/lib/types';
import { filterMatches, getFilterCounts } from '@/lib/filterMatches';
import { FilterBar } from '@/components/FilterBar';
import { MatchList } from '@/components/MatchList';
import { colors } from '@/styles/theme';

const INITIAL_PAGE_SIZE = 10;
const PAGE_SIZE = 10;

interface HomeClientProps {
  initialMatches: Match[];
}

const Main = styled.main`
  min-height: 100vh;
  background-color: ${colors.backgroundDark};
`;

export function HomeClient({ initialMatches }: HomeClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(INITIAL_PAGE_SIZE);
  }, [activeFilter]);

  const filteredMatches = useMemo(
    () => filterMatches(initialMatches, activeFilter),
    [initialMatches, activeFilter]
  );

  const visibleMatches = useMemo(
    () => filteredMatches.slice(0, visibleCount),
    [filteredMatches, visibleCount]
  );

  const hasMore = visibleCount < filteredMatches.length;

  const loadMore = useCallback(() => {
    setVisibleCount((c) => c + PAGE_SIZE);
  }, []);

  const filterCounts = useMemo(
    () => getFilterCounts(initialMatches),
    [initialMatches]
  );

  return (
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
  );
}
