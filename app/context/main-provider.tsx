import { ReactNode } from "react";
import CountVisitorsProvider from "./count-visitors-provider";

type MainProviderProps = {
  children: ReactNode;
};

export default function MainProvider({ children }: MainProviderProps) {
  return <CountVisitorsProvider>{children}</CountVisitorsProvider>;
}
