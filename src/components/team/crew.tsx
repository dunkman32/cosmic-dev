import Image from 'next/image';
import { team } from '@src/data/team';
import { GLOWS } from '@src/components/space/glows';

const Member = ({ member, index }: { member: (typeof team)[number]; index: number }) => (
  <div className="group flex flex-col items-center">
    <div className="relative aspect-square w-full max-w-64">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-full border border-white/10 transition-colors duration-300 group-hover:border-white/30 md:-inset-5"
        style={{ animation: `orbit ${16 + index * 3}s linear infinite` }}
      >
        <span
          className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rounded-full"
          style={{ background: GLOWS[index % GLOWS.length] }}
        />
      </div>
      <div className="relative size-full overflow-hidden rounded-full ring-1 ring-white/15">
        <Image
          src={member.icon}
          alt={member.title}
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 16rem, 45vw"
          className="object-cover object-[50%_25%] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
        />
      </div>
    </div>
    <h3 className="font-display mt-10 text-center text-lg font-semibold md:text-2xl">
      {member.title}
    </h3>
  </div>
);

const Crew = () => (
  <section className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-16 px-8 pb-16 md:grid-cols-3 md:gap-x-14 md:gap-y-24">
    {team.map((member, i) => (
      <Member key={member.title} member={member} index={i} />
    ))}
  </section>
);

export default Crew;
