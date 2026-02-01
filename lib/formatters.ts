/**
 * Formats a Unix timestamp to a readable date string
 * @param timestamp Unix timestamp in seconds
 * @returns Formatted date string (e.g., "Aug 6, 2016")
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Formats a Unix timestamp to a time string
 * @param timestamp Unix timestamp in seconds
 * @returns Formatted time string (e.g., "14:00")
 */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/**
 * Formats a Unix timestamp to a full date and time string
 * @param timestamp Unix timestamp in seconds
 * @returns Formatted date and time string
 */
export function formatDateTime(timestamp: number): string {
  return `${formatDate(timestamp)} ${formatTime(timestamp)}`;
}

/**
 * Formats for prematch card (e.g. "AUG 6TH 14:00")
 */
export function formatPrematchDateTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  const suffix = day === 1 || day === 21 || day === 31 ? 'ST' : day === 2 || day === 22 ? 'ND' : day === 3 || day === 23 ? 'RD' : 'TH';
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${month} ${day}${suffix} ${time}`;
}

/**
 * Gets a relative time string (e.g., "2 hours ago", "in 3 days")
 * @param timestamp Unix timestamp in seconds
 * @returns Relative time string
 */
export function getRelativeTime(timestamp: number): string {
  const now = Date.now();
  const matchTime = timestamp * 1000;
  const diffMs = matchTime - now;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMs < 0) {
    // Past
    const absDiffMins = Math.abs(diffMins);
    const absDiffHours = Math.abs(diffHours);
    const absDiffDays = Math.abs(diffDays);

    if (absDiffMins < 60) {
      return `${absDiffMins} min${absDiffMins !== 1 ? 's' : ''} ago`;
    } else if (absDiffHours < 24) {
      return `${absDiffHours} hour${absDiffHours !== 1 ? 's' : ''} ago`;
    } else {
      return `${absDiffDays} day${absDiffDays !== 1 ? 's' : ''} ago`;
    }
  } else {
    // Future
    if (diffMins < 60) {
      return `in ${diffMins} min${diffMins !== 1 ? 's' : ''}`;
    } else if (diffHours < 24) {
      return `in ${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
    } else {
      return `in ${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    }
  }
}
