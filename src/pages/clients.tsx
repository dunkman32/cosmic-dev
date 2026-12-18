import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import Reveal from '@src/components/ui/reveal';
import SpotlightCard from '@src/components/ui/spotlight-card';
import { partners } from '@src/data/partners';

const Clients = () => {
  return (
    <>
      <PageHero
        title={<span className="text-gradient">Clients</span>}
        desc="We do magic for companies of various scales from diverse fields e.g: Financial Sector, E-Commerce, Telecommunications, Real estate and many more."
      />
      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 pb-16 md:grid-cols-4">
        {partners.map(({ id, svg }, i) => (
          <Reveal key={id} delay={i * 0.1}>
            <SpotlightCard className="flex h-40 items-center justify-center p-8 [&_svg]:h-12 [&_svg]:w-auto [&_svg]:max-w-full">
              <div className="animate-float" style={{ animationDelay: `${-i * 1.7}s` }}>
                {svg}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>
    </>
  );
};

Clients.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Clients;
