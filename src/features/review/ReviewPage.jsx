import { Card } from '@/components/ui/Card.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { TextArea } from '@/components/ui/Field.jsx';
import { useStore } from '@/store/useStore.js';
import { RITUALS } from '@/data/rituals.js';

export default function ReviewPage() {
  const { state, dispatch } = useStore();

  const set = (field, value) => dispatch({ type: 'SET_FIELD', key: 'ritualNotes', field, value });

  return (
    <div className="wrap page">
      <Eyebrow>Review</Eyebrow>
      <h2 className="section" style={{ marginTop: 8 }}>
        The part everyone skips
      </h2>
      <p className="lede" style={{ marginTop: 12 }}>
        A framework you set up once and never revisit is a mood, not a system. These three reviews
        are the difference. The quarterly one is load-bearing — four questions, forty-five minutes,
        somewhere you are not reachable.
      </p>

      {RITUALS.map((ritual) => (
        <section key={ritual.id} style={{ marginTop: 34 }}>
          <Eyebrow>
            {ritual.title} — {ritual.duration}
          </Eyebrow>
          <div style={{ borderTop: '1px solid var(--rule)', marginTop: 10 }}>
            {ritual.questions.map((question, i) => {
              const field = `${ritual.id}-${i}`;
              return (
                <div
                  key={question}
                  style={{ padding: '16px 0', borderBottom: '1px solid var(--rule)' }}
                >
                  <p className="prompt" style={{ margin: '0 0 8px' }}>
                    {question}
                  </p>
                  <TextArea
                    label={question}
                    style={{ minHeight: 46 }}
                    value={state.ritualNotes[field] ?? ''}
                    onChange={(e) => set(field, e.target.value)}
                    placeholder="—"
                  />
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <Card sunk style={{ marginTop: 34 }}>
        <h3 className="card-title">A note on seasons</h3>
        <p className="body" style={{ margin: 0 }}>
          If your console has two channels near the floor and you have a newborn, a deadline, or a
          family member who needs you, that is not a failing grade. Set those channels to hold, pick
          one to grow, and check that the held ones are not still falling. Maintenance is a
          legitimate setting. Neglect is the thing to watch for, and the difference between them is
          whether you chose it.
        </p>
      </Card>
    </div>
  );
}
