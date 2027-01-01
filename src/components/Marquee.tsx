/** An endless text band. Pure CSS, so it stays smooth however busy the page is. */
export function Marquee({ items, seconds = 40, className = '' }: { items: string[]; seconds?: number; className?: string }) {
  const row = items.join('  ✦  ') + '  ✦  ';
  return (
    <div className={`overflow-hidden whitespace-nowrap flex ${className}`}>
      <span className="sr-only">{items.join(', ')}</span>
      <div aria-hidden="true" className="flex whitespace-nowrap motion-safe:animate-[marquee_linear_infinite]" style={{ animationDuration: `${seconds}s` }}>
        {[0, 1, 2, 3].map((i) => <span key={i} className="block pr-6">{row}</span>)}
      </div>
    </div>
  );
}
