import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import ProjectList from '@src/components/projects/project-list';

const Projects = () => {
  return (
    <>
      <PageHero title="Our team's experience" />
      <ProjectList />
    </>
  );
};

Projects.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Projects;
