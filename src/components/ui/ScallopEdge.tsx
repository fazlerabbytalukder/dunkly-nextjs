import { cn } from '@/lib/cn';
import { SCALLOP_PATH } from './Icons';

const color = { pink: 'text-pink', cream: 'text-cream', cocoa: 'text-cocoa', caramel: 'text-caramel', sprinkle: 'text-sprinkle' } as const;

export function ScallopEdge({ variant }: { variant: keyof typeof color }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 -top-16 h-[65px]', color[variant])}>
      <svg width="100%" height="100%" viewBox="0 0 1440 65" preserveAspectRatio="none">
        <path d={SCALLOP_PATH} fill="currentColor" />
      </svg>
    </div>
  );
}
