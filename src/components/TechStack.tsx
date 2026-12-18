import React from 'react';
import { Link } from 'react-router-dom';
import { technologies } from '../data/tech';

/** Grid of technologies, shown in one muted tone and in each brand's own colour on hover. */
const TechStack: React.FC<{ tone?: 'white' | 'mist' }> = ({ tone = 'white' }) => (
  <section className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} py-section`}>
    <div className="wrap">
      <div data-reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <h2 className="text-h2 lg:col-span-6">Technologies we build with</h2>
        <p className="text-lead text-slate lg:col-span-5 lg:col-start-8">
          Proven frameworks and platforms for the web, mobile, cloud and AI, chosen to suit each project rather than forcing one
          stack onto every problem.
        </p>
      </div>
      <ul data-reveal className="mt-12 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-4">
        {technologies.map((tech) => {
          const dark = ['#000000', '#191919', '#0C2451'].includes(tech.hex);
          return (
            <li
              key={tech.name}
              style={{ '--brand': dark ? '#0E1B33' : tech.hex } as React.CSSProperties}
              className="group flex h-24 items-center justify-center gap-3 border-b border-r border-line px-3 text-[#3D4A63] transition-colors duration-200 hover:bg-mist sm:h-28 lg:h-32"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 fill-current transition-colors duration-200 group-hover:text-[var(--brand)] lg:h-8 lg:w-8">
                <path d={tech.d} />
              </svg>
              <span className="text-[0.975rem] font-semibold tracking-[-0.01em] text-ink lg:text-[1.075rem]">{tech.name}</span>
            </li>
          );
        })}
        <li className="flex h-24 items-center justify-center border-b border-r border-line px-3 sm:h-28 lg:h-32">
          <Link to="/services/it-services" className="link text-center">And many more</Link>
        </li>
      </ul>
    </div>
  </section>
);

export default TechStack;
