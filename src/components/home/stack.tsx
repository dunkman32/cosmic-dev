import { useRef } from 'react';
import Image from 'next/image';
import { useInView } from 'motion/react';
import { stack } from '@src/data/stack';
import SectionTitle from '@src/components/ui/section-title';
import rocketFrame from '@src/components/shared/images/brand/rocket-frame.svg';
import rocketShip from '@src/components/shared/images/brand/rocket-ship.svg';

interface OrbitProps {
  items: { name: string; src: string }[];
  radius: number;
  duration: number;
  color: string;
  reverse?: boolean;
}

const Orbit = ({ items, radius, duration, color, reverse }: OrbitProps) => {
  const spin = `orbit ${duration}s linear infinite${reverse ? ' reverse' : ''}`;
  const counterSpin = `orbit ${duration}s linear infinite${reverse ? '' : ' reverse'}`;

  return (
    <div className="orbit-spin absolute inset-0" style={{ animation: spin }}>
      <div
        className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-dashed"
        style={{ width: `${radius * 2}cqw`, height: `${radius * 2}cqw`, borderColor: `${color}40` }}
      />
      {items.map((item, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={item.name}
            className="absolute top-1/2 left-1/2 -translate-1/2"
            style={{
              transform: `rotate(${angle}deg) translateX(${radius}cqw) rotate(${-angle}deg)`,
            }}
          >
            <div className="orbit-spin" style={{ animation: counterSpin }}>
              <div className="group/chip relative">
                <div className="grid size-[clamp(1.9rem,7cqw,3.5rem)] place-items-center rounded-full bg-white p-[18%] transition-transform duration-200 group-hover/chip:scale-125">
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={56}
                    height={56}
                    className="size-full object-contain"
                  />
                </div>
                <span className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 -translate-x-1/2 rounded-full bg-space/90 px-2.5 py-1 text-xs whitespace-nowrap opacity-0 transition group-hover/chip:opacity-100">
                  {item.name}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Stack = () => {
  const orbits = useRef<HTMLDivElement>(null);
  const visible = useInView(orbits);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionTitle className="mx-auto text-center">Technologies</SectionTitle>
      <div className="mt-6 flex justify-center gap-6 text-sm text-white/70">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-comet" />
          Backend
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-sun" />
          Frontend
        </span>
      </div>

      <div
        ref={orbits}
        data-offscreen={visible ? undefined : ''}
        className="orbits @container relative mx-auto mt-10 aspect-square w-full max-w-[52rem]"
      >
        {/* the home page rocket flies through data-rocket-gate */}
        <div
          data-rocket-gate
          className="absolute top-1/2 left-1/2 aspect-square w-[22cqw] -translate-1/2"
        >
          <Image src={rocketFrame} alt="" className="size-full" />
          <Image
            src={rocketShip}
            alt=""
            className="absolute inset-0 hidden size-full motion-reduce:block"
          />
        </div>
        <Orbit items={stack.back} radius={27} duration={70} color="#5ecff2" reverse />
        <Orbit items={stack.front} radius={45} duration={110} color="#ff7a1a" />
      </div>
    </section>
  );
};

export default Stack;
