import { headHtml } from './seo';

/** Replaces the managed head tags after in-browser navigation, using the same source as the pre-renderer. */
export const applyHead = (path: string) => {
  const next = document.createElement('template');
  next.innerHTML = headHtml(path);
  document.title = next.content.querySelector('title')?.textContent ?? 'PikFusion';
  document.head
    .querySelectorAll('meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"],link[rel="canonical"],script#ld')
    .forEach((node) => node.remove());
  next.content.querySelector('title')?.remove();
  document.head.append(next.content);
};
