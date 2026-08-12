import { Component } from 'react';

/** Keeps one broken exercise from taking down the whole app. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('[FiveWealths] render error', error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="wrap page">
        <h2 className="section">Something broke on this screen</h2>
        <p className="body">
          Your saved data is untouched. Reload the page, and if it keeps happening, clear the app
          data from the footer link.
        </p>
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}
