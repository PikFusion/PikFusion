import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { primaryServices } from '../data/site';

const NotFound: React.FC = () => (
  <section className="bg-mist">
    <div className="wrap grid min-h-[34rem] content-center gap-x-16 gap-y-10 py-section lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="text-h1">We can&rsquo;t find that page</h1>
        <p className="mt-5 max-w-xl text-lead text-slate">The address may have changed or been typed incorrectly. Return to the homepage, or go straight to one of our services.</p>
        <Button to="/" className="mt-8">Go to homepage</Button>
      </div>
      <ul className="border-t border-ink/15 lg:col-span-5 lg:col-start-8">
        {primaryServices.map((s) => (
          <li key={s.path} className="border-b border-ink/15"><Link to={s.path} className="block py-4 font-semibold hover:text-navy">{s.name}</Link></li>
        ))}
      </ul>
    </div>
  </section>
);

export default NotFound;
