import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useEffect, type CSSProperties, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { scrollToImmediate } from '../lib/smoothScroll';
import { SectionHeader } from './SectionHeader';

interface Project {
  slug: string;
  meta: { role: string; impact: string };
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  /** The image is a page screenshot with its own background, so the wide tile frames it and runs it off the corner */
  screenshot?: boolean;
  /** Full-bleed art behind the text, in place of a floating screenshot. `shade` keeps text readable over a photo. */
  cover?: { layers: { src: string; className: string; style?: CSSProperties }[]; shade?: string; /** A logo sits top right, so the subtitle wraps before it on a phone */ logoRight?: boolean };
  /** A working version to open next to the case study */
  live?: { href: string; label: string };
  highlights?: string[];
  /** Client cards shown as a grid instead of one screenshot */
  gallery?: { src: string; alt: string }[];
  /** Hover label when the link is not this project's own case study */
  cta?: string;
  /** Extra proof for the wide tile */
  stats?: { value: string; label: string }[];
  chips?: string[];
  /** The project's own color, used only behind its screenshots */
  brandColor: string;
  href?: string;
}

const projects: Project[] = [
  {
    slug: "juno",
    meta: { role: "Brand, web and design system", impact: "9 pages in 1 week" },
    title: "Juno",
    subtitle: "AI chief of staff, marketing site",
    description: "Every AI assistant site makes the same promise. I made Juno stand out by showing it do real work and ask before it acts, and rebuilt its story, design system, and nine pages in one week.",
    image: "/images/juno-card.webp",
    screenshot: true,
    stats: [
      { value: "9", label: "Pages" },
      { value: "1 week", label: "Timeline" },
      { value: "1", label: "Design system" },
    ],
    brandColor: "#101B5C",
    href: "/juno-casestudy"
  },
  {
    slug: "mblm",
    meta: { role: "Design Specialist", impact: "3 portals, 1 AI product" },
    title: "MBLM",
    subtitle: "Government and enterprise work, Dubai",
    description: "Government websites people have to use: portals for VARA, the UAE Financial Intelligence Unit and Dubai World Trade Centre, designed in Arabic and English. Plus allumni, MBLM's award-winning AI product.",
    gallery: [
      { src: "/images/mblm-vara.webp", alt: "VARA, Virtual Assets Regulatory Authority" },
      { src: "/images/mblm-fiu.webp", alt: "Financial Intelligence Unit, UAE" },
      { src: "/images/mblm-dwtc.webp", alt: "Dubai World Trade Centre" },
      { src: "/images/mblm-allumni.webp", alt: "allumni" },
    ],
    brandColor: "#1C1C1C",
    href: "/mblm-casestudy"
  },
  {
    slug: "salams",
    meta: { role: "First design hire to Senior", impact: "Acquired by Match Group" },
    title: "Salams",
    subtitle: "Consumer app redesign, acquired by Match Group",
    description: "I led the full redesign: home, explore, matches, chat, events, and profile. I also designed onboarding and the identity attributes made for Muslim dating.",
    image: "/images/work-01.webp",
    brandColor: "#FF5186",
    href: "/salams-casestudy"
  },
  {
    slug: "unita",
    meta: { role: "Sole designer", impact: "10+ modules" },
    title: "Unita",
    subtitle: "Global B2B verified business network",
    description: "B2B directories look like spreadsheets nobody can vouch for. As the sole designer, I made Unita's verification visible on every listing, replaced filters with one AI search bar, and built the design system from scratch across 10+ modules.",
    image: "/images/work-04.webp",
    brandColor: "#0A2E2E",
    href: "/unita-casestudy"
  },
  {
    slug: "snapflow",
    meta: { role: "Concept, design and build", impact: "Self-initiated redesign" },
    title: "Snapflow",
    subtitle: "Homepage redesign concept, agentic design system",
    description: "A self-initiated redesign of Snapflow's homepage: same facts and copy, a new story, and the product shown in motion. Designed and built as a working site in English and Spanish, to pitch as a live link.",
    image: "/images/snapflow-after.webp",
    brandColor: "#0B0F15",
    href: "/snapflow-casestudy"
  },
  {
    slug: "docsalot",
    meta: { role: "Concept, design and build", impact: "Homepage redesign concept" },
    title: "DocsAlot",
    subtitle: "Homepage redesign concept, docs for people and AI",
    description: "DocsAlot's homepage talked about AI-readable docs. I redesigned it to show them: a Human / Machine switch flips the page into what agents read, a scroll story shows stale docs causing a wrong answer, and one main action per section.",
    image: "/images/docsalot-hero.webp",
    brandColor: "#2563EB",
    href: "/docsalot-casestudy"
  },
  {
    slug: "adnoc",
    meta: { role: "Event experience, Game UI, Kiosk", impact: "4 projects, 3 events" },
    title: "ADNOC",
    subtitle: "F1 games, tug of war and a marathon",
    description: "Pump a tire. Pull a rope. Write in the sand. Plan a marathon. Four event projects, designed for the Abu Dhabi Grand Prix, the Liwa festival and the ADNOC Abu Dhabi Marathon.",
    cover: {
      layers: [
        { src: "/images/adnoc-cover.webp", className: "inset-0 w-full h-full object-cover object-[66%_100%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.03]" },
        { src: "/images/adnoc-logo.webp", className: "right-6 md:right-8 top-6 md:top-8 w-[92px] sm:w-[150px] h-auto" },
      ],
      shade: "linear-gradient(to bottom, #04123AB3 0%, #04123A00 42%, #04123A00 58%, #04123AE6 100%)",
      logoRight: true,
    },
    brandColor: "#04123A",
    href: "/adnoc-casestudy"
  },
  {
    slug: "zewards",
    meta: { role: "Design Manager", impact: "+38% repeat visits" },
    title: "Zewst",
    subtitle: "Zewards loyalty platform, Zewst ecosystem",
    description: "As Design Manager, I owned Zewards end to end across the consumer app, business app, and marketing site. Repeat visits rose 38% and first-time activation got 2.3x faster.",
    image: "/images/work-02.webp",
    stats: [
      { value: "+38%", label: "Visits" },
      { value: "2.3x", label: "Activation" },
      { value: "500+", label: "Merchants" },
    ],
    brandColor: "#2A1250",
    href: "/zewards-casestudy"
  }
];

