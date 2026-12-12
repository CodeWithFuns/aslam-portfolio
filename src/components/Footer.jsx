import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, FileDown } from 'lucide-react';
import { profile, links } from '../data/profile.js';
import { navItems, Monogram } from './Header.jsx';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface/60">
      <div className="container grid max-w-content gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Monogram className="h-8 w-8" />
            <span className="font-serif text-lg font-semibold">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm font-serif text-xl italic leading-snug text-muted">{profile.theme}</p>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-4">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link className="text-muted transition-colors hover:text-accent" to={n.to}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label mb-4">Connect</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="inline-flex items-center gap-2 text-muted hover:text-accent" href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 text-muted hover:text-accent" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 text-muted hover:text-accent" href={links.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2 text-muted hover:text-accent" href={profile.cv} download>
                <FileDown className="h-4 w-4" aria-hidden="true" /> Academic CV (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container flex max-w-content flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}
          </p>
          <p className="font-mono">Khulna, Bangladesh · from Nepal</p>
        </div>
      </div>
    </footer>
  );
}
