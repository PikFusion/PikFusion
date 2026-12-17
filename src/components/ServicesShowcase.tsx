import React from 'react';
import { Link } from 'react-router-dom';
import Picture from './ui/Picture';
import { itServices, primaryServices } from '../data/site';

const art: Record<string, { image: string; alt: string }> = {
  '/services/it-services': { image: 'it', alt: 'Stacked navy, white and purple slabs' },
  '/services/medical-coding': { image: 'coding', alt: 'White tabbed index cards with one purple card raised' },
  '/services/outsourcing': { image: 'outsourcing', alt: 'Navy and purple blocks joining a grid of white blocks' },
  '/services/healthcare-bpo': { image: 'healthcare', alt: 'Interlocking white cross-shaped tiles around a raised purple cross' },
  '/services/ai-ml': { image: 'ai', alt: 'A field of navy columns rising to a purple peak' },
};

const spans: Record<string, { col: string; ratio: string; sizes: string }> = {
  '/services/medical-coding': { col: 'lg:col-span-7', ratio: 'aspect-[4/3] lg:aspect-[16/10]', sizes: '(min-width: 1024px) 55vw, 92vw' },
  '/services/outsourcing': { col: 'lg:col-span-5 lg:pt-32', ratio: 'aspect-[4/3] lg:aspect-[5/4]', sizes: '(min-width: 1024px) 38vw, 92vw' },
  '/services/healthcare-bpo': { col: 'lg:col-span-5', ratio: 'aspect-[4/3] lg:aspect-[5/4]', sizes: '(min-width: 1024px) 38vw, 92vw' },
  '/services/ai-ml': { col: 'lg:col-span-7 lg:pt-32', ratio: 'aspect-[4/3] lg:aspect-[16/10]', sizes: '(min-width: 1024px) 55vw, 92vw' },
};

/** Five service categories. Used on the homepage and the services overview. */
const ServicesShowcase: React.FC<{ heading?: string; text?: string }> = ({ heading, text }) => {
  const [it, ...rest] = primaryServices;
  const Title = heading ? 'h3' : 'h2';
  return (
    <section className="bg-white py-section">
      <div className="wrap">
        {heading && (
          <div className="mb-16 grid gap-6 lg:mb-24 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 lg:col-span-7">{heading}</h2>
            {text && <p className="text-lead text-slate lg:col-span-5 lg:pl-10">{text}</p>}
          </div>
        )}

        <article className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
          <Link to={it.path} tabIndex={-1} aria-hidden="true" className="group block lg:col-span-7 bleed-l">
            <div className="zoom slant wipe overflow-hidden">
              <Picture name="it" alt="" sizes="(min-width: 1024px) 58vw, 92vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Link>
          <div className="lg:col-span-5">
            <Title className="text-h2">{it.name}</Title>
            <p className="mt-5 max-w-lg text-lead text-slate">{it.blurb}</p>
            <ul className="mt-8 border-t border-line">
              {itServices.map((s) => (
                <li key={s.path} className="border-b border-line">
                  <Link to={s.path} className="block py-3 font-semibold transition-colors hover:text-orchid-deep">
                    {s.name}
                    <span className="block text-sm font-normal text-slate">{s.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={it.path} className="link mt-8 inline-block py-1">Explore IT Services</Link>
          </div>
        </article>

        <div className="mt-20 grid gap-x-16 gap-y-20 lg:mt-32 lg:grid-cols-12">
          {rest.map((s) => {
            const span = spans[s.path];
            return (
              <article key={s.path} className={`group relative ${span.col}`}>
                <div className="zoom slant wipe overflow-hidden">
                  <Picture name={art[s.path].image} alt={art[s.path].alt} sizes={span.sizes} className={`${span.ratio} w-full object-cover`} />
                </div>
                <Title className="mt-7 text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em]">{s.name}</Title>
                <p className="mt-3 max-w-lg text-slate">{s.blurb}</p>
                <Link to={s.path} className="link mt-5 inline-block py-1 after:absolute after:inset-0 after:content-['']">Explore {s.name}</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
