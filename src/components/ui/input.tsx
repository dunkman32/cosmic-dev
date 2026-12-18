import { cn } from '@src/components/lib/utils';
import * as React from 'react';

export const fieldClassName =
  'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-base text-white transition placeholder:text-white/35 hover:border-white/20 focus-visible:border-comet/60 focus-visible:bg-white/[0.07] focus-visible:shadow-[0_0_0_4px_rgb(94_207_242/0.12)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50';

export type InputProps = React.ComponentProps<'input'>;

const Input = ({ className, type, ...props }: InputProps) => (
  <input type={type} className={cn(fieldClassName, 'h-12', className)} {...props} />
);

export { Input };
