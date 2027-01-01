import { ARTICLES } from './meta';
import { formatDate, Pair, Part, Source, WorkLinks } from './parts';

const meta = ARTICLES.find((a) => a.slug === 'arabic-ui-design')!;
const img = (name: string) => `/images/arabic-ui-${name}.webp`;
const START_EN = 'Start screen in English: the title Imagine Future Dubai on the left, over the Dubai skyline.';
const START_AR = 'The same start screen in Arabic: the title is on the right, and the skyline photo has not been flipped.';

const INTRO = "Arabic reads right to left, so the whole screen has to follow. Flip the layout. Leave photos, logos and numbers alone. Give the letters more room. Here's how I do it, with the same screens in English and Arabic.";

function Byline() {
  return <p className="t-body-s text-white/75">By <a href="/#about" className="text-white underline underline-offset-4">Muhammad Umer</a>, product designer in Dubai. <time dateTime={meta.date}>{formatDate(meta.date)}</time></p>;
}

const phone = 'h-auto rounded-[22px] md:rounded-[30px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]';

/** The title sits on the line the two languages mirror around */
function Hero() {
  return (
    <section className="bg-ink text-white px-6 md:px-14 pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,280px)] gap-x-5 gap-y-10 lg:gap-x-14 items-center">
        <div className="col-span-2 lg:col-span-1 lg:order-2 lg:text-center flex flex-col lg:items-center gap-6 md:gap-8">
          <h1 className="font-display uppercase leading-[0.95] text-[clamp(48px,6.6vw,104px)] text-balance">Arabic UI design: what flips and what stays</h1>
          <p className="t-body-l text-white/85 text-pretty">{INTRO}</p>
          <Byline />
        </div>
        <img src={img('start-en')} alt={START_EN} width={580} height={1266} className={`w-full lg:order-1 ${phone}`} />
        <img src={img('start-ar')} alt={START_AR} width={580} height={1266} className={`w-full lg:order-3 ${phone}`} />
      </div>
    </section>
  );
}

const LENGTHS: { en: string; ar: string; enLines: string; arLines: string }[] = [
  { en: 'Imagine Future Dubai', ar: 'تخيل دبي المستقبل', enLines: 'Two lines on screen', arLines: 'One line on screen' },
  { en: 'Building, Construction & Land', ar: 'البناء والتشييد والأراضي', enLines: 'Three lines on screen', arLines: 'Two lines on screen' },
];

