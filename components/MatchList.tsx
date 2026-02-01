import { useRef, useEffect } from 'react';
import { styled } from '@linaria/react';
import { Match } from '@/lib/types';
import { MatchCard } from './MatchCard';
import { spacing, typography, colors } from '../styles/theme';

interface MatchListProps {
  matches: Match[];
  /** Enable infinite scroll: show sentinel and call onLoadMore when visible */
  hasMore?: boolean;
  onLoadMore?: () => void;
}

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${spacing.lg};

  @media (max-width: 768px) {
    padding: ${spacing.md};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: ${spacing.lg};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${spacing.md};
  }

  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${spacing['3xl']} ${spacing.lg};
  color: ${colors.textSecondary};
`;

const EmptyTitle = styled.h3`
  font-size: ${typography.fontSize.xl};
  font-weight: ${typography.fontWeight.semibold};
  color: ${colors.textPrimary};
  margin-bottom: ${spacing.sm};
`;

const EmptyMessage = styled.p`
  font-size: ${typography.fontSize.base};
  color: ${colors.textSecondary};
`;

const Sentinel = styled.div`
  height: 1px;
  width: 100%;
  pointer-events: none;
  grid-column: 1 / -1;
`;

export function MatchList({ matches, hasMore = false, onLoadMore }: MatchListProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore || !onLoadMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore();
      },
      { rootMargin: '200px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore]);

  if (matches.length === 0) {
    return (
      <Container>
        <EmptyState>
          <EmptyTitle>No matches found</EmptyTitle>
          <EmptyMessage>
            Try selecting a different filter to see more matches.
          </EmptyMessage>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Grid>
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
        {hasMore && onLoadMore && <Sentinel ref={sentinelRef} aria-hidden="true" />}
      </Grid>
    </Container>
  );
}
