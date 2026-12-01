import { cn } from '@/lib/cn';

const bg = { white: 'bg-white', cream: 'bg-cream', pink: 'bg-pink', caramel: 'bg-caramel' } as const;

export function PillLabel({ children, variant = 'white' }: { children: React.ReactNode; variant?: keyof typeof bg }) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border-2 border-cocoa px-4 py-2 text-[15px] font-bold leading-[1.2] tracking-[.04em] text-cocoa',
        bg[variant],
      )}
    >
      {children}
    </div>
  );
}
