import type { ReactNode } from 'react';
import { cn } from '@src/components/lib/utils';
import Reveal from '@src/components/ui/reveal';

interface SectionTitleProps {
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

const SectionTitle = ({ eyebrow, children, className }: SectionTitleProps) => (
  <Reveal className={cn('max-w-4xl', className)}>
    {eyebrow && (
      <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium tracking-[0.3em] text-comet uppercase">
        <span className="size-1.5 rounded-full bg-comet shadow-[0_0_12px_var(--color-comet)]" />
        {eyebrow}
      </p>
    )}
    <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance sm:text-5xl md:text-7xl">
      {children}
    </h2>
  </Reveal>
);

export default SectionTitle;
