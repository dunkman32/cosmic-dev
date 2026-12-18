import type { AnimationItem } from 'lottie-web';
import { cn } from '@src/components/lib/utils';
import animationData from '@src/components/shared/images/brand/rocket-logo.json';

type Part = 'ship' | 'frame';

const play = (part: Part) => (container: HTMLDivElement) => {
  let anim: AnimationItem | undefined;
  let disposed = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // canvas, not svg: the ship's scale changes every scroll frame, and Safari repaints a scaled
  // svg layer each time; a canvas is a bitmap the compositor scales for free
  import('lottie-web/build/player/lottie_light_canvas').then(({ default: lottie }) => {
    if (disposed) return;
    anim = lottie.loadAnimation({
      container,
      renderer: 'canvas',
      loop: false,
      autoplay: !reduced,
      // lottie-web mutates the data it is given
      animationData: structuredClone({
        ...animationData,
        layers: animationData.layers.filter(
          (layer) => (layer.nm === 'rocket') === (part === 'ship'),
        ),
      }),
    });
    if (reduced) anim.goToAndStop(anim.totalFrames - 1, true);
  });

  // the canvas keeps its pixel size when the container changes
  const resize = new ResizeObserver(() => anim?.resize());
  resize.observe(container);

  return () => {
    disposed = true;
    resize.disconnect();
    anim?.destroy();
  };
};

// stable refs: an inline ref callback would reload the animation on every render
const PLAY = { ship: play('ship'), frame: play('frame') };

const RocketLottie = ({ part, className }: { part: Part; className?: string }) => (
  <div ref={PLAY[part]} aria-hidden className={cn('aspect-square', className)} />
);

export default RocketLottie;
