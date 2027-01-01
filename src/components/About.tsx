import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const STATEMENT = 'I lead design for products people have to trust: a matchmaking app, fintech flows, and government portals.';

// Facts from LinkedIn
const stats = [
  { value: 8, suffix: '+', label: 'Years designing' },
  { value: 13, suffix: '', label: 'Roles, junior to manager' },
  { value: 500, suffix: '+', label: 'Merchants on a POS I designed' },
  { value: 1, suffix: 'M+', label: "Users on products I've designed" },
];

const quickFacts = [
  { label: 'Based in', value: 'Dubai, UAE' },
  { label: 'Currently', value: 'Senior Design Specialist, Créo Global' },
  { label: 'Open to', value: 'Lead and Design Manager roles' },
  { label: 'Education', value: 'BA, Visual Communication Design' },
  { label: 'Languages', value: 'English, Urdu' },
];

const toolkit = ['Figma', 'Adobe Suite', 'React', 'Next.js', 'Tailwind', 'Claude API', 'n8n'];

/** Each word lights up from muted to ink as the headline scrolls through the viewport */
function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.3, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function About() {
  const reduce = useReducedMotion();
  const headRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: headRef, offset: ['start 0.95', 'end 0.7'] });
  const words = STATEMENT.split(' ');

  return (
    <section id="about" className="relative z-40 bg-white text-ink">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-14 py-16 md:py-24">
        {/* Statement: lit word by word as you scroll */}
        <h2 ref={headRef} className="t-display-l max-w-[18ch] lg:max-w-[22ch]">
          {reduce ? STATEMENT : (
            <>
              <span className="sr-only">{STATEMENT}</span>
              <span aria-hidden="true">
                {words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
              </span>
            </>
          )}
        </h2>

        {/* Numbers */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-line mt-12 md:mt-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-r border-b border-line p-5 md:p-7 overflow-hidden"
            >
              <span aria-hidden="true" className="absolute inset-0 bg-ink origin-bottom scale-y-0 group-hover:scale-y-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out" />
              <dd className="relative t-display-l group-hover:text-white motion-safe:transition-colors">{s.value}{s.suffix}</dd>
              <dt className="relative t-label text-muted group-hover:text-muted-dark mt-3 motion-safe:transition-colors">{s.label}</dt>
            </motion.div>
          ))}
        </dl>

        {/* Bio and details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-12 md:mt-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="t-body-l text-ink">
              I'm Muhammad Umer, a product designer and UI/UX designer in Dubai. I joined Salams in 2018 as its first design hire, led the full app redesign, and stayed through its acquisition by Match Group. Since then I've led designers as Design Manager at Hauraki and Product Team Lead at Axion Dynamic, working with founders on what to build, what to test, and what to launch first.
            </p>
            <p className="t-body text-muted mt-5 max-w-[60ch]">
              At Truebill, now Rocket Money, I cut account-linking drop-offs by 18%. At Hauraki I designed a restaurant POS that grew to 500+ merchants. At MBLM I designed Arabic and English government portals and allumni, an AI marketing advisor. Today I'm a Senior Design Specialist at Créo Global, still hands-on in Figma and React.
            </p>
            <div className="mt-8">
              <p className="t-label text-muted mb-3">Toolkit</p>
              <ul className="flex flex-wrap gap-2">
                {toolkit.map((t) => (
                  <li key={t} className="t-label rounded-full border border-line px-3.5 py-2 hover:bg-ink hover:text-white hover:border-ink motion-safe:transition-colors">{t}</li>
                ))}
              </ul>
            </div>
            <a
              href="/Muhammad_Umer_Resume.pdf"
              download="Muhammad_Umer_Resume.pdf"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2 t-label"
            >
              Download my resume
              <span className="w-10 h-10 rounded-full bg-accent text-ink flex items-center justify-center motion-safe:transition-transform group-hover:translate-y-0.5" aria-hidden="true">
                <ArrowDown size={18} />
              </span>
              <span className="sr-only">(PDF)</span>
            </a>
          </motion.div>

          <dl className="lg:col-span-6 grid grid-cols-2 gap-x-6 gap-y-6 content-start">
            {quickFacts.map((f) => (
              <div key={f.label} className="border-t border-line pt-3 last:odd:col-span-2">
                <dt className="t-label text-muted mb-1.5">{f.label}</dt>
                <dd className="t-body-s text-ink font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
