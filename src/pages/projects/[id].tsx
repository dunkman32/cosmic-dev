import type { ReactElement } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '@src/components/layout';
import ProjectDetail from '@src/components/projects/project-detail';
import { projects } from '@src/data/projects';

interface Props {
  id: number;
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map(({ id }) => ({ params: { id: String(id) } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props, { id: string }> = ({ params }) => {
  if (!params) throw new Error('Project route rendered without params');
  return { props: { id: Number(params.id) } };
};

const Project = ({ id }: Props) => {
  return <ProjectDetail key={id} id={id} />;
};

Project.getLayout = (page: ReactElement) => <Layout>{page}</Layout>;

export default Project;
