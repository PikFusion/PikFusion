import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { primaryServices } from './data/site';

/** Each page is its own chunk. `loaders` lets the entry file fetch the current page before hydrating. */
export const loaders = {
  home: () => import('./pages/Home'),
  about: () => import('./pages/About'),
  services: () => import('./pages/Services'),
  service: () => import('./pages/ServiceDetail'),
  industries: () => import('./pages/Industries'),
  contact: () => import('./pages/Contact'),
  privacy: () => import('./pages/PrivacyPolicy'),
  terms: () => import('./pages/TermsOfService'),
  notFound: () => import('./pages/NotFound'),
};

const Home = lazy(loaders.home);
const About = lazy(loaders.about);
const Services = lazy(loaders.services);
const ServiceDetail = lazy(loaders.service);
const Industries = lazy(loaders.industries);
const Contact = lazy(loaders.contact);
const PrivacyPolicy = lazy(loaders.privacy);
const TermsOfService = lazy(loaders.terms);
const NotFound = lazy(loaders.notFound);

const servicePaths = primaryServices.map((s) => s.path);

/** The six IT offerings used to have their own pages; they are now sections of the IT Services page. */
export const itRedirects: Record<string, string> = {
  'web-development': 'web-development',
  'mobile-app-development': 'mobile-app-development',
  'seo-services': 'seo-services',
  'digital-marketing': 'digital-marketing',
  'cloud-devops': 'cloud-devops',
  'custom-software-development': 'custom-software-development',
};

/** Keeps the document head, scroll position and focus right when moving between pages in the browser. */
const RouteEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return; // first render, or an in-page anchor: the browser handles it
    previous.current = pathname;
    import('./data/head').then(({ applyHead }) => applyHead(pathname));
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      document.getElementById('main')?.focus({ preventScroll: true });
      return;
    }
    // The page loads lazily, so wait for the anchor to exist before scrolling to it.
    let tries = 0;
    const find = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView({ block: 'start' });
      else if (tries++ < 40) window.setTimeout(find, 50);
    };
    find();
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
        <Route path="/industries" element={<Industries />} />
        <Route path="/portfolio" element={<Navigate replace to="/" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsOfService />} />
        {/* Mirrors the permanent redirects in vercel.json for in-browser navigation. */}
        <Route path="/knowledge-base/ecommerce" element={<Navigate replace to="/services/it-services#web-development" />} />
        <Route path="/knowledge-base/restaurant" element={<Navigate replace to="/services/it-services#custom-software-development" />} />
        {Object.entries(itRedirects).map(([slug, id]) => (
          <Route key={slug} path={`/services/it-services/${slug}`} element={<Navigate replace to={`/services/it-services#${id}`} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </Layout>
);

export default App;
