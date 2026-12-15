"use client";

import { VISITOR_ID_NAME } from "@/constants/cookies";
import { getCookie, setCookie } from "@/lib/cookies";
import { TotalVisitorsResponse } from "@/types/api-response";
import useConsent from "@/hooks/useConsent";
import { createContext, ReactNode, useEffect, useState } from "react";

export const CountVisitorsContext = createContext<number | undefined>(
  undefined,
);

type CountVisitorsProviderProps = {
  children: ReactNode;
};

export default function CountVisitorsProvider({
  children,
}: CountVisitorsProviderProps) {
  const { isReady, status } = useConsent();
  const [count, setCount] = useState<number>(0);

  const getCount = async () => {
    const dataRaw = await fetch("/api/total-visitors", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    const data: TotalVisitorsResponse = await dataRaw.json();
    setCount(data.total_visits);
  };

  const incrementCount = async () => {
    const updatedRaw = await fetch("/api/total-visitors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    const updated: TotalVisitorsResponse = await updatedRaw.json();
    setCount(updated.total_visits);
  };

  useEffect(() => {
    if (!isReady) return;

    // Cookie visitor_id adalah pengenal yang bertahan lama, sehingga hanya dibuat
    // dan dihitung jika pengunjung menyetujui cookie. Jika tidak, angka hanya ditampilkan.
    if (status !== "granted") {
      getCount();
      return;
    }

    const visitorId = getCookie(VISITOR_ID_NAME);
    if (visitorId.trim().length === 0) {
      incrementCount();
      const newVisitorId = `V-${Math.round(Math.random() * 1000)}-${Date.now()}`;
      setCookie(VISITOR_ID_NAME, newVisitorId, 365);
    } else {
      getCount();
    }
  }, [isReady, status]);

  return (
    <CountVisitorsContext.Provider value={count}>
      {children}
    </CountVisitorsContext.Provider>
  );
}
