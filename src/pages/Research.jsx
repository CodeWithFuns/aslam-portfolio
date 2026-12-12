import { useState } from 'react';
import { Copy, Check, Mic, CalendarDays, MapPin, UserCheck } from 'lucide-react';
import { thesis, methodFamilies, conference } from '../data/research.js';
import { researchInterests } from '../data/profile.js';
import { PageHero, Section, SectionHeading } from '../components/ui.jsx';
import StudyPipeline from '../components/StudyPipeline.jsx';

const citation = `${conference.authors.map((a) => a.name).join(', ').replace(/, ([^,]*)$/, ', and $1')}. “${conference.title}.” ${conference.venue}, ${conference.place}, ${conference.dates}. Extended abstract.`;

function CopyCitation() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      /* clipboard unavailable */
    }
  };
  return (
    <button type="button" onClick={copy} className="btn-ghost !px-4 !py-2 text-xs">
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy citation'}</span>
    </button>
  );
}

export default function Research() {
  return (
    <>
      <PageHero
        label="Research"
        title={
          <>
            Before a knowledge graph can ground an AI, <em className="italic text-accent">its errors must be found.</em>
          </>
        }
        intro={thesis.motivation}
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {researchInterests.map((r) => (
            <li key={r} className="chip">
              {r}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Thesis overview */}
      <Section aria-labelledby="thesis">
        <SectionHeading index="01" label={thesis.type} title={thesis.title} id="thesis" />
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="reveal space-y-6">
            <div className="card p-6 sm:p-7">
              <p className="label">Research question</p>
              <p className="mt-3 font-serif text-2xl leading-snug">{thesis.question}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{thesis.framing}</p>
            </div>
            <div>
              <p className="label mb-4">My role</p>
              <ul className="space-y-3">
                {thesis.contribution.map((c) => (
                  <li key={c} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="reveal space-y-4">
            <dl className="grid grid-cols-2 gap-3">
              {thesis.counts.map((c) => (
                <div key={c.label} className="card p-5">
                  <dt className="sr-only">{c.label}</dt>
                  <dd className="font-serif text-5xl font-medium leading-none">{c.value}</dd>
                  <dd className="mt-2 text-sm font-medium leading-snug">{c.label}</dd>
                  <dd className="mt-1 text-xs leading-snug text-faint">{c.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="card flex items-start gap-3 p-5">
              <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="label">Supervisor</p>
                <p className="mt-1 font-medium">{thesis.supervisor}</p>
                <p className="text-sm text-muted">{thesis.supervisorTitle}</p>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="!pt-0" aria-labelledby="objectives">
        <SectionHeading index="02" label="Objectives and scope" title="What the study examines" id="objectives" />
        <div className="grid gap-6 lg:grid-cols-2">
          <ul className="reveal space-y-4">
            {thesis.objectives.map((objective) => (
              <li key={objective} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {objective}
              </li>
            ))}
          </ul>
          <div className="card reveal p-6 sm:p-7">
            <h3 className="label">Study scope</h3>
            <p className="mt-3 leading-relaxed text-muted">{thesis.scope}</p>
          </div>
        </div>
      </Section>

      <Section className="!pt-0" aria-labelledby="techniques">
        <SectionHeading
          index="03"
          label="Validation techniques"
          title="Four methodological families"
          id="techniques"
          intro="The eight evaluated algorithms span four families. General background on how each family approaches validation:"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methodFamilies.map((f, i) => (
            <article key={f.id} className="card card-hover reveal flex flex-col p-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-xl font-medium">{f.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{f.summary}</p>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-faint">
                <span className="font-medium text-muted">For example: </span>
                {f.example}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="!pt-0" aria-labelledby="methodology">
        <SectionHeading
          index="04"
          label="Research methodology"
          title="How the evaluation was designed"
          id="methodology"
          intro="Explore the datasets, error categories, validation techniques, and experimental workflow. Balanced accuracy is the primary evaluation metric."
        />
        <div id="explorer" className="reveal">
          <StudyPipeline />
        </div>
      </Section>

      {/* Conference */}
      <Section className="!pt-0" id="conference" aria-labelledby="conference-title">
        <SectionHeading index="05" label="Conference contribution" title="ICWFM 2027" id="conference-title" />
        <article className="card reveal overflow-hidden">
          <div className="grid lg:grid-cols-[1.5fr_1fr]">
            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" /> {conference.status}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raised px-2.5 py-1 text-xs font-medium text-muted">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" /> {conference.role}
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-medium leading-snug sm:text-3xl">{conference.title}</h3>
              <p className="mt-4 text-muted">
                {conference.authors.map((a, i) => (
                  <span key={a.name}>
                    <span className={a.self ? 'font-semibold text-ink' : ''}>
                      {a.name}
                      {a.presenting && <sup aria-label="presenting author">*</sup>}
                    </span>
                    {i < conference.authors.length - 2 ? ', ' : i === conference.authors.length - 2 ? ', and ' : ''}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-sm italic text-muted">{conference.venue}</p>
              <p className="mt-1 text-xs text-faint">* Presenting author</p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                The model integrates predictive uncertainty with community vulnerability. Working on it reinforced a conviction that carries
                into all my work: <span className="text-ink">{conference.reflection.toLowerCase()}</span>
              </p>
              <div className="mt-6">
                <CopyCitation />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 border-t border-line bg-raised/50 p-6 sm:p-9 lg:border-l lg:border-t-0">
              <div>
                <p className="label flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Scheduled presentation
                </p>
                <p className="mt-3 font-serif text-4xl font-medium">
                  <time dateTime={conference.presentationISO}>{conference.presentation}</time>
                </p>
              </div>
              <div className="space-y-2 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-faint" aria-hidden="true" /> {conference.place}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-faint" aria-hidden="true" /> Conference: {conference.dates}
                </p>
              </div>
            </div>
          </div>
        </article>
      </Section>

    </>
  );
}