/** Event, game and kiosk work */
const eventProjects: Project[] = [
  {
    slug: "live-aldar",
    meta: { role: "Event experience, Game UI, Large format", impact: "43 screens, 7 experiences" },
    title: "Live Aldar",
    subtitle: "One pass into seven race weekend experiences",
    description: "Race a jet ski. Chase the fastest lap of Yas Marina. Spin for a prize. I designed seven experiences for Aldar at the Abu Dhabi Grand Prix 2026, all opened by one QR pass.",
    cover: {
      layers: [
        { src: "/images/live-aldar-cover.webp", className: "inset-0 w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.04] object-[50%_100%]" },
        { src: "/images/live-aldar-logo.webp", className: "right-6 md:right-8 top-6 md:top-8 w-[92px] sm:w-[132px] md:max-lg:w-[92px] h-auto" },
      ],
      shade: "linear-gradient(to bottom, #0E1B20E0 0%, #0E1B2099 26%, #0E1B2000 50%, #0E1B2000 66%, #0E1B20E6 100%)",
      logoRight: true,
    },
    brandColor: "#0E1B20",
    href: "/live-aldar-casestudy",
  },
  {
    slug: "dubai-municipality",
    meta: { role: "Event experience, Bilingual EN/AR, AI, Web app", impact: "3 experiences, 2 languages" },
    title: "Dubai Municipality",
    subtitle: "Step into old Dubai, then imagine the next one",
    description: "Travel through eight eras of Dubai. Take your photo in the old city. Then send an idea for its future to a giant LED wall. Three connected experiences for Dubai Municipality’s stand at GITEX 2026.",
    cover: {
      layers: [
        { src: "/images/dubai-municipality-cover.webp", className: "inset-0 w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.04] object-[50%_100%]" },
        { src: "/images/dubai-municipality-logo.svg", className: "left-6 md:left-8 bottom-[152px] lg:bottom-[120px] w-[210px] md:max-lg:w-[210px] sm:w-[260px] h-auto" },
      ],
      shade: "linear-gradient(to top, #070C18 0%, #070C18D9 24%, #070C1800 48%)",
    },
    brandColor: "#070C18",
    href: "/dubai-municipality-casestudy",
  },
  {
    slug: "duroor",
    meta: { role: "Game design, Culture, Design and build", impact: "27 screens, playable online" },
    title: "Live by the Duroor",
    subtitle: "A year of Emirati life, told through the stars",
    description: "The Duroor is the traditional Emirati star calendar. I turned it into a year you can play. Choose the life of a pearl diver, a fisherman or a date farmer, turn the wheel, and decide what to do at each stop.",
    cover: {
      layers: [
        { src: "/images/duroor-wheel.webp", className: "left-1/2 top-[36%] w-[150%] sm:w-[124%] max-w-none h-auto -translate-x-1/2 motion-safe:transition-transform motion-safe:duration-[1200ms] motion-safe:ease-out group-hover:rotate-[10deg]" },
      ],
      shade: "linear-gradient(to top, #CFA052 0%, #CFA052F2 19%, #CFA05200 36%)",
    },
    brandColor: "#CFA052",
    href: "/duroor-casestudy",
    live: { href: "https://al-hosn-coral.vercel.app", label: "Play the game" },
  },
  {
    slug: "a2rl-stem",
    meta: { role: "Kiosk, Education, Design system", impact: "10 kiosk flows, 1 system" },
    title: "Path 2 A2RL STEM",
    subtitle: "One passport, ten touchscreen flows",
    description: "Ten touchscreen flows for Path 2 A2RL, a STEM program for students and families. Visitors tap a passport, get a hello by name, then explore drones, robotics, electric racing, a lunar rover and an underwater robot.",
    cover: {
      layers: [
        { src: "/images/a2rl-stem-car.webp", className: "left-1/2 bottom-[21%] w-[100%] max-w-[580px] h-auto -translate-x-1/2 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:-translate-x-[46%]" },
        { src: "/images/a2rl-stem-logo.webp", className: "hidden sm:block md:max-xl:hidden right-8 top-6 md:top-8 w-[150px] h-auto" },
      ],
      shade: "linear-gradient(to top, #110F46 0%, #110F46CC 14%, #110F4600 32%)",
    },
    brandColor: "#110F46",
    href: "/a2rl-stem-casestudy",
  },
];

