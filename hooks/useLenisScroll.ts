"use client";

import { useLenis } from "lenis/react";

export const useLenisScroll = () => {
  const lenis = useLenis();

  const smoothScroll = (target: string | number | HTMLElement) => {
    lenis?.scrollTo(target, {
      offset: -50,
      duration: 2.5,
      immediate: false,
      easing: (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    });
  };

  return { smoothScroll };
};
