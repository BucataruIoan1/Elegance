import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

type UseNavbarResult = {
  isOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  idleColor: string;
  activeColor: string;
};

export const useNavbar = (): UseNavbarResult => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isHero, setIsHero] = useState(isHome);

  useEffect(() => {
    if (!isHome) return;

    const computeThreshold = () => {
      const hero = document.querySelector<HTMLElement>('.homepage .hero');
      const heroHeight = hero?.offsetHeight ?? window.innerHeight;
      return Math.max(0, heroHeight - 120);
    };

    let threshold = computeThreshold();

    const update = () => {
      setIsHero(window.scrollY < threshold);
    };

    const onResize = () => {
      threshold = computeThreshold();
      update();
    };

    const rafId = window.requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = useCallback(() => {
    setIsOpen((v) => !v);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const activeColor = '#fff';
  const idleColor = useMemo(() => (isHome && isHero ? '#fff' : 'var(--color-foreground)'), [isHome, isHero]);

  return { isOpen, toggleMenu, closeMenu, idleColor, activeColor };
};

