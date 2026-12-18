import { LifeBuoy, Zap } from 'lucide-react';
import { features } from '@src/data/features';
import Planet from '@src/components/space/planet';
import Reveal from '@src/components/ui/reveal';
import SectionTitle from '@src/components/ui/section-title';
import SpotlightCard from '@src/components/ui/spotlight-card';

const ICONS = [LifeBuoy, Zap];

const Features = () => {
  const [lead, ...items] = features;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionTitle eyebrow="Features">Deliver instant answers with knowledge base</SectionTitle>

      <div className="mt-14 grid gap-4 md:grid-cols-5 md:grid-rows-2">
        <Reveal className="md:col-span-3 md:row-span-2">
          <SpotlightCard className="flex h-full min-h-80 flex-col justify-end p-8 md:p-10">
            <Planet
              size="clamp(12rem, 30vw, 20rem)"
              colors={['#ffd1f3', '#a13cf0', '#1b0636']}
              ring="#ffb47a"
              tilt={-20}
              className="absolute -top-16 -right-16 opacity-90 transition duration-1000 group-hover/spot:rotate-6"
            />
            <p className="font-display relative max-w-md text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
              {lead.text}
            </p>
          </SpotlightCard>
        </Reveal>

        {items.map(({ id, title, text }, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal key={id} delay={0.12 * (i + 1)} className="md:col-span-2">
              <SpotlightCard className="h-full p-8">
                <div className="bg-brand mb-6 grid size-12 place-items-center rounded-2xl shadow-[0_10px_30px_-8px_rgb(161_60_240/0.8)]">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-white/60">{text}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
