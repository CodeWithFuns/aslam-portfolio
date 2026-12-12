import { useState } from 'react';
import { Mail, Linkedin, Github, FileDown, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';
import portraitSm from '../assets/img/portrait-sm.webp';
import { profile, links } from '../data/profile.js';
import { PageHero, Section } from '../components/ui.jsx';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      /* clipboard unavailable */
    }
  };

  const channels = [
    { icon: Linkedin, label: 'LinkedIn', value: 'Professional profile', href: links.linkedin },
    { icon: Github, label: 'GitHub', value: 'Code and repositories', href: links.github },
  ];

  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Let’s talk research, <em className="italic text-accent">or what to build next.</em>
          </>
        }
        intro="I welcome conversations with admissions committees, professors, researchers, and technology professionals, especially about trustworthy AI, knowledge graphs, and misinformation detection."
      />
      <Section>
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="card reveal flex flex-col p-6 sm:p-10">
            <p className="label flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Email, the best way to reach me
            </p>
            <a href={`mailto:${profile.email}`} className="mt-4 break-all font-serif text-2xl font-medium transition-colors hover:text-accent sm:text-4xl">
              {profile.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail className="h-4 w-4" aria-hidden="true" /> Write an email
              </a>
              <button type="button" onClick={copy} className="btn-ghost">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
              </button>
            </div>
            <div className="mt-auto flex items-center gap-4 border-t border-line pt-8">
              <img src={portraitSm} alt="" width="420" height="525" loading="lazy" className="h-14 w-14 rounded-full object-cover object-top" />
              <div>
                <p className="font-medium">{profile.name}</p>
                <p className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {profile.location} · originally from {profile.origin}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <a href={profile.cv} download className="card card-hover reveal group flex flex-col justify-between gap-6 border-accent/30 bg-accent/5 p-6 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-ink">
                <FileDown className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-serif text-2xl font-medium">Download Academic CV</span>
                <span className="mt-1 block text-sm text-muted">PDF · 2 pages · updated December 2026</span>
              </span>
            </a>
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="card card-hover reveal group flex items-center gap-4 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-raised">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{label}</span>
                  <span className="block text-sm text-muted">{value}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
            <p className="px-1 text-sm text-faint">
              Also on{' '}
              <a className="link" href={links.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>{' '}
              and{' '}
              <a className="link" href={links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
