import React, { useEffect, useRef, useState } from 'react';

interface Props { value: number; suffix?: string; duration?: number }

/**
 * Counts up to `value` when the number scrolls into view. The page HTML holds the final number, so it is
 * correct without JavaScript, for search engines and for screen readers; reduced-motion settings skip the count.
 */
const CountUp: React.FC<Props> = ({ value, suffix = '', duration = 1600 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setShown(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      run();
    }, { threshold: 0.6 });
    setShown(0);
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true" className="tabular-nums">{shown}{suffix}</span>
      <span className="sr-only">{value}{suffix}</span>
    </span>
  );
};

export default CountUp;
