"use client";

import { ConsentContext } from "@/app/context/consent-provider";
import { useContext } from "react";

const useConsent = () => {
  const context = useContext(ConsentContext);

  if (context === undefined) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }

  return context;
};

export default useConsent;
