import { Link } from 'react-router-dom';
import { GraduationCap, FlaskConical, Rocket, Briefcase, Compass, ArrowRight } from 'lucide-react';

const kinds = {
  education: { icon: GraduationCap, label: 'Education' },
  research: { icon: FlaskConical, label: 'Research' },
  project: { icon: Rocket, label: 'Project' },
  training: { icon: Briefcase, label: 'Training' },
  future: { icon: Compass, label: 'Next' },
};

export default function Timeline({ items }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-2 left-[1.15rem] top-2 w-px bg-gradient-to-b from-line via-line to-transparent sm:left-[9.15rem]" />
      {items.map((item) => {
        const K = kinds[item.kind];
        const Icon = K.icon;
        return (
          <li key={item.title} className="reveal relative grid grid-cols-[2.3rem_1fr] gap-x-4 pb-10 last:pb-0 sm:grid-cols-[8rem_2.3rem_1fr]">
            <p className="col-start-2 font-mono text-xs text-faint sm:col-start-1 sm:pt-2.5 sm:text-right">{item.when}</p>
            <span
              className={`relative z-10 row-span-2 row-start-1 inline-flex h-9 w-9 items-center justify-center rounded-full border sm:col-start-2 ${
                item.upcoming ? 'border-dashed border-accent/60 bg-canvas text-accent' : 'border-line bg-surface text-ink'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{K.label}</span>
            </span>
            <div className="col-start-2 sm:col-start-3 sm:row-start-1">
              <h3 className="font-sans text-base font-semibold tracking-normal">
                {item.title}
                {item.upcoming && (
                  <span className="ml-2 rounded-full bg-accent/10 px-2 py-0.5 align-middle font-mono text-[0.6rem] uppercase tracking-label text-ink">
                    Upcoming
                  </span>
                )}
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">{item.text}</p>
              {item.to && (
                <Link to={item.to} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent">
                  {item.kind === 'project' ? 'View the case study' : 'Explore the research'}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
