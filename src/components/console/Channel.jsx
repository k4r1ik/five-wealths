import styles from './Console.module.css';
import { MAX_PER_CHANNEL } from '@/data/questions.js';

const TICKS = [0, 1, 2, 3, 4];

export function Channel({ pillar, score, lit, season, onSeasonChange }) {
  const percent = lit ? (score / MAX_PER_CHANNEL) * 100 : 0;
  const isGrowth = season === 'growth';

  return (
    <div className={styles.channel}>
      <div className={styles.readout} style={{ color: pillar.color }}>
        {lit ? String(score).padStart(2, '0') : '--'}
      </div>

      <div
        className={styles.track}
        role="meter"
        aria-valuenow={lit ? score : 0}
        aria-valuemin={0}
        aria-valuemax={MAX_PER_CHANNEL}
        aria-label={`${pillar.name} channel`}
      >
        <div className={styles.fill} style={{ height: `${percent}%`, background: pillar.color }} />
        <div className={styles.ticks} aria-hidden="true">
          {TICKS.map((t) => (
            <span
              key={t}
              className={styles.tick}
              style={{ bottom: `${t * 25}%`, width: t % 2 ? '5px' : '9px' }}
            />
          ))}
        </div>
        <div
          className={styles.knob}
          style={{ bottom: `calc(${percent}% - 3px)`, opacity: lit ? 1 : 0.25 }}
          aria-hidden="true"
        />
      </div>

      <div className={styles.channelLabel}>{pillar.name}</div>

      {onSeasonChange && (
        <button
          type="button"
          className={styles.season}
          data-season={isGrowth ? 'growth' : 'maintain'}
          aria-pressed={isGrowth}
          onClick={() => onSeasonChange(pillar.id, isGrowth ? 'maintain' : 'growth')}
          title={`${pillar.name}: ${isGrowth ? 'growing this season' : 'held at maintenance'}`}
        >
          {isGrowth ? 'Grow' : 'Hold'}
        </button>
      )}
    </div>
  );
}
