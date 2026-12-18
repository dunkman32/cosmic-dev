import { partners } from '@src/data/partners';
import SectionTitle from '@src/components/ui/section-title';

const Partners = () => (
  <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <SectionTitle>Trusted by more than 10 businesses in 5 countries.</SectionTitle>
    <ul className="mt-14 grid grid-cols-2 border-t border-l border-white/15 md:mt-20 md:grid-cols-4">
      {partners.map(({ id, svg }) => (
        <li
          key={id}
          className="flex h-32 items-center justify-center border-r border-b border-white/15 px-8 opacity-70 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 md:h-40 [&_svg]:h-10 [&_svg]:w-auto [&_svg]:max-w-full md:[&_svg]:h-12"
        >
          {svg}
        </li>
      ))}
    </ul>
  </section>
);

export default Partners;
