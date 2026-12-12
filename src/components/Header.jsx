import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { Menu, X, FileDown } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { profile } from '../data/profile.js';

export const navItems = [
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export function Monogram({ className = '' }) {
  // Two nodes joined by an edge: a small nod to the knowledge-graph theme.
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" className="fill-ink" />
      <path d="M9 22 L16 9 L23 22" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="stroke-canvas" />
      <path d="M11.8 17h8.4" strokeWidth="2.2" strokeLinecap="round" className="stroke-canvas" />
      <circle cx="23" cy="22" r="2.6" className="fill-accent" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const backgrounds = [...document.querySelectorAll('main, footer')].map(el => [el, el.inert]);
    backgrounds.forEach(([el]) => { el.inert = true; });
    navRef.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault(); setOpen(false); menuButtonRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const controls = [
          ...headerRef.current.querySelectorAll('a, button'),
          ...navRef.current.querySelectorAll('a, button'),
        ].filter(el => el.getClientRects().length);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    const breakpoint = window.matchMedia('(min-width: 1024px)');
    const onResize = (e) => { if (e.matches) setOpen(false); };
    breakpoint.addEventListener('change', onResize);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      backgrounds.forEach(([el, inert]) => { el.inert = inert; });
      breakpoint.removeEventListener('change', onResize);
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative rounded-full px-3 py-2 text-sm transition-colors ${
      isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
    }`;

  return (
    <>
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? 'border-b border-line/80 bg-canvas/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container flex h-16 max-w-content items-center justify-between gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="group flex items-center gap-3">
          <Monogram className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-6deg]" />
          <span className="leading-tight">
            <span className="block font-serif text-[1.05rem] font-semibold tracking-tight">{profile.name}</span>
            <span className="hidden font-mono text-[0.62rem] uppercase tracking-label text-faint sm:block">
              Khulna University
            </span>
          </span>
          <span className="sr-only">Home</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span aria-hidden="true" className="absolute inset-x-3 -bottom-[3px] h-[2px] rounded-full bg-accent" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.cv} download className="btn-ghost hidden !px-4 !py-2 sm:inline-flex">
            <FileDown className="h-4 w-4" aria-hidden="true" />
            CV
          </a>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become
          the containing block for this fixed-position panel. */}
      <AnimatePresence>
        {open && (
          <m.nav
            ref={navRef}
            id="mobile-nav"
            aria-label="Mobile"
            onClick={(e) => {
              if (e.target.closest('a')) {
                setOpen(false);
                menuButtonRef.current?.focus();
              }
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-canvas lg:hidden"
          >
            <ul className="container flex flex-col gap-1 py-6">
              <li>
                <NavLink to="/" end className={({ isActive }) => mobileLink(isActive)}>
                  Home
                </NavLink>
              </li>
              {navItems.map((item, i) => (
                <m.li
                  key={item.to}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <NavLink to={item.to} className={({ isActive }) => mobileLink(isActive)}>
                    {item.label}
                  </NavLink>
                </m.li>
              ))}
              <li className="mt-6">
                <a href={profile.cv} download className="btn-primary w-full">
                  <FileDown className="h-4 w-4" aria-hidden="true" /> Download CV
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}

const mobileLink = (active) =>
  `flex items-center justify-between rounded-xl px-4 py-3 font-serif text-2xl transition-colors ${
    active ? 'bg-raised text-ink' : 'text-muted hover:text-ink'
  }`;
