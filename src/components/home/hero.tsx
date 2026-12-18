import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@src/components/ui/button';
import Planet, { type PlanetLook } from '@src/components/space/planet';
import RocketLottie from '@src/components/space/rocket-lottie';
import { EASE_OUT } from '@src/components/ui/reveal';

const HEADLINE = ['Convert', 'your', 'ideas', 'into'];

// x/y are percentages of the rocket box, so the orbit scales with it
const orbitPath = (rx: number, ry: number, phase: number, steps = 60) => {
  const angles = Array.from({ length: steps + 1 }, (_, i) => phase + (i / steps) * Math.PI * 2);
  return {
    x: angles.map((a) => `${(Math.cos(a) * rx).toFixed(2)}%`),
    y: angles.map((a) => `${(Math.sin(a) * ry).toFixed(2)}%`),
    scale: angles.map((a) => 0.7 + 0.3 * Math.sin(a)),
    zIndex: angles.map((a) => (Math.sin(a) > 0 ? 20 : 0)),
  };
};

const ORBITERS: {
  path: ReturnType<typeof orbitPath>;
  duration: number;
  size: string;
  look: PlanetLook;
}[] = [
  {
    path: orbitPath(62, 20, 0.6),
    duration: 18,
    size: 'clamp(2.25rem, 4.5vw, 4.25rem)',
    look: { colors: ['#ffe1b8', '#ff7a1a', '#4a1404'], bands: true },
  },
  {
    path: orbitPath(-48, 30, 2.4),
    duration: 26,
    size: 'clamp(1.5rem, 2.6vw, 2.5rem)',
    look: { colors: ['#c8f4ff', '#5ecff2', '#0c2f5c'], ring: '#bdefff' },
  },
];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-30%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const horizonY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const horizonScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const rocketX = useTransform(scrollYProgress, [0.1, 0.8], ['0vw', '40vw']);
  const rocketY = useTransform(scrollYProgress, [0.1, 0.8], ['0vh', '-90vh']);
  const farPlanetY = useTransform(scrollYProgress, [0, 1], ['0%', '160%']);

  return (
    <section ref={ref} className="relative h-[170vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          style={{ y: farPlanetY }}
          className="absolute top-[18%] left-[6%] opacity-80 md:top-[14%] md:left-[44%]"
        >
          <Planet
            size="clamp(1.5rem, 3vw, 2.5rem)"
            colors={['#f1d4ff', '#a13cf0', '#22083f']}
            ring="#e2b8ff"
            tilt={24}
          />
        </motion.div>

        <div className="relative z-10 mx-auto grid h-full max-w-7xl content-center items-center gap-4 px-6 pt-16 pb-[18vh] md:grid-cols-[1.2fr_1fr] md:gap-8 md:pb-[12vh]">
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="order-2 text-center md:order-1 md:text-left"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.8em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 1.4, ease: EASE_OUT }}
              className="mb-5 text-xs font-medium text-comet uppercase sm:text-sm"
            >
              Development Company
            </motion.p>
            <h1 className="font-display text-[clamp(2.6rem,6.2vw,6.5rem)] leading-[0.92] font-bold tracking-tighter">
              {HEADLINE.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: '0.5em', filter: 'blur(14px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: EASE_OUT }}
                  className="mr-[0.22em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0.6, filter: 'blur(20px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.3, delay: 0.65, ease: EASE_OUT }}
                className="text-gradient inline-block pb-[0.08em]"
              >
                software!
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1, ease: EASE_OUT }}
              className="mx-auto mt-6 max-w-xl text-base text-balance text-white/65 sm:text-lg md:mx-0 md:mt-8 md:text-xl"
            >
              Our goal is to bring your ideas to life and help you develop your business
              successfully
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10 md:justify-start"
            >
              <Button asChild size="lg">
                <Link href="/contact">Start Now</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/projects">Projects</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: rocketX, y: rocketY }}
            className="pointer-events-none relative order-1 mx-auto w-44 sm:w-56 md:order-2 md:w-full md:max-w-lg"
          >
            {ORBITERS.map(({ path, duration, size, look }) => (
              <motion.div
                key={duration}
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
                animate={path}
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
              >
                <Planet size={size} {...look} />
              </motion.div>
            ))}
            <div className="absolute inset-[18%] rounded-full bg-nebula/25 blur-3xl" />
            <RocketLottie className="animate-float relative z-10 w-full" />
          </motion.div>
        </div>

        <motion.div
          aria-hidden
          style={{ y: horizonY, scale: horizonScale }}
          className="absolute top-[82%] left-1/2 aspect-square w-[190vw] max-w-[2600px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#2b0f63_0%,#0c0922_20%,#05040d_50%)] shadow-[0_-2px_0_0_rgb(255_255_255/0.55),0_-30px_120px_10px_rgb(94_207_242/0.35),0_-90px_260px_60px_rgb(161_60_240/0.35),inset_0_40px_100px_-30px_rgb(94_207_242/0.4)]"
        />

        <Link
          href="#services"
          aria-label="Services"
          className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-white/50 transition hover:text-white"
        >
          <ChevronDown className="size-7 animate-bounce" />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