interface FeaturedWorkProps {
  onOpenCaseStudy?: (slug: string) => void;
  onOpenAll?: () => void;
}

const ALL = [...projects, ...eventProjects];
const pick = (...slugs: string[]) => slugs.flatMap((s) => ALL.filter((p) => p.slug === s));

/** The four on the homepage. The first is the big tile, the last is the wide one. */
const FEATURED = pick('salams', 'mblm', 'unita', 'juno');

/** Everything, on /case-studies */
const PRODUCTS = pick('salams', 'mblm', 'unita', 'juno', 'snapflow', 'docsalot', 'zewards');
const EVENTS = pick('adnoc', 'live-aldar', 'dubai-municipality', 'duroor', 'a2rl-stem');

/** One big tile, singles in threes, then a full-width closer */
const spanFor = (i: number, total: number) =>
  i === 0 ? 'lg:col-span-2 lg:row-span-2' : i === total - 1 ? 'lg:col-span-3' : 'lg:col-span-1';

function Bento({ items, onOpen }: { items: Project[]; onOpen?: (slug: string) => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 lg:auto-rows-[minmax(300px,auto)] gap-4 md:gap-5">
      {items.map((project, i) => (
        <Tile key={project.slug} project={project} index={i} total={items.length} className={spanFor(i, items.length)} onOpen={onOpen} />
      ))}
    </div>
  );
}

/** Light brand colors need dark text */
function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  // 135 so dark text goes on mid-tones like the Salams pink, where white is too faint to read
  return 0.299 * r + 0.587 * g + 0.114 * b > 135;
}

