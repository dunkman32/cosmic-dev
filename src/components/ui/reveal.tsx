import { motion, type HTMLMotionProps } from 'motion/react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
}

const Reveal = ({ delay = 0, y = 40, ...props }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    {...props}
  />
);

export default Reveal;
