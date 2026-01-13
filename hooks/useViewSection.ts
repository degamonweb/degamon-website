"use client";

import { ViewHomeSection } from "@/app/types";
import { sendViewHomeSectionEvent } from "@/lib/ga";
import { useEffect, useRef } from "react";

type ViewSectionOptions = {
  section: ViewHomeSection;
};

/**
 * Hook kustom untuk melacak kapan sebuah bagian (section) terlihat di viewport.
 * Menggunakan IntersectionObserver untuk mendeteksi visibilitas dan memicu event Google Analytics.
 * 
 * @param {ViewSectionOptions} options - Opsi untuk hook.
 * @param {ViewHomeSection} options.section - Identifikasi section yang sedang dilacak.
 * @returns {React.MutableRefObject<HTMLElement | null>} Ref yang harus dipasangkan ke elemen section target.
 */
export function useViewSection({ section }: ViewSectionOptions) {
  const ref = useRef<HTMLElement | null>(null);
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const sectionHeight = entry.boundingClientRect.height;
        const isTall = sectionHeight > window.innerHeight;
        const minRatio = isTall ? 0.2 : 0.5;

        if (entry.isIntersecting && entry.intersectionRatio >= minRatio) {
          if (!hasTracked.current) {
            sendViewHomeSectionEvent({ section });
            hasTracked.current = true;
          }
        }
      },
      {
        threshold: [0.2, 0.5],
      }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [section]);

  return ref;
}
