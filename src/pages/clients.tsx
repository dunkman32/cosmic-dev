import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import { partners } from '@src/data/partners';

const Clients = () => {
  return (
    <>
      <PageHero
        title="Clients"
        desc="We do magic for companies of various scales from diverse fields e.g: Financial Sector, E-Commerce, Telecommunications, Real estate and many more."
      />
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <ul className="grid grid-cols-2 border-t border-l border-white/15 md:grid-cols-4">
          {partners.map(({ id, svg }) => (
            <li
              key={id}
              className="flex h-40 items-center justify-center border-r border-b border-white/15 p-8 [&_svg]:h-12 [&_svg]:w-auto [&_svg]:max-w-full"
            >
              {svg}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

Clients.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Clients;
