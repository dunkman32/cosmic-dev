import type { ReactElement } from 'react';
import Layout from '@src/components/layout';
import PageHero from '@src/components/shared/page-hero';
import ProjectList from '@src/components/projects/project-list';

const Projects = () => {
  return (
    <>
      <PageHero
        title={
          <>
            Our team&apos;s <span className="text-gradient">experience</span>
          </>
        }
      >
        <a
          href="#list"
          aria-label="Projects"
          className="mx-auto mt-14 flex h-12 w-7 justify-center rounded-full border-2 border-white/30 pt-2 transition hover:border-white/60"
        >
          <span className="h-2.5 w-1 animate-bounce rounded-full bg-white/70" />
        </a>
      </PageHero>
      <ProjectList />
    </>
  );
};

Projects.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Projects;
