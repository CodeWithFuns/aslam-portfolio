import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export function Section({ id, className = '', children, ...rest }) {
  return (
    <section id={id} className={`container max-w-content py-16 sm:py-20 ${className}`} {...rest}>
      {children}
    </section>
  );
}

// Section heading with a mono index label, e.g. "02 · Research".
export function SectionHeading({ index, label, title, intro, action, id }) {
  return (
    <div className="reveal mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="label flex items-center gap-2">
          {index && <span className="text-accent">{index}</span>}
          {index && <span aria-hidden="true" className="h-px w-6 bg-line" />}
          {label}
        </p>
        <h2 id={id} className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ label, title, intro, children }) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="grid-paper absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-60" />
      <div className="container relative max-w-content pb-14 pt-14 sm:pb-20 sm:pt-20">
        <p className="label animate-fade-up">{label}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-medium leading-[1.08] sm:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:120ms]">{intro}</p>
        )}
        {children}
      </div>
    </div>
  );
}

export function ArrowLink({ to, href, children, className = '' }) {
  const cls = `group inline-flex items-center gap-1.5 text-sm font-medium text-accent ${className}`;
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  return (
    <Link to={to} className={cls}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

export function Chip({ children, className = '' }) {
  return <span className={`chip ${className}`}>{children}</span>;
}

export function Badge({ children, icon: Icon, tone = 'accent' }) {
  const tones = {
    accent: 'border-accent/30 bg-accent/10 text-accent',
    neutral: 'border-line bg-raised text-muted',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}
