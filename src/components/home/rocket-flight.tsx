import { useEffect, useSyncExternalStore, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type MotionValue,
} from 'motion/react';
import rocketShip from '@src/components/shared/images/brand/rocket-ship.svg';
import { clamp01, follow, type Point } from '@src/components/space/flight-path';

interface Rects {
  services: DOMRect;
  gate: DOMRect;
  slot: DOMRect;
  stage: DOMRect;
  section: DOMRect;
  footer: DOMRect;
  dock: DOMRect;
}

interface Waypoint {
  t: number;
  at: 'view' | 'gate' | 'slot' | 'stage' | 'box' | 'dock';
  x: number;
  y: number;
}

// t runs -3→-2 while the services stage is pinned, -2→-1 while the stack gate crosses the
// viewport, -1→0 over the launch stage's first two screens of pin, 0→1 over the rest of it
// and 1→2 while the footer scrolls in.
// gate/slot/dock offsets are in rocket sizes; view/stage/box offsets are fractions of that box.
// "box" spans from the launch section's bottom to the footer's bottom.

// starts and ends off-screen: in from the top right, where the hero ship left, out at the bottom
const TOUR: Waypoint[] = [
  { t: -3, at: 'view', x: 0.9, y: -0.3 },
  { t: -2.89, at: 'view', x: 0.86, y: 0.06 },
  { t: -2.82, at: 'view', x: 0.72, y: 0.12 },
  { t: -2.69, at: 'view', x: 0.45, y: 0.11 },
  { t: -2.57, at: 'view', x: 0.21, y: 0.22 },
  { t: -2.49, at: 'view', x: 0.1, y: 0.42 },
  { t: -2.44, at: 'view', x: 0.12, y: 0.58 },
  { t: -2.37, at: 'view', x: 0.22, y: 0.75 },
  { t: -2.25, at: 'view', x: 0.45, y: 0.88 },
  { t: -2.17, at: 'view', x: 0.6, y: 0.99 },
  { t: -2, at: 'view', x: 0.68, y: 1.3 },
];

// starts and ends off-screen: in from the left, through the stack gate, out at the bottom right
const PASS: Waypoint[] = [
  { t: -2, at: 'view', x: -0.15, y: 0.55 },
  { t: -1.83, at: 'view', x: 0.075, y: 0.73 },
  { t: -1.74, at: 'view', x: 0.2, y: 0.81 },
  // on the gate's diagonal, so the ship crosses the frame unrotated
  { t: -1.62, at: 'gate', x: -1, y: 1 },
  { t: -1.5, at: 'gate', x: 0, y: 0 },
  { t: -1.41, at: 'gate', x: 1.1, y: -1.1 },
  { t: -1.34, at: 'view', x: 0.8, y: 0.27 },
  { t: -1.29, at: 'view', x: 0.9, y: 0.32 },
  { t: -1.25, at: 'view', x: 0.93, y: 0.45 },
  { t: -1.2, at: 'view', x: 0.92, y: 0.62 },
  { t: -1, at: 'view', x: 0.88, y: 1.3 },
];

// small, in from the top: a loop round the left, then straight up through the frame
const ARRIVAL: Waypoint[] = [
  { t: -1, at: 'view', x: 0.6, y: -0.2 },
  { t: -0.925, at: 'view', x: 0.44, y: 0.1 },
  { t: -0.901, at: 'view', x: 0.363, y: 0.11 },
  { t: -0.874, at: 'view', x: 0.277, y: 0.146 },
  { t: -0.852, at: 'view', x: 0.216, y: 0.203 },
  { t: -0.821, at: 'view', x: 0.15, y: 0.325 },
  { t: -0.789, at: 'view', x: 0.119, y: 0.488 },
  { t: -0.765, at: 'view', x: 0.117, y: 0.61 },
  { t: -0.734, at: 'view', x: 0.135, y: 0.772 },
  { t: -0.71, at: 'view', x: 0.175, y: 0.878 },
  { t: -0.682, at: 'view', x: 0.251, y: 0.92 },
  { t: -0.657, at: 'view', x: 0.332, y: 0.935 },
  { t: -0.637, at: 'view', x: 0.398, y: 0.93 },
  { t: -0.621, at: 'view', x: 0.444, y: 0.9 },
  { t: -0.6, at: 'view', x: 0.485, y: 0.82 },
  { t: -0.566, at: 'slot', x: 0, y: 1.2 },
  { t: -0.523, at: 'slot', x: 0, y: 0.3 },
  { t: -0.477, at: 'slot', x: 0, y: -0.35 },
  // the hover point: straight above the frame's centre, so the ship arrives upright
  { t: -0.42, at: 'view', x: 0.5, y: 0.2 },
];

