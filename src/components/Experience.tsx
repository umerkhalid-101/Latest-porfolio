import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { scrollToSmooth } from '../lib/smoothScroll';
import { SectionHeader } from './SectionHeader';

// Titles, dates, durations and locations follow LinkedIn (source of truth).
type Role = { title: string; dates: string; duration?: string };
type Job = {
  years: string;
  company: string;
  /** Short name and optional subtitle for the ticket */
  name: string;
  tagline?: string;
  /** Three-letter ticket code and the travel details printed on the pass */
  code: string;
  from: string;
  to: string;
  span: string;
  path: string;
  location?: string;
  total?: string;
  roles: Role[];
  description: string;
  logo: string;
  /** No logo file yet: the pass shows the name in type instead */
  logoUrl?: string;
  current?: boolean;
  caseStudy?: string;
};

const experiences: Job[] = [
  {
    years: "2018 to 2019",
    company: "Truebill (now Rocket Money)",
    name: "Truebill", tagline: "Now Rocket Money",
    code: "TRB", from: "Sep 2018", to: "Nov 2019", span: "1y 3m", path: "Contract",
    location: "California, remote",
    roles: [{ title: "UX Designer (Contract)", dates: "September 2018 to November 2019", duration: "1 year 3 months" }],
    description: "Ran 30+ usability and validation studies across account linking, subscription detection, and transactions. Improved financial data accuracy by 22% and reduced account-linking drop-offs by 18%.",
    logo: "Rocket Money",
    logoUrl: "/images/timeline-01.webp",
  },
  {
    years: "2018 to 2023",
    company: "Salams (acq. Match Group)",
    name: "Salams", tagline: "Acquired by Match Group",
    code: "SLM", from: "May 2018", to: "Sep 2023", span: "5y 5m", path: "Junior → Senior",
    total: "5 years 5 months",
    roles: [
      { title: "Senior Product Designer", dates: "January 2022 to September 2023", duration: "1 year 9 months" },
      { title: "User Experience Designer", dates: "September 2019 to December 2021", duration: "2 years 4 months" },
      { title: "Junior UX Designer", dates: "May 2018 to August 2019", duration: "1 year 4 months" }
    ],
    description: "First design hire on a Muslim matchmaking app. Built its first design system as it passed a million users, led the full redesign, ran pricing and feature tests, and worked with the founders through the Match Group acquisition.",
    logo: "Salams",
    logoUrl: "/images/timeline-02.webp",
    caseStudy: "/salams-casestudy"
  },
  {
    years: "2020 to 2022",
    company: "Mailmunch",
    name: "Mailmunch", tagline: "SaaS email marketing",
    code: "MMC", from: "Oct 2020", to: "Jun 2022", span: "1y 9m", path: "Contract",
    location: "Lahore, hybrid contract",
    roles: [{ title: "UI/UX Designer (Contract)", dates: "October 2020 to June 2022", duration: "1 year 9 months" }],
    description: "Designed web and in-product experiences for a SaaS email platform, supporting user acquisition, onboarding, and feature adoption.",
    logo: "Mailmunch",
    logoUrl: "/images/team-04.webp",
  },
  {
    years: "2023 to 2024",
    company: "Hauraki (Zewst ecosystem)",
    name: "Hauraki", tagline: "Zewst ecosystem",
    code: "HRK", from: "Sep 2023", to: "Oct 2024", span: "1y 2m", path: "Senior → Manager",
    location: "Lahore, Pakistan",
    total: "1 year 2 months",
    roles: [
      { title: "Design Manager", dates: "February 2024 to October 2024", duration: "9 months" },
      { title: "Senior Product Designer", dates: "September 2023 to February 2024", duration: "6 months" }
    ],
    description: "Led the design team across four restaurant products on one pattern library. Designed Zewst POS, which grew to 500+ merchants, and owned the Zewards loyalty platform end to end.",
    logo: "Hauraki",
    logoUrl: "/images/timeline-03.webp",
    caseStudy: "/zewards-casestudy"
  },
  {
    years: "2024 to 2025",
    company: "Axion Dynamic",
    name: "Axion Dynamic",
    code: "AXD", from: "Oct 2024", to: "Sep 2025", span: "1y", path: "Team Lead",
    location: "Lahore, Pakistan",
    roles: [{ title: "Product Team Lead", dates: "October 2024 to September 2025", duration: "1 year" }],
    description: "Led product and design on Jobbit, a supply chain ERP, from founder interviews and prototypes through delivery. Built the Figma design system engineering worked from.",
    logo: "Axion Dynamic",
    logoUrl: "/images/timeline-05.webp",
  },
  {
    years: "2025",
    company: "Unita Worldwide",
    name: "Unita Worldwide",
    code: "UNT", from: "Oct 2025", to: "Dec 2025", span: "3m", path: "Product Designer",
    location: "Dubai, UAE",
    roles: [{ title: "Product Designer", dates: "October 2025 to December 2025", duration: "3 months" }],
    description: "Sole designer on a pre-launch B2B marketplace for the UAE and GCC. Owned direction and delivery with the founders across 10+ modules, built the design system from scratch, and ran pricing tests to decide what to launch with.",
    logo: "Unita",
    logoUrl: "/images/timeline-06.webp",
    caseStudy: "/unita-casestudy"
  },
  {
    years: "2025 to 2026",
    company: "MBLM Dubai",
    name: "MBLM",
    code: "MBL", from: "Dec 2025", to: "Nov 2026", span: "1y", path: "Design Specialist",
    location: "Dubai, UAE",
    roles: [{ title: "Design Specialist", dates: "December 2025 to November 2026", duration: "1 year" }],
    description: "Designed five live projects across government, regulated sectors, and AI, on desktop and mobile. Built a 12-column grid with engineering and a reusable UI kit for bilingual portals.",
    logo: "MBLM",
    logoUrl: "/images/timeline-07.webp",
    caseStudy: "/mblm-casestudy"
  },
  {
    years: "2026 to now",
    company: "Créo Global",
    name: "Créo Global",
    code: "CRG", from: "Nov 2026", to: "Now", span: "Ongoing", path: "Senior",
    location: "Dubai, UAE",
    roles: [
      { title: "Senior Design Specialist", dates: "Créo Global" },
      { title: "Senior User Interface Designer", dates: "Dubai South Business Hub Free Zone" },
      { title: "Senior User Interface Designer", dates: "Meydan Free Zone" }
    ],
    description: "Senior design and interface work across Créo Global and two Dubai free zones, Dubai South Business Hub and Meydan.",
    logo: "Créo Global",
    current: true
  }
];

