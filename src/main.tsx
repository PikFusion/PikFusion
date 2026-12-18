import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { loaders } from './App';
import './index.css';

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const pageLoader: Record<string, () => Promise<unknown>> = {
  '/': loaders.home,
  '/about': loaders.about,
  '/services': loaders.services,
  '/industries': loaders.industries,
  '/contact': loaders.contact,
  '/privacy-policy': loaders.privacy,
  '/terms-and-conditions': loaders.terms,
};
const load = pageLoader[path] ?? (path.startsWith('/services/') ? loaders.service : loaders.notFound);

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const root = document.getElementById('root')!;
if (root.firstElementChild) {
  // Pre-rendered page: the HTML is already visible, so fetch its code and then make it interactive.
  load().finally(() => ReactDOM.hydrateRoot(root, app));
} else {
  ReactDOM.createRoot(root).render(app);
}
