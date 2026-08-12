import { Suspense } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { EXERCISE_COMPONENTS } from './exerciseRegistry.js';
import { Chip } from '@/components/ui/Chip.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { EXERCISES, EXERCISE_BY_SLUG } from '@/data/exercises.js';
import { PILLAR_BY_ID } from '@/data/pillars.js';
import { useStore } from '@/store/useStore.js';

export default function PracticePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { status } = useStore();

  if (!slug) return <Navigate to="/practice/moments" replace />;

  const meta = EXERCISE_BY_SLUG[slug];
  const Exercise = EXERCISE_COMPONENTS[slug];
  if (!meta || !Exercise) return <Navigate to="/practice/moments" replace />;

  const pillar = PILLAR_BY_ID[meta.pillar];

  return (
    <div className="wrap page">
      <Eyebrow>Exercises</Eyebrow>
      <h2 className="section" style={{ marginTop: 8 }}>
        The framework only works as a verb
      </h2>
      <p className="small">
        {status === 'ephemeral'
          ? 'Browser storage is blocked, so entries will not survive a reload.'
          : 'Everything you enter is saved to this browser and will be waiting next time.'}
      </p>

      <div className="chip-row" style={{ marginTop: 20 }}>
        {EXERCISES.map((exercise) => (
          <Chip
            key={exercise.slug}
            active={slug === exercise.slug}
            color={PILLAR_BY_ID[exercise.pillar].color}
            onClick={() => navigate(`/practice/${exercise.slug}`)}
          >
            {exercise.name}
          </Chip>
        ))}
      </div>

      <div style={{ borderTop: `3px solid ${pillar.color}`, paddingTop: 24 }}>
        <Suspense fallback={<p className="small">Loading…</p>}>
          <Exercise />
        </Suspense>
      </div>
    </div>
  );
}
