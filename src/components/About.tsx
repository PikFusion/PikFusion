import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from './ui/CountUp';

const stats = [
  { value: 130, suffix: '+', label: 'Clients Served' },
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 4, suffix: '+', label: 'Years of Industry Experience' },
  { value: 10, suffix: '+', label: 'Countries Served' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
];

const values = [
  { title: 'Results-Driven Solutions', description: 'We create digital solutions focused on measurable business outcomes, stronger online visibility, improved efficiency, and sustainable business growth.' },
  { title: 'Technology & Innovation', description: 'We combine modern web technologies, scalable software architecture, automation, and creative problem-solving to build reliable digital products.' },
  { title: 'Built for Business Growth', description: 'From high-performance websites and SEO strategies to CRM, SaaS, eCommerce, and business automation solutions, we build technology designed to scale.' },
  { title: 'Quality & Transparency', description: 'We maintain clear communication, secure development practices, reliable delivery, and consistent quality throughout every stage of your project.' },
];

const Partner = () => (
  <p className="border-l-2 border-navy pl-5 text-ink">PikFusion is affiliated with Manyacre Realty Private Limited.</p>
);

const Stats = () => (
  <dl data-reveal className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-10 sm:grid-cols-3 lg:grid-cols-5">
    {stats.map((stat) => (
      <div key={stat.label} className="flex flex-col-reverse justify-end">
        <dt className="mt-1 text-[0.95rem] text-slate">{stat.label}</dt>
        <dd className="text-[clamp(2.25rem,1.8rem+1.8vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-navy"><CountUp value={stat.value} suffix={stat.suffix} /></dd>
      </div>
    ))}
  </dl>
);

/** Company introduction for the homepage. */
export const Intro: React.FC = () => (
  <section className="bg-white py-section">
    <div className="wrap">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
        <h2 data-reveal className="text-h2 lg:col-span-5">Your Digital Growth Partner &mdash; PikFusion</h2>
        <div data-reveal className="space-y-5 lg:col-span-7">
          <p className="text-lead text-slate">
            PikFusion is a web development and digital solutions company helping businesses build fast, scalable, secure, and
            growth-focused digital products. We specialize in custom website development, web application development, CRM
            solutions, SaaS platforms, eCommerce development, SEO services, digital marketing, and business automation.
          </p>
          <Partner />
          <Link to="/about" className="link inline-block pt-2">About PikFusion</Link>
        </div>
      </div>
      <div className="mt-16 lg:mt-20"><Stats /></div>
    </div>
  </section>
);

/** "How we build" values, shared by the homepage and About page. */
export const Strengths: React.FC<{ level?: 'h2' | 'h3'; tone?: 'white' | 'mist' }> = ({ tone = 'mist' }) => (
  <section className={`${tone === 'mist' ? 'bg-mist' : 'bg-white'} py-section`}>
    <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div data-reveal className="lg:col-span-4">
        <h2 className="text-h2">How We Build Better Digital Solutions</h2>
        <p className="mt-5 text-slate">
          Our approach combines technology, strategy, performance, innovation, and transparent collaboration to deliver
          reliable digital solutions for modern businesses.
        </p>
      </div>
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
        {values.map((value) => (
          <li key={value.title} data-reveal className="border-t border-ink/15 pt-6">
            <h3 className="text-h3">{value.title}</h3>
            <p className="mt-2 text-slate">{value.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/** Short company story for the About page. */
const About: React.FC = () => (
  <section className="bg-white py-section">
    <div className="wrap">
      <div data-reveal className="max-w-3xl space-y-5">
        <p className="text-lead text-ink">
          We design, build and grow digital products: websites, web applications, eCommerce stores, CRM and SaaS platforms,
          with SEO and digital marketing to bring people to them.
        </p>
        <p className="text-slate">
          One team plans, builds and supports your project, so decisions stay connected and you always know who is
          responsible.
        </p>
        <Partner />
      </div>
      <div className="mt-14 lg:mt-16"><Stats /></div>
    </div>
  </section>
);

export default About;
