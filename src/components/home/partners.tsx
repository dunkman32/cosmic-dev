import { partners } from '@src/data/partners';
import SectionTitle from '@src/components/ui/section-title';

const COPIES = 4;

const Partners = () => (
  <section className="py-24 md:py-32">
    <div className="mx-auto max-w-6xl px-6">
      <SectionTitle eyebrow="Partner">
        Trusted by more than 10 businesses in 5 countries.
      </SectionTitle>
    </div>
    <div className="group mt-16 overflow-hidden mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <ul className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused]">
        {Array.from({ length: COPIES }, (_, copy) =>
          partners.map(({ id, svg }) => (
            <li
              key={`${copy}-${id}`}
              aria-hidden={copy > 0}
              className="mx-8 flex h-14 w-44 items-center justify-center opacity-60 grayscale transition duration-300 hover:scale-110 hover:opacity-100 hover:grayscale-0 md:mx-12 [&_svg]:h-full [&_svg]:w-auto [&_svg]:max-w-full"
            >
              {svg}
            </li>
          )),
        )}
      </ul>
    </div>
  </section>
);

export default Partners;
