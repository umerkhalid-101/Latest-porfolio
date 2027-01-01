/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { HowILead } from './components/HowILead';
import { AllCaseStudies, FeaturedWork } from './components/FeaturedWork';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Marquee } from './components/Marquee';
import { scrollToIdWhenReady } from './lib/smoothScroll';
import { KindWords } from './components/KindWords';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { CaseStudyTemplate } from './components/CaseStudyTemplate';
import { salams, zewards, mblm, juno, unita, snapflow, docsalot } from './caseStudyData';
import { AGENCY_SLUGS, agencyCaseStudies } from './agencyCaseStudies';
import { CustomCursor } from './components/CustomCursor';
import { CalendlyBadge } from './components/CalendlyBadge';
import { NotFound } from './components/NotFound';
import { MARQUEE_ITEMS } from './data/marquee';
import { ARTICLES, ARTICLE_PAGES } from './articles';

const SITE = 'https://www.umerkhalid.co';

type Slug = 'unita' | 'mblm' | 'salams' | 'zewards' | 'juno' | 'snapflow' | 'docsalot' | (typeof AGENCY_SLUGS)[number];

// Keep in sync with the static <head> in index.html and the per-route HTML files.
/** Search title and description per event project; keep in step with the matching *-casestudy.html */
const AGENCY_META: Record<(typeof AGENCY_SLUGS)[number], [title: string, description: string]> = {
  'adnoc': ['ADNOC Event Games and Kiosk Design', 'Pump a tire. Pull a rope. Write in the sand. Plan a marathon. Four event projects I designed for ADNOC, from race weekend games to a marathon kiosk.'],
  'live-aldar': ['Live Aldar Race Weekend Games Design', 'Seven touchscreen and big screen experiences I designed for Aldar at the Abu Dhabi Grand Prix 2026, all opened by one QR pass.'],
  'duroor': ['Duroor Calendar Game Design Case Study', 'The Duroor is the traditional Emirati star calendar. I designed and built a game that turns it into a year you can play, one star at a time.'],
  'dubai-municipality': ['Dubai Municipality GITEX Experience Design', 'Three connected experiences in English and Arabic for Dubai Municipality at GITEX 2026: old Dubai, an AI photo, and a giant wall of ideas.'],
  'a2rl-stem': ['Path 2 A2RL STEM Kiosk Design Case Study', 'Ten touchscreen kiosk flows I designed for a STEM program. Visitors tap a passport, get a hello by name, and explore drones, rovers and race cars.'],
};

const pageMeta: Record<Slug | 'home' | 'all', { title: string; description: string; image: string; path: string }> = {
  home: {
    title: 'Muhammad Umer | Lead Product Designer, UI/UX Portfolio Dubai',
    description: 'Portfolio of Muhammad Umer (Umer Khalid), Lead Product Designer and UI/UX designer in Dubai. 8+ years in SaaS, fintech, AI and government products.',
    image: `${SITE}/images/og.jpg`,
    path: '/'
  },
  all: {
    title: 'Case Studies: App, Web and Kiosk Design | Muhammad Umer',
    description: 'Every case study by Muhammad Umer, a product designer in Dubai: apps, B2B platforms, government portals, websites, event games and kiosks.',
    image: `${SITE}/images/og.jpg`,
    path: '/case-studies'
  },
  unita: {
    title: 'Unita B2B Directory UX Case Study | Muhammad Umer',
    description: 'How I designed a B2B directory of verified companies as the sole designer: search, company profiles, onboarding, and a design system built from scratch.',
    image: `${SITE}/images/og-unita.jpg`,
    path: '/unita-casestudy'
  },
  mblm: {
    title: 'MBLM Government Portal Design Case Study | Muhammad Umer',
    description: 'Portals for VARA, the UAE Financial Intelligence Unit and Dubai World Trade Centre, in Arabic and English, plus allumni, an award-winning AI product.',
    image: `${SITE}/images/og-mblm.jpg`,
    path: '/mblm-casestudy'
  },
  salams: {
    title: 'Salams Muslim Dating App UX Case Study | Muhammad Umer',
    description: 'How I designed Salams, a Muslim matchmaking app, as its only designer for five years, through to its acquisition by Match Group in 2023.',
    image: `${SITE}/images/og-salams.jpg`,
    path: '/salams-casestudy'
  },
  zewards: {
    title: 'Zewst Restaurant POS and Loyalty Case Study | Muhammad Umer',
    description: 'How I led design across four restaurant products and owned Zewards, a loyalty platform with 38% more repeat visits and 2.3x faster activation.',
    image: `${SITE}/images/og-zewards.jpg`,
    path: '/zewards-casestudy'
  },
  juno: {
    title: 'Juno AI Website Design Case Study | Muhammad Umer',
    description: 'How I rebuilt the story, design system and nine-page website for Juno, an AI chief of staff, in one week, by showing the product doing real work.',
    image: `${SITE}/images/og-juno.jpg`,
    path: '/juno-casestudy'
  },
  snapflow: {
    title: 'Snapflow Homepage Redesign Concept | Muhammad Umer',
    description: 'A self-initiated redesign of the Snapflow homepage. Same facts, a new story, and the product shown in motion. Built in English and Spanish.',
    image: `${SITE}/images/og-snapflow.jpg`,
    path: '/snapflow-casestudy'
  },
  docsalot: {
    title: 'DocsAlot Homepage Redesign Concept | Muhammad Umer',
    description: 'A redesign concept of the DocsAlot homepage, with a switch that flips every page between what people read and what AI agents read.',
    image: `${SITE}/images/og-docsalot.jpg`,
    path: '/docsalot-casestudy'
  },
  ...(Object.fromEntries(agencyCaseStudies.map((c) => [c.slug, {
    title: `${AGENCY_META[c.slug as keyof typeof AGENCY_META][0]} | Muhammad Umer`,
    description: AGENCY_META[c.slug as keyof typeof AGENCY_META][1],
    image: `${SITE}/images/og-${c.slug}.jpg`,
    path: `/${c.slug}-casestudy`
  }])) as Record<(typeof AGENCY_SLUGS)[number], { title: string; description: string; image: string; path: string }>)
};

