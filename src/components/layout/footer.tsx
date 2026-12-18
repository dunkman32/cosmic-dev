import Link from 'next/link';
import Image from 'next/image';
import { contactLink, navbar } from '@src/data/nav';
import logo from '@src/components/shared/images/brand/logo.png';

const Footer = () => (
  <footer className="relative mt-24 overflow-hidden">
    <div
      aria-hidden
      className="absolute top-40 left-1/2 aspect-square w-[160vw] max-w-[2200px] -translate-x-1/2 rounded-full border-t border-white/25 bg-[radial-gradient(ellipse_at_50%_0%,rgb(161_60_240/0.28),transparent_45%)] shadow-[0_-30px_120px_-20px_rgb(94_207_242/0.45)]"
    />
    <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pt-64 pb-10 md:flex-row md:items-end md:justify-between">
      <Image src={logo} alt="Cosmic Dev — Development Company" className="w-56 md:w-64" />
      <nav>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/60">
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
    <p className="relative pb-10 text-center text-sm text-white/40">
      © CosmicDev {new Date().getFullYear()}
    </p>
  </footer>
);

export default Footer;
