import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { stats } from '@src/data/stats';
import Reveal, { EASE_OUT } from '@src/components/ui/reveal';
import SpotlightCard from '@src/components/ui/spotlight-card';

const INTRO =
  'We provide you with a wide range of services and tech stack to fully adjust to your needs';

const Word = ({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
};

const Stat = ({ value, suffix, text, delay }: (typeof stats)[number] & { delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(count, value, { duration: 2.2, delay, ease: EASE_OUT });
    return () => controls.stop();
  }, [inView, count, value, delay]);

  return (
    <Reveal delay={delay}>
      <SpotlightCard className="h-full p-6 md:p-8">
        <div ref={ref} className="relative">
          <p className="font-display text-gradient inline-block text-6xl leading-none font-bold tracking-tighter tabular-nums md:text-7xl">
            <motion.span>{rounded}</motion.span>
            {suffix}
          </p>
          <p className="mt-4 text-sm text-white/60 md:text-base">{text}</p>
        </div>
      </SpotlightCard>
    </Reveal>
  );
};

const Stats = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] });
  const words = INTRO.split(' ');

  return (
    <section className="mx-auto max-w-6xl px-6 py-32 md:py-48">
      <p
        ref={ref}
        className="font-display text-3xl leading-[1.1] font-semibold tracking-tight sm:text-5xl md:text-6xl"
      >
        {words.map((word, i) => (
          <Word
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        ))}
      </p>
      <div className="mt-20 grid grid-cols-2 gap-4 md:mt-28 md:grid-cols-4">
        {stats.map((stat, i) => (
          <Stat key={stat.text} {...stat} delay={i * 0.12} />
        ))}
      </div>
    </section>
  );
};

export default Stats;
