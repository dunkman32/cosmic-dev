import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@src/components/ui/button';
import Reveal from '@src/components/ui/reveal';
import rocket from '@src/components/shared/images/brand/rocket.svg';

const Launch = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ['-40%', '0%', '60%']);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ['70%', '0%', '-110%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.8]);

  return (
    <section
      ref={ref}
      className="relative flex flex-col items-center px-6 py-32 text-center md:py-44"
    >
      <motion.div aria-hidden style={{ x, y, scale }} className="relative w-40 md:w-56">
        <div className="absolute inset-0 rounded-full bg-sun/25 blur-3xl" />
        <Image src={rocket} alt="" className="relative h-auto w-full" />
      </motion.div>
      <Reveal className="relative mt-8 flex flex-col items-center">
        <h2 className="font-display text-gradient w-fit text-[clamp(3.5rem,13vw,10rem)] leading-none font-bold tracking-tighter">
          Start Now
        </h2>
        <Button asChild size="lg" className="mt-10">
          <Link href="/contact">
            Contact Sales
            <ArrowRight className="size-5 transition-transform group-hover/button:translate-x-1" />
          </Link>
        </Button>
      </Reveal>
    </section>
  );
};

export default Launch;
