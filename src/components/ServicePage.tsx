import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CallToAction from './CallToAction';
import TechStack from './TechStack';
import PageHeader from './PageHeader';
import Button from './ui/Button';
import Picture from './ui/Picture';
import { getService } from '../data/services';
import type { Offering, Pair, Service } from '../data/types';

const Section: React.FC<{ tone?: 'white' | 'mist'; children: React.ReactNode; className?: string; id?: string }> = ({ tone = 'white', children, className = '', id }) => (
  <section id={id} className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} py-section ${className}`}>
    <div className="wrap">{children}</div>
  </section>
);

const PairGrid: React.FC<{ items: Pair[]; cols?: string }> = ({ items, cols = 'sm:grid-cols-2' }) => (
  <ul className={`grid gap-x-10 gap-y-9 ${cols}`}>
    {items.map(([title, text]) => (
      <li key={title} data-reveal className="border-t border-ink/15 pt-5">
        <h3 className="text-h3">{title}</h3>
        <p className="mt-2 text-slate">{text}</p>
      </li>
    ))}
  </ul>
);

/** Sticky in-page navigation for the six IT offerings, with the section in view marked. */
const OfferingNav: React.FC<{ offerings: Offering[] }> = ({ offerings }) => {
  const [active, setActive] = useState('');
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      setActive(offerings.find((o) => seen.get(o.id))?.id ?? '');
    }, { rootMargin: '-35% 0px -55% 0px' });
    offerings.forEach((o) => { const el = document.getElementById(o.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [offerings]);
  return (
    <nav aria-label="IT services on this page" className="sticky top-header z-30 border-b border-line bg-white/95 backdrop-blur-sm">
      <ul className="wrap flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {offerings.map((o) => (
          <li key={o.id} className="shrink-0">
            <a
              href={`#${o.id}`}
              aria-current={active === o.id ? 'location' : undefined}
              className="block whitespace-nowrap rounded px-3 py-2.5 text-[0.925rem] font-semibold text-slate transition-colors duration-200 hover:bg-mist hover:text-navy aria-[current=location]:bg-mist aria-[current=location]:text-navy"
            >
              {o.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const OfferingSection: React.FC<{ offering: Offering; index: number }> = ({ offering, index }) => {
  const flip = index % 2 === 1;
  return (
    <section id={offering.id} className={`${flip ? 'bg-mist' : 'bg-white'} py-section`} aria-labelledby={`${offering.id}-title`}>
      <div className="wrap grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
        <div data-reveal className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}>
          <div className="photo lg:sticky lg:top-40">
            <Picture set="section" name={offering.image} alt={offering.alt} sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1 lg:col-start-1' : ''}`}>
          <div data-reveal>
            <h2 id={`${offering.id}-title`} className="text-h2">{offering.name}</h2>
            <p className="mt-4 text-lead text-ink">{offering.lead}</p>
            <p className="mt-4 text-slate">{offering.intro}</p>
          </div>
          <div data-reveal className="mt-10">
            <h3 className="font-semibold text-ink">What we deliver</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {offering.capabilities.map(([name, text]) => (
                <li key={name} className="border-t border-line py-4">
                  <p className="font-semibold">{name}</p>
                  <p className="mt-1 text-[0.95rem] text-slate">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="mt-8">
            <h3 className="font-semibold text-ink">Business benefits</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {offering.benefits.map(([name, text]) => (
                <li key={name} className="text-[0.95rem] text-slate"><span className="font-semibold text-ink">{name}.</span> {text}</li>
              ))}
            </ul>
          </div>
          <Button to="/contact" variant="outline" className="mt-10">{offering.cta}</Button>
        </div>
      </div>
    </section>
  );
};

const ServicePage: React.FC<{ service: Service }> = ({ service }) => {
  const offerings = service.offerings;
  return (
    <>
      <PageHeader path={service.path} title={service.h1} lead={service.lead} image={service.image} alt={service.alt}>
        <Button to="/contact">{service.cta.button}</Button>
        {offerings && <Button to={`#${offerings[0].id}`} variant="outline">See all six services</Button>}
      </PageHeader>

      <Section>
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
          <h2 data-reveal className="text-h2 lg:col-span-5">{service.overview.h}</h2>
          <div data-reveal className="space-y-5 text-lead text-slate lg:col-span-7">
            {service.overview.p.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </Section>

      {offerings ? (
        <>
          <OfferingNav offerings={offerings} />
          {offerings.map((o, i) => <OfferingSection key={o.id} offering={o} index={i} />)}
          <div className="border-t border-line"><TechStack tone={offerings.length % 2 ? 'mist' : 'white'} /></div>
        </>
      ) : (
        <Section tone="mist">
          <h2 data-reveal className="max-w-3xl text-h2">{service.capabilities.h}</h2>
          <div className="mt-12"><PairGrid items={service.capabilities.items} cols="sm:grid-cols-2 lg:grid-cols-3" /></div>
        </Section>
      )}

      <Section tone={offerings ? 'white' : 'white'}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 data-reveal className="text-h2 lg:col-span-4">{service.challenges.h}</h2>
          <dl className="lg:col-span-8">
            {service.challenges.items.map(([problem, response]) => (
              <div key={problem} data-reveal className="grid gap-x-10 gap-y-2 border-t border-ink/15 py-6 md:grid-cols-2">
                <dt className="text-h3">{problem}</dt>
                <dd className="text-slate">{response}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {service.compare && (
        <Section tone="mist">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
            <h2 data-reveal className="text-h2 lg:col-span-5">{service.compare.h}</h2>
            <p data-reveal className="text-lead text-slate lg:col-span-7">{service.compare.intro}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {service.compare.columns.map((column) => (
              <div key={column.name} data-reveal className="rounded border border-line bg-white p-8">
                <h3 className="text-h3">{column.name}</h3>
                <ul className="mt-4 space-y-2.5 text-slate">
                  {column.items.map((line) => (
                    <li key={line} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />{line}</li>
                  ))}
                </ul>
                {column.path && <Link to={column.path} className="link mt-6 inline-block">Explore {getService(column.path)?.name}</Link>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {!offerings && (
        <Section>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <h2 data-reveal className="text-h2 lg:col-span-4">{service.benefits.h}</h2>
            <div className="lg:col-span-8"><PairGrid items={service.benefits.items} /></div>
          </div>
        </Section>
      )}

      <Section tone="mist">
        <h2 data-reveal className="max-w-3xl text-h2">{service.steps.h}</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {service.steps.items.map(([title, text], i) => (
            <li key={title} data-reveal className="border-t-2 border-navy pt-5">
              <span className="text-sm font-semibold text-navy">Step {i + 1}</span>
              <h3 className="mt-2 text-h3">{title}</h3>
              <p className="mt-2 text-slate">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 data-reveal className="text-h2">{service.uses.h}</h2>
            <div className="mt-10"><PairGrid items={service.uses.items} /></div>
          </div>
          <aside data-reveal className="self-start rounded border border-line bg-mist p-8 lg:col-span-5 lg:p-10">
            <h2 className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">{service.why.h}</h2>
            <div className="mt-4 space-y-4 text-slate">{service.why.p.map((p) => <p key={p}>{p}</p>)}</div>
            <Link to="/about" className="link mt-6 inline-block">About PikFusion</Link>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 data-reveal className="text-h2 lg:col-span-4">Frequently asked questions</h2>
          <div data-reveal className="border-t border-ink/15 lg:col-span-8">
            {service.faqs.map(([question, answer], i) => (
              <details key={question} open={i === 0} className="group border-b border-ink/15">
                <summary className="flex items-start justify-between gap-6 py-5">
                  <h3 className="text-h3">{question}</h3>
                  <span aria-hidden="true" className="relative mt-1.5 h-4 w-4 shrink-0 before:absolute before:inset-x-0 before:top-[7px] before:h-0.5 before:bg-navy after:absolute after:inset-y-0 after:left-[7px] after:w-0.5 after:bg-navy after:transition-transform after:duration-200 group-open:after:scale-y-0" />
                </summary>
                <p className="max-w-2xl pb-6 text-slate">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <h2 data-reveal className="text-h2">Related services</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {service.related.map((path) => {
            const related = getService(path)!;
            return (
              <li key={path} data-reveal className="group relative">
                <div className="photo">
                  <Picture name={related.image} alt="" sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[3/2] w-full object-cover" />
                </div>
                <h3 className="mt-4 text-h3">
                  <Link to={path} className="after:absolute after:inset-0 after:content-[''] hover:text-navy">{related.name}</Link>
                </h3>
                <p className="mt-1 text-[0.95rem] text-slate">{related.lead}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <CallToAction heading={service.cta.h} text={service.cta.p} button={service.cta.button} />
    </>
  );
};

export default ServicePage;
