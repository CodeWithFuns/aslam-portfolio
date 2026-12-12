import { Users, Megaphone, Flag, Lightbulb, CalendarDays } from 'lucide-react';
import { leadership } from '../data/activities.js';
import { PageHero, Section, ArrowLink } from '../components/ui.jsx';

const icons = [Flag, Users, Lightbulb, Megaphone];

function Status({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-label ${
        status === 'Current' ? 'bg-accent/10 text-accent' : 'bg-raised text-faint'
      }`}
    >
      {status}
    </span>
  );
}

function Points({ points }) {
  if (!points.length) return null;
  return (
    <ul className="mt-4 space-y-2 text-sm text-muted">
      {points.map((p) => (
        <li key={p} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export default function Leadership() {
  const featured = leadership.filter((l) => l.image);
  const others = leadership.filter((l) => !l.image);

  return (
    <>
      <PageHero
        label="Leadership"
        title={
          <>
            Leading communities, <em className="italic text-accent">far from home.</em>
          </>
        }
        intro="Alongside research and engineering, I have taken on leadership roles that bring students together: for Nepalese students at Khulna University, and for the wider student body through the university’s career club."
      />
      <Section>
        <ol className="grid gap-5">
          {featured.map((l, i) => {
            const Icon = icons[i];
            return (
              <li key={l.role + l.org} className="card reveal grid overflow-hidden md:grid-cols-[minmax(0,17rem)_1fr]">
                <figure className="flex items-center border-b border-line bg-raised md:border-b-0 md:border-r">
                  <img src={l.image.src} alt={l.image.alt} width="480" height="480" loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
                </figure>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-raised text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Status status={l.status} />
                  </div>
                  <h2 className="mt-6 text-3xl font-medium leading-tight sm:text-4xl">{l.role}</h2>
                  <p className="mt-2 text-muted">{l.org}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-faint">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {l.term}
                  </p>
                  <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-ink">{l.summary}</p>
                  <Points points={l.points} />
                </div>
              </li>
            );
          })}
        </ol>

        <ol className="mt-5 grid gap-5 md:grid-cols-2">
          {others.map((l, i) => {
            const Icon = icons[(featured.length + i) % icons.length];
            return (
              <li key={l.role + l.org} className="card reveal flex flex-col p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-raised text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Status status={l.status} />
                </div>
                <h2 className="mt-6 text-3xl font-medium leading-tight">{l.role}</h2>
                <p className="mt-2 text-muted">{l.org}</p>
                <p className="mt-5 leading-relaxed text-muted">{l.summary}</p>
                <Points points={l.points} />
                {l.link && (
                  <div className="mt-auto pt-5">
                    <ArrowLink to={l.link.to}>{l.link.label}</ArrowLink>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <p className="reveal mt-8 max-w-2xl text-sm leading-relaxed text-faint">
          Career club activities listed across the Vice President and R&amp;D Secretary roles reflect my overall contribution to the club,
          as recorded in my CV.
        </p>
      </Section>
    </>
  );
}
