import { useCallback, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { CodeXml, Palette, Rocket, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { services } from '@src/data/services';
import Planet, { type PlanetLook } from '@src/components/space/planet';
import SectionTitle from '@src/components/ui/section-title';

const LOOKS: { icon: LucideIcon; look: PlanetLook }[] = [
  {
    icon: CodeXml,
    look: { colors: ['#c8f4ff', '#5ecff2', '#0c2f5c'], ring: '#bdefff', tilt: -18 },
  },
  { icon: Rocket, look: { colors: ['#ffe1b8', '#ff7a1a', '#4a1404'], bands: true } },
  { icon: Users, look: { colors: ['#efd2ff', '#a13cf0', '#22083f'], bands: true } },
  { icon: Palette, look: { colors: ['#ffd1f3', '#d846c6', '#3d0a3a'], ring: '#ffb0ec', tilt: 22 } },
  {
    icon: ShieldCheck,
    look: { colors: ['#dfe3ff', '#6d7cff', '#141a5c'], ring: '#c6ccff', tilt: -8 },
  },
];

const Services = () => {
  const ref = useRef<HTMLElement>(null);
  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  const measure = useCallback(
    (track: HTMLDivElement) => {
      const observer = new ResizeObserver(() => {
        distance.set(Math.max(0, track.offsetWidth - document.documentElement.clientWidth));
      });
      observer.observe(track);
      observer.observe(document.documentElement);
      return () => observer.disconnect();
    },
    [distance],
  );

  return (
    <section ref={ref} id="services" className="relative h-[320vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-8 overflow-hidden pt-16 md:gap-12">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionTitle eyebrow="Services">Superb services to diverse industries</SectionTitle>
        </div>

        <motion.div
          ref={measure}
          style={{ x }}
          className="flex w-max gap-5 px-6 md:gap-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        >
          {services.map(({ id, desc }, i) => {
            const { icon: Icon, look } = LOOKS[i];
            return (
              <article
                key={id}
                className="group glass relative flex h-[min(28rem,54svh)] w-[78vw] max-w-[23rem] shrink-0 flex-col overflow-hidden rounded-[2rem] p-7"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-1/4 -right-1/4 size-3/4 rounded-full opacity-30 blur-3xl transition duration-700 group-hover:opacity-60"
                  style={{ background: look.colors[1] }}
                />
                <div className="relative flex items-center justify-between text-white/45">
                  <span className="font-display text-sm tabular-nums">0{i + 1}</span>
                  <Icon className="size-5" />
                </div>
                <div className="relative flex flex-1 items-center justify-center">
                  <Planet
                    size="clamp(6.5rem, 20svh, 11rem)"
                    {...look}
                    className="transition duration-700 ease-out group-hover:scale-110 group-hover:rotate-12"
                  />
                </div>
                <h3 className="font-display relative text-2xl leading-tight font-semibold md:text-3xl">
                  {desc}
                </h3>
              </article>
            );
          })}
        </motion.div>

        <div className="mx-auto h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div style={{ scaleX: progress }} className="bg-brand h-full origin-left" />
        </div>
      </div>
    </section>
  );
};

export default Services;
