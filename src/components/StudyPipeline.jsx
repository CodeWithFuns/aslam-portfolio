import { useState } from 'react';
import { Database, AlertTriangle, Layers, FlaskConical } from 'lucide-react';
import { studyPipeline, methodFamilies } from '../data/research.js';

const icons = { data: Database, errors: AlertTriangle, algorithms: Layers, workflow: FlaskConical };

// Interactive diagram of the thesis study design. It shows the structure of
// the evaluation only; no results are implied.
export default function StudyPipeline() {
  const [active, setActive] = useState('algorithms');
  const current = studyPipeline.find((s) => s.id === active);

  return (
    <div className="card overflow-hidden">
      <div className="relative border-b border-line bg-surface p-5 sm:p-8">
        <div aria-hidden="true" className="grid-paper pointer-events-none absolute inset-0 opacity-40" />
        <ol className="relative grid gap-3 sm:grid-cols-4 sm:gap-0" aria-label="Study design">
          {studyPipeline.map((s, i) => {
            const Icon = icons[s.id];
            const on = s.id === active;
            return (
              <li key={s.id} className="relative flex sm:block">
                {i < studyPipeline.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[1.6rem] top-14 h-[calc(100%-2.5rem)] w-px bg-line sm:left-[calc(50%+2rem)] sm:top-7 sm:h-px sm:w-[calc(100%-4rem)]"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActive(s.id)}
                  aria-pressed={on}
                  className="group flex w-full items-center gap-4 rounded-xl p-2 text-left sm:flex-col sm:gap-3 sm:text-center"
                >
                  <span
                    className={`relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                      on ? 'border-accent bg-accent text-accent-ink shadow-[0_0_0_6px_rgb(var(--accent)/0.15)]' : 'border-line bg-surface text-muted group-hover:border-accent/60'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.65rem] text-faint">{s.step}</span>
                    <span className={`block text-sm font-semibold ${on ? 'text-ink' : 'text-muted'}`}>{s.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]" aria-live="polite">
        <div>
          <p className="label">Step {current.step}</p>
          <h3 className="mt-2 text-2xl font-medium">{current.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{current.text}</p>
        </div>
        {active === 'algorithms' ? (
          <div className="rounded-xl border border-line bg-raised/50 p-5">
            <p className="text-sm font-medium text-ink">Four methodological families</p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {methodFamilies.map((f, i) => (
                <li key={f.id} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm">
                  <span className="font-mono text-[0.65rem] text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {f.name}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-faint">The method families are described above.</p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line p-5 text-sm leading-relaxed text-muted">
            <p className="font-medium text-ink">Why this step matters</p>
            <p className="mt-2">
              {
                {
                  data: 'Using several knowledge graphs supports the study of cross-dataset applicability.',
                  errors: 'Evaluating error categories separately supports the study of error-specific suitability.',
                  workflow: 'Implement and test the existing techniques, then evaluate them across datasets and error categories. Balanced accuracy is the primary evaluation metric.',
                }[active]
              }
            </p>
          </div>
        )}
      </div>
      <p className="border-t border-line px-6 py-3 text-xs text-faint sm:px-8">
        Study design only. Algorithm, dataset, and error-category names have not been supplied for publication.
      </p>
    </div>
  );
}
