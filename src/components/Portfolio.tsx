import React, { useState } from 'react';
import { categories, projects } from '../data/projects';
import { lqip } from '../data/lqip';

/** Largest width available for each library photo used on project cards. */
const photoLarge: Record<string, number> = { marketing: 800, seo: 800, healthcare: 1024, it: 1024, services: 1024 };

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
    <section className="bg-white py-section">
      <div className="wrap">
        <div data-reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <Heading className={`lg:col-span-6 ${Heading === 'h1' ? 'text-h1' : 'text-h2'}`}>Web Development Projects &amp; Portfolio</Heading>
          <p className="text-slate lg:col-span-5 lg:col-start-8">
            Explore PikFusion&rsquo;s web development portfolio, featuring eCommerce platforms, healthcare websites, NGO and
            social-impact projects, restaurant websites, educational platforms, digital marketing websites, and custom
            business solutions built for performance, usability, and growth.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => { setActiveCategory(category); setShowAll(showAllInitially); }}
              className="min-h-[2.75rem] rounded border border-line px-4 text-[0.95rem] font-semibold text-slate transition-colors duration-200 hover:border-navy hover:text-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
            >
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>

        <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => {
            const name = project.title.split(' - ')[0];
            const host = project.url ? new URL(project.url).hostname.replace(/^www\./, '') : '';
            return (
              <li key={project.id} data-reveal className="group relative flex flex-col">
                <div className="overflow-hidden rounded-[6px] border border-line bg-white shadow-[0_18px_40px_-28px_rgba(15,37,73,0.45)] transition-transform duration-200 group-hover:-translate-y-1">
                  {project.image && <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#E5E9F0]" />
                    <span className="h-2 w-2 rounded-full bg-[#E5E9F0]" />
                    <span className="h-2 w-2 rounded-full bg-[#E5E9F0]" />
                    {host && <span className="ml-2 truncate text-[0.7rem] text-slate">{host}</span>}
                  </div>}
                  {project.image ? (
                    <img
                      src={`/img/work/${project.image}-800.webp`}
                      srcSet={`/img/work/${project.image}-480.webp 480w, /img/work/${project.image}-800.webp 800w`}
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 92vw"
                      alt={`Home page of the ${name} website`}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      style={{ backgroundImage: `url(${lqip[`work/${project.image}`]})` }}
                      className="aspect-[16/10] w-full bg-cover bg-center object-cover object-top"
                    />
                  ) : project.photo ? (
                    <img
                      src={`/img/${project.photo}-640.webp`}
                      srcSet={`/img/${project.photo}-640.webp 640w, /img/${project.photo}-${photoLarge[project.photo] ?? 640}.webp ${photoLarge[project.photo] ?? 640}w`}
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 46vw, 92vw"
                      alt=""
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      style={{ backgroundImage: `url(${lqip[project.photo]})` }}
                      className="aspect-[16/10] w-full bg-cover bg-center object-cover"
                    />
                  ) : (
                    <div aria-hidden="true" className="aspect-[16/10] w-full bg-navy-deep" />
                  )}
                </div>
                <p className="mt-5 text-sm font-semibold text-navy">{project.category}</p>
                <Title className="mt-1 text-h3">{project.title}</Title>
                <p className="mt-2 text-[0.975rem] text-slate">{project.description}</p>
                <p className="mt-4 text-sm text-slate"><span className="font-semibold text-ink">Built with: </span>{project.technologies.join(', ')}</p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-4 self-start after:absolute after:inset-0 after:content-['']"
                  >
                    View Live Project<span className="sr-only">: {project.title} (opens in a new tab)</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        {activeCategory === 'All' && !showAll && (
          <button type="button" onClick={() => setShowAll(true)} className="btn btn-outline mt-12">Explore All Projects</button>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
