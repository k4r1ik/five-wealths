import styles from './Console.module.css';
import { Channel } from './Channel.jsx';
import { PILLARS } from '@/data/pillars.js';

export function Console({ scores, seasons = {}, lit, onSeasonChange }) {
  return (
    <div className={styles.console}>
      {PILLARS.map((pillar) => (
        <Channel
          key={pillar.id}
          pillar={pillar}
          score={scores[pillar.id] ?? 0}
          lit={lit}
          season={seasons[pillar.id] ?? 'maintain'}
          onSeasonChange={lit ? onSeasonChange : null}
        />
      ))}
    </div>
  );
}
