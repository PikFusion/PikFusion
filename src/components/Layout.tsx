import React, { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { revealNew } from '../lib/reveal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  // Pages load lazily, so watch the main area and set up the reveal for whatever arrives.
  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    let frame = 0;
    const run = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(revealNew); };
    run();
    const watcher = new MutationObserver(run);
    watcher.observe(main, { childList: true, subtree: true });
    return () => { watcher.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div id="top">
      <a href="#main" className="fixed left-4 top-0 z-[60] -translate-y-full rounded bg-navy px-5 py-3 font-semibold text-white focus:translate-y-4">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
