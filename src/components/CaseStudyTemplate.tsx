import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Fragment, useEffect, type CSSProperties, type ReactNode } from 'react';
import { CaseStudyLeadership, type LeadershipContent } from './CaseStudyLeadership';
import { scrollToImmediate } from '../lib/smoothScroll';
import { Footer } from './Footer';
import { Header } from './Header';
import { nextCaseStudy } from '../caseStudyOrder';
import { BeforeAfter, Bilingual, NextUp, Reel, type ReelContent, HeroCards, type HeroCard, Contrast, GridDemo, Projects, Showcase, Explorer, Flow, FullPage, HorizontalStory, PagesStrip, Screens, Stats, StoryBeats, Tokens, type BeforeAfterContent, type BilingualContent, type ContrastContent, type ProjectsContent, type ShowcaseContent, type ExplorerContent, type FlowContent, type FullPageContent, type PagesContent, type ScreensContent, type StatsContent, type StoryContent, type TokensContent } from './CaseStudyExtras';

/*
 * One template for every case study, built from the Salams layout.
 * Every section is optional: a case study shows only the sections it has real content for.
 */

export interface CsImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  theme: {
    /** Hero, gap and research backgrounds */
    primary: string;
    /** Set when the primary color is too bright for white text */
    inkOnPrimary?: boolean;
    /** Headings and highlights on light backgrounds */
    accent: string;
    /** "Why it mattered" background */
    soft: string;
    /** Design system background */
    highlight: string;
    /** Callout and insight backgrounds */
    cream: string;
    /** Strategy background */
    tint: string;
  };
  /** No small captions above headings, and the hero leads with one full-width screen */
  plain?: boolean;
  roles: { label: string; value: string }[];
  /** Small line under the hero facts, e.g. the agency the client hired */
  credit?: string;
  /** Link to the shipped product, shown under the hero facts */
  live?: { href: string; label: string };
  /** More outbound links beside the main one, e.g. each client site, or before and after */
  links?: { href: string; label: string }[];
  heroImage?: CsImage;
  /** A cycling deck of project cards, shown in place of the hero image */
  heroCards?: HeroCard[];
  /** Enlarge a hero image that has built-in padding */
  heroScale?: number;
  context?: { title: string; body: ReactNode; highlights?: ReactNode[] };
  problem?: { image?: CsImage; questions: { q: string; a: string }[] };
  mattered?: { label: string; statement: string; note?: string }[];
  quote?: { label: string; text: string; flow?: string };
  problemSpaces?: { title: string; image?: CsImage; questions: string[] }[];
  /** Heading and column label for the problem spaces (defaults match Salams) */
  problemSpacesTitle?: string;
  problemSpaceLabel?: string;
  gap?: { lead: string; statement: ReactNode; image?: CsImage };
  strategy?: { statement: ReactNode; screens: { image: CsImage; caption: string }[]; wide?: boolean };
  research?: { title: string; body: ReactNode; image?: CsImage };
  synthesis?: { label: string; title: string; points: string[]; quote?: string };
  insights?: { title: string; body: ReactNode; image?: CsImage };
  ethos?: { title: string; principles: { title: string; body: string; icon?: LucideIcon; image?: CsImage }[] };
  solutions?: { modules: { tag: string; title: string; body: ReactNode; image?: CsImage; frame?: 'phone' | 'screen' }[] };
  designSystem?: { title: string; body: ReactNode; images?: CsImage[]; grid?: boolean; tokens?: TokensContent; chips?: string[]; columns?: number };
  /** A muted video reel, shown after the before and after */
  reel?: ReelContent;
  /** Drag slider between the old design and the new one, shown after the context */
  beforeAfter?: BeforeAfterContent;
  /** Stacking cards, one per project, shown after the problem */
  projects?: ProjectsContent;
  /** A screen that flips between English and Arabic, shown after the projects */
  bilingual?: BilingualContent;
  /** A bento of another product's screens, shown before the design system */
  showcase?: ShowcaseContent;
  /** The category norm against this product, row by row, shown after the context */
  contrast?: ContrastContent;
  /** Animated step-by-step process, shown after the context */
  flow?: FlowContent;
  /** Tabbed tour of the product's pages, shown after the detailed solution */
  explorer?: ExplorerContent;
  /** A whole page scrolled inside a browser frame, shown before the story */
  fullPage?: FullPageContent;
  /** Scroll-driven story with a sticky, crossfading screen */
  story?: StoryContent;
  /** Endless strip of every page, shown after the detailed solution */
  pages?: PagesContent;
  /** Count-up delivery numbers, shown before "Behind the work" */
  stats?: StatsContent;
  /** Large screens with a short caption each, shown right after the hero */
  screens?: ScreensContent[];
  /** Left out when there is nothing confirmed to say about leading the work */
  leadership?: LeadershipContent;
  footerFacts: string[];
}

