import { cn } from '@src/components/lib/utils';
import { fieldClassName } from '@src/components/ui/input';
import * as React from 'react';

export type TextareaProps = React.ComponentProps<'textarea'>;

const Textarea = ({ className, ...props }: TextareaProps) => (
  <textarea className={cn(fieldClassName, 'min-h-40 resize-y py-3', className)} {...props} />
);

export { Textarea };
