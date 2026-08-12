export function Chip({ active = false, color, children, ...props }) {
  return (
    <button
      type="button"
      className="chip"
      data-active={active}
      aria-pressed={active}
      style={active && color ? { background: color, borderColor: color, color: 'var(--paper)' } : undefined}
      {...props}
    >
      {children}
    </button>
  );
}
