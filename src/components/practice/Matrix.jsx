import styles from './Matrix.module.css';

const CORNER_STYLE = {
  tl: { top: 8, left: 8 },
  tr: { top: 8, right: 8, textAlign: 'right' },
  bl: { bottom: 8, left: 8 },
  br: { bottom: 8, right: 8, textAlign: 'right' },
};

/**
 * A 2x2 plot. Items carry `x` and `y` on a 1-5 scale.
 * Shared by the circle map and the pursuit map — same mechanic, different axes.
 */
export function Matrix({ items, quadrants, xLabel, yLabel, color, max = 5 }) {
  return (
    <div>
      <div className={styles.matrix}>
        <span className={`${styles.axis} ${styles.axisV}`} aria-hidden="true" />
        <span className={`${styles.axis} ${styles.axisH}`} aria-hidden="true" />

        {Object.entries(quadrants).map(([corner, text]) => (
          <span key={corner} className={styles.quadrant} style={CORNER_STYLE[corner]}>
            {text}
          </span>
        ))}

        {items.map((item) => (
          <span
            key={item.id}
            className={styles.dot}
            style={{
              left: `${(item.x / max) * 100}%`,
              bottom: `${(item.y / max) * 100}%`,
              background: color,
            }}
          >
            {item.label}
          </span>
        ))}
      </div>

      <div className={styles.legend}>
        <span>← {xLabel} →</span>
        <span>↑ {yLabel}</span>
      </div>
    </div>
  );
}
