import React from 'react';
import Button from './ui/Button';
import Picture from './ui/Picture';

const stats = [
  { number: '50+', label: 'Clients Served' },
  { number: '70+', label: 'Digital Projects Delivered' },
  { number: '2+', label: 'Years of Industry Experience' },
  { number: '99%', label: 'Client Satisfaction' },
];

const values = [
  {
    title: 'Results-Driven Solutions',
    description: 'We create digital solutions focused on measurable business outcomes, stronger online visibility, improved efficiency, and sustainable business growth.',
  },
  {
    title: 'Technology & Innovation',
    description: 'We combine modern web technologies, scalable software architecture, automation, and creative problem-solving to build reliable digital products.',
  },
  {
    title: 'Built for Business Growth',
    description: 'From high-performance websites and SEO strategies to CRM, SaaS, eCommerce, and business automation solutions, we build technology designed to scale.',
  },
  {
    title: 'Quality & Transparency',
    description: 'We maintain clear communication, secure development practices, reliable delivery, and consistent quality throughout every stage of your project.',
  },
];

const About: React.FC<{ as?: 'h1' | 'h2' }> = ({ as: Heading = 'h2' }) => {
  const page = Heading === 'h1';
  const Sub = page ? 'h2' : 'h3';
  const Item = page ? 'h3' : 'h4';
  return (
    <>
      <section className="on-dark overflow-hidden bg-ink text-white">
        <div className={`wrap ${page ? 'pb-section pt-16 lg:pt-24' : 'py-section'}`}>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading className={page ? 'text-h1' : 'text-h2'}>Your Digital Growth Partner &mdash; PikFusion</Heading>
              {page && (
                <div className="slant mt-12 overflow-hidden bleed-l">
                  <Picture priority name="about" alt="Close view of the PikFusion monogram as a navy and purple sculpture" sizes="(min-width: 1024px) 42vw, 92vw" className="aspect-[4/3] w-full object-cover" />
                </div>
              )}
            </div>
            <div className="space-y-6 text-slate-light lg:col-span-7">
              <p className="text-lead text-white">
                PikFusion is a web development and digital solutions company helping businesses build fast, scalable, secure,
                and growth-focused digital products. We specialize in custom website development, web application development,
                CRM solutions, SaaS platforms, eCommerce development, SEO services, digital marketing, and
                business automation.
              </p>
              <p>
                Our team combines modern technology, strategic planning, performance-focused development, search engine
                optimization, and user-centered design to create digital solutions that improve customer experiences,
                strengthen online visibility, streamline business operations, and support long-term growth.
              </p>
              <p>
                Whether you need a professional business website, custom software solution, SEO strategy, CRM platform, SaaS
                product, eCommerce store, or digital transformation solution, PikFusion provides end-to-end technology
                services designed around your business goals.
              </p>
              <p className="border-l-4 border-orchid pl-6 text-white">
                PikFusion is proud to be an official partner of{' '}
                <a href="https://krispire.com" target="_blank" rel="noopener noreferrer" className="link">Krispire</a>, strengthening
                our ability to deliver scalable web development, software solutions, digital transformation, and business
                technology services.
              </p>
              <div className="pt-4"><Button to={page ? '/contact' : '#contact'}>Discuss Your Project</Button></div>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/25 pt-10 lg:mt-28 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-slate-light">{stat.label}</dt>
                <dd className="text-[clamp(2.75rem,2rem+3.4vw,5.5rem)] font-medium leading-none tracking-[-0.05em]">{stat.number}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Sub className="text-h2">How We Build Better Digital Solutions</Sub>
              <p className="mt-6 max-w-md text-slate">
                Our approach combines technology, strategy, performance, innovation, and transparent collaboration to deliver
                reliable digital solutions for modern businesses.
              </p>
            </div>
          </div>
          <ul className="border-t border-line lg:col-span-7">
            {values.map((value) => (
              <li key={value.title} className="grid gap-x-10 gap-y-2 border-b border-line py-8 md:grid-cols-5">
                <Item className="text-h3 md:col-span-2">{value.title}</Item>
                <p className="text-slate md:col-span-3">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default About;
