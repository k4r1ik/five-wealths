import { NavLink, Link } from 'react-router-dom';
import styles from './NavBar.module.css';
import { useStore } from '@/store/useStore.js';

const LINKS = [
  { to: '/', label: 'Console', end: true },
  { to: '/assess', label: 'Assess' },
  { to: '/learn', label: 'Learn' },
  { to: '/practice', label: 'Practice' },
  { to: '/review', label: 'Review' },
];

const STATUS_TEXT = {
  loading: '',
  idle: '',
  saving: 'SAVING…',
  saved: 'SAVED',
  error: 'SAVE FAILED',
  ephemeral: 'NOT SAVED — STORAGE BLOCKED',
};

export function NavBar() {
  const { status } = useStore();

  return (
    <nav className={styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          Five Wealths
        </Link>
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.linkActive}` : styles.link
            }
          >
            {link.label}
          </NavLink>
        ))}
        <span className={styles.status} role="status" aria-live="polite">
          {STATUS_TEXT[status] ?? ''}
        </span>
      </div>
    </nav>
  );
}
