import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';
import CallToAction from './CallToAction';
import Button from './ui/Button';
import Picture from './ui/Picture';
import { getService } from '../data/services';
import type { Pair, Service } from '../data/types';

const itRoot = '/services/it-services';

/** Capabilities are laid out three ways so that the pages do not all read alike. */
const Capabilities: React.FC<{ service: Service }> = ({ service }) => {
  const { h, items } = service.capabilities;

  if (service.path === itRoot) {
    const children = ['web-development', 'mobile-app-development', 'seo-services', 'digital-marketing', 'cloud-devops', 'custom-software-development']
      .map((slug) => getService(`${itRoot}/${slug}`)!);
    return (
      <section className="bg-white py-section">
        <div className="wrap">
          <h2 className="max-w-3xl text-h2">{h}</h2>
          <ul className="mt-14 grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child, i) => (
              <li key={child.path} className={`group relative ${i % 3 === 1 ? 'lg:mt-20' : ''}`}>
                <div className="zoom slant overflow-hidden">
                  <Picture name={child.image} alt={child.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="aspect-[4/3] w-full object-cover" />
                </div>
                <h3 className="mt-6 text-h3">{child.name}</h3>
                <p className="mt-2 text-slate">{child.lead}</p>
                <Link to={child.path} className="link mt-4 inline-block py-1 after:absolute after:inset-0 after:content-['']">Explore {child.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (service.layout === 'columns') {
    return (
      <section className="bg-white py-section">
        <div className="wrap">
          <h2 className="max-w-3xl text-h2">{h}</h2>
          <ul className="mt-14 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([name, text]) => (
              <li key={name} className="border-t-2 border-ink pt-5">
                <h3 className="text-h3">{name}</h3>
                <p className="mt-2 text-slate">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (service.layout === 'split') {
    return (
      <section className="bg-white py-section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><h2 className="text-h2 lg:sticky lg:top-32">{h}</h2></div>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {items.map(([name, text]) => (
              <li key={name} className="border-t border-line py-7">
                <h3 className="text-h3">{name}</h3>
                <p className="mt-2 text-slate">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-section">
      <div className="wrap">
        <h2 className="max-w-3xl text-h2">{h}</h2>
        <ul className="mt-14 border-t border-line">
          {items.map(([name, text]) => (
            <li key={name} className="grid gap-x-16 gap-y-2 border-b border-line py-7 md:grid-cols-12">
              <h3 className="text-[clamp(1.3rem,1.1rem+0.9vw,2rem)] font-semibold leading-tight tracking-[-0.025em] md:col-span-6">{name}</h3>
              <p className="text-slate md:col-span-6">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const PairList: React.FC<{ items: Pair[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={className}>
    {items.map(([title, text]) => (
      <li key={title}>
        <h3 className="text-h3">{title}</h3>
        <p className="mt-2">{text}</p>
      </li>
    ))}
  </ul>
);

const ServicePage: React.FC<{ service: Service }> = ({ service }) => {
  const dark = service.tone === 'dark';
  return (
    <>
      <section className={`relative isolate overflow-hidden ${dark ? 'on-dark bg-ink text-white' : 'bg-mist'}`}>
        <div className="wrap grid gap-x-12 gap-y-10 pb-16 pt-8 lg:min-h-[38rem] lg:grid-cols-12 lg:pb-0">
          <div className="lg:col-span-6 lg:pb-20">
            <Breadcrumbs path={service.path} dark={dark} />
            <h1 className="enter mt-10 text-h1 lg:mt-16">{service.h1}</h1>
            <p className={`enter enter-2 mt-6 max-w-xl text-lead ${dark ? 'text-slate-light' : 'text-slate'}`}>{service.lead}</p>
            <Button to="/contact" className="mt-9">{service.cta.button}</Button>
          </div>
          <div className="lg:col-span-6 bleed-r lg:-mt-8">
            <Picture priority name={service.image} alt={service.alt} sizes="(min-width: 1024px) 52vw, 92vw" className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:[clip-path:polygon(0_0,100%_0,100%_100%,14%_100%)]" />
          </div>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-5">{service.overview.h}</h2>
          <div className="space-y-6 text-lead text-slate lg:col-span-7">
            {service.overview.p.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink py-section text-white">
        <div className="wrap">
          <h2 className="max-w-3xl text-h2">{service.challenges.h}</h2>
          <dl className="mt-14 border-t border-white/25">
            {service.challenges.items.map(([problem, response]) => (
              <div key={problem} className="grid gap-x-16 gap-y-3 border-b border-white/25 py-7 md:grid-cols-2">
                <dt className="text-h3">{problem}</dt>
                <dd className="text-slate-light">{response}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Capabilities service={service} />

      {service.compare && (
        <section className="bg-mist py-section">
          <div className="wrap">
            <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
              <h2 className="text-h2 lg:col-span-5">{service.compare.h}</h2>
              <p className="text-lead text-slate lg:col-span-7">{service.compare.intro}</p>
            </div>
            <div className="mt-14 grid md:grid-cols-2">
              {service.compare.columns.map((column, i) => (
                <div key={column.name} className={`p-8 lg:p-12 ${i === 0 ? 'on-dark bg-navy text-white' : 'bg-white'}`}>
                  <h3 className="text-h3">{column.name}</h3>
                  <ul className={`mt-5 space-y-3 ${i === 0 ? 'text-slate-light' : 'text-slate'}`}>
                    {column.items.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                  {column.path && <Link to={column.path} className="link mt-7 inline-block py-1">Explore {getService(column.path)?.name}</Link>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="on-dark bg-navy py-section text-white">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-4">{service.benefits.h}</h2>
          <PairList items={service.benefits.items} className="grid gap-x-12 gap-y-10 text-slate-light sm:grid-cols-2 lg:col-span-8 [&_h3]:text-white" />
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="wrap">
          <h2 className="max-w-3xl text-h2">{service.steps.h}</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.items.map(([title, text], i) => (
              <li key={title}>
                <span aria-hidden="true" className="block text-6xl font-medium leading-none tracking-tighter text-orchid">{i + 1}</span>
                <h3 className="mt-6 text-h3">{title}</h3>
                <p className="mt-2 text-slate">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-section">
        <div className="wrap grid gap-x-20 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2">{service.uses.h}</h2>
            <PairList items={service.uses.items} className="mt-12 grid gap-x-12 gap-y-9 text-slate sm:grid-cols-2 [&_h3]:text-ink" />
          </div>
          <div className="bg-white p-8 lg:col-span-5 lg:p-12">
            <h2 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] font-semibold leading-tight tracking-[-0.028em]">{service.why.h}</h2>
            <div className="mt-5 space-y-5 text-slate">{service.why.p.map((p) => <p key={p}>{p}</p>)}</div>
            {service.path.startsWith(itRoot) ? (
              <Link to="/portfolio" className="link mt-7 inline-block py-1">See our web portfolio</Link>
            ) : (
              <Link to="/about" className="link mt-7 inline-block py-1">About PikFusion</Link>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-4">Frequently asked questions</h2>
          <div className="border-t border-line lg:col-span-8">
            {service.faqs.map(([question, answer], i) => (
              <details key={question} open={i === 0} className="group border-b border-line">
                <summary className="flex items-start justify-between gap-6 py-6">
                  <h3 className="text-h3">{question}</h3>
                  <span aria-hidden="true" className="relative mt-2 h-4 w-4 shrink-0 before:absolute before:inset-x-0 before:top-[7px] before:h-0.5 before:bg-orchid after:absolute after:inset-y-0 after:left-[7px] after:w-0.5 after:bg-orchid after:transition-transform group-open:after:scale-y-0" />
                </summary>
                <p className="max-w-2xl pb-7 text-slate">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-section">
        <div className="wrap">
          <h2 className="text-h2">Related services</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-3">
            {service.related.map((path) => {
              const related = getService(path)!;
              return (
                <li key={path} className="group relative">
                  <div className="zoom slant overflow-hidden">
                    <Picture name={related.image} alt="" sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[16/10] w-full object-cover" />
                  </div>
                  <h3 className="mt-5 text-h3">
                    <Link to={path} className="link after:absolute after:inset-0 after:content-['']">{related.name}</Link>
                  </h3>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CallToAction heading={service.cta.h} text={service.cta.p} button={service.cta.button} />
    </>
  );
};

export default ServicePage;
