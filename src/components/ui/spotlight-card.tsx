import type { ComponentProps, PointerEvent } from 'react';
import { cn } from '@src/components/lib/utils';

const track = (e: PointerEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
};

const SpotlightCard = ({ className, children, ...props }: ComponentProps<'div'>) => (
  <div
    onPointerMove={track}
    className={cn('group/spot glass relative overflow-hidden rounded-[2rem]', className)}
    {...props}
  >
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      style={{
        background:
          'radial-gradient(420px circle at var(--spot-x) var(--spot-y), rgb(94 207 242 / 0.14), rgb(161 60 240 / 0.08) 40%, transparent 70%)',
      }}
    />
    {children}
  </div>
);

export default SpotlightCard;
