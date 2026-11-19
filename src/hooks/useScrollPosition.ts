'use client';

import { useState, useEffect, useRef } from 'react';
import type { ScrollPosition, ScrollDirection } from '@/types';

export function useScrollPosition(threshold: number = 8): ScrollPosition {
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
    scrollY: 0,
    scrollDirection: 'up',
  });

  const lastScrollY = useRef(0);
  const currentDirection = useRef<ScrollDirection>('up');
  const ticking = useRef(false);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize with current window scroll
    const initialY = Math.max(0, window.scrollY);
    lastScrollY.current = initialY;
    setScrollPosition({
      scrollY: initialY,
      scrollDirection: 'up',
    });

    const updatePosition = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const diff = currentScrollY - lastScrollY.current;

      let direction = currentDirection.current;

      // Only change direction if scroll delta exceeds threshold
      if (Math.abs(diff) >= threshold) {
        direction = diff > 0 ? 'down' : 'up';
      }

      // Always show when near the top of page
      if (currentScrollY <= 15) {
        direction = 'up';
      }

      currentDirection.current = direction;
      lastScrollY.current = currentScrollY;

      setScrollPosition({
        scrollY: currentScrollY,
        scrollDirection: direction,
      });

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        animFrameId.current = window.requestAnimationFrame(updatePosition);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameId.current !== null) {
        window.cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [threshold]);

  return scrollPosition;
}

export default useScrollPosition;
