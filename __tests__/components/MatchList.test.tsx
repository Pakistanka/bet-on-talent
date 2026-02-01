import { render, screen } from '@testing-library/react';
import { MatchList } from '@/components/MatchList';
import { Match } from '@/lib/types';

const mockMatches: Match[] = [
  {
    id: '1',
    name: 'Team A - Team B',
    competitionId: 'comp1',
    competition: 'Premier League',
    countryId: 'uk',
    country: 'England',
    timestamp: 1470484800,
    date: '06.08.2016.',
    time: '12:00',
    status: { code: 100, type: 'finished' },
    round: { round: 1 },
    homeTeam: { id: 1, name: 'Team A', slug: 'team-a', gender: 'M', subTeams: [] },
    awayTeam: { id: 2, name: 'Team B', slug: 'team-b', gender: 'M', subTeams: [] },
    homeScore: { current: 2, period1: 1, normaltime: 2 },
    awayScore: { current: 1, period1: 0, normaltime: 1 },
    liveStatus: 'FT',
  },
  {
    id: '2',
    name: 'Team C - Team D',
    competitionId: 'comp1',
    competition: 'Premier League',
    countryId: 'uk',
    country: 'England',
    timestamp: 1470488400,
    date: '06.08.2016.',
    time: '13:00',
    status: { code: 7, type: 'inprogress' },
    round: { round: 1 },
    homeTeam: { id: 3, name: 'Team C', slug: 'team-c', gender: 'M', subTeams: [] },
    awayTeam: { id: 4, name: 'Team D', slug: 'team-d', gender: 'M', subTeams: [] },
    homeScore: { current: 1, period1: 1 },
    awayScore: { current: 0, period1: 0 },
    liveStatus: 'LIVE',
  },
];

describe('MatchList', () => {
  it('should render all matches', () => {
    render(<MatchList matches={mockMatches} />);
    expect(screen.getByText('Team A')).toBeInTheDocument();
    expect(screen.getByText('Team C')).toBeInTheDocument();
  });

  it('should display empty state when no matches', () => {
    render(<MatchList matches={[]} />);
    expect(screen.getByText('No matches found')).toBeInTheDocument();
    expect(
      screen.getByText('Try selecting a different filter to see more matches.')
    ).toBeInTheDocument();
  });

  it('should render correct number of match cards', () => {
    render(<MatchList matches={mockMatches} />);
    const matchCards = screen.getAllByRole('article');
    expect(matchCards).toHaveLength(2);
  });

  it('should render sentinel when hasMore and onLoadMore are provided', () => {
    render(
      <MatchList matches={mockMatches} hasMore onLoadMore={() => {}} />
    );
    const sentinel = document.querySelector('[aria-hidden="true"]');
    expect(sentinel).toBeInTheDocument();
  });

  it('should not render sentinel when hasMore is false', () => {
    render(<MatchList matches={mockMatches} hasMore={false} />);
    const sentinel = document.querySelector('[aria-hidden="true"]');
    expect(sentinel).not.toBeInTheDocument();
  });
});
