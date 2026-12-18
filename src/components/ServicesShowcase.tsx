import React from 'react';
import { Link } from 'react-router-dom';
import { primaryServices } from '../data/site';
import { serviceIcons } from './ui/serviceIcons';

/** The five service areas as a plain list: icon, name, one line and a link. */
const ServicesShowcase: React.FC<{ heading?: string; text?: string; tone?: 'white' | 'mist' }> = ({ heading, text, tone = 'white' }) => {
  const Title = heading ? 'h3' : 'h2';
  return (
    <section className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} py-section`}>
      <div className="wrap">
        {heading && (
          <div data-reveal className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 lg:col-span-6">{heading}</h2>
            {text && <p className="text-lead text-slate lg:col-span-5 lg:col-start-8">{text}</p>}
          </div>
        )}
        <ul className="border-t border-ink/15">
          {primaryServices.map((s) => {
            const Icon = serviceIcons[s.path];
            return (
              <li key={s.path} data-reveal className="group relative border-b border-ink/15">
                <div className="grid items-center gap-x-8 gap-y-3 py-7 transition-[padding] duration-200 sm:grid-cols-12 lg:py-8 lg:group-hover:pl-3">
                  <div className="flex items-center gap-4 sm:col-span-5 lg:col-span-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-white text-navy shadow-[0_6px_16px_-10px_rgba(15,37,73,0.35)] transition-colors duration-200 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <Title className="text-[1.3rem] font-semibold leading-tight tracking-[-0.02em]">{s.name}</Title>
                  </div>
                  <p className="text-slate sm:col-span-7 lg:col-span-6">{s.blurb}</p>
                  <Link
                    to={s.path}
                    className="text-[0.95rem] font-semibold text-navy after:absolute after:inset-0 after:content-[''] sm:col-span-12 lg:col-span-2 lg:justify-self-end"
                  >
                    <span className="link">Explore</span>
                    <span className="sr-only"> {s.name}</span>
                    <span aria-hidden="true" className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ServicesShowcase;
