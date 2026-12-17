import React from 'react';
import Button from './ui/Button';
import Picture from './ui/Picture';

interface Props { heading: string; text: string; button: string; to?: string }

const CallToAction: React.FC<Props> = ({ heading, text, button, to = '/contact' }) => (
  <section className="on-dark relative isolate overflow-hidden bg-ink text-white">
    <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 md:block">
      <Picture name="about" alt="" sizes="50vw" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
    </div>
    <div className="wrap py-section">
      <div className="max-w-2xl">
        <h2 className="text-h2">{heading}</h2>
        <p className="mt-6 max-w-xl text-lead text-slate-light">{text}</p>
        <Button to={to} className="mt-10">{button}</Button>
      </div>
    </div>
  </section>
);

export default CallToAction;
