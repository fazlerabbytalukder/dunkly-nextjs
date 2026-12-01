import Link from 'next/link';
import { cn } from '@/lib/cn';

/** .button_primary / .button_secondary — pill button with the pink "→" circle (.button_icon). */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex shrink-0 items-center gap-x-3.5 rounded-full border-2 border-cocoa py-2.5 pl-7 pr-2.5 text-[19px] font-bold leading-[1.2] no-underline shadow-caramel-6 transition-[transform,box-shadow] duration-350 ease-bounce hover:-translate-y-[3px] hover:shadow-[0_9px_0_0_#f2a541] active:translate-y-[5px] active:shadow-[0_1px_0_0_#f2a541]',
        variant === 'primary' ? 'bg-cocoa text-cream max-sm:text-[17px]' : 'bg-cream text-cocoa',
        className,
      )}
    >
      <div>{children}</div>
      <ButtonIcon />
    </Link>
  );
}

export function ButtonIcon() {
  return (
    <span
      data-ix="button_icon"
      className="flex size-11 items-center justify-center rounded-full bg-pink text-[20px] leading-none text-cocoa"
    >
      →
    </span>
  );
}
