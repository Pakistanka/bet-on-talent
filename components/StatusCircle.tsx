import { styled } from '@linaria/react';
import { css } from '@linaria/core';
import { Match } from '@/lib/types';
import { getCircleDisplay, getStatusBadgeType } from '@/lib/filterMatches';

/** Status circle: hollow (prematch/cancelled), FT (fulltime), HT (halftime, half filled), or minute + progress (live). */

interface StatusCircleProps {
  match: Match;
}

const size = 40;
const stroke = 2;

const CircleWrapper = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${size}px;
  height: ${size}px;
  flex-shrink: 0;
`;

const circleBase = css`
  width: ${size}px;
  height: ${size}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
`;

const circleHollow = css`
  border: ${stroke}px solid #9ca3af;
  background: transparent;
`;

const circleFinished = css`
  border: ${stroke}px solid #2de13b;
  background: transparent;
  color: #2de13b;
`;

const innerSize = 28; /* smaller than size so the SVG ring is visible around it */

const circleLive = css`
  width: ${innerSize}px;
  height: ${innerSize}px;
  border: none;
  background: #2a2a2a;
  color: #ffffff;
  position: relative;
  z-index: 1;
`;

export function StatusCircle({ match }: StatusCircleProps) {
  const content = getCircleDisplay(match);
  const badgeType = getStatusBadgeType(match);
  const isLive = badgeType === 'live';
  const isHalftime = badgeType === 'halftime';

  const getClassName = () => {
    const classes = [circleBase];
    if (content === 'FT' || content === 'HT') classes.push(circleFinished);
    else if (isLive) classes.push(circleLive);
    else classes.push(circleHollow);
    return classes.join(' ');
  };

  const circleLabel =
    content === 'FT'
      ? 'FT'
      : content === 'HT'
        ? 'HT'
        : content
          ? `${content}'`
          : '';

  return (
    <CircleWrapper>
      {isHalftime && <ProgressRing pct={50} showGrayRing={false} />}
      {isLive && content && content !== 'HT' && (
        <LiveProgressRing minute={content} />
      )}
      <span className={getClassName()}>
        {circleLabel}
      </span>
    </CircleWrapper>
  );
}

/** Shared progress ring: optional gray circle + green arc. pct 0–100. */
function ProgressRing({ pct, showGrayRing = true }: { pct: number; showGrayRing?: boolean }) {
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const dashLength = (Math.min(100, Math.max(0, pct)) / 100) * circumference;
  const strokeDasharray = `${dashLength} ${circumference}`;
  return (
    <svg
      style={{
        position: 'absolute',
        width: size,
        height: size,
        left: 0,
        top: 0,
        transform: 'rotate(-90deg)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      viewBox={`0 0 ${size} ${size}`}
    >
      {showGrayRing && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#9ca3af"
          strokeWidth={stroke}
        />
      )}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#2de13b"
        strokeWidth={stroke}
        strokeDasharray={strokeDasharray}
      />
    </svg>
  );
}

function LiveProgressRing({ minute }: { minute: string }) {
  const num = parseInt(minute.replace(/\D/g, '') || '0', 10) || 0;
  const pct = Math.min(100, Math.max(0, (num / 45) * 100));
  return <ProgressRing pct={pct} />;
}
