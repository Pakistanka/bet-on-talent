import { memo } from 'react';
import { styled } from '@linaria/react';
import { css } from '@linaria/core';
import { Match } from '@/lib/types';
import { formatPrematchDateTime } from '@/lib/formatters';
import { getStatusLineText } from '@/lib/filterMatches';
import { StatusCircle } from './StatusCircle';

interface MatchCardProps {
  match: Match;
}

const Card = styled.article`
  background-color: #363636;
  border-radius: 0.75rem;
  padding: 1.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
`;

const Country = styled.p`
  font-size: 0.75rem;
  color: #d1d5db;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
`;

const Competition = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0;
`;

const statusLineBase = css`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
`;

const statusLive = css`
  color: #facc15;
`;

const statusEnded = css`
  color: #2de13b;
`;

const statusCancelled = css`
  color: #ef4444;
`;

const statusPrematch = css`
  color: #d1d5db;
`;

const Score = styled.p`
  font-size: 1.875rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1;
  letter-spacing: 0.02em;
`;

const TeamsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 100%;
  max-width: 280px;
`;

const TeamName = styled.p`
  font-size: 1rem;
  font-weight: 500;
  color: #ffffff;
  margin: 0;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &[data-align="left"] {
    text-align: right;
  }

  &[data-align="right"] {
    text-align: left;
  }
`;

function MatchCardComponent({ match }: MatchCardProps) {
  const homeScore = match.homeScore.current ?? 0;
  const awayScore = match.awayScore.current ?? 0;
  const statusLine = getStatusLineText(match);
  const statusLineClass = [statusLineBase];
  if (statusLine === 'LIVE') statusLineClass.push(statusLive);
  else if (statusLine === 'ENDED') statusLineClass.push(statusEnded);
  else if (statusLine === 'CANCELLED') statusLineClass.push(statusCancelled);
  else statusLineClass.push(statusPrematch);

  const statusLineContent =
    statusLine === null ? formatPrematchDateTime(match.timestamp) : statusLine;

  return (
    <Card>
      <Country>{match.country}</Country>
      <Competition>{match.competition}</Competition>
      <span className={statusLineClass.join(' ')}>{statusLineContent}</span>
      <Score>{homeScore} - {awayScore}</Score>
      <TeamsRow>
        <TeamName data-align="left">{match.homeTeam.name}</TeamName>
        <StatusCircle match={match} />
        <TeamName data-align="right">{match.awayTeam.name}</TeamName>
      </TeamsRow>
    </Card>
  );
}

export const MatchCard = memo(MatchCardComponent);
