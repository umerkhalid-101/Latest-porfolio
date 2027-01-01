/** The pieces every article is built from */
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

/** One part of the article: words on the left, the picture that proves it on the right. Without a picture, the title takes the left side */
export function Part({ id, title, children, figure }: { id: string; title: string; children: ReactNode; figure?: ReactNode }) {
  if (!figure) {
    return (
      <section id={id} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
        <h2 className="t-display-l text-balance lg:col-span-5">{title}</h2>
        <div className="article-prose min-w-0 lg:col-span-7">{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
      <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28">
        <h2 className="t-display-l text-balance">{title}</h2>
        <div className="article-prose mt-6">{children}</div>
      </div>
      <div className="min-w-0 lg:col-span-7">{figure}</div>
    </section>
  );
}

export interface Shot { src: string; alt: string }

/** The same screen in both languages, side by side */
export function Pair({ en, ar, width = 580, height = 1266 }: { en: Shot; ar: Shot; width?: number; height?: number }) {
  return (
    <div className="rounded-[28px] bg-[#E4E0D8] p-4 sm:p-8 md:p-12 grid grid-cols-2 gap-3 sm:gap-8 md:gap-10">
      {([['English', en], ['Arabic', ar]] as const).map(([name, s]) => (
        <figure key={name} className="min-w-0">
          <img src={s.src} alt={s.alt} width={width} height={height} loading="lazy" decoding="async" className="w-full h-auto rounded-[14px] sm:rounded-[24px]" />
          <figcaption className="t-body-s font-semibold text-center mt-3 sm:mt-4">{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** Links out to the case studies behind the article */
export function WorkLinks({ title, items }: { title: string; items: { href: string; name: string; text: string }[] }) {
  return (
    <section>
      <h2 className="t-display-l">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mt-8 md:mt-10">
        {items.map((w) => (
          <a key={w.href} href={w.href} className="group rounded-[28px] bg-ink text-white p-7 md:p-9 flex items-end justify-between gap-6 min-h-[200px]">
            <span>
              <span className="block t-display-m">{w.name}</span>
              <span className="block t-body text-white/80 mt-3">{w.text}</span>
            </span>
            <span aria-hidden="true" className="shrink-0 w-12 h-12 rounded-full bg-accent text-ink flex items-center justify-center motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-45"><ArrowUpRight size={20} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}
