import type { ReactNode } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'motion/react';
import SpaceBackground from '@src/components/space/space-background';
import Nav from '@src/components/layout/nav';
import Footer from '@src/components/layout/footer';

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  const { asPath } = useRouter();

  return (
    <>
      <SpaceBackground />
      <Nav />
      <motion.main
        key={asPath.split('#')[0]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-x-clip"
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
};

export default Layout;
