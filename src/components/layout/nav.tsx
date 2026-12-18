import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { contactLink, navbar } from '@src/data/nav';
import { cn } from '@src/components/lib/utils';
import { Button } from '@src/components/ui/button';
import { EASE_OUT } from '@src/components/ui/reveal';
import rocket from '@src/components/shared/images/brand/rocket.svg';
import wordmark from '@src/components/shared/images/brand/wordmark.png';

const isActive = (pathname: string, link: string) => {
  const path = link.split('#')[0];
  return path === '/' ? pathname === '/' : pathname.startsWith(path);
};

const Nav = () => {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 160);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? '-130%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4"
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-space/55 pr-2 pl-3 shadow-[0_10px_40px_-20px_rgb(161_60_240/0.6)] backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <Image src={rocket} alt="" className="size-9 object-contain" priority />
            <Image src={wordmark} alt="Cosmic Dev" className="h-3.5 w-auto" priority />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navbar.map(({ id, desc, link }) => {
              const active = isActive(pathname, link);
              return (
                <li key={id} className="relative">
                  <Link
                    href={link}
                    className={cn(
                      'block rounded-full px-4 py-2 text-sm transition-colors',
                      active ? 'text-white' : 'text-white/60 hover:text-white',
                    )}
                  >
                    {desc}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-planet"
                      className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-sun shadow-[0_0_10px_2px_var(--color-sun)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/contact">Contact us</Link>
            </Button>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid size-10 place-items-center rounded-full text-white transition hover:bg-white/10 md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-space/90 px-8 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-2">
              {[...navbar, contactLink].map(({ id, desc, link }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.6, ease: EASE_OUT }}
                >
                  <Link
                    href={link}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'font-display text-5xl font-bold tracking-tight',
                      isActive(pathname, link) ? 'text-gradient' : 'text-white',
                    )}
                  >
                    {desc}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
