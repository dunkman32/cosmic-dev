import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@src/components/ui/button';
import RocketFlight from '@src/components/home/rocket-flight';
import rocketFrame from '@src/components/shared/images/brand/rocket-frame.svg';
import rocketShip from '@src/components/shared/images/brand/rocket-ship.svg';

const Launch = () => {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const tilt = useMotionValue(0);

  return (
    <section ref={section} className="relative motion-safe:h-[450vh]">
      <div
        ref={stage}
        className="flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center motion-safe:sticky motion-safe:top-0 motion-safe:h-svh"
      >
        <div ref={slot} className="relative aspect-square w-40 md:w-56">
          <motion.div style={{ rotate: tilt }} className="size-full will-change-transform">
            <Image src={rocketFrame} alt="" className="size-full" />
          </motion.div>
          <Image
            src={rocketShip}
            alt=""
            className="absolute inset-0 hidden size-full motion-reduce:block"
          />
        </div>
        <div className="mt-8 flex flex-col items-center">
          <h2 className="font-display text-[clamp(3rem,11vw,6rem)] leading-none font-bold tracking-tight">
            Start Now
          </h2>
          <Button asChild size="lg" className="mt-10">
            <Link href="/contact">
              Contact Sales
              <ArrowRight className="size-5 transition-transform group-hover/button:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
      {!reduced && <RocketFlight section={section} stage={stage} slot={slot} tilt={tilt} />}
    </section>
  );
};

export default Launch;
