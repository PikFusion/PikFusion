import React from 'react';
import Button from './ui/Button';

interface Props { heading: string; text: string; button: string; to?: string }

/** The one strongly coloured band on each page: the closing business enquiry. */
const CallToAction: React.FC<Props> = ({ heading, text, button, to = '/contact' }) => (
  <section className="on-dark bg-navy text-white">
    <div data-reveal className="wrap grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
      <div className="lg:col-span-8">
        <h2 className="text-h2">{heading}</h2>
        <p className="mt-4 max-w-2xl text-lead text-slate-light">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
        <Button to={to} variant="light">{button}</Button>
      </div>
    </div>
  </section>
);

export default CallToAction;
