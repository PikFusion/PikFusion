import React from 'react';
import { Link } from 'react-router-dom';
import Button from './ui/Button';
import HubDiagram from './HubDiagram';
import { primaryServices } from '../data/site';

const HomeHero: React.FC = () => (
  <section className="bg-mist">
    <div className="wrap grid items-center gap-x-14 gap-y-10 pb-12 pt-12 lg:grid-cols-12 lg:pb-16 lg:pt-20">
      <div className="lg:col-span-6">
        <h1 className="enter max-w-[14ch] text-display">Technology. Expertise. Transformation.</h1>
        <p className="enter enter-2 mt-6 max-w-[34rem] text-lead text-slate">
          Empowering businesses through innovative technology, healthcare expertise, intelligent automation and scalable
          outsourcing solutions.
        </p>
        <div className="enter enter-3 mt-8 flex flex-wrap gap-3">
          <Button to="/services">Explore Our Services</Button>
          <Button to="/contact" variant="outline">Let&rsquo;s Connect</Button>
        </div>
      </div>
      <div className="enter enter-2 lg:col-span-6">
        <HubDiagram />
      </div>
    </div>

    <nav aria-label="Our services" className="border-t border-line bg-white">
      <ul className="wrap grid sm:grid-cols-2 lg:grid-cols-5">
        {primaryServices.map((service, i) => (
          <li key={service.path} className={`border-line ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l lg:border-l' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l' : ''}`}>
            <Link to={service.path} className={`group flex h-full items-center justify-between gap-3 py-5 font-semibold text-ink transition-colors duration-200 hover:text-navy sm:px-5 ${i === 0 ? 'lg:pl-0' : ''}`}>
              {service.name}
              <span aria-hidden="true" className="h-px w-5 bg-line transition-all duration-200 group-hover:w-8 group-hover:bg-navy" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </section>
);

export default HomeHero;
