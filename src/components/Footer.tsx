import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin } from 'lucide-react';
import logo from '../public/pf-logo.png';
import { company, itServices, primaryServices } from '../data/site';

const companyLinks = [
  { name: 'Home', path: '/' },
  { name: 'About PikFusion', path: '/about' },
  { name: 'Our Services', path: '/services' },
  { name: 'Web Development Portfolio', path: '/portfolio' },
  { name: 'Contact Us', path: '/contact' },
];

const item = 'inline-block py-1.5 text-slate-light transition-colors hover:text-white';

const Footer: React.FC = () => (
  <footer className="on-dark bg-ink text-white">
    <div className="wrap grid gap-x-12 gap-y-14 py-20 md:grid-cols-2 xl:grid-cols-12">
      <div className="xl:col-span-4">
        <Link to="/" className="inline-flex items-center gap-3" aria-label="PikFusion home">
          <span className="inline-flex items-center justify-center rounded-lg bg-white px-2.5 py-1.5">
            <img src={logo} alt="" width={573} height={435} className="h-9 w-auto" loading="lazy" />
          </span>
          <span className="text-2xl font-semibold tracking-tight">PikFusion</span>
        </Link>
        <p className="mt-6 max-w-sm text-slate-light">
          PikFusion is a web development and SEO company delivering custom websites, mobile applications,
          digital marketing, eCommerce solutions, and scalable digital products designed to improve online visibility and
          support business growth.
        </p>
        <ul className="mt-6 flex gap-2">
          <li>
            <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="PikFusion Instagram" className="flex h-12 w-12 items-center justify-center border border-white/30 transition-colors hover:border-orchid hover:bg-orchid">
              <Instagram size={20} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="PikFusion LinkedIn" className="flex h-12 w-12 items-center justify-center border border-white/30 transition-colors hover:border-orchid hover:bg-orchid">
              <Linkedin size={20} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <nav aria-labelledby="footer-services" className="xl:col-span-4">
        <h2 id="footer-services" className="mb-4 text-lg font-semibold">Services</h2>
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          <ul>
            {primaryServices.map((s) => <li key={s.path}><Link to={s.path} className={item}>{s.name}</Link></li>)}
          </ul>
          <ul>
            {itServices.map((s) => <li key={s.path}><Link to={s.path} className={item}>{s.name}</Link></li>)}
          </ul>
        </div>
      </nav>

      <nav aria-labelledby="footer-company" className="xl:col-span-2">
        <h2 id="footer-company" className="mb-4 text-lg font-semibold">Explore PikFusion</h2>
        <ul>{companyLinks.map((l) => <li key={l.path}><Link to={l.path} className={item}>{l.name}</Link></li>)}</ul>
      </nav>

      <div className="xl:col-span-2">
        <h2 className="mb-4 text-lg font-semibold">Contact</h2>
        <address className="not-italic">
          {company.phones.map((p) => <a key={p.href} href={p.href} className={`${item} block`}>{p.label}</a>)}
          <a href={`mailto:${company.emails[0]}`} className={`${item} block break-words`}>{company.emails[0]}</a>
          <p className="mt-3 text-sm text-slate-light">{company.address.full}</p>
        </address>
        <Link to="/contact" className="link mt-4 inline-block py-1">Discuss your project</Link>
      </div>
    </div>

    <div className="border-t border-white/20">
      <div className="wrap flex flex-col gap-4 py-7 text-sm text-slate-light md:flex-row md:items-center md:justify-between">
        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-8">
          <li><Link to="/privacy-policy" className={item}>Privacy Policy</Link></li>
          <li><Link to="/terms-and-conditions" className={item}>Terms of Service</Link></li>
          <li><a href="#top" className={item}>Back to top</a></li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
