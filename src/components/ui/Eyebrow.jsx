export function Eyebrow({ children, color, style, ...rest }) {
  return (
    <div className="eyebrow" style={{ ...(color ? { color } : null), ...style }} {...rest}>
      {children}
    </div>
  );
}
