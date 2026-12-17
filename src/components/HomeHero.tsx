import React from 'react';
import Button from './ui/Button';
import Picture from './ui/Picture';

const HomeHero: React.FC = () => (
  <section className="on-dark relative isolate flex min-h-[min(46rem,calc(100svh-5rem))] flex-col overflow-hidden bg-ink text-white lg:min-h-[min(58rem,calc(100svh-5rem))] lg:justify-end">
    <div className="relative -z-10 h-[31svh] min-h-[13rem] lg:absolute lg:inset-0 lg:h-auto">
      <Picture
        wide
        priority
        name="hero"
        alt="The PikFusion P and F monogram as two large navy and purple sculpted forms"
        sizes="(min-width: 1024px) 100vw, 180vw"
        className="h-full w-full object-cover object-[82%_40%] lg:object-right"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent lg:hidden" />
      <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:block" />
    </div>
    <div className="wrap pb-14 pt-6 lg:pb-20 lg:pt-32">
      <h1 className="enter max-w-[13ch] text-display">Transforming Businesses. Empowering the Future.</h1>
      <p className="enter enter-2 mt-7 max-w-[33rem] text-lead text-slate-light">
        PikFusion brings together technology, healthcare expertise, intelligent automation and scalable outsourcing
        services to help organizations operate efficiently, innovate confidently and achieve sustainable growth.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-5">
        <Button to="/services">Explore Our Services</Button>
        <a href="#contact" className="link py-2">Connect With Us</a>
      </div>
    </div>
  </section>
);

export default HomeHero;
