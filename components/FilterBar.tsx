import { styled } from '@linaria/react';
import { FilterType, FilterCounts } from '@/lib/types';
import {
  colors,
  spacing,
  borderRadius,
  typography,
  transitions,
  shadows,
} from '../styles/theme';

interface FilterBarProps {
  activeFilter: FilterType;
  counts: FilterCounts;
  onFilterChange: (filter: FilterType) => void;
}

const Container = styled.div`
  background-color: ${colors.surface};
  border-bottom: 1px solid ${colors.border};
  padding: ${spacing.lg} 0;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: ${shadows.sm};

  @media (max-width: 768px) {
    padding: ${spacing.md} 0;
  }
`;

const FilterWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${spacing.lg};

  @media (max-width: 768px) {
    padding: 0 ${spacing.md};
  }
`;

const Title = styled.h1`
  font-size: ${typography.fontSize['3xl']};
  font-weight: ${typography.fontWeight.bold};
  color: ${colors.textPrimary};
  margin-bottom: ${spacing.lg};

  @media (max-width: 768px) {
    font-size: ${typography.fontSize['2xl']};
    margin-bottom: ${spacing.md};
  }
`;

const FilterButtons = styled.div`
  display: flex;
  gap: ${spacing.md};
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: ${spacing.sm};
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg};
  border-radius: ${borderRadius.lg};
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.semibold};
  transition: all ${transitions.normal};
  border: 2px solid ${colors.border};
  background-color: ${colors.surface};
  color: ${colors.textPrimary};
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.md};
    border-color: ${colors.accent};
  }

  &:active {
    transform: translateY(0);
  }

  &[data-active="true"] {
    border-color: ${colors.accent};
    background-color: ${colors.accent};
    color: ${colors.textWhite};
  }

  @media (max-width: 768px) {
    flex: 1;
    min-width: calc(50% - ${spacing.xs});
    padding: ${spacing.sm} ${spacing.md};
    font-size: ${typography.fontSize.sm};
    justify-content: center;
  }
`;

const FilterLabel = styled.span`
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FilterCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 ${spacing.xs};
  border-radius: ${borderRadius.full};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  background-color: ${colors.backgroundDark};
  color: ${colors.textSecondary};

  [data-active="true"] & {
    background-color: ${colors.textWhite};
    color: ${colors.accent};
  }

  @media (max-width: 768px) {
    min-width: 20px;
    height: 20px;
    font-size: ${typography.fontSize.xs};
  }
`;

const filterLabels: Record<FilterType, string> = {
  all: 'All',
  result: 'Result',
  live: 'Live',
  upcoming: 'Upcoming',
  ended: 'Ended',
  cancelled: 'Cancelled',
};

export function FilterBar({ activeFilter, counts, onFilterChange }: FilterBarProps) {
  const filters: FilterType[] = ['all', 'result', 'live', 'upcoming', 'ended', 'cancelled'];

  return (
    <Container>
      <FilterWrapper>
        <Title>Live Score</Title>
        <FilterButtons>
          {filters.map((filter) => (
            <FilterButton
              key={filter}
              data-active={activeFilter === filter}
              onClick={() => onFilterChange(filter)}
              aria-pressed={activeFilter === filter}
              aria-label={`Filter by ${filterLabels[filter]}: ${counts[filter]} matches`}
            >
              <FilterLabel>{filterLabels[filter]}</FilterLabel>
              <FilterCount>
                {counts[filter]}
              </FilterCount>
            </FilterButton>
          ))}
        </FilterButtons>
      </FilterWrapper>
    </Container>
  );
}
