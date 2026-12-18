import { stats } from '@src/data/stats';

const Stats = () => (
  <section className="mx-auto max-w-6xl px-6 py-32 md:py-48">
    <p className="font-display max-w-4xl text-3xl leading-[1.12] font-semibold tracking-tight sm:text-4xl md:text-5xl">
      We provide you with a wide range of services and tech stack to fully adjust to your needs
    </p>
    <dl className="mt-20 border-t border-white/15 md:mt-28">
      {stats.map(({ value, suffix, text }) => (
        <div
          key={text}
          className="flex items-baseline justify-between gap-6 border-b border-white/15 py-6 md:py-8"
        >
          <dt className="max-w-md text-base text-white/70 md:text-lg">{text}</dt>
          <dd className="font-display text-5xl leading-none font-bold tracking-tight tabular-nums md:text-7xl">
            {value}
            {suffix}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Stats;
