import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, Award, Mic, GraduationCap, Sprout } from 'lucide-react';
import portrait from '../assets/img/portrait.webp';
import portraitSm from '../assets/img/portrait-sm.webp';
import { profile } from '../data/profile.js';
import { thesis, conference } from '../data/research.js';
import { projects } from '../data/projects.js';
import { Section, SectionHeading, ArrowLink } from '../components/ui.jsx';
import KnowledgeGraph from '../components/KnowledgeGraph.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

const proofPoints = [
  { icon: GraduationCap, value: '8 × 5 × 5', label: 'algorithms × datasets × error categories in the thesis evaluation' },
  { icon: Mic, value: 'ICWFM 2027', label: 'extended abstract accepted; presenting author' },
  { icon: Award, value: 'BDT 30,000', label: 'seed funding awarded to the Prohori AI team' },
  { icon: Sprout, value: 'President', label: 'Nepalese Association of Khulna University' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div aria-hidden="true" className="grid-paper absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
        <div className="container relative grid max-w-content items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.25fr_0.75fr] lg:pb-24 lg:pt-24">
          <div>
            <p className="label animate-fade-up">
              <span className="text-accent">●</span>&nbsp; {profile.roles.join(' · ')}
            </p>
            <h1 className="mt-6 text-[2.6rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4.6rem]">
              Building intelligent systems <em className="font-normal italic text-accent">people can trust.</em>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:120ms]">
              I’m <strong className="font-semibold text-ink">Aslam Ansari</strong>, a Computer Science and Engineering researcher at Khulna
              University, originally from Nepal. I study how to validate the knowledge AI systems rely on, and I build applied AI that
              helps people tell what is true.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:180ms]">
              <Link to="/research" className="btn-primary">
                Explore my research <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={profile.cv} download className="btn-ghost">
                <FileDown className="h-4 w-4" aria-hidden="true" /> Academic CV
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[22rem] animate-fade-up [animation-delay:120ms] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-raised shadow-[0_30px_80px_-40px_rgb(var(--ink)/0.5)]">
              <img
                src={portrait}
                srcSet={`${portraitSm} 420w, ${portrait} 900w`}
                sizes="(min-width: 1024px) 380px, 22rem"
                alt="Portrait of Aslam Ansari"
                width="900"
                height="1124"
                fetchpriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Proof points */}
      <div className="border-y border-line bg-surface/70">
        <ul className="container grid max-w-content grid-cols-2 lg:grid-cols-4">
          {proofPoints.map(({ icon: Icon, value, label }, i) => (
            <li key={value} className={`reveal flex gap-3 py-6 pr-4 ${i % 2 ? 'pl-4 sm:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-line lg:pl-6' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''}`}>
              <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-serif text-xl font-medium sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Knowledge graph */}
      <Section>
        <SectionHeading
          index="01"
          label="How it connects"
          title="One question, many systems"
          intro="Rumor scanners, deepfake detectors, and a thesis on knowledge graph validation look like separate projects. They share one concern: whether an AI system’s answers rest on reliable evidence. Explore the connections."
        />
        <div className="reveal">
          <KnowledgeGraph />
        </div>
      </Section>

      {/* Featured research */}
      <Section className="!pt-4">
        <SectionHeading
          index="02"
          label="Featured research"
          title="Which validation technique fits which problem?"
          action={<ArrowLink to="/research">Open the research explorer</ArrowLink>}
        />
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <article className="card card-hover reveal relative overflow-hidden p-6 sm:p-8">
            <p className="label">{thesis.type}</p>
            <h3 className="mt-3 text-2xl font-medium leading-snug sm:text-3xl">
              <Link to="/research" className="after:absolute after:inset-0">
                {thesis.title}
              </Link>
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{thesis.framing}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {thesis.counts.map((c) => (
                <div key={c.label} className="border-l-2 border-accent/40 pl-3">
                  <dt className="sr-only">{c.label}</dt>
                  <dd className="font-serif text-4xl font-medium leading-none">{c.value}</dd>
                  <dd className="mt-1.5 text-xs leading-snug text-muted">{c.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-faint">
              Supervised by {thesis.supervisor}, {thesis.supervisorTitle}
            </p>
          </article>
          <article className="card card-hover reveal relative flex flex-col p-6 sm:p-8">
            <p className="label flex items-center gap-2">
              <Mic className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Conference · {conference.status}
            </p>
            <h3 className="mt-3 text-xl font-medium leading-snug">
              <Link to="/research#conference" className="after:absolute after:inset-0">
                {conference.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm text-muted">{conference.venue}</p>
            <div className="mt-auto pt-8">
              <p className="font-mono text-xs uppercase tracking-label text-faint">Presenting</p>
              <p className="mt-1 font-serif text-3xl font-medium">{conference.presentation}</p>
              <p className="text-sm text-muted">{conference.place}</p>
            </div>
          </article>
        </div>
      </Section>

      {/* Featured projects */}
      <Section className="!pt-4">
        <SectionHeading
          index="03"
          label="Selected projects"
          title="Applied AI projects"
          action={<ArrowLink to="/projects">All projects and case studies</ArrowLink>}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <div key={p.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </Section>

      {/* Closing */}
      <Section className="!pt-4">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-ink px-6 py-14 text-canvas sm:px-12">
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(rgb(var(--canvas))_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-label text-canvas/60">Next chapter</p>
              <h2 className="mt-3 text-3xl font-medium leading-tight !text-canvas sm:text-4xl">
                Seeking a research-based Master’s in Computer Science
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-canvas/75">
                To investigate whether validated knowledge graphs can make LLM answers more factually consistent, at a computational cost
                that works in low-resource settings like Nepal and Bangladesh.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact" className="btn bg-canvas text-ink hover:bg-accent hover:text-accent-ink">
                Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn border border-canvas/25 text-canvas hover:border-canvas">
                My story
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
