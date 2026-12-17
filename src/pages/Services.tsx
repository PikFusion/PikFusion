import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import CallToAction from '../components/CallToAction';
import ServicesShowcase from '../components/ServicesShowcase';

const starts = [
  { need: 'We need a better website, app or internal system', name: 'IT Services', path: '/services/it-services' },
  { need: 'Our charts are waiting to be coded', name: 'Medical Coding Services', path: '/services/medical-coding' },
  { need: 'Denials and unpaid claims are building up', name: 'Healthcare BPO Services', path: '/services/healthcare-bpo' },
  { need: 'Routine work is taking over our team’s day', name: 'Outsourcing Services', path: '/services/outsourcing' },
  { need: 'We want to automate reading, sorting or forecasting', name: 'AI & ML Services', path: '/services/ai-ml' },
];

const ServicesPage: React.FC = () => (
  <>
    <section className="on-dark bg-ink text-white">
      <div className="wrap pb-20 pt-8 lg:pb-28">
        <Breadcrumbs path="/services" dark />
        <h1 className="enter mt-10 max-w-[18ch] text-display lg:mt-16">Technology, healthcare and operations services</h1>
        <p className="enter enter-2 mt-8 max-w-2xl text-lead text-slate-light">
          PikFusion works across five areas: IT services, medical coding, outsourcing, healthcare BPO, and artificial
          intelligence and machine learning. Each can stand alone, and they are designed to work together.
        </p>
      </div>
    </section>

    <ServicesShowcase />

    <section className="bg-mist py-section">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <h2 className="text-h2 lg:col-span-5">Not sure where to start?</h2>
        <ul className="border-t border-line lg:col-span-7">
          {starts.map((s) => (
            <li key={s.path} className="grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-2">
              <span className="text-slate">{s.need}</span>
              <Link to={s.path} className="link justify-self-start py-1">{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <CallToAction heading="Describe the problem. We will suggest the service." text="You do not need a specification to begin. A short description of what is slowing you down is enough for a first conversation." button="Request a Consultation" />
  </>
);

export default ServicesPage;
