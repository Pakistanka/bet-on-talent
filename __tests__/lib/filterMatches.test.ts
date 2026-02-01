import {
  filterMatches,
  getFilterCounts,
  getMatchStatusDisplay,
  getStatusBadgeType,
  getStatusLineText,
  getCircleDisplay,
  sortMatchesByTime,
} from '@/lib/filterMatches';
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
    liveStatus: '45+',
  },
  {
    id: '3',
    name: 'Team E - Team F',
    competitionId: 'comp1',
    competition: 'Premier League',
    countryId: 'uk',
    country: 'England',
    timestamp: 1470492000,
    date: '06.08.2016.',
    time: '14:00',
    status: { code: 1, type: 'notstarted' },
    round: { round: 1 },
    homeTeam: { id: 5, name: 'Team E', slug: 'team-e', gender: 'M', subTeams: [] },
    awayTeam: { id: 6, name: 'Team F', slug: 'team-f', gender: 'M', subTeams: [] },
    homeScore: {},
    awayScore: {},
    liveStatus: '-',
  },
];

describe('filterMatches', () => {
  it('should return all matches when filter is "all"', () => {
    const result = filterMatches(mockMatches, 'all');
    expect(result).toHaveLength(3);
  });

  it('should return only finished matches when filter is "result"', () => {
    const result = filterMatches(mockMatches, 'result');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe('finished');
  });

  it('should return only in-progress matches when filter is "live"', () => {
    const result = filterMatches(mockMatches, 'live');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe('inprogress');
  });

  it('should return only not-started matches when filter is "upcoming"', () => {
    const result = filterMatches(mockMatches, 'upcoming');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe('notstarted');
  });

  it('should return only finished matches when filter is "ended"', () => {
    const result = filterMatches(mockMatches, 'ended');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe('finished');
  });

  it('should return only cancelled matches when filter is "cancelled"', () => {
    const cancelledMatch: Match = {
      ...mockMatches[0],
      id: '4',
      status: { code: 70, type: 'canceled' },
    };
    const withCancelled = [...mockMatches, cancelledMatch];
    const result = filterMatches(withCancelled, 'cancelled');
    expect(result).toHaveLength(1);
    expect(result[0].status.type).toBe('canceled');
  });
});

describe('getFilterCounts', () => {
  it('should return correct counts for each filter type', () => {
    const counts = getFilterCounts(mockMatches);
    expect(counts.all).toBe(3);
    expect(counts.result).toBe(1);
    expect(counts.live).toBe(1);
    expect(counts.upcoming).toBe(1);
    expect(counts.ended).toBe(1);
    expect(counts.cancelled).toBe(0);
  });

  it('should return zero counts for empty array', () => {
    const counts = getFilterCounts([]);
    expect(counts.all).toBe(0);
    expect(counts.result).toBe(0);
    expect(counts.live).toBe(0);
    expect(counts.upcoming).toBe(0);
    expect(counts.ended).toBe(0);
    expect(counts.cancelled).toBe(0);
  });
});

describe('getMatchStatusDisplay', () => {
  it('should return "FT" for finished matches', () => {
    const status = getMatchStatusDisplay(mockMatches[0]);
    expect(status).toBe('FT');
  });

  it('should return minute indicator for in-progress matches', () => {
    const status = getMatchStatusDisplay(mockMatches[1]);
    expect(status).toBe('45+');
  });

  it('should return "PRE-MATCH" for not-started matches', () => {
    const status = getMatchStatusDisplay(mockMatches[2]);
    expect(status).toBe('PRE-MATCH');
  });

  it('should return "CANCELLED" for canceled matches', () => {
    const canceledMatch: Match = {
      ...mockMatches[0],
      status: { code: 70, type: 'canceled' },
      liveStatus: 'Canceled',
    };
    const status = getMatchStatusDisplay(canceledMatch);
    expect(status).toBe('CANCELLED');
  });
});

describe('getStatusBadgeType', () => {
  it('should return "finished" for finished matches', () => {
    const type = getStatusBadgeType(mockMatches[0]);
    expect(type).toBe('finished');
  });

  it('should return "live" for in-progress matches', () => {
    const type = getStatusBadgeType(mockMatches[1]);
    expect(type).toBe('live');
  });

  it('should return "upcoming" for not-started matches', () => {
    const type = getStatusBadgeType(mockMatches[2]);
    expect(type).toBe('upcoming');
  });

  it('should return "cancelled" for canceled matches', () => {
    const canceledMatch: Match = {
      ...mockMatches[0],
      status: { code: 70, type: 'canceled' },
    };
    const type = getStatusBadgeType(canceledMatch);
    expect(type).toBe('cancelled');
  });
});

describe('getStatusLineText', () => {
  it('returns ENDED for finished match', () => {
    expect(getStatusLineText(mockMatches[0])).toBe('ENDED');
  });
  it('returns LIVE for inprogress match', () => {
    expect(getStatusLineText(mockMatches[1])).toBe('LIVE');
  });
  it('returns null for notstarted match', () => {
    expect(getStatusLineText(mockMatches[2])).toBe(null);
  });
  it('returns CANCELLED for canceled match', () => {
    const canceledMatch: Match = {
      ...mockMatches[0],
      status: { code: 70, type: 'canceled' },
    };
    expect(getStatusLineText(canceledMatch)).toBe('CANCELLED');
  });
});

describe('getCircleDisplay', () => {
  it('returns FT for finished match', () => {
    expect(getCircleDisplay(mockMatches[0])).toBe('FT');
  });
  it('returns minute for inprogress match', () => {
    expect(getCircleDisplay(mockMatches[1])).toBe('45+');
  });
  it('returns null for notstarted match', () => {
    expect(getCircleDisplay(mockMatches[2])).toBe(null);
  });
  it('returns null for canceled match', () => {
    const canceledMatch: Match = {
      ...mockMatches[0],
      status: { code: 70, type: 'canceled' },
    };
    expect(getCircleDisplay(canceledMatch)).toBe(null);
  });
});

describe('sortMatchesByTime', () => {
  it('should sort matches by timestamp in descending order', () => {
    const sorted = sortMatchesByTime(mockMatches);
    expect(sorted[0].timestamp).toBeGreaterThanOrEqual(sorted[1].timestamp);
    expect(sorted[1].timestamp).toBeGreaterThanOrEqual(sorted[2].timestamp);
  });

  it('should not mutate the original array', () => {
    const original = [...mockMatches];
    sortMatchesByTime(mockMatches);
    expect(mockMatches).toEqual(original);
  });
});
