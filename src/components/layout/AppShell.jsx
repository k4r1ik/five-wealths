import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { NavBar } from './NavBar.jsx';
import { Footer } from './Footer.jsx';

export function AppShell() {
  const { pathname } = useLocation();

  // Route changes should behave like page loads.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
