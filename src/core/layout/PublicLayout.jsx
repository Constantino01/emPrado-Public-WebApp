import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopNav from '../ui/TopNav';
import Footer from '../ui/Footer';

export default function PublicLayout() {
  const { pathname, search, hash, key, state } = useLocation();
  const prevLocationRef = useRef({ pathname, search, hash });

  useEffect(() => {
    const prev = prevLocationRef.current;
    prevLocationRef.current = { pathname, search, hash };

    // 1. Respect explicit opt-out (e.g., in-page filter tabs changing query params)
    if (state?.preserveScroll) {
      return;
    }

    let timeoutId;

    // 2. Hash navigation: retry briefly until the target section mounts, then scroll smoothly
    if (hash) {
      const targetId = hash.slice(1);
      let attempts = 0;
      const maxAttempts = 10;

      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        if (attempts < maxAttempts) {
          attempts += 1;
          timeoutId = setTimeout(scrollToTarget, 50);
        }
      };

      scrollToTarget();
      return () => clearTimeout(timeoutId);
    }

    // 3. Avoid jumping to top if only query params changed on the same route (without coming from a hash)
    if (pathname === prev.pathname && search !== prev.search && !prev.hash) {
      return;
    }

    // 4. Route change -> jump to top; clicking logo/home on the same route -> smooth scroll to top
    window.scrollTo({
      top: 0,
      behavior: pathname === prev.pathname ? 'smooth' : 'instant',
    });
  }, [pathname, search, hash, key, state]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <TopNav />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}