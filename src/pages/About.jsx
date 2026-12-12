import speaking from '../assets/img/speaking.webp';
import { profile, education, skills, researchInterests } from '../data/profile.js';
import { journey, vision } from '../data/activities.js';
import { PageHero, Section, SectionHeading } from '../components/ui.jsx';
import Timeline from '../components/Timeline.jsx';
import { Languages, MapPin } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageHero
        label="About"
        title={
          <>
            From Nepal to Khulna, <em className="italic text-accent">in search of reliable systems.</em>
          </>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="reveal prose-body max-w-prose text-lg leading-relaxed text-muted">
            <p className="font-serif text-2xl leading-snug text-ink">
              I am Aslam Ansari, an early-career Computer Science and Engineering researcher and developer from Nepal, currently affiliated with Khulna University, Bangladesh, where I have completed my undergraduate academic requirements.
            </p>
            <p>
              My interests lie at the intersection of artificial intelligence, knowledge graphs, machine learning, and intelligent software systems. I am particularly interested in developing trustworthy, evidence-grounded, and computationally efficient AI solutions for real-world challenges.
            </p>
            <p>
              My experience spans empirical knowledge graph validation research, misinformation and deepfake detection, full-stack development, and intelligent application design. Through research, technical projects, and leadership, I aim to bridge scientific knowledge with practical innovation.
            </p>
            <p>
              I am passionate about making technology more reliable, accessible, and socially meaningful while contributing to research, education, and technological development in Nepal and beyond.
            </p>
          </div>
          <figure className="reveal lg:pt-2">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-raised">
              <img src={speaking} alt="Aslam Ansari standing at a wooden lectern" width="1400" height="1160" loading="lazy" decoding="async" className="aspect-[6/5] w-full object-cover" />
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <dt className="label flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Based in
                </dt>
                <dd className="mt-2 text-sm">
                  {profile.location}
                  <br />
                  <span className="text-muted">Originally from {profile.origin}</span>
                </dd>
              </div>
              <div className="card p-5">
                <dt className="label flex items-center gap-2">
                  <Languages className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Languages
                </dt>
                <dd className="mt-2 text-sm">{profile.languages.join(' · ')}</dd>
              </div>
            </dl>
          </figure>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHeading index="01" label="Journey" title="Academic and professional timeline" />
        <Timeline items={journey} />
      </Section>

      <Section className="!pt-4">
        <SectionHeading index="02" label="Education" title="Education" />
        <div className="grid gap-4">
          {education.map((e, i) => (
            <article key={e.degree} className={`card reveal grid gap-3 p-6 sm:grid-cols-[1fr_auto] sm:p-7 ${i === 0 ? 'border-accent/30' : ''}`}>
              <div>
                <h3 className="font-sans text-lg font-semibold tracking-normal">{e.degree}</h3>
                <p className="mt-1 text-muted">
                  {e.institution} · {e.place}
                </p>
                {e.notes.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-muted">
                    {e.notes.map((n) => (
                      <li key={n} className="flex gap-2">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {n}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="font-mono text-xs text-faint sm:text-right">{e.period}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="!pt-4">
        <SectionHeading
          index="03"
          label="Toolkit"
          title="Skills and research interests"
          intro="Listed as used in my research and projects. No self-rated percentages: the case studies show the work."
        />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className="card reveal p-6">
            <h3 className="label">Research interests</h3>
            <ul className="mt-4 space-y-3">
              {researchInterests.map((r) => (
                <li key={r} className="flex gap-3 font-serif text-lg leading-snug">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="card reveal divide-y divide-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-3 p-5 sm:grid-cols-[11rem_1fr]">
                <h3 className="label pt-1">{s.group}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-md border border-line bg-raised/60 px-2 py-1 text-sm text-ink">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="!pt-4">
        <SectionHeading index="04" label="Vision" title="Where this is heading" />
        <div className="grid gap-5 md:grid-cols-3">
          {vision.map((v, i) => (
            <article key={v.horizon} className="card reveal p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="label text-accent">{v.horizon}</p>
              <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
