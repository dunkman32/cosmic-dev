import type { AppProps } from 'next/app';
import type { NextPage } from 'next';
import type { ReactElement } from 'react';
import Head from 'next/head';
import { Inter, Space_Grotesk } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import Provider from '@src/components/provider';
import '@root/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export interface AppPropsWithLayout extends AppProps {
  Component: NextPage & {
    getLayout?: (page: ReactElement) => ReactElement;
  };
}

function MyApp({ Component, pageProps, ...props }: AppPropsWithLayout) {
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>Cosmic Dev</title>
        <meta
          name="description"
          content="Our goal is to bring your ideas to life and help you develop your business successfully"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <Provider Component={Component} pageProps={pageProps} {...props} />
      </div>
    </MotionConfig>
  );
}

export default MyApp;
