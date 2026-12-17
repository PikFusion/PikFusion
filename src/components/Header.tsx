import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import logo from '../public/pf-logo.png';
import { itServices, mainNav, primaryServices } from '../data/site';

const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number>();

  const inServices = pathname.startsWith('/services');
  const current = (path: string) => (pathname === path ? ('page' as const) : undefined);

  useEffect(() => {
    setMegaOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (megaOpen) {
      setMegaOpen(false);
      triggerRef.current?.focus();
    }
    if (menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }, [megaOpen, menuOpen]);

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Mouse users can hover; touch and keyboard users press the button.
  const hover = (open: boolean) => (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(open), open ? 90 : 220);
  };

  const navClass = (active: boolean) =>
    `relative flex h-20 items-center text-[0.975rem] font-medium transition-colors hover:text-orchid-light ${
      active ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-orchid after:content-['']" : 'text-white'
    }`;

  const [it, ...others] = primaryServices;

  return (
    <header className="on-dark sticky top-0 z-50 bg-ink text-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center" aria-label="PikFusion home">
          <span className="inline-flex items-center justify-center rounded-lg bg-white px-2.5 py-1.5">
            <img src={logo} alt="" width={573} height={435} className="h-8 w-auto" />
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {mainNav.map((item) =>
            item.path === '/services' ? (
              <div
                key={item.path}
                ref={megaRef}
                onPointerEnter={hover(true)}
                onPointerLeave={hover(false)}
                onBlur={(event) => {
                  if (event.relatedTarget && !megaRef.current?.contains(event.relatedTarget as Node)) setMegaOpen(false);
                }}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="services-menu"
                  onClick={() => { window.clearTimeout(closeTimer.current); setMegaOpen((open) => !open); }}
                  className={`${navClass(inServices)} gap-1.5`}
                >
                  Services
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
                </button>

                <div
                  id="services-menu"
                  className={`on-light absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white text-ink shadow-[0_30px_60px_-20px_rgba(1,22,56,0.45)] transition-[opacity,transform,visibility] duration-200 ${
                    megaOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="wrap grid grid-cols-12 gap-x-10 py-10">
                    <div className="col-span-7">
                      <Link to={it.path} aria-current={current(it.path)} className="link text-h3">{it.name}</Link>
                      <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-1">
                        {itServices.map((service) => (
                          <li key={service.path}>
                            <Link
                              to={service.path}
                              aria-current={current(service.path)}
                              className="block border-l-4 border-transparent py-3 pl-4 transition-colors hover:border-orchid hover:bg-mist aria-[current=page]:border-orchid aria-[current=page]:bg-mist"
                            >
                              <span className="block font-semibold">{service.name}</span>
                              <span className="block text-sm text-slate">{service.blurb}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ul className="col-span-5 border-l border-line pl-10">
                      {others.map((service) => (
                        <li key={service.path} className="border-b border-line first:-mt-3">
                          <Link
                            to={service.path}
                            aria-current={current(service.path)}
                            className="block py-3 transition-colors hover:text-orchid-deep aria-[current=page]:text-orchid-deep"
                          >
                            <span className="block text-lg font-semibold">{service.name}</span>
                            <span className="block text-sm text-slate">{service.blurb}</span>
                          </Link>
                        </li>
                      ))}
                      <li className="pt-5"><Link to="/services" aria-current={current('/services')} className="link">View all services</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.path} to={item.path} aria-current={current(item.path)} className={navClass(pathname === item.path)}>
                {item.name}
              </Link>
            ),
          )}
          <Link to="/contact" aria-current={current('/contact')} className="btn min-h-[2.75rem] py-2">Contact Us</Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="-mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-ink px-gutter pb-12 pt-4 transition-[opacity,visibility] duration-200 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="text-2xl font-semibold tracking-tight">
          {mainNav.map((item) => (
            <li key={item.path} className="border-b border-white/20">
              {item.path === '/services' ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left"
                    aria-expanded={mobileServices}
                    aria-controls="mobile-services"
                    onClick={() => setMobileServices((open) => !open)}
                  >
                    Services
                    <ChevronDown aria-hidden="true" className={`transition-transform ${mobileServices ? 'rotate-180' : ''}`} />
                  </button>
                  <ul id="mobile-services" hidden={!mobileServices} className="pb-4 text-lg font-medium">
                    <li><Link to="/services" aria-current={current('/services')} className="block py-2.5 text-orchid-light">All services</Link></li>
                    {primaryServices.map((service) => (
                      <li key={service.path}>
                        <Link to={service.path} aria-current={current(service.path)} className="block py-2.5 aria-[current=page]:text-orchid-light">{service.name}</Link>
                        {service.path === it.path && (
                          <ul className="mb-2 border-l border-white/30 pl-4 text-base font-normal text-slate-light">
                            {itServices.map((sub) => (
                              <li key={sub.path}>
                                <Link to={sub.path} aria-current={current(sub.path)} className="block py-2.5 aria-[current=page]:text-orchid-light">{sub.name}</Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link to={item.path} aria-current={current(item.path)} className="block py-4 aria-[current=page]:text-orchid-light">{item.name}</Link>
              )}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn mt-8">Contact Us</Link>
      </nav>
    </header>
  );
};

export default Header;
