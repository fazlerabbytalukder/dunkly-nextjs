'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLenis } from './SmoothScroll';

type UI = {
  menuOpen: boolean;
  cartOpen: boolean;
  toggleMenu: () => void;
  openCart: () => void;
  closeCart: () => void;
};
const UICtx = createContext<UI | null>(null);
export const useUI = () => {
  const v = useContext(UICtx);
  if (!v) throw new Error('useUI must be used inside <UIProvider>');
  return v;
};

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  // pause smooth scroll while the drawer is open (original behaviour)
  useEffect(() => {
    if (cartOpen) lenis?.stop();
    else lenis?.start();
  }, [cartOpen, lenis]);

  // Webflow reloads the page on navigation, so menu/cart reset — mimic that
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setCartOpen(false);
  }

  // close the mobile menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <UICtx.Provider value={{ menuOpen, cartOpen, toggleMenu, openCart, closeCart }}>
      {children}
    </UICtx.Provider>
  );
}
