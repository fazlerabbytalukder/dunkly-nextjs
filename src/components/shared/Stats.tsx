import { cn } from '@/lib/cn';

/** .stats_grid (+ .is-three) of .stat_card — used on cocoa sections */
export function StatsGrid({
  items,
  three,
  className,
}: {
  items: { num: string; label: string }[];
  three?: boolean;
  className?: string;
}) {
  return (
    <div
      data-ix="stats_grid"
      className={cn(
        'grid gap-5',
        three ? 'grid-cols-3 max-lg:grid-cols-1' : 'grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1',
        className,
      )}
    >
      {items.map((s) => (
        <div
          key={s.label}
          data-ix="stat_card"
          data-hover="lift"
          className="flex flex-col gap-y-3 rounded-small border-2 border-cream-line bg-cream-tint px-7 py-8"
        >
          <div className="font-display text-[clamp(56px,6vw,84px)] leading-[.9] text-pink">{s.num}</div>
          <p className="text-[17px] font-medium leading-[1.45] text-cream">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