export function Experience() {
  const rowRef = useRef<HTMLOListElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  /** Where each pass starts, measured once per resize so scrolling never has to ask the page for its layout */
  const stops = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const x = useTransform(progress, (v) => (pinned ? -v * distance : 0));
  const planeX = useTransform(progress, (v) => `${v * 100}%`);

  const track = (v: number, max: number) => {
    progress.set(v);
    const left = v * max;
    let best = 0;
    stops.current.forEach((s, i) => { if (Math.abs(s - left) < Math.abs(stops.current[best] - left)) best = i; });
    setActive(max > 0 && left >= max - 40 ? experiences.length - 1 : best);
  };

  // Desktop: pin the section and let vertical scroll drive the row sideways
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const measure = () => {
      const row = rowRef.current;
      if (!row) return;
      const on = mq.matches && !reduce;
      const items = [...row.children] as HTMLElement[];
      const first = items[0].offsetLeft;
      const last = items[items.length - 1];
      stops.current = items.map((el) => el.offsetLeft - first);
      setPinned(on);
      if (on) row.scrollLeft = 0;
      // Same space after the last pass as before the first one
      setDistance(on ? Math.max(0, last.offsetLeft + last.offsetWidth + (first - row.offsetLeft) - row.offsetLeft - row.clientWidth) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [reduce]);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => { if (pinned) track(v, distance); });

  // Phones (and reduced motion): the row is a normal swipeable list
  const onSwipe = () => {
    const row = rowRef.current;
    if (pinned || !row) return;
    const max = row.scrollWidth - row.clientWidth;
    track(max > 0 ? row.scrollLeft / max : 0, max);
  };

  const goTo = (i: number) => {
    const n = Math.max(0, Math.min(experiences.length - 1, i));
    const left = stops.current[n] ?? 0;
    const pin = pinRef.current;
    if (pinned && pin) {
      const t = distance > 0 ? Math.min(1, left / distance) : 0;
      scrollToSmooth(pin.getBoundingClientRect().top + window.scrollY + t * (pin.offsetHeight - window.innerHeight));
      return;
    }
    rowRef.current?.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  };

  const year = experiences[active].from.slice(-4);

  return (
    <section id="experience" className="relative bg-paper text-ink">
      <div ref={pinRef} style={{ height: pinned ? `calc(100svh + ${distance}px)` : undefined }}>
      <div className={`relative overflow-clip py-12 md:py-0 ${pinned ? 'sticky top-0 h-[100svh] flex flex-col justify-center pt-[84px] [@media(max-height:780px)]:justify-end [@media(max-height:780px)]:pb-2' : ''}`}>
      {/* The year of the leading pass, huge and quiet behind the row (a pseudo-element, so it stays out of the text flow) */}
      <motion.span
        key={year}
        aria-hidden="true"
        data-year={year}
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-0 bottom-0 translate-y-[18%] pointer-events-none select-none font-display leading-none text-ink/[0.05] after:content-[attr(data-year)] text-[38vw] md:text-[30vw]"
      />

      <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-14 flex items-end justify-between gap-6">
        <SectionHeader title="Experience," muted="May 2018 to present." note={<span className="t-label text-ink">8+ years · 13 roles</span>} className="!mb-6 [@media(max-height:820px)]:!mb-4 flex-1" />
        <div className="hidden md:flex gap-3 mb-6 [@media(max-height:820px)]:mb-4 shrink-0">
          <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous role" className="w-12 h-12 rounded-full border border-ink flex items-center justify-center hover:bg-ink hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} disabled={active === experiences.length - 1} aria-label="Next role" className="w-12 h-12 rounded-full border border-ink flex items-center justify-center hover:bg-ink hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.ol
        ref={rowRef}
        onScroll={onSwipe}
        style={{ x }}
        aria-label="Experience, oldest first"
        className={`relative flex gap-5 md:gap-6 scroll-px-6 md:scroll-px-14 px-6 md:px-14 pt-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${pinned ? '' : 'overflow-x-auto snap-x snap-mandatory'}`}
      >
        {experiences.map((exp, i) => (
          <motion.li
            key={exp.company}
            onFocus={(e) => { if (pinned && (e.target as HTMLElement).matches(':focus-visible')) goTo(i); }}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="snap-start shrink-0 flex [perspective:1200px]"
          >
            <motion.div
              className="flex"
              animate={{ opacity: i === active || reduce ? 1 : 0.92, y: i === active ? -6 : 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 28 }}
            >
              <Tilt><Ticket exp={exp} /></Tilt>
            </motion.div>
          </motion.li>
        ))}
      </motion.ol>

      {/* Flight path: a plane flies along the timeline as the row moves; the dots jump to a pass */}
      <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-14 mt-2">
        <div className="relative h-8">
          <div className="absolute left-3 right-3 top-1/2 border-t-2 border-dashed border-line" aria-hidden="true" />
          <motion.div className="absolute left-3 right-3 top-1/2 h-0.5 -translate-y-1/2 bg-ink" style={{ scaleX: progress, originX: 0 }} aria-hidden="true" />
          <ol className="absolute inset-0 flex items-center justify-between">
            {experiences.map((exp, i) => (
              <li key={exp.company}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${exp.logo}, ${exp.years}`}
                  aria-current={i === active ? 'step' : undefined}
                  className="group w-6 h-6 flex items-center justify-center"
                >
                  <span className={`block rounded-full transition-[width,height,background-color,scale,box-shadow] duration-300 group-hover:scale-125 ${i === active ? 'w-3.5 h-3.5 bg-accent ring-4 ring-accent/20' : i < active ? 'w-2.5 h-2.5 bg-ink' : 'w-2.5 h-2.5 bg-paper border-2 border-ink/40'}`} />
                </button>
              </li>
            ))}
          </ol>
          <motion.div aria-hidden="true" className="absolute left-3 right-3 top-1/2 pointer-events-none" style={{ x: planeX }}>
            <span className="absolute left-0 -translate-x-1/2 -translate-y-[160%] text-ink text-xl">✈</span>
          </motion.div>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
}

/** Tilts its child toward the cursor in 3D */
function Tilt({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const cfg = { stiffness: 220, damping: 20 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), cfg);
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), cfg);
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      className="relative flex rounded-3xl [transform-style:preserve-3d]"
      style={{ rotateX, rotateY }}
      whileHover={{ scale: 1.02 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => { px.set(0.5); py.set(0.5); }}
    >
      {children}
    </motion.div>
  );
}

/** Deterministic barcode bars from the company code */
function Barcode({ seed }: { seed: string }) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const bars = Array.from({ length: 38 }, (_, i) => {
    h = (h * 1103515245 + 12345) >>> 0;
    return { w: 1 + (h % 3), gap: i % 5 === 4 ? 3 : 1.5 };
  });
  return (
    <div className="flex items-stretch h-9" aria-hidden="true">
      {bars.map((b, i) => <span key={i} className="bg-ink block" style={{ width: b.w, marginRight: b.gap }} />)}
    </div>
  );
}

function Ticket({ exp }: { exp: Job }) {
  return (
    <article className="relative h-full w-[82vw] max-w-[400px] md:w-[460px] md:max-w-none bg-white rounded-3xl overflow-hidden flex flex-col">
      {/* Stub */}
      <header className="px-6 pt-5 pb-5 md:[@media(max-height:780px)]:pt-4 md:[@media(max-height:780px)]:pb-4 bg-ink-soft text-white">
        <div className="flex items-center justify-between t-label">
          {exp.current ? (
            <span className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-success motion-safe:animate-pulse" aria-hidden="true" /> Now boarding</span>
          ) : (
            <span className="text-muted-dark">Boarding pass</span>
          )}
        </div>
        <div className="flex items-end justify-between gap-4 mt-5">
          <div className="min-w-0">
            <h3 className="t-display-m truncate">{exp.name}</h3>
            <p className="t-body-s text-muted-dark mt-1 truncate">{[exp.tagline, exp.location].filter(Boolean).join(" · ") || "\u00A0"}</p>
          </div>
          <div className="w-20 aspect-[16/10] bg-white rounded-xl overflow-hidden shrink-0">
            {exp.logoUrl
              ? <img src={exp.logoUrl} alt={`${exp.logo} logo`} width={476} height={312} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              : <span aria-hidden="true" className="w-full h-full flex items-center justify-center text-ink font-bold text-xl">{exp.name.split(' ')[0]}</span>}
          </div>
        </div>
      </header>

      {/* Flight details */}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-6 pt-5">
        <div><dt className="t-label text-muted">From</dt><dd className="t-heading mt-1">{exp.from}</dd></div>
        <div className="text-right"><dt className="t-label text-muted">To</dt><dd className="t-heading mt-1">{exp.to}</dd></div>
        <div className="md:[@media(max-height:780px)]:hidden"><dt className="t-label text-muted">Duration</dt><dd className="t-body-s mt-1">{exp.span}</dd></div>
        <div className="text-right md:[@media(max-height:780px)]:hidden"><dt className="t-label text-muted">Class</dt><dd className="t-body-s mt-1">{exp.path}</dd></div>
      </dl>

      {/* Perforation */}
      <div className="relative my-4 md:[@media(max-height:780px)]:my-3" aria-hidden="true">
        <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-paper" />
        <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-paper" />
        <div className="mx-6 border-t-2 border-dashed border-line" />
      </div>

      {/* Roles, most recent first */}
      <ol className="px-6 space-y-2">
        {exp.roles.map((role, r) => (
          <li key={role.title + role.dates} className={`border rounded-xl px-3 py-2 ${r === 0 ? "border-ink" : "border-line"}`}>
            <p className="t-label">{role.title}</p>
            <p className="t-body-s text-muted mt-0.5">{role.dates}{role.duration && ` · ${role.duration}`}</p>
          </li>
        ))}
      </ol>

      <p className="t-body-s text-muted px-6 mt-3 md:[@media(max-height:980px)]:hidden">{exp.description}</p>

      <footer className="mt-auto px-6 pt-4 pb-5 md:[@media(max-height:780px)]:pb-4 flex items-end justify-between gap-4">
        <Barcode seed={exp.code} />
        {exp.caseStudy && (
          <a href={exp.caseStudy} className="group inline-flex items-center gap-2 t-label">
            Board <span className="sr-only">the {exp.logo} case study</span>
            <span aria-hidden="true" className="w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center motion-safe:transition-transform group-hover:translate-x-1">→</span>
          </a>
        )}
      </footer>
    </article>
  );
}
