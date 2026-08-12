import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Likert.module.css';
import { Likert } from './Likert.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { useStore } from '@/store/useStore.js';
import { useScores } from '@/store/useScores.js';
import { QUESTIONS } from '@/data/questions.js';
import { PILLAR_BY_ID } from '@/data/pillars.js';

const ADVANCE_DELAY_MS = 130;

export default function AssessmentPage() {
  const { state, dispatch } = useStore();
  const { channels, total, complete, answered } = useScores();
  const navigate = useNavigate();

  // Resume where they left off rather than restarting at one.
  const firstUnanswered = useMemo(() => {
    const idx = QUESTIONS.findIndex((q) => state.answers[q.id] === undefined);
    return idx === -1 ? 0 : idx;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [index, setIndex] = useState(firstUnanswered);
  const question = QUESTIONS[index];
  const pillar = PILLAR_BY_ID[question.pillar];

  const select = (value) => {
    dispatch({ type: 'SET_ANSWER', id: question.id, value });
    if (index < QUESTIONS.length - 1) {
      setTimeout(() => setIndex((i) => Math.min(i + 1, QUESTIONS.length - 1)), ADVANCE_DELAY_MS);
    }
  };

  const finish = () => {
    dispatch({ type: 'RECORD_RESULT', total, channels });
    navigate('/');
  };

  return (
    <div className="wrap page page--narrow">
      <div className="row spread">
        <Eyebrow color={pillar.color}>{pillar.name} channel</Eyebrow>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>
          {String(index + 1).padStart(2, '0')} / {QUESTIONS.length}
        </span>
      </div>

      <div className={styles.progress}>
        <span
          className={styles.progressFill}
          style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <p className={styles.statement}>{question.text}</p>

      <Likert value={state.answers[question.id]} onSelect={select} />

      <div className="row spread" style={{ marginTop: 26 }}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          Back
        </Button>

        {complete ? (
          <Button onClick={finish}>See the console</Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIndex((i) => Math.min(QUESTIONS.length - 1, i + 1))}
            disabled={index === QUESTIONS.length - 1}
          >
            Skip
          </Button>
        )}
      </div>

      <p className="small" style={{ marginTop: 34 }}>
        Answer for how things are, not how they were during a good week. The number is only useful if
        it is honest — and it never leaves this browser.
      </p>
    </div>
  );
}