// SpaceX-style: hovers, then sets down upright onto the pad, slowing
const DROP: Waypoint[] = [
  { t: -0.42, at: 'view', x: 0.5, y: 0.2 },
  { t: -0.38, at: 'view', x: 0.5, y: 0.2 },
  { t: -0.3, at: 'slot', x: 0, y: -0.3 },
  { t: -0.25, at: 'slot', x: 0, y: -0.05 },
  { t: -0.22, at: 'slot', x: 0, y: 0 },
];

// after touchdown, pad and ship lean together from upright back to the logo's 45°
const TILT = [-0.18, 0];

const ROUTE: Waypoint[] = [
  { t: 0, at: 'slot', x: 0, y: 0 },
  // x = -y keeps the launch heading at 45°, so the ship leaves the frame unrotated
  { t: 0.12, at: 'slot', x: 0.7, y: -0.7 },
  { t: 0.3, at: 'stage', x: 0.8, y: 0.25 },
  { t: 0.47, at: 'stage', x: 0.88, y: 0.47 },
  { t: 0.64, at: 'stage', x: 0.74, y: 0.8 },
  { t: 0.82, at: 'stage', x: 0.45, y: 0.9 },
  { t: 1, at: 'stage', x: 0.16, y: 0.84 },
  // box waypoints keep y well below t - 1, the part of the box already scrolled into view
  { t: 1.15, at: 'box', x: 0.3, y: 0.05 },
  { t: 1.32, at: 'box', x: 0.55, y: 0.15 },
  { t: 1.5, at: 'box', x: 0.78, y: 0.25 },
  { t: 1.58, at: 'box', x: 0.84, y: 0.33 },
  { t: 1.68, at: 'box', x: 0.66, y: 0.38 },
  { t: 1.78, at: 'box', x: 0.38, y: 0.42 },
  { t: 1.86, at: 'box', x: 0.12, y: 0.58 },
  { t: 1.91, at: 'box', x: 0.05, y: 0.75 },
  { t: 1.96, at: 'dock', x: -0.8, y: 0.8 },
  { t: 2, at: 'dock', x: 0, y: 0 },
];

// separate splines: far-off points of one leg would bend the next leg's curves
const LEGS = [TOUR, PASS, ARRIVAL, DROP, ROUTE];

const SIZE = 100;

const ease = (v: number) => {
  const u = clamp01(v);
  return u * u * (3 - 2 * u);
};

const need = <T,>(value: T | null, what: string): T => {
  if (value === null) throw new Error(`Rocket flight: missing ${what}`);
  return value;
};

const resolve = ({ at, x, y }: Waypoint, r: Rects): Point => {
  // clientWidth leaves out the scrollbar, so x = 0.5 lines up with the centred slot
  if (at === 'view') return [document.documentElement.clientWidth * x, window.innerHeight * y];
  if (at === 'gate' || at === 'slot' || at === 'dock') {
    const box = r[at];
    return [box.left + box.width * (0.5 + x), box.top + box.height * (0.5 + y)];
  }
  if (at === 'stage') return [r.stage.left + r.stage.width * x, r.stage.top + r.stage.height * y];
  return [
    r.section.left + r.section.width * x,
    r.section.bottom + (r.footer.bottom - r.section.bottom) * y,
  ];
};

const subscribe = () => () => {};

interface RocketFlightProps {
  section: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLElement | null>;
  slot: RefObject<HTMLElement | null>;
  // rotation of the brackets in the slot
  tilt: MotionValue<number>;
}

