import { LifeBuoy, Zap } from 'lucide-react';
import { features } from '@src/data/features';
import SectionTitle from '@src/components/ui/section-title';

const ICONS = [LifeBuoy, Zap];

const Features = () => {
  const [lead, ...items] = features;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionTitle>Deliver instant answers with knowledge base</SectionTitle>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <p className="font-display text-2xl leading-snug font-semibold tracking-tight md:text-3xl">
          {lead.text}
        </p>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {items.map(({ id, title, text }, i) => {
            const Icon = ICONS[i];
            return (
              <li key={id} className="py-8">
                <h3 className="flex items-center gap-3 text-xl font-semibold md:text-2xl">
                  <Icon className="size-5 shrink-0 text-white/60" />
                  {title}
                </h3>
                <p className="mt-3 max-w-[65ch] text-white/70">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Features;
