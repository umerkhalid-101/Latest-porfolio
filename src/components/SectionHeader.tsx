import type { ReactNode } from 'react';
import { RevealText } from './RevealText';

/**
 * The one section header used across the homepage:
 * a two-tone Anton headline at a single size, and an optional note on the right.
 */
export function SectionHeader({
  title,
  muted,
  note,
  dark = false,
  className = '',
}: {
  title: string;
  muted?: string;
  note?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10 mb-10 lg:mb-12 ${className}`}>
      <div>
        <h2 className="t-display-l">
          <RevealText text={title} />
          {muted && (
            <>
              <br />
              <RevealText text={muted} className={dark ? 'text-muted-dark' : 'text-muted'} delay={0.06} />
            </>
          )}
        </h2>
      </div>
      {note && (
        <div className={`t-body max-w-[360px] lg:pb-2 ${dark ? 'text-muted-dark' : 'text-muted'}`}>{note}</div>
      )}
    </div>
  );
}
