import React, { useState } from 'react';
import { categories, projects } from '../data/projects';

interface PortfolioProps {
  /** Page heading on /portfolio, section heading on the homepage. */
  as?: 'h1' | 'h2';
  showAllInitially?: boolean;
}

const Portfolio: React.FC<PortfolioProps> = ({ as: Heading = 'h2', showAllInitially = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(showAllInitially);
  const Title = Heading === 'h1' ? 'h2' : 'h3';

  const visible = activeCategory === 'All'
    ? projects.filter((_, index) => showAll || index < 6)
    : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="bg-mist py-section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading className={`lg:col-span-7 ${Heading === 'h1' ? 'text-h1' : 'text-h2'}`}>Web Development Projects &amp; Portfolio</Heading>
          <p className="text-slate lg:col-span-5 lg:pl-10">
            Explore PikFusion&rsquo;s web development portfolio, featuring eCommerce platforms, healthcare websites, NGO and
            social-impact projects, restaurant websites, educational platforms, digital marketing websites, and custom
            business solutions built for performance, usability, and growth.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="mt-12 flex flex-wrap gap-x-7 gap-y-1 border-b border-line">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => { setActiveCategory(category); setShowAll(showAllInitially); }}
              className="-mb-px border-b-4 border-transparent py-3 font-semibold text-slate transition-colors hover:text-ink aria-pressed:border-orchid aria-pressed:text-ink"
            >
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>

        <ul className="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {visible.map((project) => {
            const isLogo = project.image.includes('manodhairya');
            return (
              <li key={project.id} className="group relative flex flex-col">
                <div className={`zoom overflow-hidden ${isLogo ? 'bg-black' : 'bg-line'}`}>
                  <img
                    src={project.image}
                    alt=""
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[16/10] w-full ${isLogo ? 'object-contain p-[12%]' : 'object-cover'}`}
                  />
                </div>
                <p className="mt-6 text-sm font-semibold text-orchid-deep">{project.category}</p>
                <Title className="mt-1 text-h3">{project.title}</Title>
                <p className="mt-3 text-slate">{project.description}</p>
                <p className="mt-4 text-sm text-slate"><span className="font-semibold text-ink">Built with: </span>{project.technologies.join(', ')}</p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-5 self-start py-1 after:absolute after:inset-0 after:content-['']"
                >
                  View Live Project<span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>

        {activeCategory === 'All' && !showAll && (
          <button type="button" onClick={() => setShowAll(true)} className="btn mt-16">Explore All Projects</button>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
