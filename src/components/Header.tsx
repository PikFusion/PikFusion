import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import logo from '../public/pf-logo.png';
import { mainNav, primaryServices } from '../data/site';

const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>();

  const inServices = pathname.startsWith('/services');
  const current = (path: string) => (pathname === path ? ('page' as const) : undefined);

  useEffect(() => {
    setDropOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (dropOpen) { setDropOpen(false); triggerRef.current?.focus(); }
    if (menuOpen) { setMenuOpen(false); menuButtonRef.current?.focus(); }
  }, [dropOpen, menuOpen]);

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
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDropOpen(open), open ? 60 : 180);
  };

  const navItem = (active: boolean) =>
    `relative flex h-header items-center text-[0.95rem] font-medium transition-colors duration-200 hover:text-navy ${
      active ? "text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-navy after:content-['']" : 'text-ink/80'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-300 supports-[backdrop-filter]:bg-white/90 ${
        scrolled ? 'shadow-[0_1px_0_#DCE2EC,0_8px_24px_-16px_rgba(14,27,51,0.35)]' : 'shadow-[0_1px_0_#DCE2EC]'
      }`}
    >
      <div className="wrap flex h-header items-center justify-between gap-6">
        <Link to="/" className="flex items-center py-2" aria-label="PikFusion home">
          <img src={logo} alt="" width={573} height={435} className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {mainNav.map((item) =>
            item.path === '/services' ? (
              <div
                key={item.path}
                ref={dropRef}
                className="relative"
                onPointerEnter={hover(true)}
                onPointerLeave={hover(false)}
                onBlur={(event) => {
                  if (event.relatedTarget && !dropRef.current?.contains(event.relatedTarget as Node)) setDropOpen(false);
                }}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={dropOpen}
                  aria-controls="services-menu"
                  onClick={() => { window.clearTimeout(timer.current); setDropOpen((open) => !open); }}
                  className={`${navItem(inServices)} gap-1`}
                >
                  Services
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`} />
                </button>
                <div
                  id="services-menu"
                  className={`absolute right-0 top-full w-[24rem] rounded border border-line bg-white p-2 shadow-[0_18px_40px_-20px_rgba(14,27,51,0.35)] transition-[opacity,transform,visibility] duration-200 ease-out ${
                    dropOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                  }`}
                >
                  <ul>
                    {primaryServices.map((service) => (
                      <li key={service.path}>
                        <Link
                          to={service.path}
                          aria-current={current(service.path)}
                          className="block rounded px-4 py-3 transition-colors duration-150 hover:bg-mist aria-[current=page]:bg-mist"
                        >
                          <span className="block font-semibold text-ink">{service.name}</span>
                          <span className="mt-0.5 block text-sm leading-snug text-slate">{service.blurb}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/services" className="mt-1 block border-t border-line px-4 pb-2 pt-3 text-sm font-semibold text-navy hover:underline">
                    View all services
                  </Link>
                </div>
              </div>
            ) : (
              <Link key={item.path} to={item.path} aria-current={current(item.path)} className={navItem(pathname === item.path)}>
                {item.name}
              </Link>
            ),
          )}
          <Link to="/contact" aria-current={current('/contact')} className="btn min-h-[2.75rem] px-5">Contact Us</Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="-mr-3 flex h-12 w-12 items-center justify-center text-ink lg:hidden"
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
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white px-gutter pb-12 pt-2 transition-[opacity,transform,visibility] duration-250 ease-out lg:hidden ${
          menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <ul className="text-xl font-semibold">
          {mainNav.map((item) => (
            <li key={item.path} className="border-b border-line">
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
                    <ChevronDown aria-hidden="true" className={`transition-transform duration-200 ${mobileServices ? 'rotate-180' : ''}`} />
                  </button>
                  <ul id="mobile-services" hidden={!mobileServices} className="pb-3 text-base font-medium">
                    {primaryServices.map((service) => (
                      <li key={service.path}>
                        <Link to={service.path} aria-current={current(service.path)} className="block py-3 pl-4 text-ink/80 aria-[current=page]:text-navy">{service.name}</Link>
                      </li>
                    ))}
                    <li><Link to="/services" aria-current={current('/services')} className="block py-3 pl-4 text-navy">All services</Link></li>
                  </ul>
                </>
              ) : (
                <Link to={item.path} aria-current={current(item.path)} className="block py-4 aria-[current=page]:text-navy">{item.name}</Link>
              )}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn mt-8 w-full">Contact Us</Link>
      </nav>
    </header>
  );
};

export default Header;
