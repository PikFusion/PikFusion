import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div id="top">
    <a href="#main" className="fixed left-4 top-0 z-[60] -translate-y-full bg-white px-5 py-3 font-semibold text-ink focus:translate-y-4">
      Skip to main content
    </a>
    <Header />
    <main id="main" tabIndex={-1} className="outline-none">{children}</main>
    <Footer />
  </div>
);

export default Layout;
