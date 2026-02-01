import { styled } from '@linaria/react';
import { css } from '@linaria/core';
import { Match } from '@/lib/types';
import { getMatchStatusDisplay, getStatusBadgeType } from '@/lib/filterMatches';
import { colors, borderRadius, typography, spacing } from '../styles/theme';

interface StatusBadgeProps {
  match: Match;
}

const baseBadgeStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${borderRadius.md};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.bold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
`;

const liveBadge = css`
  background-color: ${colors.live};
  color: ${colors.textWhite};
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }
`;

const finishedBadge = css`
  background-color: ${colors.finished};
  color: ${colors.textWhite};
`;

const halftimeBadge = css`
  background-color: ${colors.halftime};
  color: ${colors.textWhite};
`;

const upcomingBadge = css`
  background-color: ${colors.upcoming};
  color: ${colors.textWhite};
`;

const cancelledBadge = css`
  background-color: ${colors.cancelled};
  color: ${colors.textWhite};
`;

const defaultBadge = css`
  background-color: ${colors.borderLight};
  color: ${colors.textSecondary};
`;

const LiveIndicator = styled.span`
  width: 6px;
  height: 6px;
  border-radius: ${borderRadius.full};
  background-color: ${colors.textWhite};
  margin-right: ${spacing.xs};
  animation: blink 1.5s ease-in-out infinite;

  @keyframes blink {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;
    }
  }
`;

export function StatusBadge({ match }: StatusBadgeProps) {
  const statusText = getMatchStatusDisplay(match);
  const badgeType = getStatusBadgeType(match);
  const isLive = badgeType === 'live';

  const getBadgeClassName = () => {
    const classes = [baseBadgeStyles];
    switch (badgeType) {
      case 'live':
        classes.push(liveBadge);
        break;
      case 'finished':
        classes.push(finishedBadge);
        break;
      case 'halftime':
        classes.push(halftimeBadge);
        break;
      case 'upcoming':
        classes.push(upcomingBadge);
        break;
      case 'cancelled':
        classes.push(cancelledBadge);
        break;
      default:
        classes.push(defaultBadge);
    }
    return classes.join(' ');
  };

  return (
    <span className={getBadgeClassName()}>
      {isLive && <LiveIndicator />}
      {statusText}
    </span>
  );
}
