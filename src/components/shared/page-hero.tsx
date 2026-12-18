import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Planet from '@src/components/space/planet';

interface PageHeroProps {
  title: ReactNode;
  desc?: string;
}

const PageHero = ({ title, desc }: PageHeroProps) => {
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
        className="absolute top-20 -right-20 md:top-28 md:right-[6%] will-change-transform"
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
        <h1 className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-none font-bold tracking-tight">
          {title}
        </h1>
        {desc && (
          <p className="mx-auto mt-8 max-w-2xl text-lg text-balance text-white/70 md:text-xl">
            {desc}
          </p>
        )}
      </motion.div>
    </section>
  );
};

export default PageHero;
