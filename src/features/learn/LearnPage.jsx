import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { ChannelPanel } from './ChannelPanel.jsx';
import { CritiquePanel } from './CritiquePanel.jsx';
import { Chip } from '@/components/ui/Chip.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { PILLARS, PILLAR_BY_ID } from '@/data/pillars.js';
import { useScores } from '@/store/useScores.js';

const CRITIQUE_SLUG = 'critique';

export default function LearnPage() {
  const { channelId } = useParams();
  const navigate = useNavigate();
  const { channels, complete } = useScores();

  if (!channelId) return <Navigate to="/learn/time" replace />;

  const isCritique = channelId === CRITIQUE_SLUG;
  const pillar = PILLAR_BY_ID[channelId];

  if (!isCritique && !pillar) return <Navigate to="/learn/time" replace />;

  return (
    <div className="wrap page">
      <Eyebrow>The channels</Eyebrow>
      <h2 className="section" style={{ marginTop: 8 }}>
        What each one is, and what it is built on
      </h2>

      <div className="chip-row" style={{ marginTop: 20 }}>
        {PILLARS.map((p) => (
          <Chip
            key={p.id}
            active={channelId === p.id}
            color={p.color}
            onClick={() => navigate(`/learn/${p.id}`)}
          >
            {p.name}
            {complete ? ` · ${channels[p.id]}` : ''}
          </Chip>
        ))}
        <Chip active={isCritique} onClick={() => navigate(`/learn/${CRITIQUE_SLUG}`)}>
          Read it critically
        </Chip>
      </div>

      {isCritique ? (
        <CritiquePanel />
      ) : (
        <ChannelPanel pillar={pillar} score={complete ? channels[pillar.id] : null} />
      )}
    </div>
  );
}
