import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Mic, Briefcase, BadgeCheck, Users, ArrowRight } from 'lucide-react';
import { achievements, achievementTypes } from '../data/activities.js';
import { PageHero, Section } from '../components/ui.jsx';

const icons = { Awards: Trophy, Research: Mic, Training: Briefcase, Certification: BadgeCheck };

export default function Achievements() {
  const [type, setType] = useState('All');
  const list = achievements.filter((a) => type === 'All' || a.type === type);

  return (
    <>
      <PageHero
        label="Achievements"
        title={
          <>
            Recognition, training, <em className="italic text-accent">and milestones.</em>
          </>
        }
        intro="Awards are marked where they were given to a team rather than to me individually."
      />
      <Section>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter achievements by type">
          {achievementTypes.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                type === t ? 'border-ink bg-ink text-canvas' : 'border-line text-muted hover:border-accent hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
          <p className="sr-only" aria-live="polite">
            Showing {list.length} items
          </p>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => {
            const Icon = icons[a.type];
            return (
              <li key={a.title} className="card card-hover relative flex animate-fade-up flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-faint">{a.year}</span>
                </div>
                <p className="label mt-6">{a.type}</p>
                <h2 className="mt-2 text-xl font-medium leading-snug">{a.title}</h2>
                <p className="mt-1 text-sm text-muted">{a.org}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{a.text}</p>
                {a.evidence && (
                  <figure className="mt-4 flex items-center gap-3">
                    <img
                      src={a.evidence.preview.preview}
                      alt={a.evidence.preview.alt}
                      width={320}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] h-auto w-28 shrink-0 rounded-lg border border-line bg-raised object-contain"
                    />
                    <figcaption className="text-xs leading-relaxed text-faint">
                      {a.evidence.count} funding photographs in the case study. Payment details masked for privacy.
                    </figcaption>
                  </figure>
                )}
                <div className="mt-5 flex items-center justify-between gap-3">
                  {a.team ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" /> Team achievement
                    </span>
                  ) : (
                    <span />
                  )}
                  {a.to && (
                    <Link to={a.to} className="inline-flex items-center gap-1 text-sm font-medium text-accent after:absolute after:inset-0">
                      Details<span className="sr-only">: {a.title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
