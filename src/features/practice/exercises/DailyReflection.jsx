import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { TextArea } from '@/components/ui/Field.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { useStore } from '@/store/useStore.js';
import { today, formatDate } from '@/lib/date.js';

const FIELDS = [
  { key: 'win', label: 'One win', glyph: '↑' },
  { key: 'tension', label: 'One point of tension', glyph: '↯' },
  { key: 'grateful', label: "One thing you're grateful for", glyph: '◇' },
];

const HISTORY_LIMIT = 14;

export default function DailyReflection() {
  const { state, dispatch } = useStore();
  const date = today();

  const current = state.reflections.find((r) => r.date === date) ?? {
    win: '',
    tension: '',
    grateful: '',
  };
  const past = state.reflections.filter((r) => r.date !== date).slice(0, HISTORY_LIMIT);

  const set = (field, value) => dispatch({ type: 'UPSERT_REFLECTION', field, value });

  return (
    <div>
      <ExerciseIntro title="Daily reflection">
        Five minutes, three lines. One win, one point of tension, one thing you are grateful for. The
        tension line is the one that does the work — writing it down is usually enough to stop it
        running in the background all evening.
      </ExerciseIntro>

      <Card>
        <div
          className="mono"
          style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--ink-2)', marginBottom: 14 }}
        >
          {formatDate(date).toUpperCase()}
        </div>
        {FIELDS.map((field) => (
          <div key={field.key} style={{ marginBottom: 12 }}>
            <Eyebrow style={{ marginBottom: 5 }}>{field.label}</Eyebrow>
            <TextArea
              label={field.label}
              style={{ minHeight: 48 }}
              value={current[field.key] ?? ''}
              onChange={(e) => set(field.key, e.target.value)}
            />
          </div>
        ))}
      </Card>

      {past.length > 0 && (
        <section style={{ marginTop: 26 }}>
          <Eyebrow style={{ marginBottom: 10 }}>Earlier</Eyebrow>
          {past.map((entry) => (
            <article
              key={entry.date}
              style={{ borderBottom: '1px solid var(--rule)', padding: '14px 0' }}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-2)', marginBottom: 6 }}>
                {formatDate(entry.date)}
              </div>
              {FIELDS.map(
                (field) =>
                  entry[field.key] && (
                    <p key={field.key} className="body" style={{ margin: '0 0 4px' }}>
                      {field.glyph} {entry[field.key]}
                    </p>
                  )
              )}
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
