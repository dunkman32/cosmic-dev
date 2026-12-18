import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@src/components/ui/button';
import Planet, { type PlanetLook } from '@src/components/space/planet';
import RocketLottie from '@src/components/space/rocket-lottie';
import { clamp01, follow, type Point } from '@src/components/space/flight-path';

// translate is in percentages of the rocket box, so the orbit scales with it.
// One transform string, not x/y/scale: motion runs it natively, so Safari doesn't repaint the planets.
const orbitPath = (rx: number, ry: number, phase: number, steps = 60) => {
  const angles = Array.from({ length: steps + 1 }, (_, i) => phase + (i / steps) * Math.PI * 2);
  return {
    transform: angles.map(
      (a) =>
        `translate(${(Math.cos(a) * rx).toFixed(2)}%, ${(Math.sin(a) * ry).toFixed(2)}%) scale(${(0.7 + 0.3 * Math.sin(a)).toFixed(3)})`,
    ),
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

// hero scroll progress → ship offset from the frame's centre: a loop over the top right.
// "box" is in frame sizes; "room" is a fraction of the space right of and above the frame's centre.
const LOOP: { t: number; in: 'box' | 'room'; at: Point }[] = [
  { t: 0.02, in: 'box', at: [0, 0] },
  // 45° first, so the ship leaves the frame unrotated
  { t: 0.057, in: 'box', at: [0.15, -0.15] },
  { t: 0.093, in: 'room', at: [0.245, -0.416] },
  { t: 0.108, in: 'room', at: [0.335, -0.47] },
  { t: 0.124, in: 'room', at: [0.456, -0.493] },
  { t: 0.14, in: 'room', at: [0.577, -0.462] },
  { t: 0.155, in: 'room', at: [0.668, -0.398] },
  { t: 0.179, in: 'room', at: [0.743, -0.252] },
  { t: 0.204, in: 'room', at: [0.781, -0.088] },
  { t: 0.226, in: 'room', at: [0.789, 0.058] },
  { t: 0.248, in: 'room', at: [0.758, 0.204] },
  { t: 0.279, in: 'room', at: [0.675, 0.396] },
  // off-screen before 0.41, where the hero unpins
  { t: 0.4, in: 'room', at: [1.3, 1] },
];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 0.6], ['0%', '-30%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const horizonY = useMotionValue('0%');
  const shipX = useMotionValue(0);
  const shipY = useMotionValue(0);
  const shipRotate = useMotionValue(0);
  const shipScale = useMotionValue(1);
  const farPlanetY = useTransform(scrollYProgress, [0, 1], ['0%', '160%']);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const box = frame.current;
    if (!box) throw new Error('Hero: missing rocket frame');
    const { left, top, width, height } = box.getBoundingClientRect();
    const cx = left + width / 2;
    const cy = top + height / 2;
    const mobile = window.innerWidth < 768;
    // below md the horizon stays put: it is larger than Safari's max layer, so moving it repaints tiles
    horizonY.set(mobile ? '0%' : `${-22 * progress}%`);
    const u = clamp01((progress - LOOP[0].t) / (LOOP[LOOP.length - 1].t - LOOP[0].t));
    // below md: straight out along the nose, unrotated and unscaled; the loop stutters in iOS Safari
    if (mobile) {
      const d = u ** 2 * (cy + height);
      shipX.set(d);
      shipY.set(-d);
      shipRotate.set(0);
      shipScale.set(1);
      return;
    }
    const at = follow(
      LOOP.map(({ t }) => t),
      LOOP.map((p): Point =>
        p.in === 'box'
          ? [p.at[0] * width, p.at[1] * width]
          : [p.at[0] * (window.innerWidth - cx), p.at[1] * cy],
      ),
      progress,
    );
    shipX.set(at.x);
    shipY.set(at.y);
    // the artwork points up-right, so the travel angle needs +45°
    shipRotate.set(at.heading + 45);
    shipScale.set(1 - 0.4 * u);
  });

  return (
    <section ref={ref} className="relative h-[170vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          style={{ y: farPlanetY }}
          className="absolute top-[18%] left-[6%] opacity-80 md:top-[14%] md:left-[44%] will-change-transform"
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
            className="order-2 text-center md:order-1 md:text-left will-change-transform"
          >
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.75rem)] leading-[1.02] font-bold tracking-tight">
              Convert your ideas into software!
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg md:mx-0 md:mt-8 md:text-xl">
              Our goal is to bring your ideas to life and help you develop your business
              successfully
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:mt-10 md:justify-start">
              <Button asChild size="lg">
                <Link href="/contact">Start Now</Link>
              </Button>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-lg text-white/80 transition-colors hover:text-white"
              >
                Projects
                <ArrowRight className="size-5 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <div className="pointer-events-none relative order-1 mx-auto w-44 sm:w-56 md:order-2 md:w-full md:max-w-lg">
            {ORBITERS.map(({ path, duration, size, look }) => (
              <motion.div
                key={duration}
                aria-hidden
                // below md: no blended bands and no restacking each half orbit, both slow in iOS Safari
                className="absolute inset-0 flex items-center justify-center max-md:z-0! max-md:[&_[data-bands]]:hidden"
                animate={path}
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
              >
                <Planet size={size} {...look} />
              </motion.div>
            ))}
            <div ref={frame} className="relative z-10">
              <RocketLottie part="frame" className="w-full" />
              <motion.div
                style={{ x: shipX, y: shipY, rotate: shipRotate, scale: shipScale }}
                className="absolute inset-0 will-change-transform"
              >
                <RocketLottie part="ship" className="size-full" />
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden
          style={{ y: horizonY }}
          className="absolute top-[82%] left-1/2 aspect-square w-[190vw] max-w-[2600px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#141130_0%,#0a0820_22%,#05040d_50%)] shadow-[0_-1px_0_0_rgb(255_255_255/0.45),inset_0_28px_70px_-36px_rgb(94_207_242/0.4)] md:will-change-transform"
        />
        {/* the hero's edge cuts the horizon; this fades the cut into the page */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-space md:h-40"
        />
      </div>
    </section>
  );
};

export default Hero;
