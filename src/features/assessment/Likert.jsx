import styles from './Likert.module.css';
import { SCALE } from '@/data/questions.js';

export function Likert({ value, onSelect }) {
  return (
    <div className={styles.scale} role="radiogroup" aria-label="How true is this for you?">
      {SCALE.map((step) => (
        <button
          key={step.value}
          type="button"
          role="radio"
          aria-checked={value === step.value}
          className={styles.option}
          data-selected={value === step.value}
          onClick={() => onSelect(step.value)}
        >
          <span className={styles.value}>{step.value}</span>
          <span className={styles.label}>{step.label}</span>
        </button>
      ))}
    </div>
  );
}
