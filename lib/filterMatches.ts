import { Match, FilterType, FilterCounts } from './types';

/**
 * Filters matches based on the selected filter type
 * @param matches Array of all matches
 * @param filterType Type of filter to apply
 * @returns Filtered array of matches
 */
function isCancelled(match: Match): boolean {
  return match.status.type === 'canceled' || (match.liveStatus || '').toLowerCase() === 'canceled';
}

export function filterMatches(matches: Match[], filterType: FilterType): Match[] {
  switch (filterType) {
    case 'all':
      return matches;
    case 'result':
      return matches.filter((match) => match.status.type === 'finished');
    case 'live':
      return matches.filter((match) => match.status.type === 'inprogress');
    case 'upcoming':
      return matches.filter((match) => match.status.type === 'notstarted');
    case 'ended':
      return matches.filter((match) => match.status.type === 'finished');
    case 'cancelled':
      return matches.filter(isCancelled);
    default:
      return matches;
  }
}

/**
 * Counts matches for each filter category (single pass over array)
 * @param matches Array of all matches
 * @returns Object with counts for each filter type
 */
export function getFilterCounts(matches: Match[]): FilterCounts {
  const counts: FilterCounts = {
    all: matches.length,
    result: 0,
    live: 0,
    upcoming: 0,
    ended: 0,
    cancelled: 0,
  };
  for (const match of matches) {
    if (match.status.type === 'finished') {
      counts.result++;
      counts.ended++;
    } else if (match.status.type === 'inprogress') counts.live++;
    else if (match.status.type === 'notstarted') counts.upcoming++;
    if (isCancelled(match)) counts.cancelled++;
  }
  return counts;
}

/**
 * Determines the display status for a match
 * @param match Match object
 * @returns Status display string (e.g., "LIVE", "FT", "HT", "PRE-MATCH", "CANCELLED", or minute)
 */
export function getMatchStatusDisplay(match: Match): string {
  const { status, liveStatus } = match;

  // Handle canceled matches
  if (status.type === 'canceled' || (liveStatus || '').toLowerCase() === 'canceled') {
    return 'CANCELLED';
  }

  // Handle finished matches
  if (status.type === 'finished') {
    return liveStatus || 'FT';
  }

  // Handle not started matches
  if (status.type === 'notstarted') {
    return 'PRE-MATCH';
  }

  // Handle in-progress matches
  if (status.type === 'inprogress') {
    // If liveStatus is a minute indicator (e.g., "45+", "60"), return it
    if (liveStatus && liveStatus !== 'LIVE' && liveStatus !== '-') {
      return liveStatus;
    }
    return 'LIVE';
  }

  return liveStatus || '-';
}

/**
 * Text to show above the score (status line). Returns null for prematch = show date/time.
 */
export function getStatusLineText(match: Match): 'ENDED' | 'LIVE' | 'CANCELLED' | null {
  if (match.status.type === 'canceled' || (match.liveStatus || '').toLowerCase() === 'canceled') {
    return 'CANCELLED';
  }
  if (match.status.type === 'finished') return 'ENDED';
  if (match.status.type === 'inprogress') return 'LIVE';
  return null; // prematch → show date/time
}

/**
 * Content to show inside the circular status indicator (between team names).
 * Returns null for prematch/cancelled (hollow circle).
 * FT = fulltime (finished), HT = halftime (half circle filled).
 */
export function getCircleDisplay(match: Match): string | null {
  if (match.status.type === 'canceled' || (match.liveStatus || '').toLowerCase() === 'canceled') {
    return null;
  }
  if (match.status.type === 'finished') {
    return match.liveStatus === 'HT' ? 'HT' : 'FT';
  }
  if (match.status.type === 'inprogress') {
    const s = match.liveStatus;
    if (s === 'HT') return 'HT';
    if (s && s !== 'LIVE' && s !== '-') return s; // e.g. "32", "45+"
    return '0'; // fallback; component appends '
  }
  return null; // prematch
}

/**
 * Gets the status badge type for styling purposes
 * @param match Match object
 * @returns Status type for CSS styling ('live', 'finished', 'upcoming', 'cancelled', 'halftime')
 */
export function getStatusBadgeType(match: Match): string {
  const { status, liveStatus } = match;

  if (status.type === 'canceled' || (liveStatus || '').toLowerCase() === 'canceled') {
    return 'cancelled';
  }

  if (status.type === 'finished') {
    if (liveStatus === 'HT') {
      return 'halftime';
    }
    return 'finished';
  }

  if (status.type === 'notstarted') {
    return 'upcoming';
  }

  if (status.type === 'inprogress') {
    return liveStatus === 'HT' ? 'halftime' : 'live';
  }

  return 'default';
}

/**
 * Sorts matches by timestamp (most recent first)
 * @param matches Array of matches
 * @returns Sorted array of matches
 */
export function sortMatchesByTime(matches: Match[]): Match[] {
  return [...matches].sort((a, b) => b.timestamp - a.timestamp);
}

/**
 * Groups matches by competition
 * @param matches Array of matches
 * @returns Object with competition names as keys and match arrays as values
 */
export function groupMatchesByCompetition(matches: Match[]): Record<string, Match[]> {
  return matches.reduce((acc, match) => {
    const competition = match.competition;
    if (!acc[competition]) {
      acc[competition] = [];
    }
    acc[competition].push(match);
    return acc;
  }, {} as Record<string, Match[]>);
}
