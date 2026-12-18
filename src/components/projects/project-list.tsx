import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { projects } from '@src/data/projects';
import { cn } from '@src/components/lib/utils';
import BrowserFrame, { hostOf } from '@src/components/projects/browser-frame';

const ProjectRow = ({ project, index }: { project: (typeof projects)[number]; index: number }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.6'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const flip = index % 2 === 1;
  const host = hostOf(project.link);

  return (
    <Link
      ref={ref}
      href={`/projects/${project.id}`}
      className="group grid items-center gap-8 md:grid-cols-2 md:gap-16"
    >
      <motion.div
        style={{ rotateX, scale, opacity, transformPerspective: 1400 }}
        className={cn(
          'motion-reduce:transform-none! motion-reduce:opacity-100!',
          flip && 'md:order-2',
        )}
      >
        <BrowserFrame
          src={project.icon}
          alt={project.title}
          host={host}
          className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(flip && 'md:order-1')}
      >
        <span className="text-sm text-white/55">{host}</span>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          {project.title}
        </h2>
        <p className="mt-5 line-clamp-4 text-white/70 md:text-lg">{project.text}</p>
        <span className="mt-8 grid size-12 place-items-center rounded-full border border-white/20 transition-colors duration-150 group-hover:border-white group-hover:bg-white group-hover:text-space">
          <ArrowRight className="size-5" />
        </span>
      </motion.div>
    </Link>
  );
};

const ProjectList = () => (
  <section className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-16 md:gap-32">
    {projects.map((project, i) => (
      <ProjectRow key={project.id} project={project} index={i} />
    ))}
  </section>
);

export default ProjectList;
