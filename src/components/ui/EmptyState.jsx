/** Empty screens are an invitation to act, not an apology. */
export function EmptyState({ children }) {
  return (
    <p className="small" style={{ padding: '18px 0' }}>
      {children}
    </p>
  );
}
