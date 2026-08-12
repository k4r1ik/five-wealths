import { useStore } from '@/store/useStore.js';

export function Footer() {
  const { reset } = useStore();

  const handleReset = () => {
    const ok = window.confirm(
      'Clear every answer, exercise and note stored on this device? This cannot be undone.'
    );
    if (ok) reset();
  };

  return (
    <footer style={{ borderTop: '1px solid var(--rule)', padding: '26px 0 46px' }}>
      <div className="wrap">
        <p className="small" style={{ margin: 0, maxWidth: '70ch' }}>
          An independent study tool built around the five-wealth framework from Sahil Bloom&rsquo;s{' '}
          <em>The 5 Types of Wealth</em> (2025). All statements, prompts and commentary here are
          original to this app — no text from the book is reproduced. For the full argument, read the
          book. For anything medical, financial or legal, talk to someone qualified.
        </p>
        <p className="small" style={{ marginTop: 14, marginBottom: 0 }}>
          Everything you enter stays in this browser. Nothing is sent anywhere.{' '}
          <button
            type="button"
            className="mono"
            onClick={handleReset}
            style={{
              background: 'none',
              border: 0,
              padding: 0,
              color: 'var(--ink-2)',
              fontSize: 11,
              textDecoration: 'underline',
              letterSpacing: '0.05em',
            }}
          >
            Clear my data
          </button>
        </p>
      </div>
    </footer>
  );
}
