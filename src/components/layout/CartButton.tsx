'use client';
import { useUI } from '@/components/providers/UIProvider';
import { CartIcon } from '@/components/ui/Icons';

export function CartButton() {
  const { openCart } = useUI();
  return (
    <button
      type="button"
      aria-label="Open cart"
      onClick={openCart}
      className="relative flex size-12 items-center justify-center rounded-full border-2 border-cocoa bg-pink p-0 text-cocoa"
    >
      <CartIcon className="mr-2" />
      <span className="absolute -right-1.5 -top-1.5 h-[22px] min-w-[22px] rounded-full bg-cocoa px-[5px] text-center text-[12px] font-bold leading-[22px] text-cream">
        0
      </span>
    </button>
  );
}
