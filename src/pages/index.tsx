import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import Hero from '@src/components/home/hero';
import Services from '@src/components/home/services';
import Stats from '@src/components/home/stats';
import Stack from '@src/components/home/stack';
import Features from '@src/components/home/features';
import Partners from '@src/components/home/partners';
import Launch from '@src/components/home/launch';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Stack />
      <Features />
      <Partners />
      <Launch />
    </>
  );
};

Home.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Home;
