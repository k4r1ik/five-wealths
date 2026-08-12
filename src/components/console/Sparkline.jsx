import { MAX_TOTAL } from '@/data/questions.js';
import { formatDate } from '@/lib/date.js';

const VIEW_W = 100;
const VIEW_H = 32;
const PAD = 2;

/** Score history. Hand-drawn SVG — no chart library for one line. */
export function Sparkline({ history, limit = 12 }) {
  const points = history.slice(-limit);
  if (points.length < 2) return null;

  const coords = points.map((entry, i) => [
    (i / (points.length - 1)) * VIEW_W,
    VIEW_H - PAD - (entry.total / MAX_TOTAL) * (VIEW_H - PAD * 2),
  ]);

  const path = coords
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

  const first = points[0];
  const last = points[points.length - 1];
  const delta = last.total - first.total;

  return (
    <div className="card" style={{ marginTop: 18 }}>
      <h3 className="card-title">Your score over time</h3>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        style={{ width: '100%', height: 70 }}
        role="img"
        aria-label={`Total score moved from ${first.total} to ${last.total} out of ${MAX_TOTAL}`}
      >
        <path
          d={path}
          fill="none"
          stroke="var(--ink)"
          strokeWidth="0.7"
          vectorEffect="non-scaling-stroke"
        />
        {coords.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="0.9" fill="var(--ink)" />
        ))}
      </svg>
      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.06em', color: 'var(--ink-2)' }}>
        {formatDate(first.date)} → {formatDate(last.date)} · {first.total} → {last.total} (
        {delta >= 0 ? '+' : ''}
        {delta})
      </div>
    </div>
  );
}
