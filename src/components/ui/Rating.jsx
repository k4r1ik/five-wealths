import styles from './Rating.module.css';

/** A five-step rating control. Used by both 2x2 map exercises. */
export function Rating({ label, value, onChange, color, max = 5 }) {
  const steps = Array.from({ length: max }, (_, i) => i + 1);
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>
        {label}: {value}
      </div>
      <div className={styles.steps} role="group" aria-label={label}>
        {steps.map((n) => (
          <button
            key={n}
            type="button"
            className={styles.step}
            data-on={n <= value}
            aria-pressed={n === value}
            style={n <= value ? { background: color, borderColor: color } : undefined}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
