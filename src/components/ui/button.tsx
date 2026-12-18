import { Slot } from '@radix-ui/react-slot';
import { cn } from '@src/components/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

const buttonVariants = cva(
  'group/button relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition duration-300 focus-visible:ring-2 focus-visible:ring-comet focus-visible:ring-offset-2 focus-visible:ring-offset-space focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-brand text-white shadow-[0_10px_40px_-10px_rgb(161_60_240/0.8)] hover:scale-[1.04] hover:shadow-[0_14px_50px_-8px_rgb(255_122_26/0.7)] active:scale-[0.98]',
        ghost: 'glass text-white hover:bg-white/10 active:scale-[0.98]',
      },
      size: {
        default: 'h-12 px-7 text-base',
        sm: 'h-9 px-4 text-sm',
        lg: 'h-14 px-9 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

const Button = ({ className, variant, size, asChild = false, ...props }: ButtonProps) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
};

export { Button, buttonVariants };