const ink = '#121115';

/** Fades and rises a block into view once */
function Reveal({ children, className = '', delay = 0, x = 0, y = 16 }: { children: ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: Math.min(x, 16), y: Math.min(y, 20) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, delay: Math.min(delay, 0.2), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Bullets({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-4 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span className="mt-1.5 text-xs" style={{ color: ink }}>•</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Shot({ image, frame = 'phone', className = '' }: { image: CsImage; frame?: 'phone' | 'screen'; className?: string }) {
  return (
    <img
      width={image.width}
      height={image.height}
      loading="lazy" decoding="async"
      src={image.src}
      alt={image.alt}
      className={`w-full h-auto object-contain ${frame === 'phone' ? 'rounded-[40px] border-[8px] border-[#121115] shadow-2xl' : 'rounded-[20px] shadow-2xl'} ${className}`}
    />
  );
}

export function CaseStudyTemplate({ data, onClose, onOpen }: { data: CaseStudy; onClose: () => void; onOpen?: (slug: string) => void }) {
  const next = nextCaseStudy(data.slug);
  useEffect(() => { scrollToImmediate(0); }, [data.slug]);

  const t = data.theme;
  const id = (s: string) => `${data.slug}-${s}`;
  // Long names (Snapflow) get a smaller title and no overlap, so the product never covers letters
  const longTitle = data.title.length > 6;
  // Names of several words wrap instead of running off the page
  const wrapTitle = data.plain && data.title.length > 9;
  const vars = {
    '--cs-primary': t.primary,
    '--cs-accent': t.accent,
    '--cs-soft': t.soft,
    '--cs-highlight': t.highlight,
    '--cs-cream': t.cream,
    '--cs-tint': t.tint,
  } as CSSProperties;


  return (
    <div style={vars} data-ink-on-primary={t.inkOnPrimary || undefined} className="bg-[#FAF8F5] text-[#121115] min-h-screen relative font-sans selection:bg-[var(--cs-accent)] selection:text-white">
      <Header />

      {/* 1. Hero: same language as the homepage hero. The title sits huge, the product rises in front of it */}
      <section className="relative bg-[var(--cs-primary)] text-white overflow-hidden pt-28 md:pt-32 pb-12 md:pb-16 px-6 md:px-14" id={id('hero')}>
        <div className="max-w-[1500px] mx-auto">

          {wrapTitle ? (
            <h1 aria-label={data.title} className="relative z-10 mt-4 font-display uppercase leading-[0.95] tracking-[-0.01em] text-[15vw] md:text-[10vw] min-[1500px]:text-[150px] flex flex-wrap gap-x-[0.24em] select-none">
              {data.title.split(' ').map((w, n) => (
                <Fragment key={n}>
                {n > 0 && ' '}
                <span aria-hidden="true" className="block overflow-hidden pt-[0.08em]">
                  <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + n * 0.08, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span>
                </span>
                </Fragment>
              ))}
            </h1>
          ) : <h1 aria-label={data.title} className={`relative z-10 mt-4 font-display uppercase leading-[0.85] tracking-[-0.01em] ${longTitle ? 'text-[17vw] md:text-[13vw] min-[1500px]:text-[195px]' : 'text-[24vw] md:text-[18vw] min-[1500px]:text-[270px]'} flex overflow-hidden pt-[0.08em] select-none`}>
            {data.title.split('').map((c, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
          </h1>}

          {data.plain && data.heroImage && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 md:mt-8"
            >
              <img width={data.heroImage.width} height={data.heroImage.height} fetchPriority="high" src={data.heroImage.src} alt={data.heroImage.alt} className="w-full h-auto rounded-[20px] md:rounded-[24px] border border-white/10 select-none" />
            </motion.div>
          )}

          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 ${data.plain ? 'mt-10 md:mt-14' : 'items-end mt-6 lg:mt-0'}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`relative z-30 order-2 lg:order-1 ${data.plain ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14' : 'lg:col-span-5 space-y-8 lg:pt-10'}`}
            >
              <p className="t-body-l text-white">{data.tagline}</p>
              <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 ${data.plain ? '' : 'border-t border-white/25 pt-6'}`}>
                {data.roles.map((r) => (
                  <div key={r.label}>
                    <dt className="t-label text-white/85">{r.label}</dt>
                    <dd className="t-heading mt-1">{r.value}</dd>
                  </div>
                ))}
                {data.credit && <div className="col-span-2 t-body-s text-white/75">{data.credit}</div>}
              </dl>
              {(data.live || data.links) && (
                <div className="flex flex-wrap items-center gap-3">
                  {data.live && (
                    <a
                      href={data.live.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-white text-[#121115] pl-5 pr-1.5 py-1.5 t-label hover:bg-[var(--cs-accent)] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {data.live.label}
                      <span aria-hidden="true" className="w-9 h-9 rounded-full bg-[var(--cs-accent)] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[var(--cs-accent)] group-hover:rotate-45 transition-transform">
                        <ArrowUpRight size={18} />
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  {data.links?.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-3 t-label text-white/90 hover:bg-white hover:text-[#121115] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {l.label}
                      <ArrowUpRight size={14} aria-hidden="true" className="group-hover:rotate-45 transition-transform" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
            {data.heroCards && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="relative z-20 lg:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end lg:-mt-[6vw] min-[1500px]:-mt-[90px]"
              >
                <HeroCards cards={data.heroCards} />
              </motion.div>
            )}
            {!data.plain && !data.heroCards && data.heroImage && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`relative z-20 lg:col-span-7 order-1 lg:order-2 ${longTitle ? '' : 'lg:-mt-[11vw] min-[1500px]:-mt-[160px]'} flex justify-center lg:justify-end`}
              >
                <img width={data.heroImage.width} height={data.heroImage.height} fetchPriority="high" src={data.heroImage.src} alt={data.heroImage.alt} style={{ scale: data.heroScale ?? 1 }} className="w-full max-w-[720px] h-auto max-h-[62svh] object-contain drop-shadow-2xl select-none" />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {data.screens?.map((s, i) => <Screens key={s.title} data={s} id={id(`screens-${i + 1}`)} />)}

      {/* 2. Context */}
      {data.context && (
        <section className="py-24 px-6 max-w-7xl mx-auto" id={id('context')}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <Reveal className={`${data.context.highlights ? 'lg:col-span-7' : 'lg:col-span-9'} space-y-6`}>
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">{data.context.title}</h2>
              <div className="space-y-6 text-[#121115]/80 text-base md:text-lg leading-relaxed">{data.context.body}</div>
            </Reveal>
            {data.context.highlights && (
              <Reveal delay={0.15} y={40} className="lg:col-span-5 space-y-4 flex flex-col justify-center">
                {data.context.highlights.map((h, i) => (
                  <div key={i} className="bg-[var(--cs-cream)] border border-[#121115]/10 rounded-2xl p-6 relative overflow-hidden">
                    <p className="text-sm md:text-base leading-relaxed">{h}</p>
                  </div>
                ))}
              </Reveal>
            )}
          </div>
        </section>
      )}

      {data.contrast && <Contrast data={data.contrast} id={id('contrast')} />}
      {data.beforeAfter && <BeforeAfter data={data.beforeAfter} id={id('before-after')} />}
      {data.reel && <Reel data={data.reel} id={id('reel')} />}
      {data.flow && <Flow data={data.flow} id={id('flow')} />}
      {data.fullPage && <FullPage data={data.fullPage} id={id('full-page')} />}
      {data.story && (data.story.layout === 'horizontal' ? <HorizontalStory data={data.story} id={id('story')} /> : <StoryBeats data={data.story} id={id('story')} />)}

      {/* 3. Problem definition */}
      {data.problem && (
        <section className="py-24 px-6 bg-white border-t border-b border-[#121115]/5">
          <div className="max-w-7xl mx-auto space-y-16">
            <Reveal y={20} className="text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">What problem was I solving?</h2>
            </Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {data.problem.image && (
                <Reveal y={0} className="lg:col-span-6 flex justify-center">
                  <img width={data.problem.image.width} height={data.problem.image.height} loading="lazy" decoding="async" src={data.problem.image.src} alt={data.problem.image.alt} className="w-full max-w-lg h-auto object-contain select-none" />
                </Reveal>
              )}
              <Reveal x={30} y={0} delay={0.15} className={data.problem.image ? 'lg:col-span-6 space-y-12' : 'lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14'}>
                {data.problem.questions.map((q) => (
                  <div key={q.q} className="space-y-4">
                    <h3 className="text-xl md:text-2xl font-semibold text-[var(--cs-accent)] leading-snug">{q.q}</h3>
                    <p className="text-base md:text-lg text-[#121115]/80 leading-relaxed">{q.a}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {data.projects && <Projects data={data.projects} id={id('projects')} />}
      {data.bilingual && <Bilingual data={data.bilingual} id={id('bilingual')} />}

      {/* 4. Why it mattered */}
      {data.mattered && (
        <section className="py-24 md:py-32 px-6 bg-[var(--cs-soft)] text-[#121115]">
          <div className={`max-w-7xl mx-auto grid grid-cols-1 gap-16 lg:gap-24 ${data.mattered.length > 2 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
            {data.mattered.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.15} className="space-y-6 md:space-y-8">
                <h3 className="text-xl md:text-2xl font-normal tracking-tight">{m.label}</h3>
                <p className="text-3xl md:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.2]">{m.statement}</p>
                {m.note && <p className="text-sm md:text-base tracking-wide">{m.note}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 5. Editorial quote */}
      {data.quote && (
        <section className="py-24 md:py-32 px-6 bg-[var(--cs-cream)] border-b border-[#121115]/5">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-12 md:space-y-16">
            <Reveal y={0} className="space-y-4 md:space-y-6">
              <h4 className="text-lg md:text-2xl font-normal tracking-tight">{data.quote.label}</h4>
              <p className="text-[var(--cs-accent)] text-2xl md:text-4xl lg:text-[40px] font-medium tracking-tight leading-[1.4] max-w-5xl mx-auto">{data.quote.text}</p>
            </Reveal>
            {data.quote.flow && (
              <motion.div
                initial={{ opacity: 0, width: '20%' }}
                whileInView={{ opacity: 1, width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full py-6 md:py-8 flex justify-center"
                style={{ background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--cs-soft) 25%, transparent), transparent)' }}
              >
                <span className="text-xs md:text-base lg:text-lg font-bold tracking-[0.2em]">{data.quote.flow}</span>
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* 6. Problem spaces */}
      {data.problemSpaces && (
        <section className="py-24 md:py-32 px-6 bg-[#FFFCF8]" id={id('problem-space')}>
          <div className="max-w-7xl mx-auto">
            <Reveal x={-20} y={0} className="mb-20">
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">{data.problemSpacesTitle ?? 'The questions behind the problem.'}</h2>
            </Reveal>
            <div className={`grid grid-cols-1 gap-12 md:gap-16 ${data.problemSpaces.length === 2 ? 'md:grid-cols-2' : data.problemSpaces.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
              {data.problemSpaces.map((p, i) => (
                <Reveal key={p.title} delay={0.1 * (i + 1)} className="space-y-8 flex flex-col">
                  <div className="flex items-center gap-4">
                    {i < data.problemSpaces!.length - 1 && <span className="h-px bg-[#121115]/10 flex-grow hidden md:block" />}
                  </div>
                  {p.image && (
                    <div className={`${p.image.width > p.image.height ? 'w-full max-w-[320px] rounded-2xl overflow-hidden' : 'w-40 h-40 md:w-44 md:h-44'} flex items-center justify-center md:justify-start hover:scale-105 transition-transform duration-300`}>
                      <img width={p.image.width} height={p.image.height} loading="lazy" decoding="async" src={p.image.src} alt={p.image.alt} className="max-w-full max-h-full object-contain" />
                    </div>
                  )}
                  <div className="space-y-6">
                    <h3 className="text-2xl md:text-[26px] font-medium text-[var(--cs-accent)] tracking-tight">{p.title}</h3>
                    <Bullets items={p.questions} className="text-[#121115]/90 text-lg font-light leading-relaxed" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Identifying the gap */}
      {data.gap && (
        <section className="bg-[var(--cs-primary)] py-16 md:py-24 px-4 md:px-8 relative overflow-hidden text-center" id={id('gap')}>
          <Reveal y={40} className="max-w-4xl mx-auto flex flex-col items-center space-y-8">
            <div className="space-y-6">
              <p className="text-white/90 font-light tracking-wide text-sm md:text-lg">{data.gap.lead}</p>
              <h2 className="text-xl md:text-3xl lg:text-[32px] text-white font-light leading-relaxed max-w-3xl mx-auto px-2">{data.gap.statement}</h2>
              <div className="text-white font-serif text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tight select-none leading-none pt-4">{data.title}.</div>
            </div>
            {data.gap.image && (
              <img width={data.gap.image.width} height={data.gap.image.height} loading="lazy" decoding="async" src={data.gap.image.src} alt={data.gap.image.alt} className="w-full h-auto max-w-4xl mx-auto mt-12 object-contain select-none" />
            )}
          </Reveal>
        </section>
      )}

      {/* 8. Platform strategy */}
      {data.strategy && (
        <section className="py-24 px-6 bg-[var(--cs-tint)]" id={id('strategy')}>
          <div className="max-w-7xl mx-auto space-y-16">
            <Reveal y={25} className="text-center max-w-4xl mx-auto">
              <p className="text-2xl md:text-[34px] leading-relaxed tracking-tight text-[var(--cs-accent)]">{data.strategy.statement}</p>
            </Reveal>
            <div className={`grid grid-cols-1 gap-12 lg:gap-16 pt-8 justify-items-center ${data.strategy.screens.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
              {data.strategy.screens.map((s, i) => (
                <Reveal key={s.image.src} y={40} delay={0.1 * (i + 1)} className={`space-y-6 flex flex-col items-center md:items-start ${data.strategy!.wide ? 'max-w-[380px]' : 'max-w-[280px]'}`}>
                  <img width={s.image.width} height={s.image.height} loading="lazy" decoding="async" src={s.image.src} alt={s.image.alt} className="w-full h-auto object-contain rounded-[40px] shadow-2xl hover:scale-[1.03] transition-transform duration-500" />
                  <p className="text-sm md:text-base leading-relaxed">{s.caption}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Research */}
      {data.research && (
        <section className="bg-[var(--cs-primary)] text-white py-24 px-6 border-t border-[#121115]/10" id={id('research')}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal x={-30} y={0} className={`${data.research.image ? 'lg:col-span-6' : 'lg:col-span-9'} space-y-6`}>
              <h3 className="text-3xl md:text-5xl lg:text-[44px] leading-tight font-bold tracking-tight">{data.research.title}</h3>
              <div className="text-white/90 text-base md:text-lg leading-relaxed font-light space-y-4">{data.research.body}</div>
            </Reveal>
            {data.research.image && (
              <Reveal x={30} y={0} delay={0.15} className="lg:col-span-6 flex justify-center lg:justify-end">
                <img width={data.research.image.width} height={data.research.image.height} loading="lazy" decoding="async" src={data.research.image.src} alt={data.research.image.alt} className="w-full max-w-[560px] h-auto object-contain rounded-[24px] shadow-2xl" />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 10. Observation to insights */}
      {data.synthesis && (
        <section className={`grid grid-cols-1 border-t border-[#121115]/10 ${data.synthesis.quote ? 'md:grid-cols-2' : ''}`} id={id('synthesis')}>
          <Reveal x={-30} y={0} className="bg-white py-20 px-8 md:px-16 lg:px-24 flex flex-col justify-center">
            <div className="space-y-10 max-w-xl">
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">What the research showed</h2>
              <div className="space-y-6">
                <span className="text-[var(--cs-accent)] text-lg font-bold tracking-tight block">{data.synthesis.label}</span>
                <h3 className="text-xl md:text-2xl font-bold leading-snug">{data.synthesis.title}</h3>
                <Bullets items={data.synthesis.points} className="text-[#121115]/80 text-base md:text-[17px]" />
              </div>
            </div>
          </Reveal>
          {data.synthesis.quote && (
            <Reveal x={30} y={0} delay={0.15} className="bg-[var(--cs-cream)] py-20 px-8 md:px-16 lg:px-24 flex flex-col justify-center">
              <div className="max-w-xl space-y-6">
                <span className="font-serif text-[80px] leading-none block h-8 select-none">“</span>
                <blockquote className="text-xl md:text-3xl font-bold leading-relaxed">{data.synthesis.quote}</blockquote>
              </div>
            </Reveal>
          )}
        </section>
      )}

      {/* 11. Insights */}
      {data.insights && (
        <section className="bg-[var(--cs-cream)] py-24 px-6 md:px-12 border-t border-[#121115]/10" id={id('insights')}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className={`${data.insights.image ? 'lg:col-span-5' : 'lg:col-span-9'} space-y-6`}>
              <h3 className="text-3xl md:text-4xl lg:text-[40px] font-bold tracking-tight text-[var(--cs-accent)] leading-tight">{data.insights.title}</h3>
              <div className="space-y-6 text-[#121115]/80 text-base md:text-lg leading-relaxed font-light">{data.insights.body}</div>
            </Reveal>
            {data.insights.image && (
              <Reveal y={0} delay={0.15} className="lg:col-span-7 flex justify-center lg:justify-end">
                <img width={data.insights.image.width} height={data.insights.image.height} loading="lazy" decoding="async" src={data.insights.image.src} alt={data.insights.image.alt} className="w-full max-w-[680px] h-auto object-contain rounded-[24px] shadow-xl" />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 12. Ethos and principles */}
      {data.ethos && (
        <section className="bg-white py-24 md:py-32 px-6 md:px-12 border-t border-[#121115]/10" id={id('ethos')}>
          <div className="max-w-7xl mx-auto space-y-16 md:space-y-24">
            <Reveal y={20}>
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">{data.ethos.title}</h2>
            </Reveal>
            <div className={`grid grid-cols-1 gap-12 md:gap-16 lg:gap-20 ${data.ethos.principles.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
              {data.ethos.principles.map((p, i) => (
                <Reveal key={p.title} y={40} delay={0.1 * (i + 1)} className="space-y-8 flex flex-col items-start">
                  {(p.icon || p.image) && (
                    <div className="w-[140px] h-[140px] rounded-full bg-[#FAF8F5] flex items-center justify-center">
                      {p.icon ? <p.icon aria-hidden="true" size={64} strokeWidth={1.5} className="text-[var(--cs-accent)]" /> : <img width={p.image!.width} height={p.image!.height} loading="lazy" decoding="async" src={p.image!.src} alt={p.image!.alt} className="w-[84px] h-[84px] object-contain" />}
                    </div>
                  )}
                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-[26px] font-bold text-[var(--cs-accent)] tracking-tight leading-tight">{p.title}</h3>
                    <p className="text-base md:text-lg text-[#121115]/80 leading-relaxed font-light">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. Detailed solution */}
      {data.solutions && (
        <section className="py-24 px-6 bg-[#FAF8F5] border-t border-[#121115]/5" id={id('solutions')}>
          <div className="max-w-7xl mx-auto space-y-32">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">What I designed</h2>
            </div>
            {data.solutions.modules.map((m, i) => {
              const flip = i % 2 === 1;
              const phone = (m.frame ?? 'phone') === 'phone';
              return (
                <Reveal key={m.title} y={40} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className={`${m.image ? 'lg:col-span-6' : 'lg:col-span-8'} space-y-6 ${flip && m.image ? 'lg:order-2' : ''}`}>
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight">{m.title}</h3>
                    <div className="space-y-4 text-sm md:text-base text-[#121115]/80 leading-relaxed">{m.body}</div>
                  </div>
                  {m.image && (
                    <div className={`lg:col-span-6 flex justify-center ${flip ? 'lg:order-1' : ''}`}>
                      <div className={`relative w-full hover:scale-[1.03] transition-transform duration-500 ${phone ? 'max-w-[280px]' : 'max-w-[620px]'}`}>
                        <Shot image={m.image} frame={phone ? 'phone' : 'screen'} />
                      </div>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {data.explorer && <Explorer data={data.explorer} id={id('explorer')} />}
      {data.pages && <PagesStrip data={data.pages} id={id('pages')} />}
      {data.showcase && <Showcase data={data.showcase} id={id('showcase')} />}

      {/* 14. Design system */}
      {data.designSystem && (
        <section className="bg-[var(--cs-highlight)] text-[#121115] py-24 px-6 md:px-12 border-t border-[#121115]/10" id={id('design-system')}>
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none text-balance">{data.designSystem.title}</h2>
              <div className="text-base md:text-xl font-medium max-w-3xl leading-relaxed">{data.designSystem.body}</div>
            </div>
            {data.designSystem.chips && (
              <ul className="flex flex-wrap gap-2">
                {data.designSystem.chips.map((c) => <li key={c} className="t-label rounded-full bg-white border border-[#121115]/15 px-4 py-2">{c}</li>)}
              </ul>
            )}
            {data.designSystem.columns && <GridDemo columns={data.designSystem.columns} />}
            {data.designSystem.tokens && <Tokens data={data.designSystem.tokens} />}
            {data.designSystem.images && (
              <div className={data.designSystem.grid ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-8 md:space-y-12'}>
                {data.designSystem.images.map((img, i) => (
                  <Reveal key={img.src} delay={i * 0.1} className="w-full rounded-[24px] md:rounded-[40px] overflow-hidden shadow-xl border border-[#121115]/10">
                    <img width={img.width} height={img.height} loading="lazy" decoding="async" src={img.src} alt={img.alt} className="w-full h-auto object-contain select-none bg-white" />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {data.stats && <Stats data={data.stats} id={id('stats')} plain={data.plain} />}

      {data.leadership && <CaseStudyLeadership content={data.leadership} accent={t.accent} />}

      <NextUp
        next={{ slug: next.slug, title: next.title, tagline: next.tagline, image: next.heroImage, color: next.theme.primary, ink: next.theme.inkOnPrimary }}
        onHome={onClose}
        onOpen={onOpen}
        plain={data.plain}
      />

      <Footer />
    </div>
  );
}
