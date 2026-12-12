import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, ExternalLink, Users, User } from 'lucide-react';
import { projects, getProject } from '../data/projects.js';
import { Section } from '../components/ui.jsx';
import Gallery from '../components/Gallery.jsx';
import ArchitectureDiagram from '../components/ArchitectureDiagram.jsx';
import ProjectLogo from '../components/ProjectLogo.jsx';
import NotFound from './NotFound.jsx';

function Block({ label, title, children, id }) {
  return (
    <section id={id} className="reveal border-t border-line py-10 first:border-t-0 first:pt-0">
      <div className="grid gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
        <div>
          <p className="label">{label}</p>
          {title && <h2 className="mt-2 text-2xl font-medium">{title}</h2>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = getProject(slug);
  if (!p) return <NotFound />;

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const isTeam = /team/i.test(p.contribution.scope);

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="grid-paper absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="container relative max-w-content pb-12 pt-10 sm:pb-16 sm:pt-14">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
          </Link>
          <p className="label mt-8 animate-fade-up">
            Case study {String(i + 1).padStart(2, '0')} · {p.kind}
            {p.year ? ` · ${p.year}` : ''}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-5">
            <h1 className="text-4xl font-medium leading-[1.06] sm:text-6xl">{p.title}</h1>
            <ProjectLogo logo={p.logo} variant="detail" />
          </div>
          <p className="mt-4 max-w-2xl animate-fade-up font-serif text-xl italic text-muted [animation-delay:100ms] sm:text-2xl">{p.tagline}</p>
          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:140ms]">
            {p.highlight && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent">
                {p.achievements.length > 0 && <Award className="h-4 w-4" aria-hidden="true" />}
                {p.highlight}
              </span>
            )}
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-1.5 text-sm">
                {l.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      {p.images.length > 0 && (
        <Section className="!pb-0 !pt-10">
          <div className="reveal">
            <Gallery images={p.images} title={p.title} />
          </div>
        </Section>
      )}

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_17rem]">
          <div>
            <Block label="Overview" title="The problem">
              <p className="text-lg leading-relaxed text-muted">{p.motivation}</p>
              {p.fundingEvidence && (
                <div id="funding" className="mt-6">
                  <h3 className="font-serif text-xl font-medium">Team funding photographs</h3>
                  <p className="mb-4 mt-2 text-sm leading-relaxed text-muted">{p.fundingEvidence.note}</p>
                  <Gallery images={p.fundingEvidence.images} title={p.fundingEvidence.title} layout="evidence" itemLabel="photograph" />
                </div>
              )}
              {p.presentationImages && (
                <div className="mt-6">
                  <Gallery images={p.presentationImages} title={`${p.title} project presentation`} itemLabel="photograph" />
                </div>
              )}
            </Block>
            <Block label="Approach" title="The solution">
              <p className="text-lg leading-relaxed text-muted">{p.solution}</p>
              {p.features && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </Block>
            {p.walkthrough?.map((part) => (
              <Block key={part.title} label={part.label} title={part.title}>
                <p className="mb-5 leading-relaxed text-muted">{part.description}</p>
                <Gallery images={part.images} title={`${p.title}: ${part.title}`} layout={part.images.length > 1 ? 'evidence' : 'screenshots'} />
              </Block>
            ))}
            {p.architecture && (
              <Block label="Technology" title="Project stack">
                <ArchitectureDiagram architecture={p.architecture} />
              </Block>
            )}
            <Block label="Contribution" title="My role">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-raised px-3 py-1 text-sm font-medium">
                {isTeam ? <Users className="h-4 w-4 text-accent" aria-hidden="true" /> : <User className="h-4 w-4 text-accent" aria-hidden="true" />}
                {p.contribution.scope}
              </p>
              <ul className="mt-5 space-y-3">
                {p.contribution.points.map((c) => (
                  <li key={c} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
              {p.contribution.note && <p className="mt-4 text-sm text-faint">{p.contribution.note}</p>}
            </Block>
            {p.achievements.length > 0 && (
              <Block label="Recognition" title="Achievements">
                <ul className="space-y-3">
                  {p.achievements.map((a) => (
                    <li key={a} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
                {p.recognitionImages && (
                  <div className="mt-6">
                    <h3 className="mb-4 font-serif text-xl font-medium">Certificate and prize presentation</h3>
                    <Gallery images={p.recognitionImages} title={`${p.title} recognition`} layout="evidence" itemLabel="photograph" />
                  </div>
                )}
              </Block>
            )}
            {p.learned && (
              <Block label="Reflection" title="What it taught me">
                <p className="font-serif text-xl leading-relaxed">{p.learned}</p>
              </Block>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <p className="label">Verified stack</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-raised/60 px-2 py-1 font-mono text-[0.72rem] text-ink">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="label mt-6">Categories</p>
              <p className="mt-2 text-sm text-muted">{p.tags.join(' · ')}</p>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="!pt-0">
        <Link
          to={`/projects/${next.slug}`}
          className="card card-hover group flex items-center justify-between gap-6 p-6 sm:p-8"
        >
          <div>
            <p className="label">Next case study</p>
            <p className="mt-2 font-serif text-2xl font-medium sm:text-3xl">{next.title}</p>
            <p className="mt-1 text-sm text-muted">{next.tagline}</p>
          </div>
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </Link>
      </Section>
    </article>
  );
}
