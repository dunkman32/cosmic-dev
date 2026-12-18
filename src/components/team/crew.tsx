import type { PointerEvent } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { team } from '@src/data/team';
import Reveal from '@src/components/ui/reveal';
import { GLOWS } from '@src/components/space/glows';

const Member = ({ member, index }: { member: (typeof team)[number]; index: number }) => {
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 180, damping: 18 });
  const color = GLOWS[index % GLOWS.length];

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - rect.left) / rect.width - 0.5) * 26);
    tiltX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 26);
  };
  const onLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <Reveal delay={(index % 3) * 0.12}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group flex flex-col items-center"
      >
        <div className="relative aspect-square w-full max-w-64">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-full border border-white/10 transition-colors duration-500 group-hover:border-white/30 md:-inset-5"
            style={{ animation: `orbit ${16 + index * 3}s linear infinite` }}
          >
            <span
              className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rounded-full"
              style={{ background: color, boxShadow: `0 0 14px 3px ${color}` }}
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 rounded-full opacity-35 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
            style={{ background: color }}
          />
          <div className="relative size-full overflow-hidden rounded-full ring-1 ring-white/15">
            <Image
              src={member.icon}
              alt={member.title}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 16rem, 45vw"
              className="object-cover object-[50%_25%] transition duration-700 group-hover:scale-110"
            />
          </div>
        </div>
        <h3 className="font-display mt-10 text-center text-lg font-semibold md:text-2xl">
          {member.title}
        </h3>
      </motion.div>
    </Reveal>
  );
};

const Crew = () => (
  <section className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-16 px-8 pb-16 md:grid-cols-3 md:gap-x-14 md:gap-y-24">
    {team.map((member, i) => (
      <Member key={member.title} member={member} index={i} />
    ))}
  </section>
);

export default Crew;