export function FeaturedWork({ onOpenCaseStudy, onOpenAll }: FeaturedWorkProps) {
  return (
    <section id="work" className="relative z-30 bg-paper text-ink py-16 md:py-24 px-6 md:px-14">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          title="Featured work,"
          muted="my four best."
          note="Each one opens a full case study: the problem, my role, the decisions, and what changed."
        />
        <Bento items={FEATURED} onOpen={onOpenCaseStudy} />
        <div className="mt-10 md:mt-14 flex justify-center">
          <a
            href="/case-studies"
            onClick={(e) => { if (onOpenAll && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); onOpenAll(); } }}
            className="group inline-flex items-center gap-4 rounded-full bg-ink text-white pl-7 pr-2 py-2 t-label"
          >
            See all {ALL.length} case studies
            <span className="w-12 h-12 rounded-full bg-accent text-ink flex items-center justify-center motion-safe:transition-transform group-hover:rotate-45" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** /case-studies: every project, products first, then event work */
export function AllCaseStudies({ onOpenCaseStudy }: FeaturedWorkProps) {
  useEffect(() => { scrollToImmediate(0); }, []);
  return (
    <>
      <section className="bg-ink text-white px-6 md:px-14 pt-32 md:pt-40 pb-14 md:pb-20">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
          <h1 className="t-display-xl">Case studies</h1>
          <p className="t-body-l text-muted-dark max-w-[440px] lg:pb-2">Apps, platforms, government portals, websites, and games on very big screens. Pick one to see the problem, my role, and the decisions behind it.</p>
        </div>
      </section>
      <section className="bg-paper text-ink px-6 md:px-14 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="t-display-l mb-8 md:mb-12">Products and websites</h2>
          <Bento items={PRODUCTS} onOpen={onOpenCaseStudy} />
          <h2 className="t-display-l mt-20 md:mt-28 mb-8 md:mb-12">Games, kiosks and big screens</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {EVENTS.map((project, i) => (
              <div key={project.slug} className={`relative ${EVENTS.length % 2 && i === 0 ? 'md:col-span-2' : ''}`}>
                <Tile project={project} index={i % 2} className="h-full min-h-[480px] lg:min-h-[520px]" onOpen={onOpenCaseStudy} />
                {project.live && (
                  <a href={project.live.href} target="_blank" rel="noreferrer" className="absolute z-30 left-6 top-[132px] md:left-8 md:top-[140px] xl:left-auto xl:right-7 xl:top-7 t-label rounded-full bg-white text-ink px-4 py-2.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-accent">
                    {project.live.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** With a `total`, the first tile is the big one and the last is the wide one */
function Tile({ project, index, total, className, onOpen }: { project: Project; index: number; total?: number; className: string; onOpen?: (slug: string) => void }) {
  const reduce = useReducedMotion();
  const light = isLight(project.brandColor);
  const big = total !== undefined && index === 0;
  const wide = total !== undefined && index === total - 1;
  const ink = light ? 'text-ink' : 'text-white';
  const soft = light ? 'text-ink/80' : 'text-white/95';

  const open = (e: MouseEvent) => {
    if (onOpen && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      onOpen(project.slug);
    }
  };

  return (
    <motion.a
      href={project.href}
      onClick={open}
      data-cursor-label={project.title}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative block overflow-hidden rounded-3xl md:rounded-[32px] min-h-[380px] ${ink} ${className} focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-accent`}
      style={{ backgroundColor: project.brandColor }}
    >
      {project.cover && <Cover cover={project.cover} />}
      <div className={`relative h-full flex ${wide ? 'flex-col md:flex-row' : 'flex-col'}`}>
        {/* Top bar and title */}
        <div className={`relative z-10 p-6 md:p-8 flex flex-col ${wide ? 'md:w-[52%] lg:w-[58%] xl:w-1/2' : ''}`}>
          <div>
            <h3 className={big ? 't-display-l' : 't-display-m'}>{project.title}</h3>
            <p className={`t-body-s mt-2 ${project.cover ? (light ? 'text-ink/80' : 'text-white/95') : soft} ${project.cover?.logoRight ? 'max-sm:max-w-[60%] md:max-lg:max-w-[60%] lg:max-xl:max-w-[55%]' : ''}`}>{project.subtitle}</p>
          </div>
          {wide && project.stats && (
            <div className="mt-6">
              <dl className={`grid grid-cols-[repeat(3,auto)] justify-between gap-2 xl:gap-4 border-y py-4 ${light ? 'border-ink/15' : 'border-line-dark'}`}>
                {project.stats.map((st) => (
                  <div key={st.label}>
                    <dt className={`t-label ${soft}`}>{st.label}</dt>
                    <dd className="t-display-m mt-1.5">{st.value}</dd>
                  </div>
                ))}
              </dl>
              {project.chips && (
                <ul className="flex flex-wrap gap-2 mt-4">
                  {project.chips.map((c) => (
                    <li key={c} className={`t-label rounded-full border px-3 py-1.5 ${light ? 'border-ink/25' : 'border-line-dark'}`}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {wide && <ImpactRow project={project} light={light} hideImpact className="hidden md:flex mt-6" />}
        </div>

        {/* The work itself */}
        <div className={`relative flex-1 flex items-center justify-center px-6 ${project.cover ? 'min-h-[240px]' : project.image ? (big ? 'min-h-[260px] lg:min-h-[420px]' : wide ? (project.screenshot ? 'min-h-[220px] md:min-h-[400px] lg:min-h-[440px]' : 'min-h-[220px] md:min-h-[300px]') : 'min-h-[260px] lg:min-h-[240px]') : ''}`}>
          {project.cover ? null : wide && project.screenshot ? (
            <img
              src={project.image}
              alt={`${project.title} product screens`}
              width={1200}
              height={900}
              loading="lazy" decoding="async"
              className="absolute left-6 right-6 top-0 bottom-0 w-[calc(100%-48px)] h-full rounded-2xl md:left-4 lg:left-10 md:right-0 md:top-10 md:w-[calc(100%-16px)] lg:w-[calc(100%-40px)] md:h-[calc(100%-40px)] md:rounded-none md:rounded-tl-2xl object-cover object-top outline outline-1 outline-white/15 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out md:group-hover:-translate-x-2 md:group-hover:-translate-y-2 md:group-hover:scale-[1.03] origin-bottom-right"
            />
          ) : project.image ? (
            <img
              src={project.image}
              alt={`${project.title} product screens`}
              width={2000}
              height={2000}
              loading="lazy" decoding="async"
              className={`absolute inset-0 w-full h-full object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out ${big ? 'scale-[0.96] group-hover:scale-[1.02]' : wide ? 'scale-100 group-hover:scale-[1.05]' : 'scale-[0.9] group-hover:scale-[0.96]'} group-hover:-rotate-1`}
            />
          ) : project.gallery ? (
            <ul className="w-full grid grid-cols-2 gap-2 py-2">
              {project.gallery.map((g, n) => (
                <li
                  key={g.src}
                  className="overflow-hidden rounded-xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:-translate-y-1"
                  style={{ transitionDelay: `${n * 60}ms` }}
                >
                  <img src={g.src} alt={g.alt} width={960} height={540} loading="lazy" decoding="async" className="w-full aspect-video object-cover" />
                </li>
              ))}
            </ul>
          ) : (
            <ol className="w-full flex flex-col gap-2 py-2">
              {project.highlights?.map((item, n) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-full border border-line-dark px-4 py-2.5 motion-safe:transition-transform motion-safe:duration-500 group-hover:translate-x-2"
                  style={{ transitionDelay: `${n * 50}ms` }}
                >
                  <span className="t-label">{item}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {!wide && <ImpactRow project={project} light={light} className="relative z-10 p-6 md:p-8 pt-4 md:pt-4" />}
        {wide && <ImpactRow project={project} light={light} className="md:hidden relative z-10 p-6 pt-4" />}
      </div>

      {/* Summary slides up on hover (desktop) */}
      <div className="hidden lg:block absolute inset-x-3 bottom-3 z-20 rounded-2xl bg-ink-soft text-white p-5 translate-y-[120%] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out">
        <p className="t-body-s text-muted-dark">{project.description}</p>
        <p className="t-label mt-3 flex items-center gap-2">{project.cta ?? 'View case study'} <ArrowUpRight size={14} aria-hidden="true" /></p>
      </div>
    </motion.a>
  );
}

/** Layers of art that fill the tile, then a shade behind the text */
function Cover({ cover }: { cover: NonNullable<Project['cover']> }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {cover.layers.map((layer, i) => (
        // The first layer is the art, so the shade sits above it and below any logo
        <Fragment key={layer.src}>
          <img src={layer.src} alt="" loading="lazy" decoding="async" className={`absolute ${layer.className}`} style={layer.style} />
          {i === 0 && cover.shade && <div className="absolute inset-0" style={{ background: cover.shade }} />}
        </Fragment>
      ))}
    </div>
  );
}

function ImpactRow({ project, light, hideImpact = false, className = '' }: { project: Project; light: boolean; hideImpact?: boolean; className?: string }) {
  return (
    <div className={`flex items-end justify-between gap-4 ${className}`}>
      <div>
        <p className={`t-label ${light ? 'text-ink/80' : 'text-white/95'}`}>{project.meta.role}</p>
        <p className="t-heading mt-1">{hideImpact ? 'View case study' : project.meta.impact}</p>
      </div>
      <span aria-hidden="true" className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-45 ${light ? 'bg-ink text-white' : 'bg-white text-ink'}`}>
        <ArrowUpRight size={20} />
      </span>
    </div>
  );
}
