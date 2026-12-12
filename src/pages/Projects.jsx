import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectFilters, earlierWork } from '../data/projects.js';
import { PageHero, Section, SectionHeading } from '../components/ui.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const reduce = useReducedMotion();
  const visible = projects.filter((p) => filter === 'All' || p.tags.includes(filter));
  const counts = Object.fromEntries(projectFilters.map((f) => [f, f === 'All' ? projects.length : projects.filter((p) => p.tags.includes(f)).length]));

  return (
    <>
      <PageHero
        label="Projects"
        title={
          <>
            Case studies in <em className="italic text-accent">applied, accountable AI.</em>
          </>
        }
        intro="From a seed-funded rumor scanner to a Raspberry Pi chatbot for farmers. Each case study states the problem, the solution, my individual contribution, and the verified technology stack."
      />

      <Section aria-labelledby="all-projects">
        <h2 id="all-projects" className="sr-only">
          All projects
        </h2>
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === f ? 'border-ink bg-ink text-canvas' : 'border-line text-muted hover:border-accent hover:text-ink'
              }`}
            >
              {f}
              <span className={`font-mono text-[0.68rem] ${filter === f ? 'text-canvas/70' : 'text-faint'}`}>{counts[f]}</span>
            </button>
          ))}
          <p className="sr-only" aria-live="polite">
            Showing {visible.length} of {projects.length} projects
          </p>
        </div>

        <m.ul layout={!reduce} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => (
              <m.li
                key={p.slug}
                layout={!reduce}
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={p} index={projects.indexOf(p)} eager={projects.indexOf(p) === 0} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </Section>

      <Section className="!pt-0">
        <SectionHeading
          index="—"
          label="Earlier work"
          title="Where it started"
          intro="Small front-end exercises from my early web development, kept for completeness."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {earlierWork.map((w) => (
            <a
              key={w.title}
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover reveal group grid grid-cols-[7rem_1fr] items-center gap-5 p-4 sm:grid-cols-[9rem_1fr]"
            >
              <img src={w.images[0]} alt="" loading="lazy" decoding="async" className="aspect-square w-full rounded-xl border border-line bg-raised object-cover object-top" />
              <div>
                <h3 className="flex items-center gap-1.5 text-xl font-medium">
                  {w.title}
                  <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                  <span className="sr-only">(live demo, opens in a new tab)</span>
                </h3>
                <p className="mt-1 text-sm text-muted">{w.text}</p>
                <p className="mt-2 font-mono text-[0.68rem] text-faint">{w.stack.join(' · ')}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
