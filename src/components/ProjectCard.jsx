import { Link } from 'react-router-dom';
import { ArrowUpRight, Award } from 'lucide-react';

const cardImages = import.meta.glob('../assets/img/*-card-*.webp', { eager: true, query: '?url', import: 'default' });
const cardNames = { 'prohori-ai': 'prohori-card', 'ai-movie-recommender': 'movie-results', 'bangla-chatbot-for-farmers': 'buli-robot', 'kucc-website': 'kucc-website' };
const imageWidths = { 'prohori-ai': 845, 'ai-movie-recommender': 1600, 'bangla-chatbot-for-farmers': 1000, 'kucc-website': 1440 };

// Cards use the supplied project logo when available, then a screenshot
// or the existing typographic stack panel.
export default function ProjectCard({ project, index, featured = false, eager = false }) {
  const isLogo = Boolean(project.logo);
  const img = project.logo || project.images[0];
  const name = cardNames[project.slug];
  const srcSet = isLogo ? img.srcSet : [480, 960].filter(width => width < imageWidths[project.slug]).map((width) => {
    const src = cardImages[`../assets/img/${name}-card-${width}.webp`];
    return src ? `${src} ${width}w` : null;
  }).filter(Boolean).concat(img && name ? [`${img.src} ${imageWidths[project.slug]}w`] : []).join(', ');
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-canvas">
      <div className={`relative overflow-hidden border-b border-line bg-raised ${featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
        {img ? (
          <img
            src={img.src}
            srcSet={srcSet || undefined}
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
            alt={isLogo ? img.alt : ''}
            width={img.width}
            height={img.height}
            loading={eager ? 'eager' : 'lazy'}
            fetchpriority={eager ? 'high' : undefined}
            decoding="async"
            className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${isLogo ? 'object-contain px-6 pb-6 pt-12' : `object-cover ${/buli|robot/.test(img.src) ? 'object-[50%_35%]' : 'object-top'}`}`}
          />
        ) : (
          <div className="grid-paper flex h-full flex-col justify-between p-5">
            <span className="font-mono text-xs text-faint">{String(index + 1).padStart(2, '0')} / stack</span>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((s) => (
                <li key={s} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.68rem] text-muted">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {project.highlight && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-overlay/80 px-2.5 py-1 text-[0.7rem] font-medium text-white backdrop-blur dark:border-line dark:text-ink">
            {(project.achievements?.length ?? 0) > 0 && <Award className="h-3.5 w-3.5 text-[#5eead4] dark:text-accent" aria-hidden="true" />}
            {project.highlight}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="label">
          {project.kind}
          {project.year ? ` · ${project.year}` : ''}
        </p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <h3 className="min-w-0 text-2xl font-medium leading-tight">
            <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {project.title}
            </Link>
          </h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
            {project.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