function Lengths() {
  return (
    <div className="rounded-[28px] bg-[#E4E0D8] p-4 sm:p-8 md:p-12 space-y-4 md:space-y-6">
      {LENGTHS.map((l) => (
        <div key={l.en} className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
          <div className="rounded-2xl bg-white p-5 md:p-7">
            <p className="text-2xl font-semibold leading-tight">{l.en}</p>
            <p className="t-body-s text-muted mt-3">{l.enLines}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 md:p-7 sm:text-right">
            <p lang="ar" dir="rtl" className="text-2xl font-semibold leading-relaxed">{l.ar}</p>
            <p className="t-body-s text-muted mt-3">{l.arLines}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const SAMPLE = 'شارك فكرتك لمستقبل المدينة. تُعرض الأفكار المعتمدة على الشاشة الكبيرة.';

function LineHeights() {
  return (
    <div className="rounded-[28px] bg-[#E4E0D8] p-4 sm:p-8 md:p-12 space-y-4 md:space-y-5">
      {([['Line height 1.1. The marks crowd the line above.', 1.1], ['Line height 1.7. Every line has room.', 1.7]] as const).map(([note, lineHeight]) => (
        <div key={lineHeight} className="rounded-2xl bg-white p-6 md:p-8">
          <p lang="ar" dir="rtl" className="font-semibold text-[26px] md:text-[34px] max-w-[13em] ml-auto" style={{ lineHeight }}>{SAMPLE}</p>
          <p className="t-body-s text-muted mt-5">{note}</p>
        </div>
      ))}
    </div>
  );
}

const CODE = `<!-- Set the direction once, on the page -->
<html lang="ar" dir="rtl">

/* Say start and end, never left and right */
.card {
  padding-inline-start: 24px;
  text-align: start;
}

<!-- Let a field follow what people type -->
<input name="first-name" dir="auto">

<!-- Keep English words in one piece -->
<bdi>#ImagineFutureDubai</bdi>`;

export function ArabicUiDesign() {
  return (
    <article>
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap" />
      <Hero />
      <div className="bg-paper text-ink px-6 md:px-14 py-16 md:py-28">
        <div className="max-w-[1400px] mx-auto space-y-24 md:space-y-36">

          <Part id="start" title="Design both languages from the start">
            <p>It's tempting to finish the English and flip it at the end. That's when things break. Labels change length, headings wrap in new places, and arrows point the wrong way.</p>
            <p>At MBLM in Dubai I designed <a href="/mblm-casestudy">government portals in Arabic and English</a>. I pushed to design the key templates in both languages from the start. It cost time up front, and saved rework on every page after.</p>
            <p>If you can only do a few screens in both, pick the hard ones: a form, a page full of cards, and anything with steps.</p>
            <p>The screens in this guide are from <a href="/dubai-municipality-casestudy">a project for Dubai Municipality</a>, where visitors send an idea for the city's future from their phone. Agency: PurpleGlo. The names and ideas on them are sample data.</p>
          </Part>

          <Part
            id="flip"
            title="Flip the layout"
            figure={<Pair
              en={{ src: img('theme-en'), alt: 'Pick a theme, in English: the back arrow is top left and the first card, Building, Construction & Land, is on the left.' }}
              ar={{ src: img('theme-ar'), alt: 'Pick a theme, in Arabic: the back arrow is top right and points right, and the first card is on the right.' }}
            />}
          >
            <p>Anything that follows reading order moves to the other side.</p>
            <ul>
              <li><strong>Back arrow.</strong> It moves to the right and points right. <Source href="https://developer.apple.com/design/human-interface-guidelines/right-to-left">Apple's guidelines</Source> ask for the same.</li>
              <li><strong>Headings and text.</strong> They start from the right edge.</li>
              <li><strong>Cards.</strong> They keep their order, but the first one is now top right.</li>
              <li><strong>Icons.</strong> They sit on the right, where the eye starts.</li>
            </ul>
          </Part>

          <Part
            id="leave"
            title="Leave these alone"
            figure={<Pair
              en={{ src: img('result-en'), alt: 'The finished image in English: the caption and logo start on the left of the photo.' }}
              ar={{ src: img('result-ar'), alt: 'The finished image in Arabic: the photo is the same way round, and the caption and logo start on the right.' }}
            />}
          >
            <p>Flipping everything is as wrong as flipping nothing.</p>
            <ul>
              <li><strong>Photos.</strong> The skyline faces the same way in both versions. Only the text on top moves.</li>
              <li><strong>Logos.</strong> The logo changes sides. The artwork never flips.</li>
              <li><strong>Numbers.</strong> The digits in a price or a phone number keep their order. Choose Western digits (123) or Eastern Arabic ones (<span lang="ar">١٢٣</span>) and use one set everywhere.</li>
              <li><strong>Hashtags, links and emails.</strong> They stay left to right.</li>
              <li><strong>Icons with no direction.</strong> A camera is a camera in any language.</li>
            </ul>
          </Part>

          <Part
            id="progress"
            title="Progress fills from the right"
            figure={<Pair
              en={{ src: img('progress-en'), alt: 'Creating your Dubai, in English: the yellow progress bar fills from the left.' }}
              ar={{ src: img('progress-ar'), alt: 'The same loading screen in Arabic: the yellow progress bar fills from the right.' }}
            />}
          >
            <p>In Arabic, forward means left. So a progress bar fills from the right, step one sits on the right, and a slider starts there too.</p>
            <p>Video and music are the exception. <Source href="https://m2.material.io/design/usability/bidirectionality.html">Google's Material guidelines</Source> keep play buttons and their progress bar as they are, because they show the direction of the tape, not of reading.</p>
          </Part>

          <Part id="length" title="Don't assume Arabic is longer" figure={<Lengths />}>
            <p>A lot of advice says Arabic text grows. Sometimes it does. On these screens, some of the biggest labels got shorter.</p>
            <p>So plan for both. Let buttons and cards grow. Try the shortest and the longest label in each language. Never set a height that only fits the English.</p>
          </Part>

          <Part id="type" title="Give the letters more room" figure={<LineHeights />}>
            <ul>
              <li><strong>Use a taller line height.</strong> Arabic has dots and marks above and below the letters. A line height that suits English can make them touch.</li>
              <li><strong>Don't add letter spacing.</strong> Arabic letters join up. Spacing can pull a word apart.</li>
              <li><strong>Don't count on capitals.</strong> Arabic has none, so build hierarchy with size, weight and color. Next to English in all caps, Arabic can look small. Apple suggests making it about 2 points bigger.</li>
              <li><strong>Pick a typeface made for Arabic.</strong> The screens here use Dubai Font in both languages. For <a href="/duroor-casestudy">an Emirati star calendar game</a> I used IBM Plex Sans Arabic.</li>
              <li><strong>Test it small.</strong> Look at your smallest text on a real phone. If the dots blur together, go bigger.</li>
            </ul>
          </Part>

          <Part
            id="forms"
            title="Forms need the most care"
            figure={<Pair
              en={{ src: img('form-en'), alt: 'Your idea for Dubai, in English: labels, fields and the check box line up on the left.' }}
              ar={{ src: img('form-ar'), alt: 'The same form in Arabic: labels, typed text and the check box line up on the right.' }}
            />}
          >
            <ul>
              <li><strong>Line up on the right.</strong> That means labels, hints, typed text and check boxes.</li>
              <li><strong>Let people type in either language.</strong> A name might be in Arabic or English. The field should follow what they type.</li>
              <li><strong>Keep phone and email fields left to right.</strong> This holds even on an Arabic page.</li>
              <li><strong>Accept both sets of digits.</strong> Someone may type 050 or <span lang="ar">٠٥٠</span>. Both are right.</li>
            </ul>
          </Part>

          <Part
            id="code"
            title="Build one layout that does both"
            figure={<pre tabIndex={0} role="region" aria-label="Code example" className="rounded-[28px] bg-ink text-white p-6 md:p-10 overflow-x-auto text-[14px] md:text-[15px] leading-relaxed font-mono"><code>{CODE}</code></pre>}
          >
            <p>You don't need two stylesheets. Set the direction on the page itself. The <Source href="https://www.w3.org/International/questions/qa-html-dir.en.html">W3C says</Source> to do this in HTML, never in CSS.</p>
            <p>Then use start and end in place of left and right. These are called <Source href="https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values">logical properties</Source>, and the browser flips them for you. Auto layout in Figma helps you think the same way.</p>
          </Part>

          <Part id="check" title="Check this before you ship">
            <ul className="article-checks">
              <li>Back and next arrows point the right way.</li>
              <li>Photos, logos and numbers are not flipped.</li>
              <li>Progress bars and steps start on the right.</li>
              <li>Nothing is cut off with the longest label in either language.</li>
              <li>Dots and marks are clear at the smallest size, on a phone.</li>
              <li>English words inside Arabic sentences keep their punctuation in the right place.</li>
              <li>Switching language keeps people on the same page.</li>
              <li>A native Arabic reader has gone through every screen.</li>
            </ul>
            <p>Don't skip the last one. A designer can spot a broken layout. It takes a native reader to spot a sentence that sounds translated.</p>
          </Part>

          <WorkLinks
            title="See the work behind this"
            items={[
              { href: '/dubai-municipality-casestudy', name: 'Dubai Municipality', text: 'Three experiences for GITEX 2026, in English and Arabic.' },
              { href: '/mblm-casestudy', name: 'MBLM', text: 'Government portals, designed in both languages from the start.' },
            ]}
          />
        </div>
      </div>
    </article>
  );
}
