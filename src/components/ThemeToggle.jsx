import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

// The initial theme is applied by an inline script in index.html before
// first paint. Both icons are rendered and swapped with CSS so server and
// client markup always match (no hydration mismatch).
export default function ThemeToggle() {
  useEffect(() => {
    // Follow the OS setting until the visitor makes an explicit choice.
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem('theme');
      } catch (err) {
        /* storage unavailable */
      }
      if (!saved) document.documentElement.classList.toggle('dark', e.matches);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch (err) {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
      aria-label="Toggle dark mode"
      title="Toggle light / dark theme"
    >
      <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" aria-hidden="true" />
      <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" aria-hidden="true" />
    </button>
  );
}
