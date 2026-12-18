import React from 'react';
import { Link } from 'react-router-dom';
import CallToAction from '../components/CallToAction';
import PageHeader from '../components/PageHeader';
import ServicesShowcase from '../components/ServicesShowcase';

const starts = [
  { need: 'We need a better website, app or internal system', name: 'IT Services', path: '/services/it-services' },
  { need: 'Our charts are waiting to be coded', name: 'Medical Coding', path: '/services/medical-coding' },
  { need: 'Denials and unpaid claims are building up', name: 'Healthcare BPO', path: '/services/healthcare-bpo' },
  { need: 'Routine work is taking over our team’s day', name: 'Outsourcing', path: '/services/outsourcing' },
  { need: 'We want to automate reading, sorting or forecasting', name: 'AI & ML Services', path: '/services/ai-ml' },
];

const ServicesPage: React.FC = () => (
  <>
    <PageHeader
      path="/services"
      title="Technology, healthcare and operations services"
      lead="PikFusion works across five areas: IT services, medical coding, outsourcing, healthcare BPO, and artificial intelligence and machine learning. Each can stand alone, and they are designed to work together."
      image="services"
      alt="Colleagues reviewing documents and working on laptops in a bright office"
    />
    <ServicesShowcase />
    <section className="bg-mist py-section">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 data-reveal className="text-h2 lg:col-span-4">Not sure where to start?</h2>
        <ul data-reveal className="border-t border-ink/15 lg:col-span-8">
          {starts.map((s) => (
            <li key={s.path} className="grid gap-x-8 gap-y-1 border-b border-ink/15 py-5 md:grid-cols-2 md:items-center">
              <span className="text-slate">{s.need}</span>
              <Link to={s.path} className="link justify-self-start">{s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <CallToAction heading="Describe the problem. We will suggest the service." text="You do not need a specification to begin. A short description of what is slowing you down is enough for a first conversation." button="Request a Consultation" />
  </>
);

export default ServicesPage;
