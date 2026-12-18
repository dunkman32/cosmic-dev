import Link from 'next/link';
import Image from 'next/image';
import { contactLink, navbar } from '@src/data/nav';
import rocketFrame from '@src/components/shared/images/brand/rocket-frame.svg';
import rocketShip from '@src/components/shared/images/brand/rocket-ship.svg';
import logoText from '@src/components/shared/images/brand/logo-text.png';

const Footer = () => (
  <footer className="relative mt-24 overflow-hidden">
    {/* stays under the flying rocket (-z-5 in rocket-flight.tsx), which lands over it */}
    <div
      aria-hidden
      className="absolute top-40 left-1/2 -z-6 aspect-square w-[160vw] max-w-[2200px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_0%,#141130_0%,#0a0820_22%,#05040d_50%)] shadow-[0_-1px_0_0_rgb(255_255_255/0.4),inset_0_28px_70px_-36px_rgb(94_207_242/0.35)]"
    />
    <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pt-64 pb-10 md:flex-row md:items-end md:justify-between">
      <div className="relative aspect-[1200/841] w-56 md:w-64">
        {/* offsets reproduce the original logo layout; the home page rocket lands on data-rocket-dock */}
        <div className="absolute top-[-4.15%] left-[23.85%] aspect-square w-[52.04%]">
          <Image src={rocketFrame} alt="" className="absolute inset-0 size-full" />
          <Image src={rocketShip} alt="" data-rocket-dock className="absolute inset-0 size-full" />
        </div>
        <Image
          src={logoText}
          alt="Cosmic Dev — Development Company"
          sizes="16rem"
          className="absolute inset-x-0 bottom-0 h-auto w-full"
        />
      </div>
      <nav>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/70">
          {[...navbar, contactLink].map(({ id, desc, link }) => (
            <li key={id}>
              <Link href={link} className="transition-colors hover:text-white">
                {desc}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <p className="relative pb-10 text-center text-sm text-white/50">
      © CosmicDev {new Date().getFullYear()}
    </p>
  </footer>
);

export default Footer;
