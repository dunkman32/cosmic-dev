import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@src/data/projects';
import { Button } from '@src/components/ui/button';
import Reveal, { EASE_OUT } from '@src/components/ui/reveal';
import BrowserFrame, { hostOf } from '@src/components/projects/browser-frame';
import { GLOWS } from '@src/components/space/glows';

const ProjectDetail = ({ id }: { id: number }) => {
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const host = hostOf(project.link);

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);

  return (
    <article className="mx-auto max-w-6xl px-6 pt-32 md:pt-40">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-white/55 transition hover:text-white"
      >
        <ArrowLeft className="size-4" />
        Projects
      </Link>

      <motion.h1
        initial={{ opacity: 0, y: 50, filter: 'blur(14px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        className="font-display mt-8 text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-bold tracking-tighter"
      >
        {project.title}
      </motion.h1>

      <Reveal delay={0.2} className="mt-8">
        <Button asChild variant="ghost">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {host}
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </Reveal>

      <motion.div
        ref={ref}
        style={{ scale, rotateX, transformPerspective: 1600 }}
        className="relative mt-16 md:mt-24"
      >
        <div
          aria-hidden
          className="absolute inset-[10%] rounded-full opacity-50 blur-[110px]"
          style={{ background: GLOWS[index % GLOWS.length] }}
        />
        <BrowserFrame src={project.icon} alt={project.title} host={host} priority />
      </motion.div>

      <Reveal>
        <p className="mx-auto mt-20 max-w-3xl text-xl leading-relaxed text-white/75 md:mt-28 md:text-2xl">
          {project.text}
        </p>
      </Reveal>

      <Reveal className="mt-28 md:mt-40">
        <Link
          href={`/projects/${next.id}`}
          className="group glass relative flex items-center gap-6 overflow-hidden rounded-[2rem] p-6 md:gap-10 md:p-10"
        >
          <div className="relative hidden aspect-video w-56 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:block">
            <Image
              src={next.icon}
              alt=""
              fill
              sizes="14rem"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-sm tracking-[0.3em] text-comet uppercase">Next</span>
            <h2 className="font-display mt-2 truncate text-3xl font-bold tracking-tight md:text-5xl">
              {next.title}
            </h2>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:bg-white group-hover:text-space">
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Reveal>
    </article>
  );
};

export default ProjectDetail;
