import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import Crew from '@src/components/team/crew';

const DOTS = ['bg-comet', 'bg-nebula', 'bg-sun'];

const Team = () => {
  return (
    <>
      <PageHero
        title={
          <>
            Team
            <span className="ml-[0.15em] inline-flex gap-[0.12em]">
              {DOTS.map((color, i) => (
                <span
                  key={color}
                  className={`inline-block size-[0.16em] animate-bounce rounded-full ${color}`}
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          </>
        }
        desc="Team of full time IT professionals and part time nerdy wizards."
      />
      <Crew />
    </>
  );
};

Team.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Team;
