/**
 * Fades sections in as they scroll into view. Only elements that start below the first screen are hidden,
 * and only once JavaScript is running, so content is never invisible without it and nothing above the fold waits.
 */
let observer: IntersectionObserver | undefined;

export const revealNew = () => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal-in');
        entry.target.classList.remove('reveal-pending');
        observer!.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])').forEach((el) => {
    el.dataset.revealed = '';
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add('reveal-pending');
    observer!.observe(el);
  });
};
