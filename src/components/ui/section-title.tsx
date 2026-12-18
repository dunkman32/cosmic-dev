import type { ReactNode } from 'react';
import { cn } from '@src/components/lib/utils';

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
}

const SectionTitle = ({ children, className }: SectionTitleProps) => (
  <h2
    className={cn(
      'font-display max-w-4xl text-4xl leading-[1.02] font-bold tracking-tight sm:text-5xl md:text-6xl',
      className,
    )}
  >
    {children}
  </h2>
);

export default SectionTitle;
