'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLeft, navRight } from '@/lib/data';
import { useUI } from '@/components/providers/UIProvider';
import { CartButton } from './CartButton';
import { MobileMenu } from './MobileMenu';

const linkCls =
  'text-[16px] font-semibold text-cocoa no-underline decoration-2 underline-offset-[5px] hover:underline max-lg:hidden';

export function Nav() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu } = useUI();

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-(--page-pad) pt-4">
      <nav
        data-anim="nav-bar"
        aria-label="Main"
        className="relative z-[2] mx-auto grid h-[72px] max-w-nav grid-cols-[1fr_auto_1fr] items-center gap-x-6 rounded-small border-2 border-cocoa bg-cream pl-7 pr-3 shadow-cocoa-5 max-lg:flex max-lg:justify-between max-lg:gap-x-2.5 max-lg:pl-[22px] max-sm:h-16 max-sm:pl-4 max-sm:pr-2"
      >
        <div className="flex items-center gap-x-7 max-lg:hidden">
          {navLeft.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={linkCls}>
              {l.label}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          aria-label="Dunkly home"
          className="font-display text-[42px] leading-none text-cocoa no-underline max-lg:text-[36px] max-sm:text-[32px]"
        >
          dunkly
        </Link>

        <div className="flex items-center justify-end gap-x-7 max-lg:ml-auto">
          {navRight.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} className={linkCls}>
              {l.label}
            </Link>
          ))}
          <CartButton />
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={toggleMenu}
          className="hidden size-12 flex-col items-center justify-center gap-y-1.5 rounded-full border-2 border-cocoa bg-caramel p-0 max-lg:flex max-sm:size-11"
        >
          <span className="h-0.5 w-[18px] rounded-[2px] bg-cocoa" />
          <span className="h-0.5 w-[18px] rounded-[2px] bg-cocoa" />
        </button>
      </nav>

      <MobileMenu />
    </header>
  );
}
