import type { AnimationItem } from 'lottie-web';
import { cn } from '@src/components/lib/utils';
import animationData from '@src/components/shared/images/brand/rocket-logo.json';

const play = (container: HTMLDivElement) => {
  let anim: AnimationItem | undefined;
  let disposed = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
    if (disposed) return;
    anim = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: false,
      autoplay: !reduced,
      // lottie-web mutates the data it is given
      animationData: structuredClone(animationData),
    });
    if (reduced) anim.goToAndStop(anim.totalFrames - 1, true);
  });

  return () => {
    disposed = true;
    anim?.destroy();
  };
};

const RocketLottie = ({ className }: { className?: string }) => (
  <div ref={play} aria-hidden className={cn('aspect-square', className)} />
);

export default RocketLottie;
