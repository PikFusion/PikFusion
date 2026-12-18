import React from 'react';
import { places } from '../data/places';
import Globe from './Globe';

const industries = [
  { name: 'E-commerce & marketplaces', text: 'Online stores, multi-vendor marketplaces and booking platforms with secure payments and order handling.' },
  { name: 'Healthcare', text: 'Patient-facing platforms that simplify consultations, appointment requests and communication.' },
  { name: 'Food & hospitality', text: 'Restaurant and dessert brand sites with digital menus, reservations and order enquiries.' },
  { name: 'Education', text: 'Online learning platforms that keep courses, students and live communication in one place.' },
  { name: 'Non-profit & social impact', text: 'Sites that explain a cause, show achievements and make it easier for supporters to get involved.' },
  { name: 'Technology & marketing', text: 'Fast, conversion-focused websites for agencies and technology companies.' },
];

/** Where PikFusion's work is used, and the industries it has been built for. */
const Reach: React.FC = () => (
  <section className="bg-mist py-section" aria-labelledby="reach-title">
    <div className="wrap">
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:self-end">
          <h2 id="reach-title" data-reveal className="text-h2">Websites in use across 10+ countries</h2>
          <p data-reveal className="mt-5 text-lead text-slate">
            From our base in Bengaluru, we have built websites and platforms for clients across India, the Middle East, Europe,
            North America, Southeast Asia and Australia. These are some of the places our work is live.
          </p>
        </div>
        <figure className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Globe />
        </figure>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/15 pt-8 lg:col-span-5 lg:self-start">
          {places.map((p) => (
            <li key={p.name} data-reveal>
              <p className="flex items-center gap-2 font-semibold">
                <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${p.home ? 'bg-orchid' : 'bg-navy'}`} />
                {p.name}
              </p>
              <p className="mt-0.5 pl-4 text-sm text-slate">{p.region}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 lg:mt-24">
        <div data-reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h3 className="text-h2 lg:col-span-6">Industries we build for</h3>
          <p className="text-slate lg:col-span-5 lg:col-start-8">Sectors where we have designed, built and supported live websites and platforms.</p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <li key={item.name} data-reveal className="border-t-2 border-navy pt-5">
              <h4 className="text-h3">{item.name}</h4>
              <p className="mt-2 text-slate">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Reach;
