"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ContentsquareTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    window._uxa = window._uxa || [];
    window._uxa.push(["trackPageview", pathname + searchParams.toString()]);
  }, [pathname, searchParams]);

  return null;
}