const RocketFlight = ({ section, stage, slot, tilt }: RocketFlightProps) => {
  const onClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(0);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 120, damping: 28, restDelta: 0.0001 });
  const { scrollY } = useScroll();

  const measure = (): Rects => {
    const dock = need(document.querySelector('[data-rocket-dock]'), 'footer dock');
    return {
      services: need(document.getElementById('services'), 'services').getBoundingClientRect(),
      gate: need(
        document.querySelector('[data-rocket-gate]'),
        'stack gate',
      ).getBoundingClientRect(),
      slot: need(slot.current, 'slot').getBoundingClientRect(),
      stage: need(stage.current, 'stage').getBoundingClientRect(),
      section: need(section.current, 'section').getBoundingClientRect(),
      footer: need(dock.closest('footer'), 'footer').getBoundingClientRect(),
      dock: dock.getBoundingClientRect(),
    };
  };

  const track = () => {
    const r = measure();
    const tour = clamp01(-r.services.top / (r.services.height - window.innerHeight));
    // halfway when the gate is centred in the viewport
    const pass = clamp01(1 - (r.gate.top + r.gate.height / 2) / window.innerHeight);
    // the first two stage heights of the pin are the landing, the rest the launch
    const pin = -r.section.top;
    const descent = clamp01(pin / (2 * r.stage.height));
    const pinned = clamp01((pin - 2 * r.stage.height) / (r.section.height - 3 * r.stage.height));
    // measured against the scroll end, not footer.bottom, so sub-pixel layout still lands at exactly 1
    const scrolled = window.innerHeight - r.section.bottom;
    const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const landing = clamp01(scrolled / (scrolled + left));
    progress.set(tour + pass + descent + pinned + landing - 3);
    // anchors move with the page even while t holds still
    place(smooth.get(), r);
  };

  const place = (t: number, r = measure()) => {
    let leg = 0;
    while (leg < LEGS.length - 1 && LEGS[leg + 1][0].t <= t) leg++;
    const route = LEGS[leg];
    const at = follow(
      route.map((waypoint) => waypoint.t),
      route.map((waypoint) => resolve(waypoint, r)),
      t,
    );
    // the size of the frame it flies through until the launch
    const frame = route === PASS ? r.gate : r.slot;
    // far off on the loop, close up at the hover, frame size on the pad
    const near = t < 0 ? 0.6 + 0.55 * ease((t + 0.6) / 0.18) - 0.15 * ease((t + 0.38) / 0.16) : 1;
    const lean = t < 0 ? -45 * (1 - ease((t - TILT[0]) / (TILT[1] - TILT[0]))) : 0;
    const g = Math.max(t, 0);
    const size =
      (frame.width + (r.dock.width - frame.width) * (g / 2)) *
      (1 - 0.3 * Math.sin((Math.PI * g) / 2)) *
      near;

    x.set(at.x - SIZE / 2);
    y.set(at.y - SIZE / 2);
    // the artwork points up-right, so the travel angle needs +45°; dropping, it stays upright
    rotate.set(route === DROP ? lean : at.heading + 45);
    scale.set(size / SIZE);
    tilt.set(lean);
  };

  useMotionValueEvent(scrollY, 'change', track);
  useMotionValueEvent(smooth, 'change', place);

  // must run after commit: on client navigation the section ref is still null in this subtree's ref callbacks
  useEffect(() => {
    track();
    smooth.jump(progress.get());
    // no jump here: mobile toolbars resize the viewport mid-scroll, and a jump snaps the ship
    window.addEventListener('resize', track);
    return () => window.removeEventListener('resize', track);
  });

  if (!onClient) return null;

  return createPortal(
    // under the page content, above the starfield (-z-10) and the footer planet (-z-6)
    <div data-rocket-flight aria-hidden className="pointer-events-none fixed inset-0 -z-5">
      <motion.div
        style={{ x, y, rotate, scale, width: SIZE, height: SIZE }}
        className="absolute top-0 left-0 will-change-transform"
      >
        <Image src={rocketShip} alt="" className="size-full" />
      </motion.div>
    </div>,
    document.body,
  );
};

export default RocketFlight;
