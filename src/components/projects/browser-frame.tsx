import Image, { type StaticImageData } from 'next/image';
import { cn } from '@src/components/lib/utils';

interface BrowserFrameProps {
  src: StaticImageData;
  alt: string;
  host: string;
  priority?: boolean;
  className?: string;
}

export const hostOf = (link: string) => new URL(link).hostname.replace(/^www\./, '');

const BrowserFrame = ({ src, alt, host, priority, className }: BrowserFrameProps) => (
  <div
    className={cn(
      'relative overflow-hidden rounded-2xl border border-white/10 bg-space-2 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]',
      className,
    )}
  >
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-3">
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
      <span className="mx-auto truncate rounded-full bg-white/5 px-4 py-0.5 text-xs text-white/45">
        {host}
      </span>
    </div>
    <Image
      src={src}
      alt={alt}
      priority={priority}
      placeholder="blur"
      sizes="(min-width: 1152px) 1152px, 100vw"
      className="h-auto w-full"
    />
  </div>
);

export default BrowserFrame;
