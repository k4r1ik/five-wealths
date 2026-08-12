import { Console } from '@/components/console/Console.jsx';
import { Sparkline } from '@/components/console/Sparkline.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { useStore } from '@/store/useStore.js';
import { useScores } from '@/store/useScores.js';
import { band, weakestChannel } from '@/lib/scoring.js';
import { FOUNDATIONS } from '@/data/foundations.js';
import { MAX_TOTAL } from '@/data/questions.js';

export default function ConsolePage() {
  const { state, dispatch } = useStore();
  const { channels, total, complete } = useScores();

  const setSeason = (id, season) => dispatch({ type: 'SET_SEASON', id, season });
  const weakest = complete ? weakestChannel(channels) : null;

  return (
    <div className="wrap page">
      <Eyebrow>A working tool for the five-wealth framework</Eyebrow>
      <h1 className="hero">
        One life,
        <br />
        five channels
      </h1>

      <p className="lede" style={{ marginTop: 22 }}>
        Money is easy to count, so it quietly becomes the only thing anyone counts. Sahil
        Bloom&rsquo;s argument is that this is a measurement error with a very long tail: you can win
        on the one score you are tracking and lose on the four you are not.
      </p>
      <p className="lede" style={{ marginTop: 14 }}>
        This console gives you the other four meters. Nothing here is meant to sit at maximum — that
        is not how a life works. The point is to know where each channel actually sits, and to
        choose, this season, which ones you are growing and which you are holding steady.
      </p>

      <section style={{ marginTop: 34 }} aria-label="Your console">
        <Console
          scores={channels}
          seasons={state.seasons}
          lit={complete}
          onSeasonChange={setSeason}
        />
        <div className="row row-wrap spread" style={{ marginTop: 14, gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.08em', color: 'var(--ink-2)' }}>
            {complete
              ? `TOTAL ${total} / ${MAX_TOTAL} · TAP GROW OR HOLD TO SET THE SEASON`
              : 'CONSOLE UNLIT · 25 STATEMENTS, ABOUT FIVE MINUTES'}
          </span>
          <Button to="/assess">
            {complete ? 'Retake the assessment' : 'Light up the console'}
          </Button>
        </div>
      </section>

      {weakest && (
        <Card accent={weakest.color} style={{ marginTop: 26 }}>
          <h3 className="card-title">
            Lowest channel: {weakest.name} — {band(channels[weakest.id]).label.toLowerCase()}
          </h3>
          <p className="body" style={{ margin: 0 }}>
            {band(channels[weakest.id]).note} Its question to sit with:{' '}
            <em>{weakest.bigQuestion}</em>
          </p>
          <div className="row" style={{ marginTop: 14 }}>
            <Button variant="ghost" size="sm" to={`/learn/${weakest.id}`}>
              Read the channel
            </Button>
            <Button variant="ghost" size="sm" to="/practice">
              Run an exercise
            </Button>
          </div>
        </Card>
      )}

      <Sparkline history={state.history} />

      <hr className="rule" />

      <section aria-labelledby="foundations">
        <h2 className="section" id="foundations">
          The five ideas underneath it
        </h2>
        <p className="small" style={{ marginTop: 0 }}>
          These sit above the individual channels. They are what makes the framework a system rather
          than a list.
        </p>
        <div className="grid-2" style={{ marginTop: 18 }}>
          {FOUNDATIONS.map((item, i) => (
            <Card key={item.title} number={i + 1}>
              <h3 className="card-title" style={{ paddingRight: 34 }}>
                {item.title}
              </h3>
              <p className="body" style={{ margin: 0 }}>
                {item.body}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
