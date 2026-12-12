import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

// Screenshot gallery with an accessible lightbox (Esc, arrow keys, focus
// returned to the thumbnail on close).
export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(null);
  const lastTrigger = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const open = index !== null;

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d) => setIndex((i) => (i + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'Tab') {
        const controls = [...dialogRef.current.querySelectorAll('button')];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close, step]);

  if (!images.length) return null;
  const [lead, ...rest] = images;
  const portrait = (img) => /buli|robot/i.test(img.src);

  return (
    <>
      <div className={`grid gap-3 ${rest.length ? 'md:grid-cols-[2fr_1fr]' : ''}`}>
        <Thumb img={lead} i={0} onOpen={(e) => { lastTrigger.current = e.currentTarget; setIndex(0); }} large portrait={portrait(lead)} />
        {rest.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            {rest.slice(0, 3).map((img, i) => (
              <Thumb key={img.src} img={img} i={i + 1} onOpen={(e) => { lastTrigger.current = e.currentTarget; setIndex(i + 1); }} portrait={portrait(img)} />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot ${index + 1} of ${images.length}`}
            className="fixed inset-0 z-[90] flex flex-col bg-lightbox/95 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          >
            <div className="flex items-center justify-between text-white/80 dark:text-ink">
              <p className="font-mono text-xs">
                {index + 1} / {images.length}
              </p>
              <button ref={closeRef} type="button" onClick={close} className="rounded-full p-2 hover:bg-white/10 dark:hover:bg-raised" aria-label="Close">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <m.img
                key={images[index].src}
                src={images[index].src}
                alt={images[index].alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
              {images.length > 1 && (
                <>
                  <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 dark:bg-raised dark:text-ink dark:hover:bg-line" aria-label="Previous screenshot">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 dark:bg-raised dark:text-ink dark:hover:bg-line" aria-label="Next screenshot">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            {images[index].caption && <p className="mt-4 text-center text-sm text-white/80 dark:text-muted">{images[index].caption}</p>}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Thumb({ img, onOpen, large, portrait }) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full overflow-hidden rounded-xl border border-line bg-raised"
        aria-label={`Enlarge: ${img.alt}`}
      >
        <img
          src={img.src}
          alt=""
          loading={large ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
            large ? (portrait ? 'aspect-[4/3] object-cover object-center' : 'aspect-[16/9] object-cover object-top') : 'aspect-[16/10] object-cover object-top'
          }`}
        />
        <span className="absolute right-2 top-2 rounded-full bg-black/50 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-canvas/80 dark:text-ink">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>
      {large && img.caption && <figcaption className="mt-2 text-xs text-faint">{img.caption}</figcaption>}
    </figure>
  );
}
