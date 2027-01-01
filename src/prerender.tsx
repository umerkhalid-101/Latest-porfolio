/**
 * Build-time render of each page into its HTML file (see scripts/prerender.mjs),
 * so search engines and AI crawlers that don't run JavaScript still read the full page.
 * The browser app replaces this markup on load.
 */
import { renderToString } from 'react-dom/server';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { AllCaseStudies, FeaturedWork } from './components/FeaturedWork';
import { HowILead } from './components/HowILead';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { KindWords } from './components/KindWords';
import { Footer } from './components/Footer';
import { CaseStudyTemplate } from './components/CaseStudyTemplate';
import { salams, zewards, mblm, juno, unita, snapflow, docsalot } from './caseStudyData';
import { AGENCY_SLUGS, agencyCaseStudies } from './agencyCaseStudies';
import { ARTICLE_PAGES } from './articles';
import { MARQUEE_ITEMS } from './data/marquee';

export type Route = 'home' | 'all' | 'salams' | 'zewards' | 'unita' | 'mblm' | 'juno' | 'snapflow' | 'docsalot' | (typeof AGENCY_SLUGS)[number] | `articles/${string}`;

const noop = () => {};

function page(route: Route) {
  if (route.startsWith('articles/')) {
    const Article = ARTICLE_PAGES[route.slice('articles/'.length)];
    return <><Header /><Article /><Footer /></>;
  }
  const agency = agencyCaseStudies.find((c) => c.slug === route);
  if (agency) return <CaseStudyTemplate data={agency} onClose={noop} />;
  switch (route) {
    case 'salams': return <CaseStudyTemplate data={salams} onClose={noop} />;
    case 'zewards': return <CaseStudyTemplate data={zewards} onClose={noop} />;
    case 'unita': return <CaseStudyTemplate data={unita} onClose={noop} />;
    case 'mblm': return <CaseStudyTemplate data={mblm} onClose={noop} />;
    case 'juno': return <CaseStudyTemplate data={juno} onClose={noop} />;
    case 'snapflow': return <CaseStudyTemplate data={snapflow} onClose={noop} />;
    case 'docsalot': return <CaseStudyTemplate data={docsalot} onClose={noop} />;
    case 'all': return <><Header /><AllCaseStudies onOpenCaseStudy={noop} /><Footer /></>;
    default:
      return (
        <>
          <Header />
          <Hero />
          <Marquee items={MARQUEE_ITEMS} className="bg-ink text-white t-display-l py-5 md:py-8 relative z-40" />
          <About />
          <FeaturedWork onOpenCaseStudy={noop} />
          <HowILead />
          <Experience />
          <Skills />
          <KindWords />
          <Footer />
        </>
      );
  }
}

export function render(route: Route) {
  return renderToString(<main className="relative">{page(route)}</main>);
}
