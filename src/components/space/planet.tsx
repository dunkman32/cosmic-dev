import type { CSSProperties } from 'react';
import { cn } from '@src/components/lib/utils';

export interface PlanetLook {
  colors: [light: string, mid: string, dark: string];
  ring?: string;
  tilt?: number;
  bands?: boolean;
}

interface PlanetProps extends PlanetLook {
  size: string;
  className?: string;
}

const Ring = ({ color, tilt, front }: { color: string; tilt: number; front?: boolean }) => (
  <div
    className="absolute top-1/2 left-1/2 h-[42%] w-[200%] -translate-1/2"
    style={{ rotate: `${tilt}deg` }}
  >
    <div
      className="size-full rounded-[50%]"
      style={{
        background: `radial-gradient(closest-side, transparent 58%, ${color} 60%, ${color}88 68%, transparent 71%, ${color}55 76%, transparent 84%)`,
        // the lower half passes in front of the sphere
        clipPath: front ? 'inset(50% 0 0 0)' : undefined,
      }}
    />
  </div>
);

const Planet = ({ size, colors, ring, tilt = -16, bands, className }: PlanetProps) => {
  const [light, mid, dark] = colors;
  const sphere: CSSProperties = {
    background: `radial-gradient(circle at 32% 28%, ${light} 0%, ${mid} 42%, ${dark} 100%)`,
    boxShadow: `inset -18px -22px 44px rgb(0 0 0 / 0.55), inset 6px 8px 22px rgb(255 255 255 / 0.2)`,
  };

  return (
    <div className={cn('relative shrink-0', className)} style={{ width: size, height: size }}>
      {ring && <Ring color={ring} tilt={tilt} />}
      <div className="absolute inset-0 overflow-hidden rounded-full" style={sphere}>
        {bands && (
          <div data-bands className="absolute -inset-1/4 rotate-[-10deg]">
            <div
              className="absolute inset-0 opacity-45 mix-blend-overlay"
              style={{
                backgroundImage: `repeating-linear-gradient(180deg, transparent 0 9%, ${light} 11% 14%, transparent 16% 22%, ${dark} 24% 27%)`,
              }}
            />
            {/* one spot per two-planet-wide tile; sliding one tile loops without a seam */}
            <div
              className="animate-planet-spin absolute inset-y-0 left-[-200%] w-[400%] opacity-70 mix-blend-soft-light"
              style={{
                backgroundImage: `radial-gradient(ellipse 9% 5% at 30% 58%, ${light}, transparent)`,
                backgroundSize: '50% 100%',
                backgroundRepeat: 'repeat-x',
              }}
            />
          </div>
        )}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_75%_80%,rgb(0_0_0/0.55),transparent_62%)]" />
      </div>
      {ring && <Ring color={ring} tilt={tilt} front />}
    </div>
  );
};

export default Planet;
