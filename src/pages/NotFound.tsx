import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { primaryServices } from '../data/site';

const NotFound: React.FC = () => (
  <section className="on-dark bg-ink text-white">
    <div className="wrap grid min-h-[38rem] content-center gap-x-16 gap-y-12 py-section lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h1 className="text-h1">We can&rsquo;t find that page</h1>
        <p className="mt-6 max-w-xl text-lead text-slate-light">The address may have changed or been typed incorrectly. Return to the homepage, or go straight to one of our services.</p>
        <Button to="/" className="mt-9">Go to homepage</Button>
      </div>
      <ul className="border-t border-white/25 lg:col-span-5">
        {primaryServices.map((s) => (
          <li key={s.path} className="border-b border-white/25"><Link to={s.path} className="block py-4 text-lg font-semibold hover:text-orchid-light">{s.name}</Link></li>
        ))}
      </ul>
    </div>
  </section>
);

export default NotFound;
