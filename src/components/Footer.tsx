import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin } from 'lucide-react';
import logo from '../public/pf-logo.png';
import { company, mainNav, primaryServices } from '../data/site';

/** Same pages, in the same order and with the same names, as the header menu. */
const companyLinks = [...mainNav, { name: 'Contact Us', path: '/contact' }];

const item = 'inline-block py-1.5 text-slate-light transition-colors duration-200 hover:text-white';
const social = 'flex h-11 w-11 items-center justify-center rounded border border-white/25 transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy-deep';

const Footer: React.FC = () => (
  <footer className="on-dark bg-navy-deep text-white">
    <div className="wrap grid gap-x-12 gap-y-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-4">
        <Link to="/" className="inline-flex items-center gap-3" aria-label="PikFusion home">
          <span className="inline-flex items-center justify-center rounded bg-white px-2.5 py-1.5">
            <img src={logo} alt="" width={573} height={435} className="h-8 w-auto" loading="lazy" />
          </span>
          <span className="text-xl font-semibold tracking-tight">PikFusion</span>
        </Link>
        <p className="mt-6 max-w-sm text-[0.95rem] text-slate-light">
          PikFusion is a web development and SEO company delivering custom websites, mobile applications,
          digital marketing, eCommerce solutions, and scalable digital products designed to improve online visibility and
          support business growth.
        </p>
        <ul className="mt-6 flex gap-2">
          <li><a href={company.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="PikFusion on Instagram" className={social}><Instagram size={18} aria-hidden="true" /></a></li>
          <li><a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="PikFusion on LinkedIn" className={social}><Linkedin size={18} aria-hidden="true" /></a></li>
        </ul>
      </div>

      <nav aria-labelledby="footer-services" className="lg:col-span-2">
        <h2 id="footer-services" className="mb-3 font-semibold">Services</h2>
        <ul>{primaryServices.map((s) => <li key={s.path}><Link to={s.path} className={item}>{s.name}</Link></li>)}</ul>
      </nav>

      <nav aria-labelledby="footer-company" className="lg:col-span-3">
        <h2 id="footer-company" className="mb-3 font-semibold">Menu</h2>
        <ul>{companyLinks.map((l) => <li key={l.path}><Link to={l.path} className={item}>{l.name}</Link></li>)}</ul>
      </nav>

      <div className="lg:col-span-3">
        <h2 className="mb-3 font-semibold">Contact</h2>
        <address className="not-italic">
          <ul>
            {company.phones.map((p) => <li key={p.href}><a href={p.href} className={item}>{p.label}</a></li>)}
            <li><a href={`mailto:${company.emails[0]}`} className={`${item} break-all`}>{company.emails[0]}</a></li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-slate-light">{company.address.full}</p>
        </address>
      </div>
    </div>

    <div className="border-t border-white/15">
      <div className="wrap flex flex-col gap-3 py-6 text-sm text-slate-light md:flex-row md:items-center md:justify-between">
        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-7">
          <li><Link to="/privacy-policy" className={item}>Privacy Policy</Link></li>
          <li><Link to="/terms-and-conditions" className={item}>Terms of Service</Link></li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
