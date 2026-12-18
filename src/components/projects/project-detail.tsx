import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@src/data/projects';
import { Button } from '@src/components/ui/button';
import BrowserFrame, { hostOf } from '@src/components/projects/browser-frame';

const ProjectDetail = ({ id }: { id: number }) => {
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const host = hostOf(project.link);

  return (
    <article className="mx-auto max-w-6xl px-6 pt-32 md:pt-40">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-white"
      >
        <ArrowLeft className="size-4" />
        Projects
      </Link>

      <h1 className="font-display mt-8 text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-bold tracking-tight">
        {project.title}
      </h1>

      <div className="mt-8">
        <Button asChild variant="ghost">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {host}
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </div>

      <div className="mt-16 md:mt-24">
        <BrowserFrame src={project.icon} alt={project.title} host={host} priority />
      </div>

      <p className="mx-auto mt-20 max-w-3xl text-xl leading-relaxed text-white/75 md:mt-28 md:text-2xl">
        {project.text}
      </p>

      <Link
        href={`/projects/${next.id}`}
        className="group panel relative mt-28 flex items-center gap-6 overflow-hidden rounded-2xl p-6 md:mt-40 md:gap-10 md:p-10"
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
          <span className="text-sm text-white/55">Next</span>
          <h2 className="font-display mt-2 truncate text-2xl font-bold tracking-tight md:text-4xl">
            {next.title}
          </h2>
        </div>
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:bg-white group-hover:text-space">
          <ArrowRight className="size-6 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </article>
  );
};

export default ProjectDetail;
