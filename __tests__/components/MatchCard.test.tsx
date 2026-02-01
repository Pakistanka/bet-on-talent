import { render, screen } from '@testing-library/react';
import { MatchCard } from '@/components/MatchCard';
import { Match } from '@/lib/types';

const mockMatch: Match = {
  id: '1',
  name: 'Manchester United - Liverpool',
  competitionId: 'epl',
  competition: 'Premier League',
  countryId: 'uk',
  country: 'England',
  timestamp: 1470484800,
  date: '06.08.2016.',
  time: '12:00',
  status: { code: 100, type: 'finished' },
  round: { round: 1 },
  homeTeam: {
    id: 1,
    name: 'Manchester United',
    slug: 'manchester-united',
    gender: 'M',
    subTeams: [],
  },
  awayTeam: {
    id: 2,
    name: 'Liverpool',
    slug: 'liverpool',
    gender: 'M',
    subTeams: [],
  },
  homeScore: { current: 2, period1: 1, normaltime: 2 },
  awayScore: { current: 1, period1: 0, normaltime: 1 },
  liveStatus: 'FT',
};

describe('MatchCard', () => {
  it('should render team names', () => {
    render(<MatchCard match={mockMatch} />);
    expect(screen.getByText('Manchester United')).toBeInTheDocument();
    expect(screen.getByText('Liverpool')).toBeInTheDocument();
  });

  it('should render competition and country', () => {
    render(<MatchCard match={mockMatch} />);
    expect(screen.getByText('Premier League')).toBeInTheDocument();
    expect(screen.getByText('England')).toBeInTheDocument();
  });

  it('should render scores', () => {
    render(<MatchCard match={mockMatch} />);
    expect(screen.getByText(/2 - 1/)).toBeInTheDocument();
  });

  it('should render status badge', () => {
    render(<MatchCard match={mockMatch} />);
    expect(screen.getByText('FT')).toBeInTheDocument();
  });

  it('should render status line (ENDED for finished match)', () => {
    render(<MatchCard match={mockMatch} />);
    expect(screen.getByText('ENDED')).toBeInTheDocument();
  });

  it('should display 0 - 0 when scores are not available', () => {
    const matchWithoutScores: Match = {
      ...mockMatch,
      homeScore: {},
      awayScore: {},
      status: { code: 1, type: 'notstarted' },
    };
    render(<MatchCard match={matchWithoutScores} />);
    expect(screen.getByText(/0 - 0/)).toBeInTheDocument();
  });
});
