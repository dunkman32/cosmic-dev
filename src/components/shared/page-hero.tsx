import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Planet from '@src/components/space/planet';
import { EASE_OUT } from '@src/components/ui/reveal';

interface PageHeroProps {
  title: ReactNode;
  desc?: string;
  children?: ReactNode;
}

const PageHero = ({ title, desc, children }: PageHeroProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bigPlanetY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const smallPlanetY = useTransform(scrollYProgress, [0, 1], ['0%', '120%']);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[80svh] items-center justify-center overflow-x-clip px-6 pt-28 pb-16 text-center"
    >
      <motion.div
        aria-hidden
        style={{ y: bigPlanetY }}
        className="absolute top-20 -right-20 md:top-28 md:right-[6%]"
      >
        <Planet
          size="clamp(9rem, 20vw, 17rem)"
          colors={['#ffe1b8', '#ff7a1a', '#4a1404']}
          ring="#ffd0a8"
          tilt={-14}
          bands
        />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ y: smallPlanetY }}
        className="absolute bottom-[14%] left-[6%] md:left-[12%]"
      >
        <Planet size="clamp(2.5rem, 5vw, 4.5rem)" colors={['#c8f4ff', '#5ecff2', '#0c2f5c']} />
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative">
        <motion.h1
          initial={{ opacity: 0, y: 50, filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
          className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] font-bold tracking-tighter"
        >
          {title}
        </motion.h1>
        {desc && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE_OUT }}
            className="mx-auto mt-8 max-w-2xl text-lg text-balance text-white/65 md:text-xl"
          >
            {desc}
          </motion.p>
        )}
        {children}
      </motion.div>
    </section>
  );
};

export default PageHero;
