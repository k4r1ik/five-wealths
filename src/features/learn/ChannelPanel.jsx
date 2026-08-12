import { Card } from '@/components/ui/Card.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { band } from '@/lib/scoring.js';
import { EXERCISE_BY_SLUG } from '@/data/exercises.js';
import { MAX_PER_CHANNEL } from '@/data/questions.js';

export function ChannelPanel({ pillar, score }) {
  return (
    <article>
      <header style={{ borderTop: `3px solid ${pillar.color}`, paddingTop: 20 }}>
        <div className="row row-wrap spread" style={{ alignItems: 'baseline', gap: 10 }}>
          <h2 className="section" style={{ margin: 0 }}>
            {pillar.name} wealth
          </h2>
          {score != null && (
            <span className="mono" style={{ fontSize: 12, letterSpacing: '0.08em', color: pillar.color }}>
              {score}/{MAX_PER_CHANNEL} · {band(score).label.toUpperCase()}
            </span>
          )}
        </div>

        <p className="lede" style={{ marginTop: 12 }}>
          {pillar.definition}
        </p>

        <p
          className="display"
          style={{
            fontSize: 'clamp(18px, 3vw, 24px)',
            lineHeight: 1.3,
            fontWeight: 600,
            color: pillar.color,
            margin: '22px 0 0',
            maxWidth: '22ch',
          }}
        >
          {pillar.bigQuestion}
        </p>
      </header>

      <section style={{ marginTop: 34 }}>
        <Eyebrow>Built on three</Eyebrow>
        <div className="grid-2" style={{ marginTop: 12 }}>
          {pillar.threePillars.map(([title, body]) => (
            <Card key={title}>
              <h3 className="card-title" style={{ color: pillar.color }}>
                {title}
              </h3>
              <p className="body" style={{ margin: 0 }}>
                {body}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 34 }}>
        <Eyebrow>Ideas worth stealing</Eyebrow>
        {pillar.concepts.map((concept) => (
          <div key={concept.title} style={{ borderBottom: '1px solid var(--rule)', padding: '18px 0' }}>
            <h3 className="card-title">{concept.title}</h3>
            <p className="body" style={{ margin: 0, maxWidth: '68ch' }}>
              {concept.body}
            </p>
          </div>
        ))}
      </section>

      <Card sunk style={{ marginTop: 28 }}>
        <Eyebrow style={{ marginBottom: 8 }}>What the evidence actually says</Eyebrow>
        <p className="body" style={{ margin: 0, maxWidth: '70ch' }}>
          {pillar.evidence}
        </p>
      </Card>

      <div className="row row-wrap" style={{ marginTop: 20 }}>
        <span className="mono" style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--ink-2)' }}>
          EXERCISES →
        </span>
        {pillar.exercises.map((slug) => (
          <Button key={slug} variant="ghost" size="sm" to={`/practice/${slug}`}>
            {EXERCISE_BY_SLUG[slug].name}
          </Button>
        ))}
      </div>
    </article>
  );
}
