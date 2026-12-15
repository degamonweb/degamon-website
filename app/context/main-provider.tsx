import { ReactNode } from "react";
import ConsentProvider from "./consent-provider";
import CountVisitorsProvider from "./count-visitors-provider";

type MainProviderProps = {
  children: ReactNode;
};

export default function MainProvider({ children }: MainProviderProps) {
  return (
    <ConsentProvider>
      <CountVisitorsProvider>{children}</CountVisitorsProvider>
    </ConsentProvider>
  );
}
