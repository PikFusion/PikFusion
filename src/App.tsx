import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { itServices, primaryServices } from './data/site';

/** Each page is its own chunk. `loaders` lets the entry file fetch the current page before hydrating. */
export const loaders = {
  home: () => import('./pages/Home'),
  about: () => import('./pages/About'),
  services: () => import('./pages/Services'),
  service: () => import('./pages/ServiceDetail'),
  portfolio: () => import('./pages/Portfolio'),
  contact: () => import('./pages/Contact'),
  privacy: () => import('./pages/PrivacyPolicy'),
  terms: () => import('./pages/TermsOfService'),
  notFound: () => import('./pages/NotFound'),
};

const Home = lazy(loaders.home);
const About = lazy(loaders.about);
const Services = lazy(loaders.services);
const ServiceDetail = lazy(loaders.service);
const Portfolio = lazy(loaders.portfolio);
const Contact = lazy(loaders.contact);
const PrivacyPolicy = lazy(loaders.privacy);
const TermsOfService = lazy(loaders.terms);
const NotFound = lazy(loaders.notFound);

const servicePaths = [...primaryServices, ...itServices].map((s) => s.path);

/** Keeps the document head, scroll position and focus right when moving between pages in the browser. */
const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.getElementById('main')?.focus({ preventScroll: true });
    import('./data/head').then(({ applyHead }) => applyHead(pathname));
  }, [pathname, hash]);
  return null;
};

const App: React.FC = () => (
  <Layout>
    <RouteEffects />
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        {servicePaths.map((path) => <Route key={path} path={path} element={<ServiceDetail />} />)}
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsOfService />} />
        {/* Mirrors the permanent redirects in vercel.json for in-browser navigation. */}
        <Route path="/knowledge-base/ecommerce" element={<Navigate replace to="/services/it-services/web-development" />} />
        <Route path="/knowledge-base/restaurant" element={<Navigate replace to="/services/it-services/custom-software-development" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </Layout>
);

export default App;
