export function Card({ sunk = false, accent, number, className = '', style, children, ...rest }) {
  return (
    <div
      className={['card', sunk ? 'card--sunk' : '', className].filter(Boolean).join(' ')}
      style={{ ...(accent ? { borderLeft: `3px solid ${accent}` } : null), ...style }}
      {...rest}
    >
      {number != null && <span className="card__num">{String(number).padStart(2, '0')}</span>}
      {children}
    </div>
  );
}
