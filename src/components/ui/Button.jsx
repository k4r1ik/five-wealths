import { Link } from 'react-router-dom';

/**
 * One button, three shapes. Renders an <a> when `to` is passed so navigation
 * stays keyboard- and middle-click-friendly.
 */
export function Button({ variant = 'solid', size = 'md', to, className = '', ...props }) {
  const classes = [
    'btn',
    variant === 'ghost' ? 'btn--ghost' : '',
    size === 'sm' ? 'btn--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
