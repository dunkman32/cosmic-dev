import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import Crew from '@src/components/team/crew';

const Team = () => {
  return (
    <>
      <PageHero
        title="Team"
        desc="Team of full time IT professionals and part time nerdy wizards."
      />
      <Crew />
    </>
  );
};

Team.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Team;
