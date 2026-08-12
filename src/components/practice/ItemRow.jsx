export function ItemRow({ children, onRemove, removeLabel = 'Remove' }) {
  return (
    <div className="list-item">
      {children}
      {onRemove && (
        <button type="button" className="icon-btn" onClick={onRemove} aria-label={removeLabel}>
          ×
        </button>
      )}
    </div>
  );
}
