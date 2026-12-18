const PALETTE = ['#ffffff', '#ffffff', '#ffffff', '#5ecff2', '#c79bff', '#ffb47a'];

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  phase: number;
  speed: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const sparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.quadraticCurveTo(x, y, x + size, y);
  ctx.quadraticCurveTo(x, y, x, y + size);
  ctx.quadraticCurveTo(x, y, x - size, y);
  ctx.quadraticCurveTo(x, y, x, y - size);
  ctx.fill();
};

const startStarfield = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context is unavailable');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let stars: Star[] = [];
  let meteors: Meteor[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let nextMeteor = 2500;

  const seed = () => {
    const dpr = Math.min(window.devicePixelRatio, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(650, Math.round((width * height) / 2600));
    stars = Array.from({ length: count }, () => {
      const depth = Math.random() ** 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.35 + depth * 1.25,
        depth,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 2.2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      };
    });
  };

  const draw = (time: number) => {
    const t = time / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      const shift = window.scrollY * s.depth * 0.18;
      const x = (((s.x + pointer.x * s.depth * 18) % width) + width) % width;
      const y = (((s.y - shift + pointer.y * s.depth * 18) % height) + height) % height;
      const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      ctx.globalAlpha = twinkle * (0.3 + 0.7 * s.depth);
      ctx.fillStyle = s.color;
      if (s.depth > 0.93) {
        sparkle(ctx, x, y, s.r * 3.2 * (0.7 + twinkle * 0.3));
      } else {
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (!reduced && time > nextMeteor) {
      const angle = Math.PI * (0.62 + Math.random() * 0.12);
      const speed = 9 + Math.random() * 6;
      meteors.push({
        x: width * (0.3 + Math.random() * 0.8),
        y: -20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
      });
      nextMeteor = time + 3500 + Math.random() * 5000;
    }

    meteors = meteors.filter((m) => m.life > 0 && m.y < height + 100);
    for (const m of meteors) {
      m.x += m.vx;
      m.y += m.vy;
      m.life -= 0.012;
      const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
      tail.addColorStop(0, 'rgba(255,255,255,0.95)');
      tail.addColorStop(0.3, 'rgba(94,207,242,0.5)');
      tail.addColorStop(1, 'rgba(161,60,240,0)');
      ctx.globalAlpha = m.life;
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (!reduced) frame = requestAnimationFrame(draw);
  };

  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / width - 0.5) * 2;
    pointer.ty = (e.clientY / height - 0.5) * 2;
  };
  const onResize = () => {
    seed();
    if (reduced) draw(0);
  };

  seed();
  if (reduced) draw(0);
  else frame = requestAnimationFrame(draw);
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onPointer);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointer);
  };
};

const SpaceBackground = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="animate-drift absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full bg-nebula/20 blur-[140px]" />
    <div className="animate-drift absolute top-1/3 -right-1/3 size-[60vmax] rounded-full bg-comet/10 blur-[140px] [animation-delay:-9s]" />
    <div className="animate-drift absolute -bottom-1/3 left-1/4 size-[55vmax] rounded-full bg-sun/10 blur-[160px] [animation-delay:-18s]" />
    <canvas ref={startStarfield} className="absolute inset-0 size-full" />
  </div>
);

export default SpaceBackground;