function slugFromLocation(): Slug | null {
  const path = window.location.pathname.replace(/(\.html|\/)$/, '').replace('/zewst-casestudy', '/zewards-casestudy').replace('/vara-casestudy', '/mblm-casestudy');
  const hash = window.location.hash.replace(/^#\/?/, '');
  const params = new URLSearchParams(window.location.search);
  const query = params.get('p') || params.get('case-study') || params.get('project');
  for (const slug of ['unita', 'mblm', 'salams', 'zewards', 'juno', 'snapflow', 'docsalot', ...AGENCY_SLUGS] as Slug[]) {
    if (path === `/${slug}-casestudy` || hash === `${slug}-casestudy` || query === slug || query === `${slug}-casestudy`) {
      return slug;
    }
  }
  return null;
}

const KNOWN_PATHS = new Set(['', '/index', '/case-studies', '/unita-casestudy', '/vara-casestudy', '/mblm-casestudy', '/salams-casestudy', '/zewards-casestudy', '/zewst-casestudy', '/juno-casestudy', '/snapflow-casestudy', '/docsalot-casestudy', ...AGENCY_SLUGS.map((s) => `/${s}-casestudy`)]);

const isAllCaseStudies = () => slugFromLocation() === null && /^\/case-studies(\.html|\/)?$/.test(window.location.pathname);

const articleFromLocation = () => ARTICLES.find((a) => window.location.pathname.replace(/(\.html|\/)$/, '') === `/articles/${a.slug}`) ?? null;

// Vercel rewrites every unknown path to the app, so the app decides what's a 404
function isNotFound() {
  const path = window.location.pathname.replace(/\/+$/, '').replace(/\.html$/, '');
  return !KNOWN_PATHS.has(path) && slugFromLocation() === null && articleFromLocation() === null;
}

// A hello for anyone who opens dev tools
let greeted = false;
function greetInConsole() {
  if (greeted) return;
  greeted = true;
  console.log(
    '%cHey, you opened the console 👋%c\nSince you are here: this site is React, Motion, Tailwind, and a lot of nudging pixels.\nPress / anywhere on the page to leave a cursor chat. Or just email me: umerkhalid141@gmail.com',
    'font: 600 16px Inter, sans-serif; color: #FF953F;',
    'font: 13px Inter, sans-serif; color: inherit; line-height: 1.6;'
  );
}

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<Slug | null>(slugFromLocation);
  const [showAll, setShowAll] = useState(isAllCaseStudies);
  const [article, setArticle] = useState(articleFromLocation);
  const [notFound, setNotFound] = useState(isNotFound);

  useEffect(greetInConsole, []);

  // A direct link like /#skills: the page grows as fonts and the pinned timeline settle, so jump once more when it's ready
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || id.includes('/') || slugFromLocation()) return;
    let moved = false;
    const stop = () => { moved = true; };
    const jump = () => { if (!moved) scrollToIdWhenReady(id); };
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    document.fonts.ready.then(() => setTimeout(jump, 100));
    window.addEventListener('load', jump, { once: true });
    return () => {
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('load', jump);
    };
  }, []);

  // When the visitor switches tabs, the tab asks them to come back
  useEffect(() => {
    let saved = '';
    const onVisibility = () => {
      if (document.hidden) {
        saved = document.title;
        document.title = '👀 Come back, the website misses you';
      } else if (saved) {
        document.title = saved;
        saved = '';
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setActiveCaseStudy(slugFromLocation());
      setShowAll(isAllCaseStudies());
      setArticle(articleFromLocation());
      setNotFound(isNotFound());
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Keep document head metadata in sync with the active route
  useEffect(() => {
    // Keep a 404 out of search results
    document.querySelector('meta[name="robots"]')?.remove();
    if (notFound) {
      document.title = 'Frame not found | Muhammad Umer';
      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
      return;
    }
    const meta = article
      ? { title: article.title, description: article.description, image: SITE + article.image, path: `/articles/${article.slug}` }
      : pageMeta[activeCaseStudy ?? (showAll ? 'all' : 'home')];
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', meta.image);
    setMeta('meta[property="og:url"]', 'content', SITE + meta.path);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', meta.image);
    setMeta('link[rel="canonical"]', 'href', SITE + meta.path);
  }, [activeCaseStudy, showAll, article, notFound]);

  const openCaseStudy = (slug: string) => {
    window.history.pushState(null, '', `/${slug}-casestudy`);
    setNotFound(false);
    setActiveCaseStudy(slug as Slug);
  };

  const openAll = () => {
    window.history.pushState(null, '', '/case-studies');
    setActiveCaseStudy(null);
    setShowAll(true);
  };

  const ArticlePage = article && ARTICLE_PAGES[article.slug];
  const agency = agencyCaseStudies.find((c) => c.slug === activeCaseStudy);
  const caseStudy =
    activeCaseStudy === 'salams' ? <CaseStudyTemplate data={salams} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'zewards' ? <CaseStudyTemplate data={zewards} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'unita' ? <CaseStudyTemplate data={unita} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'mblm' ? <CaseStudyTemplate data={mblm} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'juno' ? <CaseStudyTemplate data={juno} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'snapflow' ? <CaseStudyTemplate data={snapflow} onClose={openAll} onOpen={openCaseStudy} /> :
    activeCaseStudy === 'docsalot' ? <CaseStudyTemplate data={docsalot} onClose={openAll} onOpen={openCaseStudy} /> :
    agency ? <CaseStudyTemplate data={agency} onClose={openAll} onOpen={openCaseStudy} /> :
    null;

  return (
    <div className="relative min-h-screen selection:bg-accent selection:text-white">
      <CustomCursor />
      <CalendlyBadge />
      <MotionConfig reducedMotion="user">
        <main className="relative">
          <ScrollProgress />

          <AnimatePresence mode="wait">
            {notFound ? (
              <motion.div key="not-found" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <NotFound />
              </motion.div>
            ) : ArticlePage ? (
              <motion.div key={`article-${article.slug}`} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }} exit={{ opacity: 0 }}>
                <Header />
                <ArticlePage />
                <Footer />
              </motion.div>
            ) : caseStudy ? (
              <motion.div
                key={`case-study-${activeCaseStudy}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
                exit={{ opacity: 0, transition: { duration: 0.12, ease: 'easeOut' } }}
              >
                {caseStudy}
              </motion.div>
            ) : showAll ? (
              <motion.div
                key="all-case-studies"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
                exit={{ opacity: 0, transition: { duration: 0.12, ease: 'easeOut' } }}
              >
                <Header />
                <AllCaseStudies onOpenCaseStudy={openCaseStudy} />
                <Footer />
              </motion.div>
            ) : (
              <motion.div
                key="portfolio-main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12, ease: 'easeOut' } }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <Header />
                <Hero />
                <Marquee
                  items={MARQUEE_ITEMS}
                  className="bg-ink text-white t-display-l py-5 md:py-8 relative z-40"
                />
                <About />
                <FeaturedWork onOpenCaseStudy={openCaseStudy} onOpenAll={openAll} />
                <HowILead />
                <Experience />
                <Skills />
                <KindWords />
                <Footer />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </MotionConfig>
    </div>
  );
}
