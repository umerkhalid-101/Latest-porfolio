import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import { useEffect, useState } from 'react';

const URL = 'https://calendly.com/umerkhalid-design/30min';
const CSS = 'https://assets.calendly.com/assets/external/widget.css';
const JS = 'https://assets.calendly.com/assets/external/widget.js';

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (o: { url: string }) => void };
  }
}

let loading: Promise<void> | null = null;

/** Load Calendly's popup script and styles once, the first time they're needed */
function loadCalendly() {
  if (window.Calendly) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS;
    document.head.appendChild(link);
    const script = document.createElement('script');
    script.src = JS;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { loading = null; reject(); };
    document.body.appendChild(script);
  });
  return loading;
}

/**
 * Floating "Schedule time with me" button. Stays out of the way on the first screen,
 * springs in once the visitor scrolls past it, and opens Calendly in a popup.
 */
export function CalendlyBadge() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // The contact section has its own buttons, so the badge steps aside there.
    // Looked up each time because every page brings its own footer.
    const update = () => {
      const contact = document.getElementById('contact');
      const atContact = !!contact && contact.getBoundingClientRect().top < window.innerHeight * 0.85;
      setVisible(!atContact && window.scrollY > window.innerHeight * 0.85);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Warm up the script when someone reaches for the button, never in the middle of a scroll
  const warm = () => { loadCalendly().catch(() => {}); };

  const open = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await loadCalendly();
      window.Calendly?.initPopupWidget({ url: URL });
    } catch {
      // Script blocked or offline: fall back to the booking page itself
      window.open(URL, '_blank', 'noopener');
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="calendly"
          href={URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={open}
          onPointerEnter={warm}
          onFocus={warm}
          data-cursor-label="Book a call"
          className="group fixed right-4 bottom-4 md:right-6 md:bottom-6 z-[60] flex items-center rounded-full bg-black text-white p-1.5 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.45)] ring-1 ring-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          transition={{ type: 'spring', duration: 0.45, bounce: 0 }}
          whileHover={reduce ? undefined : { scale: 1.04 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
        >
          <span className="relative w-9 h-9 rounded-full bg-accent text-ink flex items-center justify-center shrink-0">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-accent"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.1, repeat: 2, delay: 0.4, ease: 'easeOut' }}
              />
            )}
            <CalendarDays size={18} aria-hidden="true" className="relative" />
          </span>
          {/* A small round button that opens into its label on hover or focus, so it never sits on the work */}
          <span className="max-sm:sr-only grid grid-cols-[0fr] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-safe:transition-[grid-template-columns] duration-300 ease-out">
            <span className="overflow-hidden text-sm font-semibold whitespace-nowrap"><span className="block pl-3 pr-4">Schedule time with me</span></span>
          </span>
          <span className="sr-only">(opens a booking window)</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
