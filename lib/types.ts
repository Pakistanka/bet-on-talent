// Match status types
export type MatchStatusType = 'finished' | 'inprogress' | 'notstarted' | 'canceled';

// Filter types
export type FilterType = 'all' | 'result' | 'live' | 'upcoming' | 'ended' | 'cancelled';

// Team interface
export interface Team {
  id: number;
  name: string;
  slug: string;
  gender: string | null;
  subTeams: any[];
}

// Score interface
export interface Score {
  current?: number;
  period1?: number;
  normaltime?: number;
}

// Status interface
export interface Status {
  code: number;
  type: MatchStatusType;
}

// Round interface
export interface Round {
  round: number;
}

// Main Match interface
export interface Match {
  id: string;
  name: string;
  competitionId: string;
  competition: string;
  countryId: string;
  country: string;
  timestamp: number;
  date: string;
  time: string;
  status: Status;
  round: Round;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: Score;
  awayScore: Score;
  liveStatus: string;
}

// Filter counts interface
export interface FilterCounts {
  all: number;
  result: number;
  live: number;
  upcoming: number;
  ended: number;
  cancelled: number;
}
