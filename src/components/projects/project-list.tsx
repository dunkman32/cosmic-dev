import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { projects } from '@src/data/projects';
import { cn } from '@src/components/lib/utils';
import Reveal from '@src/components/ui/reveal';
import BrowserFrame, { hostOf } from '@src/components/projects/browser-frame';
import { GLOWS } from '@src/components/space/glows';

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
        className={cn('relative', flip && 'md:order-2')}
      >
        <div
          aria-hidden
          className="absolute inset-[12%] rounded-full opacity-40 blur-[90px] transition duration-700 group-hover:opacity-75"
          style={{ background: GLOWS[index % GLOWS.length] }}
        />
        <BrowserFrame
          src={project.icon}
          alt={project.title}
          host={host}
          className="transition duration-500 group-hover:-translate-y-2"
        />
      </motion.div>
      <Reveal className={cn(flip && 'md:order-1')}>
        <span className="font-display text-sm text-white/40 tabular-nums">
          {String(index + 1).padStart(2, '0')} · {host}
        </span>
        <h2 className="font-display mt-3 text-4xl font-bold tracking-tight md:text-5xl">
          {project.title}
        </h2>
        <p className="mt-5 line-clamp-4 text-white/60 md:text-lg">{project.text}</p>
        <span className="glass mt-8 grid size-12 place-items-center rounded-full transition duration-300 group-hover:bg-white group-hover:text-space">
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Reveal>
    </Link>
  );
};

const ProjectList = () => (
  <section
    id="list"
    className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-28 px-6 pb-16 md:gap-40"
  >
    {projects.map((project, i) => (
      <ProjectRow key={project.id} project={project} index={i} />
    ))}
  </section>
);

export default ProjectList;
