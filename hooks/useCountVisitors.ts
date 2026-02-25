"use client";

import { VISITOR_ID_NAME } from "@/constants/cookies";
import { getCookie, setCookie } from "@/lib/cookies";
import { TotalVisitorsResponse } from "@/types/api-response";
import { useEffect, useState, useContext } from "react";
import { CountVisitorsContext } from "@/app/context/count-visitors-provider";

const useCountVisitors = () => {
  const context = useContext(CountVisitorsContext);

  if (context === undefined) {
    throw new Error(
      "useCountVisitors must be used within a CountVisitorsProvider",
    );
  }

  return context;
  // const [count, setCount] = useState<null | number>(total_visits);

  // const incrementCount = async () => {
  //   const updatedRaw = await fetch("/api/total-visitors", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Accept: "application/json",
  //     },
  //   });
  //   const updated: TotalVisitorsResponse = await updatedRaw.json();
  //   setCount(updated.total_visits);
  // };

  // useEffect(() => {
  //   const visitorId = getCookie(VISITOR_ID_NAME);
  //   if (visitorId.trim().length === 0) {
  //     incrementCount();
  //     const newVisitorId = `V-${Math.round(Math.random() * 1000)}-${Date.now()}`;
  //     setCookie(VISITOR_ID_NAME, newVisitorId, 365);
  //   }
  // }, []);

  // return { count };
};

export default useCountVisitors;
